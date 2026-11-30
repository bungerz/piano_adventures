import { DURATION_BEATS, midiToFreq, pitchToMidi, type Articulation, type NoteEvent, type Piece } from '../data/schema';
import { expandMeasures } from '../engine/playbackOrder';

export type PlaybackTrack = 'both' | 'rh' | 'lh' | 'duet' | 'both+duet';

interface PedalSpan {
  startSec: number;
  endSec: number;
}

function hasArticulation(ev: NoteEvent, target: Articulation): boolean {
  return ev.articulation === target || Boolean(ev.articulations?.includes(target));
}

/**
 * 100% Offline Acoustic Piano Synthesizer + Woodblock Metronome
 *
 * Uses a dedicated per-playback sessionGain + oscillator registry so calling
 * stop() immediately silences all scheduled future notes and tails cleanly.
 * Also sustains cross-measure tied notes, damper pedal spans, and fermatas accurately.
 */
export class PianoSynth {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private sessionGain: GainNode | null = null;
  private sessionNodes: AudioScheduledSourceNode[] = [];
  private activeTimers: number[] = [];
  private isPlaying = false;

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.72;

      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.ratio.value = 3.5;
      this.masterGain.connect(comp);
      comp.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private getOutputNode(useSession: boolean): GainNode {
    const ctx = this.ensureContext();
    if (!useSession) return this.masterGain!;
    if (!this.sessionGain) {
      this.sessionGain = ctx.createGain();
      this.sessionGain.gain.value = 1;
      this.sessionGain.connect(this.masterGain!);
    }
    return this.sessionGain;
  }

  /**
   * Play a single warm acoustic piano note at a scheduled AudioContext time.
   */
  playNote(
    pitchOrMidi: string | number,
    durationSec = 0.6,
    velocity = 0.7,
    startTime?: number,
    isDuet = false,
    useSession = false
  ): void {
    const ctx = this.ensureContext();
    const out = this.getOutputNode(useSession);
    const t0 = startTime ?? ctx.currentTime;
    const midi = typeof pitchOrMidi === 'number' ? pitchOrMidi : pitchToMidi(pitchOrMidi);
    const freq = midiToFreq(midi);

    const noteGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    const brightness = isDuet ? 1800 : 2800 + velocity * 2600;
    filter.frequency.setValueAtTime(Math.min(7200, freq * 4.5 + brightness * 0.4), t0);
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(420, freq * 1.8),
      t0 + Math.min(2.6, durationSec + 0.4)
    );

    const amp = (isDuet ? 0.16 : 0.24) * Math.max(0.2, Math.min(1, velocity));
    noteGain.gain.setValueAtTime(0.0001, t0);
    noteGain.gain.linearRampToValueAtTime(amp, t0 + 0.008);
    noteGain.gain.exponentialRampToValueAtTime(amp * 0.42, t0 + Math.min(0.32, durationSec * 0.7));
    noteGain.gain.exponentialRampToValueAtTime(0.0008, t0 + durationSec + 0.24);

    const partials: Array<{ mult: number; gain: number; type: OscillatorType; detune: number }> = [
      { mult: 1, gain: 1.0, type: 'triangle', detune: 0 },
      { mult: 2, gain: 0.34, type: 'sine', detune: 1.2 },
      { mult: 3, gain: 0.12, type: 'sine', detune: -1.6 },
    ];

    partials.forEach((p) => {
      const osc = ctx.createOscillator();
      const pGain = ctx.createGain();
      osc.type = p.type;
      osc.frequency.setValueAtTime(freq * p.mult, t0);
      osc.detune.setValueAtTime(p.detune, t0);
      pGain.gain.value = p.gain;
      osc.connect(pGain);
      pGain.connect(filter);
      osc.start(t0);
      osc.stop(t0 + durationSec + 0.3);
      if (useSession) {
        this.sessionNodes.push(osc);
      }
    });

