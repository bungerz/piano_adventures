import { DURATION_BEATS, pitchToMidi, type Hand, type Piece } from '../data/schema';
import { expandMeasures } from './playbackOrder';

export type PracticeMode = 'wait' | 'rhythm' | 'free';
export type HandFocus = 'both' | 'rh' | 'lh';

export interface BeatSlice {
  index: number;
  measureNumber: number;
  /** 1 on initial pass, 2 on repeated section or D.C. return */
  pass: 1 | 2;
  /** 0-based index inside the expanded measure sequence */
  sequenceIndex: number;
  beatInMeasure: number; // quarter-note offset from start of measure
  globalBeat: number; // cumulative quarter-note offset
  durationBeats: number; // beats until next slice
  expectedMidis: number[];
  expectedKeys: string[];
  rhKeys: string[];
  lhKeys: string[];
  rhFingerings: number[];
  lhFingerings: number[];
  /** Index inside measure.rh / measure.lh for SVG highlighting */
  rhEventIndex: number | null;
  lhEventIndex: number | null;
}

export type RhythmVerdict = 'on-time' | 'early' | 'late' | 'missed';

export interface SliceEvaluation {
  sliceIndex: number;
  measureNumber: number;
  pitchCorrect: boolean;
  rhythmVerdict: RhythmVerdict;
  timingErrorMs: number; // negative = early, positive = late
}

export interface RunSummary {
  pitchAccuracyPct: number;
  rhythmAccuracyPct: number;
  totalSlices: number;
  weakMeasure: number | null;
  tendency: 'steady' | 'rushing' | 'dragging';
  suggestion: string;
}

/**
 * Flattens a Piece (or A-B loop subset) into chronological BeatSlices representing
 * every playable attack point across RH and/or LH, optionally expanding repeats.
 */
export function buildBeatSlices(
  piece: Piece,
  handFocus: HandFocus = 'both',
  loopRange?: [number, number] | null,
  honorRepeats = true
): BeatSlice[] {
  const expanded = expandMeasures(piece.measures, { loopRange, honorRepeats });

  const slices: BeatSlice[] = [];
  let cumulativeBeat = 0;

  for (const { measure: m, pass, sequenceIndex } of expanded) {
    // Collect all onset beat positions in this measure
    const rhOnsets = new Map<number, { idx: number; keys: string[]; fingerings: number[]; tieEnd: boolean }>();
    const lhOnsets = new Map<number, { idx: number; keys: string[]; fingerings: number[]; tieEnd: boolean }>();

    let b = 0;
    m.rh.forEach((ev, idx) => {
      const key = Math.round(b * 1000) / 1000;
      rhOnsets.set(key, {
        idx,
        keys: ev.keys,
        fingerings: ev.fingerings ?? [],
        tieEnd: Boolean(ev.tieEnd),
      });
      b += DURATION_BEATS[ev.duration];
    });
    const measureTotalBeats = b;

    b = 0;
    m.lh.forEach((ev, idx) => {
      const key = Math.round(b * 1000) / 1000;
      lhOnsets.set(key, {
        idx,
        keys: ev.keys,
        fingerings: ev.fingerings ?? [],
        tieEnd: Boolean(ev.tieEnd),
      });
      b += DURATION_BEATS[ev.duration];
    });

    const beatPoints = Array.from(new Set([...rhOnsets.keys(), ...lhOnsets.keys()])).sort(
      (a, c) => a - c
    );

    for (let i = 0; i < beatPoints.length; i++) {
      const bp = beatPoints[i];
      const nextBp = i + 1 < beatPoints.length ? beatPoints[i + 1] : measureTotalBeats;
      const rh = rhOnsets.get(bp);
      const lh = lhOnsets.get(bp);

      const activeRhKeys =
        handFocus !== 'lh' && rh && !rh.tieEnd ? rh.keys : [];
      const activeLhKeys =
        handFocus !== 'rh' && lh && !lh.tieEnd ? lh.keys : [];

      const combinedKeys = [...activeLhKeys, ...activeRhKeys];
      if (combinedKeys.length === 0) continue; // pure rest or tied continuation

      const expectedMidis = Array.from(new Set(combinedKeys.map((k) => pitchToMidi(k)))).sort(
        (a, c) => a - c
      );

      slices.push({
        index: slices.length,
        measureNumber: m.number,
        pass,
        sequenceIndex,
        beatInMeasure: bp,
        globalBeat: cumulativeBeat + bp,
        durationBeats: Math.max(0.25, nextBp - bp),
        expectedMidis,
        expectedKeys: combinedKeys,
        rhKeys: activeRhKeys,
        lhKeys: activeLhKeys,
        rhFingerings: activeRhKeys.length > 0 && rh ? rh.fingerings : [],
        lhFingerings: activeLhKeys.length > 0 && lh ? lh.fingerings : [],
        rhEventIndex: rh && activeRhKeys.length > 0 ? rh.idx : null,
        lhEventIndex: lh && activeLhKeys.length > 0 ? lh.idx : null,
      });
    }

    cumulativeBeat += measureTotalBeats;
  }

  return slices;
}

