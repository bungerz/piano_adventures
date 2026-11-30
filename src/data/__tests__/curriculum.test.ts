import { describe, expect, it } from 'vitest';
import { buildBeatSlices } from '../../engine/ScoreFollower';
import { ACTIVE_UNITS, ALL_PIECES, UPCOMING_UNITS } from '../curriculum';
import { pitchToMidi } from '../schema';
import { validatePiece } from '../validator';

describe('Complete Unified Curriculum Integrity (Units 1–16)', () => {
  it('contains all 16 active unified units across Adult Book 1 & Level 1 Extra Repertoire', () => {
    expect(ACTIVE_UNITS).toHaveLength(16);
    expect(UPCOMING_UNITS).toHaveLength(0);

    for (let u = 1; u <= 16; u++) {
      const unitPieces = ALL_PIECES.filter((p) => p.unitId === u);
      expect(unitPieces.length).toBeGreaterThanOrEqual(4);
    }

    const adultPieces = ALL_PIECES.filter((p) => p.source === 'adult-book-1');
    const level1Pieces = ALL_PIECES.filter((p) => p.source === 'level-1');
    expect(adultPieces.length).toBeGreaterThanOrEqual(70);
    expect(level1Pieces.length).toBeGreaterThanOrEqual(25);
  });

  it('has unique piece IDs and zero duplicate Level 1 titles across all 16 units', () => {
    const ids = ALL_PIECES.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);

    const level1Titles = ALL_PIECES.filter((p) => p.source === 'level-1').map((p) => p.title);
    expect(new Set(level1Titles).size).toBe(level1Titles.length);
  });

  it('validates every measure beat count, MIDI pitch range, and fingering alignment across all pieces', () => {
    const allIssues = ALL_PIECES.flatMap((piece) => validatePiece(piece));
    expect(allIssues).toEqual([]);
  });

  it('builds non-empty playable BeatSlices and valid hand/concept pitches for every piece and unit', () => {
    for (const unit of ACTIVE_UNITS) {
      expect(unit.ready).toBe(true);
      expect(unit.concepts.length).toBeGreaterThanOrEqual(3);
      for (const c of unit.concepts) {
        for (const k of c.tryKeys ?? []) {
          const midi = pitchToMidi(k);
          expect(midi).toBeGreaterThanOrEqual(21);
          expect(midi).toBeLessThanOrEqual(108);
        }
      }
    }

    for (const piece of ALL_PIECES) {
      const slices = buildBeatSlices(piece, 'both');
      expect(slices.length).toBeGreaterThan(0);

      if (piece.handPosition.rhAnchor) {
        const midi = pitchToMidi(piece.handPosition.rhAnchor.key);
        expect(midi).toBeGreaterThanOrEqual(21);
        expect(midi).toBeLessThanOrEqual(108);
      }
      if (piece.handPosition.lhAnchor) {
        const midi = pitchToMidi(piece.handPosition.lhAnchor.key);
        expect(midi).toBeGreaterThanOrEqual(21);
        expect(midi).toBeLessThanOrEqual(108);
      }
    }
  });

  it('rejects broken or pitch-mismatched tie chains via validatePiece', () => {
    const sample = ALL_PIECES.find((p) => p.id === 'l1-u13-jazzy-joe')!;
    expect(validatePiece(sample)).toEqual([]);

    // Inject a pitch-mismatched tie like the old Jazzy Joe m. 7 bug
    const broken = structuredClone(sample);
    broken.measures[6].lh[0].tieStart = true;
    const issues = validatePiece(broken);
    expect(issues.length).toBeGreaterThan(0);
    expect(issues[0].measure).toBe(7);
  });
});
