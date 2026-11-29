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
  /** Rolling 4096-sample PCM buffer for sharp bass polyphonic chord verification */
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

  // Rolling 4096-sample buffer (~93ms @ 44.1kHz) for high-resolution bass chord Goertzel checks
  private readonly chordWindowSize = 4096;
  private chordRing = new Float32Array(4096);
  private chordWriteIdx = 0;
  private chordLinear = new Float32Array(4096);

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

  private appendHopToChordRing(hop: Float32Array): Float32Array {
    const N = this.chordWindowSize;
    for (let i = 0; i < hop.length; i++) {
      this.chordRing[this.chordWriteIdx] = hop[i];
      this.chordWriteIdx = (this.chordWriteIdx + 1) % N;
    }
    const firstLen = N - this.chordWriteIdx;
    this.chordLinear.set(this.chordRing.subarray(this.chordWriteIdx), 0);
    this.chordLinear.set(this.chordRing.subarray(0, this.chordWriteIdx), firstLen);
    return this.chordLinear;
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

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx({ latencyHint: 'interactive' });
      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }

      const workletUrl = `${import.meta.env.BASE_URL}worklets/pitch-processor.js`;
      await this.ctx.audioWorklet.addModule(workletUrl);

      this.chordRing.fill(0);
      this.chordWriteIdx = 0;
      this.recentMidis = [];
      this.lastReportedMidi = 0;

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

        const samples4096 =
          data.hop instanceof Float32Array
            ? this.appendHopToChordRing(data.hop)
            : undefined;

        const rounded = data.midi > 20 && data.clarity > 0.62 ? Math.round(data.midi) : 0;
        let stableMidi = 0;
        if (rounded > 0) {
          this.recentMidis.push(rounded);
          if (this.recentMidis.length > 3) this.recentMidis.shift();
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
          samples: samples4096,
          sampleRate: this.ctx?.sampleRate ?? 44100,
        };

        this.frameListeners.forEach((fn) => fn(frame));
      };

      // Connect source -> worklet (never to destination to prevent feedback)
      source.connect(this.workletNode);
      this.micRunning = true;
    } catch (err) {
      // Clean up acquired MediaStream if worklet initialization fails
      this.stop();
      throw err;
    }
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

  static matchesExpectedMidis(frame: LiveInputFrame, expectedMidis: number[]): boolean {
    if (expectedMidis.length === 0) return true;

    if (frame.source === 'midi') {
      return expectedMidis.every((m) => frame.activeMidis.includes(m));
    }

    if (expectedMidis.length === 1) {
      const target = expectedMidis[0];
      if (frame.midi === target && frame.clarity >= 0.6) return true;
      if (frame.samples && frame.sampleRate) {
        return verifyExpectedChord(frame.samples, frame.sampleRate, [target], frame.rms, 0.25)
          .matched;
      }
      return false;
    }

    if (frame.samples && frame.sampleRate) {
      return verifyExpectedChord(frame.samples, frame.sampleRate, expectedMidis, frame.rms, 0.2)
        .matched;
    }

    return false;
  }

  stop(): void {
    this.micRunning = false;
    this.midiRunning = false;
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
