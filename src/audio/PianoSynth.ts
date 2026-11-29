import { DURATION_BEATS, midiToFreq, pitchToMidi, type NoteEvent, type Piece } from '../data/schema';

export type PlaybackTrack = 'both' | 'rh' | 'lh' | 'duet' | 'both+duet';

/**
 * 100% Offline Acoustic Piano Synthesizer + Woodblock Metronome
 * Crafted with Web Audio API: velocity-sensitive harmonic partials, gentle
 * hammer percussive transient, and warm low-pass body resonance.
 */
export class PianoSynth {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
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

      // Subtle soft compressor to prevent clipping on rich chords + duets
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

  /**
   * Play a single warm acoustic piano note at a scheduled AudioContext time.
   */
  playNote(
    pitchOrMidi: string | number,
    durationSec = 0.6,
    velocity = 0.7,
    startTime?: number,
    isDuet = false
  ): void {
    const ctx = this.ensureContext();
    const t0 = startTime ?? ctx.currentTime;
    const midi = typeof pitchOrMidi === 'number' ? pitchOrMidi : pitchToMidi(pitchOrMidi);
    const freq = midiToFreq(midi);

    const noteGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    // Warmer tone for duet accompaniment so student's piano cuts cleanly through
    const brightness = isDuet ? 1800 : 2800 + velocity * 2600;
    filter.frequency.setValueAtTime(Math.min(7200, freq * 4.5 + brightness * 0.4), t0);
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(420, freq * 1.8),
      t0 + Math.min(2.2, durationSec + 0.4)
    );

    const amp = (isDuet ? 0.16 : 0.24) * Math.max(0.2, Math.min(1, velocity));
    noteGain.gain.setValueAtTime(0.0001, t0);
    noteGain.gain.linearRampToValueAtTime(amp, t0 + 0.008);
    noteGain.gain.exponentialRampToValueAtTime(amp * 0.42, t0 + Math.min(0.32, durationSec * 0.7));
    noteGain.gain.exponentialRampToValueAtTime(0.0008, t0 + durationSec + 0.24);

    // 3 warm partials (fundamental, octave, 12th with subtle natural detune)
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
    });

    filter.connect(noteGain);
    noteGain.connect(this.masterGain!);
  }

  /**
   * Gentle acoustic woodblock click for count-ins and metronome.
   */
  playMetronomeClick(accent = false, startTime?: number): void {
    const ctx = this.ensureContext();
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
    gain.connect(this.masterGain!);
    osc.start(t0);
    osc.stop(t0 + 0.065);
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
      loopRange?: [number, number] | null; // 1-indexed measure numbers inclusive
      onStep?: (measureNumber: number, beatInMeasure: number) => void;
      onCountIn?: (beatNum: number) => void;
      onFinish?: () => void;
    }
  ): void {
    this.stop();
    const ctx = this.ensureContext();
    this.isPlaying = true;

    const secPerQuarter = 60 / Math.max(30, options.bpm);
    const [beatsPerMeasure, beatUnit] = piece.timeSignature;
    const quartersPerMeasure = beatsPerMeasure * (4 / beatUnit);

    const startMeasure = options.loopRange ? options.loopRange[0] : 1;
    const endMeasure = options.loopRange ? options.loopRange[1] : piece.measures.length;
    const measures = piece.measures.filter(
      (m) => m.number >= startMeasure && m.number <= endMeasure
    );

    let cursorSec = ctx.currentTime + 0.08;

    // Optional 1-bar count-in
    if (options.countIn) {
      for (let b = 0; b < beatsPerMeasure; b++) {
        const beatTime = cursorSec + b * secPerQuarter * (4 / beatUnit);
        this.playMetronomeClick(b === 0, beatTime);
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

    const scheduleVoice = (events: NoteEvent[], voiceStart: number, isDuet: boolean) => {
      let localTime = voiceStart;
      for (const ev of events) {
        const durSec = DURATION_BEATS[ev.duration] * secPerQuarter;
        if (ev.keys.length > 0 && !ev.tieEnd) {
          const playDur = ev.articulation === 'staccato' ? durSec * 0.45 : durSec * 0.94;
          const vel =
            ev.dynamic === 'p' || ev.dynamic === 'pp'
              ? 0.48
              : ev.dynamic === 'f' || ev.dynamic === 'ff'
                ? 0.88
                : 0.68;
          for (const k of ev.keys) {
            this.playNote(k, playDur, vel, localTime, isDuet);
          }
        }
        localTime += durSec;
      }
    };

    for (const m of measures) {
      const mStart = cursorSec;
      const mQuarters = m.rh.reduce((s, e) => s + DURATION_BEATS[e.duration], 0);
      const mDurSec = mQuarters * secPerQuarter;

      if (options.track === 'both' || options.track === 'rh' || options.track === 'both+duet') {
        scheduleVoice(m.rh, mStart, false);
      }
      if (options.track === 'both' || options.track === 'lh' || options.track === 'both+duet') {
        scheduleVoice(m.lh, mStart, false);
      }
      if ((options.track === 'duet' || options.track === 'both+duet') && m.duet) {
        scheduleVoice(m.duet.rh, mStart, true);
        scheduleVoice(m.duet.lh, mStart, true);
      }

      // Schedule beat callbacks & optional metronome
      const beatStepQuarters = 4 / beatUnit;
      const numBeats = Math.round(mQuarters / beatStepQuarters);
      for (let b = 0; b < numBeats; b++) {
        const bTime = mStart + b * beatStepQuarters * secPerQuarter;
        if (options.metronome) {
          this.playMetronomeClick(b === 0, bTime);
        }
        const delayMs = Math.max(0, (bTime - ctx.currentTime) * 1000);
        const timerId = window.setTimeout(() => {
          if (this.isPlaying) options.onStep?.(m.number, b * beatStepQuarters);
        }, delayMs);
        this.activeTimers.push(timerId);
      }

      cursorSec += mDurSec;
    }

    const totalMs = Math.max(0, (cursorSec - ctx.currentTime) * 1000 + 120);
    const endTimer = window.setTimeout(() => {
      if (this.isPlaying) {
        this.isPlaying = false;
        options.onFinish?.();
      }
    }, totalMs);
    this.activeTimers.push(endTimer);
  }

  stop(): void {
    this.isPlaying = false;
    for (const id of this.activeTimers) {
      window.clearTimeout(id);
    }
    this.activeTimers = [];
  }

  getIsPlaying(): boolean {
    return this.isPlaying;
  }
}