    filter.connect(noteGain);
    noteGain.connect(out);
  }

  /**
   * Gentle acoustic woodblock click for count-ins and metronome.
   */
  playMetronomeClick(accent = false, startTime?: number, useSession = false): void {
    const ctx = this.ensureContext();
    const out = this.getOutputNode(useSession);
    const t0 = startTime ?? ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(accent ? 1180 : 860, t0);
    osc.frequency.exponentialRampToValueAtTime(accent ? 640 : 480, t0 + 0.032);

    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(accent ? 0.22 : 0.13, t0 + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.055);

    osc.connect(gain);
    gain.connect(out);
    osc.start(t0);
    osc.stop(t0 + 0.065);
    if (useSession) {
      this.sessionNodes.push(osc);
    }
  }

  /**
   * Flatten a voice across expanded measures so cross-measure ties, damper pedal,
   * and fermatas sustain cleanly across barlines.
   */
  private scheduleLinearVoice(
    events: NoteEvent[],
    startSec: number,
    secPerQuarter: number,
    isDuet: boolean,
    pedalSpans: PedalSpan[]
  ): void {
    let localTime = startSec;
    for (let i = 0; i < events.length; i++) {
      const ev = events[i];
      const fermataScale = hasArticulation(ev, 'fermata') ? 1.75 : 1;
      const baseDurSec = DURATION_BEATS[ev.duration] * secPerQuarter * fermataScale;

      if (ev.keys.length > 0 && !ev.tieEnd) {
        // Extend duration across any chained tied continuations
        let totalDurSec = baseDurSec;
        if (ev.tieStart) {
          let j = i + 1;
          while (j < events.length && events[j].tieEnd) {
            const nextScale = hasArticulation(events[j], 'fermata') ? 1.75 : 1;
            totalDurSec += DURATION_BEATS[events[j].duration] * secPerQuarter * nextScale;
            if (!events[j].tieStart) break;
            j++;
          }
        }

        let playDur = hasArticulation(ev, 'staccato')
          ? totalDurSec * 0.45
          : totalDurSec * 0.94;

        // If damper pedal is down at this note's onset, sustain until pedal lift (max 7.5s)
        if (!isDuet) {
          const activePedal = pedalSpans.find(
            (span) => localTime >= span.startSec - 0.005 && localTime < span.endSec - 0.005
          );
          if (activePedal) {
            const pedaledDur = Math.min(7.5, Math.max(playDur, activePedal.endSec - localTime));
            playDur = pedaledDur;
          }
        }

        const baseVel =
          ev.dynamic === 'p' || ev.dynamic === 'pp'
            ? 0.48
            : ev.dynamic === 'f' || ev.dynamic === 'ff'
              ? 0.88
              : 0.68;
        const vel = hasArticulation(ev, 'accent') ? Math.min(1, baseVel + 0.16) : baseVel;

        for (const k of ev.keys) {
          this.playNote(k, playDur, vel, localTime, isDuet, true);
        }
      }
      localTime += baseDurSec;
    }
  }

  /**
   * Schedule playback of a piece (or A-B loop range) with live beat callback.
   */
  playPiece(
    piece: Piece,
    options: {
      bpm: number;
      track: PlaybackTrack;
      metronome?: boolean;
      countIn?: boolean;
      loopRange?: [number, number] | null;
      honorRepeats?: boolean;
      onStep?: (measureNumber: number, beatInMeasure: number, pass: 1 | 2, sequenceIndex: number) => void;
      onCountIn?: (beatNum: number) => void;
      onFinish?: () => void;
    }
  ): void {
    this.stop();
    const ctx = this.ensureContext();
    this.isPlaying = true;
    this.sessionGain = ctx.createGain();
    this.sessionGain.gain.value = 1;
    this.sessionGain.connect(this.masterGain!);

    const secPerQuarter = 60 / Math.max(30, options.bpm);
    const [beatsPerMeasure, beatUnit] = piece.timeSignature;
    const quartersPerMeasure = beatsPerMeasure * (4 / beatUnit);

    const expanded = expandMeasures(piece.measures, {
      loopRange: options.loopRange,
      honorRepeats: options.honorRepeats ?? true,
    });
    const measures = expanded.map((e) => e.measure);

    let cursorSec = ctx.currentTime + 0.08;

    if (options.countIn) {
      for (let b = 0; b < beatsPerMeasure; b++) {
        const beatTime = cursorSec + b * secPerQuarter * (4 / beatUnit);
        this.playMetronomeClick(b === 0, beatTime, true);
        const delayMs = Math.max(0, (beatTime - ctx.currentTime) * 1000);
        const id = window.setTimeout(() => {
          if (this.isPlaying) options.onCountIn?.(b + 1);
        }, delayMs);
        this.activeTimers.push(id);
      }
      cursorSec += quartersPerMeasure * secPerQuarter;
      const clearId = window.setTimeout(() => {
        if (this.isPlaying) options.onCountIn?.(0);
      }, Math.max(0, (cursorSec - ctx.currentTime) * 1000));
      this.activeTimers.push(clearId);
    }

    const pieceStartSec = cursorSec;

    // Precompute measure time ranges & damper pedal sustain spans across expanded measures
    const pedalSpans: PedalSpan[] = [];
    let pedalStart: number | null = null;
    let tScan = pieceStartSec;
    for (const m of measures) {
      const mDurSec = m.rh.reduce(
        (s, e) => s + DURATION_BEATS[e.duration] * secPerQuarter * (hasArticulation(e, 'fermata') ? 1.75 : 1),
        0
      );
      const mStart = tScan;
      const mEnd = tScan + mDurSec;

      if (m.pedal === 'down') {
        if (pedalStart !== null) {
          pedalSpans.push({ startSec: pedalStart, endSec: mStart });
        }
        pedalStart = mStart;
      } else if (m.pedal === 'lift') {
        if (pedalStart !== null) {
          pedalSpans.push({ startSec: pedalStart, endSec: mStart });
          pedalStart = null;
        }
      } else if (m.pedal === 'lift-end') {
        if (pedalStart !== null) {
          pedalSpans.push({ startSec: pedalStart, endSec: mEnd });
          pedalStart = null;
        }
      }
      tScan = mEnd;
    }
    if (pedalStart !== null) {
      pedalSpans.push({ startSec: pedalStart, endSec: tScan });
    }

    // Schedule flattened voices so cross-measure ties & pedal spans sustain smoothly
    if (options.track === 'both' || options.track === 'rh' || options.track === 'both+duet') {
      this.scheduleLinearVoice(
        measures.flatMap((m) => m.rh),
        pieceStartSec,
        secPerQuarter,
        false,
        pedalSpans
      );
    }
    if (options.track === 'both' || options.track === 'lh' || options.track === 'both+duet') {
      this.scheduleLinearVoice(
        measures.flatMap((m) => m.lh),
        pieceStartSec,
        secPerQuarter,
        false,
        pedalSpans
      );
    }
    if (options.track === 'duet' || options.track === 'both+duet') {
      const hasAnyDuet = measures.some((m) => Boolean(m.duet));
      if (hasAnyDuet) {
        const padRest = (m: (typeof measures)[number]): NoteEvent[] => {
          const beats = m.rh.reduce((s, e) => s + DURATION_BEATS[e.duration], 0);
          if (Math.abs(beats - 4) < 1e-6) return [{ keys: [], duration: 'w' }];
          if (Math.abs(beats - 3) < 1e-6) return [{ keys: [], duration: 'h.' }];
          if (Math.abs(beats - 2) < 1e-6) return [{ keys: [], duration: 'h' }];
          return [{ keys: [], duration: 'q' }];
        };
        const duetRh = measures.flatMap((m) => m.duet?.rh ?? padRest(m));
        const duetLh = measures.flatMap((m) => m.duet?.lh ?? padRest(m));
        this.scheduleLinearVoice(duetRh, pieceStartSec, secPerQuarter, true, []);
        this.scheduleLinearVoice(duetLh, pieceStartSec, secPerQuarter, true, []);
      }
    }

    // Schedule playhead callbacks on every unique note onset + metronome clicks
    for (const { measure: m, pass, sequenceIndex } of expanded) {
      const mStart = cursorSec;
      const mQuarters = m.rh.reduce((s, e) => s + DURATION_BEATS[e.duration], 0);
      const mDurSec = m.rh.reduce(
        (s, e) => s + DURATION_BEATS[e.duration] * secPerQuarter * (hasArticulation(e, 'fermata') ? 1.75 : 1),
        0
      );

      // Metronome pulse on main beats
      const beatStepQuarters = 4 / beatUnit;
      const numBeats = Math.max(1, Math.round(mQuarters / beatStepQuarters));
      if (options.metronome) {
        for (let b = 0; b < numBeats; b++) {
          const bTime = mStart + b * beatStepQuarters * secPerQuarter;
          this.playMetronomeClick(b === 0, bTime, true);
        }
      }

      // Unique rhythmic attack offsets across RH & LH so 8th notes advance playhead smoothly
      const offsets = new Map<number, number>(); // beatOffset -> timeOffsetSec
      let accBeat = 0;
      let accSec = 0;
      for (const ev of m.rh) {
        const key = Math.round(accBeat * 1000) / 1000;
        if (!offsets.has(key)) offsets.set(key, accSec);
        const durQ = DURATION_BEATS[ev.duration];
        accBeat += durQ;
        accSec += durQ * secPerQuarter * (hasArticulation(ev, 'fermata') ? 1.75 : 1);
      }
      accBeat = 0;
      accSec = 0;
      for (const ev of m.lh) {
        const key = Math.round(accBeat * 1000) / 1000;
        if (!offsets.has(key)) offsets.set(key, accSec);
        const durQ = DURATION_BEATS[ev.duration];
        accBeat += durQ;
        accSec += durQ * secPerQuarter * (hasArticulation(ev, 'fermata') ? 1.75 : 1);
      }
      for (const [beatOff, timeOff] of Array.from(offsets.entries()).sort((a, b) => a[0] - b[0])) {
        const bTime = mStart + timeOff;
        const delayMs = Math.max(0, (bTime - ctx.currentTime) * 1000);
        const timerId = window.setTimeout(() => {
          if (this.isPlaying) options.onStep?.(m.number, beatOff, pass, sequenceIndex);
        }, delayMs);
        this.activeTimers.push(timerId);
      }

      cursorSec += mDurSec;
    }

    const totalMs = Math.max(0, (cursorSec - ctx.currentTime) * 1000 + 120);
    const endTimer = window.setTimeout(() => {
      if (this.isPlaying) {
        this.isPlaying = false;
        this.sessionNodes = [];
        options.onFinish?.();
      }
    }, totalMs);
    this.activeTimers.push(endTimer);
  }

  /**
   * Immediately silence all scheduled demo oscillators & clear UI timers.
   */
  stop(): void {
    this.isPlaying = false;
    for (const id of this.activeTimers) {
      window.clearTimeout(id);
    }
    this.activeTimers = [];

    if (this.sessionGain && this.ctx) {
      const now = this.ctx.currentTime;
      try {
        this.sessionGain.gain.cancelScheduledValues(now);
        this.sessionGain.gain.setValueAtTime(this.sessionGain.gain.value, now);
        this.sessionGain.gain.linearRampToValueAtTime(0.0001, now + 0.015);
      } catch {
        // Ignore if context already closed
      }
      const oldGain = this.sessionGain;
      const oldNodes = this.sessionNodes;
      this.sessionGain = null;
      this.sessionNodes = [];

      window.setTimeout(() => {
        for (const node of oldNodes) {
          try {
            node.stop();
            node.disconnect();
          } catch {
            // Node may have already ended
          }
        }
        try {
          oldGain.disconnect();
        } catch {
          // Already disconnected
        }
      }, 25);
    } else {
      this.sessionNodes = [];
    }
  }

  dispose(): void {
    this.stop();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.masterGain = null;
    }
  }

  getIsPlaying(): boolean {
    return this.isPlaying;
  }
}
