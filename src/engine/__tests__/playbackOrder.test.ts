import { describe, expect, it } from 'vitest';
import { bar, n, restBar } from '../../data/helpers';
import { expandMeasures } from '../playbackOrder';

describe('playbackOrder.expandMeasures', () => {
  it('expands a repeatEnd back to measure 1 with pass 1 then pass 2', () => {
    const measures = [
      bar(1, [n('C4', 'w')], restBar(4)),
      bar(2, [n('D4', 'w')], restBar(4), { repeatEnd: true }),
      bar(3, [n('E4', 'w')], restBar(4)),
    ];

    const expanded = expandMeasures(measures, { honorRepeats: true });
    expect(expanded.map((e) => [e.measure.number, e.pass])).toEqual([
      [1, 1],
      [2, 1],
      [1, 2],
      [2, 2],
      [3, 1],
    ]);
  });

  it('expands repeatStart..repeatEnd and 1st/2nd endings accurately', () => {
    const measures = [
      bar(1, [n('C4', 'w')], restBar(4)),
      bar(2, [n('D4', 'w')], restBar(4), { repeatStart: true }),
      bar(3, [n('E4', 'w')], restBar(4), { ending: 1, repeatEnd: true }),
      bar(4, [n('F4', 'w')], restBar(4), { ending: 2 }),
    ];

    const expanded = expandMeasures(measures, { honorRepeats: true });
    expect(expanded.map((e) => [e.measure.number, e.pass])).toEqual([
      [1, 1],
      [2, 1],
      [3, 1],
      [2, 2],
      [4, 2],
    ]);
  });

  it('expands D.C. al Fine returning to measure 1 and stopping at Fine', () => {
    const measures = [
      bar(1, [n('C4', 'w')], restBar(4)),
      bar(2, [n('D4', 'w')], restBar(4), { fine: true }),
      bar(3, [n('E4', 'w')], restBar(4)),
      bar(4, [n('F4', 'w')], restBar(4), { dcAlFine: true }),
    ];

    const expanded = expandMeasures(measures, { honorRepeats: true });
    expect(expanded.map((e) => [e.measure.number, e.pass])).toEqual([
      [1, 1],
      [2, 1],
      [3, 1],
      [4, 1],
      [1, 2],
      [2, 2],
    ]);
  });
});
