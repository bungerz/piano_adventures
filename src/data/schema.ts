export type Hand = 'rh' | 'lh';
export type Duration = 'w' | 'h.' | 'h' | 'q.' | 'q' | '8' | '16';
export type Articulation = 'staccato' | 'accent' | 'tenuto' | 'fermata';
export type DynamicMark = 'pp' | 'p' | 'mp' | 'mf' | 'f' | 'ff';

export interface NoteEvent {
  /** Pitch strings like ["C4"], chords like ["C4", "E4", "G4"], or [] for a rest */
  keys: string[];
  duration: Duration;
  /** Finger numbers matching keys order, e.g. [1, 3, 5] */
  fingerings?: number[];
  /** Circled finger indicator signaling a hand-position shift (Faber convention) */
  shiftFinger?: boolean;
  articulation?: Articulation;
  /** Multiple simultaneous articulations (e.g. accent + staccato) */
  articulations?: Articulation[];
  tieStart?: boolean;
  tieEnd?: boolean;
  slurStart?: boolean;
  slurEnd?: boolean;
  lyric?: string;
  /** Optional 2nd-verse lyric displayed beneath lyric on repeated sections */
  lyric2?: string;
  dynamic?: DynamicMark;
}

export interface Measure {
  number: number;
  rh: NoteEvent[];
  lh: NoteEvent[];
  /** Optional Faber Teacher Duet accompaniment */
  duet?: {
    rh: NoteEvent[];
    lh: NoteEvent[];
  };
  repeatStart?: boolean;
  repeatEnd?: boolean;
  /** Optional 1st or 2nd ending bracket */
  ending?: 1 | 2;
  /** D.C. al Fine jump marker on the last bar of a section */
  dcAlFine?: boolean;
  /** Fine stopping marker for D.C. al Fine pieces */
  fine?: boolean;
  /** Short performance instruction displayed above the measure (e.g. "(move R.H. quickly)", "rit.", "8va") */
  cue?: string;
  /** If true, measure is an anacrusis / pickup (allowed to have fewer beats than timeSignature) */
  pickup?: boolean;
  /** Optional ending measure complementary to pickup */
  incompleteEnd?: boolean;
  pedal?: 'down' | 'lift' | 'lift-end' | 'hold';
}

export interface HandAnchor {
  finger: number;
  key: string; // e.g. "C4"
}

export interface Piece {
  id: string;
  unitId: number;
  source: 'adult-book-1' | 'level-1';
  sourcePage: number;
  kind: 'repertoire' | 'warmup' | 'technique' | 'pre-staff';
  title: string;
  subtitle?: string;
  tempoLabel: string;
  defaultBpm: number;
  timeSignature: [number, number];
  keySignature: string; // e.g. "C", "G", "F"
  handPosition: {
    label: string;
    rhAnchor?: HandAnchor;
    lhAnchor?: HandAnchor;
  };
  practiceTip: string;
  measures: Measure[];
}

export interface UnitConcept {
  title: string;
  summary: string;
  /** Optional interactive mini-drill keys the user can play right on their piano */
  tryKeys?: string[];
  tryLabel?: string;
}

export interface CourseUnit {
  id: number;
  title: string;
  subtitle: string;
  concepts: UnitConcept[];
  ready: boolean;
}

export const DURATION_BEATS: Record<Duration, number> = {
  w: 4,
  'h.': 3,
  h: 2,
  'q.': 1.5,
  q: 1,
  '8': 0.5,
  '16': 0.25,
};

const NOTE_SEMITONES: Record<string, number> = {
  C: 0,
  D: 2,
  E: 4,
  F: 5,
  G: 7,
  A: 9,
  B: 11,
};

/**
 * Convert pitch string (e.g. "C4", "F#4", "Bb3") to MIDI note number (C4 = 60).
 */
export function pitchToMidi(pitch: string): number {
  const m = /^([A-Ga-g])([#b]?)(-?\d)$/.exec(pitch.trim());
  if (!m) {
    throw new Error(`Invalid pitch string: "${pitch}"`);
  }
  const letter = m[1].toUpperCase();
  const accidental = m[2];
  const octave = parseInt(m[3], 10);
  let semi = NOTE_SEMITONES[letter];
  if (accidental === '#') semi += 1;
  if (accidental === 'b') semi -= 1;
  return (octave + 1) * 12 + semi;
}

const MIDI_NAMES = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];

/** Convert MIDI note number (e.g. 60) to readable pitch ("C4"). */
export function midiToPitch(midi: number): string {
  const rounded = Math.round(midi);
  const name = MIDI_NAMES[((rounded % 12) + 12) % 12];
  const octave = Math.floor(rounded / 12) - 1;
  return `${name}${octave}`;
}

/** Convert MIDI note number to frequency in Hz (A4 = 440 Hz). */
export function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

/** Convert VexFlow key format ("c/4", "f#/4", "bb/3") from standard pitch ("C4", "F#4", "Bb3"). */
export function pitchToVexKey(pitch: string): string {
  const m = /^([A-Ga-g])([#b]?)(-?\d)$/.exec(pitch.trim());
  if (!m) return 'c/4';
  return `${m[1].toLowerCase()}${m[2]}/${m[3]}`;
}

/** Extract accidental symbol if present ("#" | "b" | null). */
export function pitchAccidental(pitch: string): '#' | 'b' | null {
  const m = /^[A-Ga-g]([#b]?)-?\d$/.exec(pitch.trim());
  if (!m || !m[1]) return null;
  return m[1] as '#' | 'b';
}