export interface ScoreFollowerState {
  slices: BeatSlice[];
  currentIndex: number;
  evaluations: SliceEvaluation[];
  completed: boolean;
  /** Used in Wait mode to allow slightly arpeggiated 2-hand chords (~180ms window) */
  partialMatchedMidis: Map<number, number>;
  lastMatchTimeMs: number;
  /** Rhythm Coach reference clock */
  rhythmStartMs: number | null;
  bpm: number;
  cleanLoopPasses: number;
}

export class ScoreFollower {
  private state: ScoreFollowerState;
  private mode: PracticeMode;
  private sameNoteCooldownMs = 150;
  private chordRollWindowMs = 180;

  constructor(
    piece: Piece,
    options: {
      mode: PracticeMode;
      handFocus?: HandFocus;
      loopRange?: [number, number] | null;
      honorRepeats?: boolean;
      bpm?: number;
    }
  ) {
    this.mode = options.mode;
    const slices = buildBeatSlices(
      piece,
      options.handFocus ?? 'both',
      options.loopRange,
      options.honorRepeats ?? true
    );
    this.state = {
      slices,
      currentIndex: 0,
      evaluations: [],
      completed: slices.length === 0,
      partialMatchedMidis: new Map(),
      lastMatchTimeMs: -1000,
      rhythmStartMs: null,
      bpm: options.bpm ?? piece.defaultBpm,
      cleanLoopPasses: 0,
    };
  }

  getState(): Readonly<ScoreFollowerState> {
    return this.state;
  }

  getCurrentSlice(): BeatSlice | null {
    if (this.state.completed) return null;
    return this.state.slices[this.state.currentIndex] ?? null;
  }

  setMode(mode: PracticeMode): void {
    this.mode = mode;
  }

  setBpm(bpm: number): void {
    this.state.bpm = bpm;
  }

  startRhythmClock(nowMs: number): void {
    this.state.rhythmStartMs = nowMs;
  }

  reset(keepPasses = false): void {
    this.state.currentIndex = 0;
    this.state.evaluations = [];
    this.state.completed = this.state.slices.length === 0;
    this.state.partialMatchedMidis.clear();
    this.state.lastMatchTimeMs = -1000;
    this.state.rhythmStartMs = null;
    if (!keepPasses) this.state.cleanLoopPasses = 0;
  }

