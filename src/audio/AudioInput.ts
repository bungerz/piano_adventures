import { verifyExpectedChord } from './ChordVerifier';
import { MidiInputManager, type MidiDeviceInfo } from './MidiInput';

export type InputSourceMode = 'mic' | 'midi' | 'both';

export interface LiveInputFrame {
  source: 'mic' | 'midi';
  timeMs: number;
  rms: number;
  onset: boolean;
  /** Primary detected MIDI pitch (rounded, or 0 if none) */
  midi: number;
  /** Exact fractional MIDI (for tuning / stability) */
  rawMidi: number;
  clarity: number;
  /** Polyphonic active MIDI notes (from MIDI or targeted chord verifier) */
  activeMidis: number[];
  /** Raw PCM frame from microphone for targeted chord verification */
  samples?: Float32Array;
  sampleRate?: number;
}

export class AudioInputManager {
  private ctx: AudioContext | null = null;
  private stream: MediaStream | null = null;
  private workletNode: AudioWorkletNode | null = null;
  private midiManager = new MidiInputManager();
  private heldMidiNotes = new Set<number>();

  private frameListeners = new Set<(frame: LiveInputFrame) => void>();
  private calibrationListener: ((noiseFloor: number) => void) | null = null;
  private noiseFloor = 0.01;
  private micRunning = false;
  private midiRunning = false;
  private sourceMode: InputSourceMode = 'mic';

  // Pitch smoothing ring for stable acoustic single-note detection
  private recentMidis: number[] = [];
  private lastReportedMidi = 0;

  onFrame(cb: (frame: LiveInputFrame) => void): () => void {
    this.frameListeners.add(cb);
    return () => {
      this.frameListeners.delete(cb);
    };
  }

  getNoiseFloor(): number {
    return this.noiseFloor;
  }

  setNoiseFloor(val: number): void {
    this.noiseFloor = Math.max(0.003, Math.min(0.12, val));
    this.workletNode?.port.postMessage({
      type: 'setNoiseFloor',
      value: this.noiseFloor,
    });
  }

  setSourceMode(mode: InputSourceMode): void {
    this.sourceMode = mode;
  }

  getSourceMode(): InputSourceMode {
    return this.sourceMode;
  }

  isMicActive(): boolean {
    return this.micRunning;
  }

  async startMic(): Promise<void> {
    if (this.micRunning) return;

    this.stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: false,
        noiseSuppression: false,
        autoGainControl: false,
      },
    });

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.ctx = new AudioCtx({ latencyHint: 'interactive' });
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    const workletUrl = `${import.meta.env.BASE_URL}worklets/pitch-processor.js`;
    await this.ctx.audioWorklet.addModule(workletUrl);

    const source = this.ctx.createMediaStreamSource(this.stream);
    this.workletNode = new AudioWorkletNode(this.ctx, 'cadence-pitch-processor');
    this.workletNode.port.postMessage({
      type: 'setNoiseFloor',
      value: this.noiseFloor,
    });

    this.workletNode.port.onmessage = (event) => {
      const data = event.data;
      if (!data) return;

      if (data.type === 'calibrated') {
        this.noiseFloor = data.noiseFloor;
        this.calibrationListener?.(data.noiseFloor);
        return;
      }

      if (data.type !== 'frame') return;
      if (this.sourceMode === 'midi') return;

      const rounded = data.midi > 20 && data.clarity > 0.62 ? Math.round(data.midi) : 0;
      let stableMidi = 0;
      if (rounded > 0) {
        this.recentMidis.push(rounded);
        if (this.recentMidis.length > 3) this.recentMidis.shift();
        // Require 2 agreeing frames (or an immediate onset) to reject transient glitches
        const count = this.recentMidis.filter((m) => m === rounded).length;
        if (count >= 2 || data.onset) {
          stableMidi = rounded;
          this.lastReportedMidi = rounded;
        } else {
          stableMidi = this.lastReportedMidi;
        }
      } else {
        this.recentMidis = [];
        this.lastReportedMidi = 0;
      }

      const frame: LiveInputFrame = {
        source: 'mic',
        timeMs: performance.now(),
        rms: data.rms,
        onset: Boolean(data.onset),
        midi: stableMidi,
        rawMidi: data.midi || 0,
        clarity: data.clarity || 0,
        activeMidis: stableMidi > 0 ? [stableMidi] : [],
        samples: data.samples,
        sampleRate: this.ctx?.sampleRate ?? 44100,
      };

      this.frameListeners.forEach((fn) => fn(frame));
    };

    // Connect source -> worklet (do NOT connect to destination to avoid feedback)
    source.connect(this.workletNode);
    this.micRunning = true;
  }

  calibrateRoom(onDone: (noiseFloor: number) => void): void {
    this.calibrationListener = onDone;
    this.workletNode?.port.postMessage({ type: 'calibrate' });
  }

  async connectMidi(onDevices?: (devices: MidiDeviceInfo[]) => void): Promise<MidiDeviceInfo[]> {
    const devices = await this.midiManager.connect((msg) => {
      if (this.sourceMode === 'mic') return;
      if (msg.type === 'on') {
        this.heldMidiNotes.add(msg.midi);
        const frame: LiveInputFrame = {
          source: 'midi',
          timeMs: msg.timeMs,
          rms: Math.max(0.08, msg.velocity * 0.4),
          onset: true,
          midi: msg.midi,
          rawMidi: msg.midi,
          clarity: 1,
          activeMidis: Array.from(this.heldMidiNotes),
        };
        this.frameListeners.forEach((fn) => fn(frame));
      } else {
        this.heldMidiNotes.delete(msg.midi);
      }
    }, onDevices);
    this.midiRunning = devices.length > 0;
    return devices;
  }

  isMidiConnected(): boolean {
    return this.midiRunning;
  }

  /**
   * Verify whether a multi-note chord is sounding in the given input frame.
   */
  static matchesExpectedMidis(frame: LiveInputFrame, expectedMidis: number[]): boolean {
    if (expectedMidis.length === 0) return true;

    // MIDI path: exact active note check
    if (frame.source === 'midi') {
      return expectedMidis.every((m) => frame.activeMidis.includes(m));
    }

    // Mic monophonic fast-path
    if (expectedMidis.length === 1) {
      const target = expectedMidis[0];
      if (frame.midi === target && frame.clarity >= 0.6) return true;
      // Fallback harmonic check for very low bass notes or faint sustains
      if (frame.samples && frame.sampleRate) {
        return verifyExpectedChord(frame.samples, frame.sampleRate, [target], frame.rms, 0.25)
          .matched;
      }
      return false;
    }

    // Mic polyphonic chord verification via Goertzel harmonic comb
    if (frame.samples && frame.sampleRate) {
      return verifyExpectedChord(frame.samples, frame.sampleRate, expectedMidis, frame.rms, 0.2)
        .matched;
    }

    return false;
  }

  stop(): void {
    this.micRunning = false;
    this.workletNode?.disconnect();
    this.workletNode = null;
    this.stream?.getTracks().forEach((t) => t.stop());
    this.stream = null;
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
    this.midiManager.disconnect();
    this.heldMidiNotes.clear();
  }
}
