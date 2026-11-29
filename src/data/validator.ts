import { DURATION_BEATS, pitchToMidi, type NoteEvent, type Piece } from './schema';

export interface ValidationIssue {
  pieceId: string;
  measure?: number;
  message: string;
}

export function sumBeats(events: NoteEvent[]): number {
  return events.reduce((acc, ev) => acc + DURATION_BEATS[ev.duration], 0);
}

/**
 * Validates musical integrity of a Piece:
 * - Non-empty measures with sequential numbering
 * - Every RH & LH measure sums to exact beatsPerMeasure (unless marked pickup / incompleteEnd)
 * - Every pitch string converts cleanly to valid piano MIDI range (21..108)
 * - Every fingering count matches keys length when provided
 */
export function validatePiece(piece: Piece): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const [beatsPerMeasure, beatUnit] = piece.timeSignature;
  const expectedQuarterBeats = beatsPerMeasure * (4 / beatUnit);

  if (piece.measures.length === 0) {
    issues.push({ pieceId: piece.id, message: 'Piece has zero measures' });
    return issues;
  }

  for (let i = 0; i < piece.measures.length; i++) {
    const m = piece.measures[i];
    if (m.number !== i + 1) {
      issues.push({
        pieceId: piece.id,
        measure: m.number,
        message: `Expected measure number ${i + 1}, got ${m.number}`,
      });
    }

    const rhBeats = sumBeats(m.rh);
    const lhBeats = sumBeats(m.lh);

    if (!m.pickup && !m.incompleteEnd) {
      if (Math.abs(rhBeats - expectedQuarterBeats) > 1e-6) {
        issues.push({
          pieceId: piece.id,
          measure: m.number,
          message: `RH beat sum ${rhBeats} !== expected ${expectedQuarterBeats}`,
        });
      }
      if (Math.abs(lhBeats - expectedQuarterBeats) > 1e-6) {
        issues.push({
          pieceId: piece.id,
          measure: m.number,
          message: `LH beat sum ${lhBeats} !== expected ${expectedQuarterBeats}`,
        });
      }
    } else if (Math.abs(rhBeats - lhBeats) > 1e-6) {
      issues.push({
        pieceId: piece.id,
        measure: m.number,
        message: `Pickup/ending measure RH (${rhBeats}) !== LH (${lhBeats})`,
      });
    }

    const checkEvents = (events: NoteEvent[], label: string) => {
      for (const ev of events) {
        for (const k of ev.keys) {
          try {
            const midi = pitchToMidi(k);
            if (midi < 21 || midi > 108) {
              issues.push({
                pieceId: piece.id,
                measure: m.number,
                message: `${label} pitch ${k} (MIDI ${midi}) outside 88-key range`,
              });
            }
          } catch (err) {
            issues.push({
              pieceId: piece.id,
              measure: m.number,
              message: `${label} ${(err as Error).message}`,
            });
          }
        }
        if (ev.fingerings && ev.fingerings.length !== ev.keys.length) {
          issues.push({
            pieceId: piece.id,
            measure: m.number,
            message: `${label} fingerings count (${ev.fingerings.length}) !== keys count (${ev.keys.length})`,
          });
        }
      }
    };

    checkEvents(m.rh, 'RH');
    checkEvents(m.lh, 'LH');
    if (m.duet) {
      checkEvents(m.duet.rh, 'Duet RH');
      checkEvents(m.duet.lh, 'Duet LH');
    }
  }

  return issues;
}
