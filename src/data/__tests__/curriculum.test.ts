import { describe, expect, it } from 'vitest';
import { ACTIVE_UNITS, ALL_PIECES } from '../curriculum';
import { pitchToMidi } from '../schema';
import { validatePiece } from '../validator';

describe('Unified Curriculum Integrity (Units 1–4)', () => {
  it('contains all 4 active units and both Adult Book 1 & Level 1 Extra repertoire', () => {
    expect(ACTIVE_UNITS).toHaveLength(4);
    const adultPieces = ALL_PIECES.filter((p) => p.source === 'adult-book-1');
    const level1Pieces = ALL_PIECES.filter((p) => p.source === 'level-1');
    expect(adultPieces.length).toBeGreaterThanOrEqual(18);
    expect(level1Pieces.length).toBeGreaterThanOrEqual(6);
  });

  it('has unique piece IDs across the entire curriculum', () => {
    const ids = ALL_PIECES.map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('validates every measure beat count, MIDI pitch range, and fingering alignment', () => {
    const allIssues = ALL_PIECES.flatMap((piece) => validatePiece(piece));
    expect(allIssues).toEqual([]);
  });

  it('has valid hand-position anchor keys for every piece', () => {
    for (const piece of ALL_PIECES) {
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
});
