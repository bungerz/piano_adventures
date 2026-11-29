import type { CourseUnit, Piece } from './schema';
import { UNIT_1, UNIT_1_PIECES } from './units/unit01';
import { UNIT_2, UNIT_2_PIECES } from './units/unit02';
import { UNIT_3, UNIT_3_PIECES } from './units/unit03';
import { UNIT_4, UNIT_4_PIECES } from './units/unit04';

export const UPCOMING_UNITS: CourseUnit[] = [
  { id: 5, title: 'More Bass Clef Note Reading', subtitle: 'Surprise Symphony, Hungarian Dance, Shepherd’s Song + Level 1 Talking Tuba & Young Hunter', concepts: [], ready: false },
  { id: 6, title: 'Eighth (8th) Notes', subtitle: 'French Minuet, Morning, Taps, Happy Birthday, Simple Gifts + Level 1 Bongo Drummers', concepts: [], ready: false },
  { id: 7, title: 'Treble Space Notes: F–A–C–E', subtitle: 'Moon on the Water, 500-Year-Old Melody, Reveille + Level 1 Skipping in Space', concepts: [], ready: false },
  { id: 8, title: 'Treble C Pentascale', subtitle: 'May Dance, When the Saints Go Marching In, African Celebration + Level 1 Paper Airplane & Soaring Eagle', concepts: [], ready: false },
  { id: 9, title: 'G Pentascales in 3 Locations', subtitle: 'Musette, American Fiddle Tune, Theme by Mozart + Level 1 Warm-Up in G & Scarf Dance', concepts: [], ready: false },
  { id: 10, title: 'Sharps and Flats', subtitle: 'Half-Time Band, Greensleeves, Romance, Sleeping Beauty Waltz + Level 1 Haunted Mouse & Super Secret Agent', concepts: [], ready: false },
  { id: 11, title: 'Intervals: 4ths, 5ths, 6ths', subtitle: 'Promenade, Danny Boy, Aria, The Lion Sleeps Tonight + Level 1 The Juggler & Merlin the Wizard', concepts: [], ready: false },
  { id: 12, title: 'The C Major Scale', subtitle: 'One-Octave C Major Scale, Vive la France! + Level 1 Russian Sailor Dance', concepts: [], ready: false },
  { id: 13, title: 'The G7 Chord', subtitle: 'Trumpet Voluntary, Can-Can, Ice Skaters + Level 1 Li’l Liza Jane & Jazzy Joe', concepts: [], ready: false },
  { id: 14, title: 'Primary Chords in C Major (I–IV–V7)', subtitle: 'Rise and Shine, Trumpet Concerto, The Entertainer, Home on the Range + Level 1 Alarm Clock', concepts: [], ready: false },
  { id: 15, title: 'The G Major Scale', subtitle: 'One-Octave G Major Scale, Minuet in G + Level 1 My Pony & Rain Forest', concepts: [], ready: false },
  { id: 16, title: 'Primary Chords in G Major & Finale', subtitle: 'Alexander March, Amazing Grace, Polovtsian Dance, Banuwa, Carnival of Venice', concepts: [], ready: false },
];

export const ACTIVE_UNITS: CourseUnit[] = [UNIT_1, UNIT_2, UNIT_3, UNIT_4];
export const ALL_UNITS: CourseUnit[] = [...ACTIVE_UNITS, ...UPCOMING_UNITS];

export const ALL_PIECES: Piece[] = [
  ...UNIT_1_PIECES,
  ...UNIT_2_PIECES,
  ...UNIT_3_PIECES,
  ...UNIT_4_PIECES,
];

export function getPiecesForUnit(unitId: number): Piece[] {
  return ALL_PIECES.filter((p) => p.unitId === unitId);
}

export function getPieceById(id: string): Piece | undefined {
  return ALL_PIECES.find((p) => p.id === id);
}
