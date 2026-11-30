import type { Articulation, Duration, DynamicMark, Measure, NoteEvent } from './schema';

export interface NoteOpts {
  f?: number | number[];
  shift?: boolean;
  art?: Articulation;
  arts?: Articulation[];
  tieStart?: boolean;
  tieEnd?: boolean;
  slurStart?: boolean;
  slurEnd?: boolean;
  lyric?: string;
  lyric2?: string;
  dyn?: DynamicMark;
}

/** Shorthand builder for a single note or chord NoteEvent. */
export function n(
  keys: string | string[],
  duration: Duration,
  opts?: NoteOpts
): NoteEvent {
  const keyArr = Array.isArray(keys) ? keys : [keys];
  const ev: NoteEvent = { keys: keyArr, duration };
  if (opts?.f !== undefined) {
    ev.fingerings = Array.isArray(opts.f) ? opts.f : [opts.f];
  }
  if (opts?.shift) ev.shiftFinger = true;
  if (opts?.art) ev.articulation = opts.art;
  if (opts?.arts && opts.arts.length > 0) ev.articulations = opts.arts;
  if (opts?.tieStart) ev.tieStart = true;
  if (opts?.tieEnd) ev.tieEnd = true;
  if (opts?.slurStart) ev.slurStart = true;
  if (opts?.slurEnd) ev.slurEnd = true;
  if (opts?.lyric) ev.lyric = opts.lyric;
  if (opts?.lyric2) ev.lyric2 = opts.lyric2;
  if (opts?.dyn) ev.dynamic = opts.dyn;
  return ev;
}

/** Shorthand builder for a rest NoteEvent. */
export function r(duration: Duration): NoteEvent {
  return { keys: [], duration };
}

/** Whole-measure rest helper for 4/4, 3/4, or 2/4. */
export function restBar(beats: 4 | 3 | 2 = 4): NoteEvent[] {
  return [r(beats === 4 ? 'w' : beats === 3 ? 'h.' : 'h')];
}

/** Shorthand measure builder. */
export function bar(
  number: number,
  rh: NoteEvent[],
  lh: NoteEvent[],
  extra?: Omit<Measure, 'number' | 'rh' | 'lh'>
): Measure {
  return { number, rh, lh, ...extra };
}
