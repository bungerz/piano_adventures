import type { Measure, Piece } from '../data/schema';

export interface ExpandedMeasure {
  measure: Measure;
  /** 1 on initial playthrough, 2 on repeat pass or D.C. return */
  pass: 1 | 2;
  /** 0-based index in the expanded playback sequence */
  sequenceIndex: number;
}

export interface ExpandOptions {
  loopRange?: [number, number] | null;
  /** When true (default), expands repeatStart/repeatEnd, 1st/2nd endings, and D.C. al Fine */
  honorRepeats?: boolean;
}

/** Returns true if a piece contains any repeat, ending, or D.C. al Fine navigation markers. */
export function pieceHasRepeats(piece: Piece): boolean {
  return piece.measures.some(
    (m) => Boolean(m.repeatEnd || m.repeatStart || m.dcAlFine || m.ending)
  );
}

/**
 * Expands a piece's written measures into chronological performance order,
 * shared identically by ScoreFollower (Wait/Rhythm coaching) and PianoSynth (Demo playback).
 */
export function expandMeasures(
  measures: Measure[],
  options: ExpandOptions = {}
): ExpandedMeasure[] {
  const { loopRange = null, honorRepeats = true } = options;

  if (loopRange) {
    const [startM, endM] = loopRange;
    return measures
      .filter((m) => m.number >= startM && m.number <= endM)
      .map((measure, sequenceIndex) => ({ measure, pass: 1, sequenceIndex }));
  }

  if (!honorRepeats) {
    return measures.map((measure, sequenceIndex) => ({
      measure,
      pass: 1,
      sequenceIndex,
    }));
  }

  const result: ExpandedMeasure[] = [];
  const takenRepeats = new Set<number>();
  let repeatStartIdx = 0;
  let repeatPass2EndIdx = -1;
  let expectingSecondEnding = false;
  let dcTaken = false;

  // Hard safety guard against malformed circular markers
  const maxSteps = Math.max(measures.length * 4, 64);
  let i = 0;

  while (i < measures.length && result.length < maxSteps) {
    const m = measures[i];
    const inRepeatPass2 = !dcTaken && i <= repeatPass2EndIdx;

    if (m.repeatStart && !inRepeatPass2 && !dcTaken) {
      repeatStartIdx = i;
    }

    // Skip 1st ending bars during 2nd pass of a repeated section or D.C. return
    if (m.ending === 1 && (inRepeatPass2 || dcTaken)) {
      expectingSecondEnding = true;
      if (inRepeatPass2 && i === repeatPass2EndIdx) {
        repeatPass2EndIdx = -1;
        repeatStartIdx = i + 1;
      }
      i++;
      continue;
    }

    // Skip 2nd ending bars during 1st pass
    if (m.ending === 2 && !expectingSecondEnding && !dcTaken) {
      i++;
      continue;
    }

    const isSecondEndingPass = m.ending === 2 && expectingSecondEnding;
    if (m.ending !== 2 && expectingSecondEnding) {
      expectingSecondEnding = false;
      repeatStartIdx = i;
    }

    const pass: 1 | 2 = inRepeatPass2 || isSecondEndingPass || dcTaken ? 2 : 1;
    result.push({ measure: m, pass, sequenceIndex: result.length });

    if (m.fine && dcTaken) {
      break;
    }

    if (m.repeatEnd && !dcTaken && !takenRepeats.has(i)) {
      takenRepeats.add(i);
      repeatPass2EndIdx = i;
      i = repeatStartIdx;
      continue;
    }

    if (m.dcAlFine && !dcTaken) {
      dcTaken = true;
      repeatPass2EndIdx = -1;
      expectingSecondEnding = false;
      i = 0;
      continue;
    }

    // Once we pass the repeated section's end on pass 2, clear repeatPass2EndIdx
    // and advance default repeatStartIdx to the bar right after the repeat.
    if (inRepeatPass2 && i === repeatPass2EndIdx) {
      repeatPass2EndIdx = -1;
      repeatStartIdx = i + 1;
    }

    i++;
  }

  return result;
}