  /**
   * Feed a detected note/chord input into the ScoreFollower.
   * Returns an evaluation if the cursor advanced, or null if still waiting.
   */
  processInput(input: {
    activeMidis: number[];
    chordMatched: boolean;
    onset: boolean;
    timeMs: number;
  }): { advanced: boolean; verdict?: SliceEvaluation; completed: boolean } {
    if (this.state.completed || this.mode === 'free') {
      return { advanced: false, completed: this.state.completed };
    }

    const slice = this.getCurrentSlice();
    if (!slice) return { advanced: false, completed: true };

    const prevSlice = this.state.currentIndex > 0 ? this.state.slices[this.state.currentIndex - 1] : null;
    const isRepeatedPitch =
      prevSlice !== null &&
      prevSlice.expectedMidis.length === slice.expectedMidis.length &&
      prevSlice.expectedMidis.every((m, i) => m === slice.expectedMidis[i]);

    // Prevent a single sustained key from immediately firing repeated identical notes
    if (isRepeatedPitch) {
      const elapsed = input.timeMs - this.state.lastMatchTimeMs;
      if (!input.onset && elapsed < this.sameNoteCooldownMs + 220) {
        return { advanced: false, completed: false };
      }
      if (elapsed < this.sameNoteCooldownMs) {
        return { advanced: false, completed: false };
      }
    }

    // Prune stale partial chord notes older than the 180ms human chord-roll window
    for (const [m, ts] of this.state.partialMatchedMidis.entries()) {
      if (input.timeMs - ts > this.chordRollWindowMs) {
        this.state.partialMatchedMidis.delete(m);
      }
    }

    for (const m of input.activeMidis) {
      if (slice.expectedMidis.includes(m)) {
        this.state.partialMatchedMidis.set(m, input.timeMs);
      }
    }

    const allPartialMatched = slice.expectedMidis.every((m) =>
      this.state.partialMatchedMidis.has(m)
    );
    const matched = input.chordMatched || allPartialMatched;

    if (!matched) {
      return { advanced: false, completed: false };
    }

    // Compute rhythm evaluation when in Rhythm Coach mode
    let rhythmVerdict: RhythmVerdict = 'on-time';
    let timingErrorMs = 0;

    if (this.mode === 'rhythm') {
      const firstGlobalBeat = this.state.slices[0]?.globalBeat ?? 0;
      const msPerBeat = 60000 / Math.max(30, this.state.bpm);
      if (this.state.rhythmStartMs === null) {
        this.state.rhythmStartMs =
          input.timeMs - (slice.globalBeat - firstGlobalBeat) * msPerBeat;
      }
      const expectedMs =
        this.state.rhythmStartMs + (slice.globalBeat - firstGlobalBeat) * msPerBeat;
      timingErrorMs = input.timeMs - expectedMs;

      // Tempo-adaptive grace window (~22% of a beat, clamped 95..220ms)
      const toleranceMs = Math.max(95, Math.min(220, msPerBeat * 0.22));
      if (timingErrorMs < -toleranceMs) {
        rhythmVerdict = 'early';
      } else if (timingErrorMs > toleranceMs) {
        rhythmVerdict = 'late';
      } else {
        rhythmVerdict = 'on-time';
      }
    }

    const verdict: SliceEvaluation = {
      sliceIndex: slice.index,
      measureNumber: slice.measureNumber,
      pitchCorrect: true,
      rhythmVerdict,
      timingErrorMs: Math.round(timingErrorMs),
    };

    this.state.evaluations.push(verdict);
    this.state.lastMatchTimeMs = input.timeMs;
    this.state.partialMatchedMidis.clear();
    this.state.currentIndex += 1;

    if (this.state.currentIndex >= this.state.slices.length) {
      this.state.completed = true;
      const summary = this.getSummary();
      if (summary.pitchAccuracyPct >= 90 && (this.mode === 'wait' || summary.rhythmAccuracyPct >= 82)) {
        this.state.cleanLoopPasses += 1;
      }
    }

    return {
      advanced: true,
      verdict,
      completed: this.state.completed,
    };
  }

  /**
   * Computes a concise, non-intrusive summary after a run.
   */
  getSummary(): RunSummary {
    const evals = this.state.evaluations;
    const total = Math.max(1, this.state.slices.length);
    const pitchHits = evals.filter((e) => e.pitchCorrect).length;
    const rhythmHits = evals.filter((e) => e.rhythmVerdict === 'on-time').length;

    const pitchAccuracyPct = Math.round((pitchHits / total) * 100);
    const rhythmAccuracyPct = Math.round((rhythmHits / total) * 100);

    // Find measure with highest timing deviation
    const measureErrors = new Map<number, number[]>();
    for (const e of evals) {
      if (e.rhythmVerdict !== 'on-time') {
        const arr = measureErrors.get(e.measureNumber) ?? [];
        arr.push(e.timingErrorMs);
        measureErrors.set(e.measureNumber, arr);
      }
    }

    let weakMeasure: number | null = null;
    let maxIssues = 0;
    measureErrors.forEach((errs, mNum) => {
      if (errs.length > maxIssues) {
        maxIssues = errs.length;
        weakMeasure = mNum;
      }
    });

    const avgErr =
      evals.length > 0
        ? evals.reduce((s, e) => s + e.timingErrorMs, 0) / evals.length
        : 0;
    const tendency: RunSummary['tendency'] =
      avgErr < -85 ? 'rushing' : avgErr > 85 ? 'dragging' : 'steady';

    let suggestion = 'Smooth, musical flow — ready to move forward.';
    if (this.mode === 'wait') {
      suggestion = 'Notes locked in — try Flow & Rhythm Coach next.';
    } else if (weakMeasure !== null) {
      const verb = tendency === 'rushing' ? 'Slightly rushing' : tendency === 'dragging' ? 'Slightly hesitating in' : 'Tricky spot around';
      suggestion = `${verb} measure ${weakMeasure}. Try looping it 15% slower.`;
    } else if (tendency === 'rushing') {
      suggestion = 'Clean notes, slightly ahead of the beat — breathe into the pulse.';
    } else if (tendency === 'dragging') {
      suggestion = 'Accurate pitches — try lowering tempo 10% to lock the rhythm.';
    }

    return {
      pitchAccuracyPct,
      rhythmAccuracyPct,
      totalSlices: total,
      weakMeasure,
      tendency,
      suggestion,
    };
  }
}

export function getHandLabel(hand: Hand): string {
  return hand === 'rh' ? 'Right Hand' : 'Left Hand';
}
