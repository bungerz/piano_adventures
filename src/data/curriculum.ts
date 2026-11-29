import type { CourseUnit, Piece } from './schema';
import { UNIT_1, UNIT_1_PIECES } from './units/unit01';
import { UNIT_2, UNIT_2_PIECES } from './units/unit02';
import { UNIT_3, UNIT_3_PIECES } from './units/unit03';
import { UNIT_4, UNIT_4_PIECES } from './units/unit04';
import { UNIT_5, UNIT_5_PIECES } from './units/unit05';
import { UNIT_6, UNIT_6_PIECES } from './units/unit06';
import { UNIT_7, UNIT_7_PIECES } from './units/unit07';
import { UNIT_8, UNIT_8_PIECES } from './units/unit08';
import { UNIT_9, UNIT_9_PIECES } from './units/unit09';
import { UNIT_10, UNIT_10_PIECES } from './units/unit10';
import { UNIT_11, UNIT_11_PIECES } from './units/unit11';
import { UNIT_12, UNIT_12_PIECES } from './units/unit12';
import { UNIT_13, UNIT_13_PIECES } from './units/unit13';
import { UNIT_14, UNIT_14_PIECES } from './units/unit14';
import { UNIT_15, UNIT_15_PIECES } from './units/unit15';
import { UNIT_16, UNIT_16_PIECES } from './units/unit16';

export const UPCOMING_UNITS: CourseUnit[] = [];

export const ACTIVE_UNITS: CourseUnit[] = [
  UNIT_1,
  UNIT_2,
  UNIT_3,
  UNIT_4,
  UNIT_5,
  UNIT_6,
  UNIT_7,
  UNIT_8,
  UNIT_9,
  UNIT_10,
  UNIT_11,
  UNIT_12,
  UNIT_13,
  UNIT_14,
  UNIT_15,
  UNIT_16,
];

export const ALL_UNITS: CourseUnit[] = [...ACTIVE_UNITS, ...UPCOMING_UNITS];

export const ALL_PIECES: Piece[] = [
  ...UNIT_1_PIECES,
  ...UNIT_2_PIECES,
  ...UNIT_3_PIECES,
  ...UNIT_4_PIECES,
  ...UNIT_5_PIECES,
  ...UNIT_6_PIECES,
  ...UNIT_7_PIECES,
  ...UNIT_8_PIECES,
  ...UNIT_9_PIECES,
  ...UNIT_10_PIECES,
  ...UNIT_11_PIECES,
  ...UNIT_12_PIECES,
  ...UNIT_13_PIECES,
  ...UNIT_14_PIECES,
  ...UNIT_15_PIECES,
  ...UNIT_16_PIECES,
];

export function getPiecesForUnit(unitId: number): Piece[] {
  return ALL_PIECES.filter((p) => p.unitId === unitId);
}

export function getPieceById(id: string): Piece | undefined {
  return ALL_PIECES.find((p) => p.id === id);
}
