import { bar, n, r, restBar } from '../helpers';
import type { CourseUnit, Piece } from '../schema';

export const UNIT_7: CourseUnit = {
  id: 7,
  title: 'Treble Space Notes: F–A–C–E',
  subtitle:
    'The four treble space notes (F4–A4–C5–E5), cross-over arpeggios, Bass F Major Triad (F–A–C), dynamic contrast, and Level 1 F–A–C–E space repertoire.',
  ready: true,
  concepts: [
    {
      title: 'F–A–C–E in the Treble Spaces',
      summary:
        'From bottom to top, the four spaces of the treble staff spell F–A–C–E (F4, A4, C5, E5) — stacked in crisp 3rds above Middle C.',
      tryKeys: ['F4', 'A4', 'C5', 'E5'],
      tryLabel: 'Play the four treble spaces up: F4–A4–C5–E5',
    },
    {
      title: 'The F Major Triad (F–A–C)',
      summary:
        'Built in 3rds above Bass F: F3–A3–C4 (L.H. fingers 5–3–1). Hear its warm brightness alongside C major in Reveille and 500-Year-Old Melody.',
      tryKeys: ['F3', 'A3', 'C4'],
      tryLabel: 'Play Bass F Major Triad (L.H. 5–3–1)',
    },
    {
      title: 'Hand Cross-Overs & Dynamic Echoes',
      summary:
        'Float your L.H. finger 2 smoothly over R.H. to top off arpeggios (Moon on the Water, Skipping in Space), and contrast f–p repeats with clear dynamic control.',
      tryKeys: ['A3', 'C4', 'E4', 'A4', 'C5'],
      tryLabel: 'Sweep smoothly across A–C–E–A–C',
    },
  ],
};

export const UNIT_7_PIECES: Piece[] = [
  {
    id: 'a1-u7-moon-on-the-water',
    unitId: 7,
    source: 'adult-book-1',
    sourcePage: 82,
    kind: 'repertoire',
    title: 'Moon on the Water',
    subtitle: 'Treble Space Notes F–A–C–E & L.H. Crossover Sweep',
    tempoLabel: 'Flowing smoothly',
    defaultBpm: 92,
    timeSignature: [3, 4],
    keySignature: 'C',
    handPosition: {
      label: 'L.H. 5–3–1 on A3–C4–E4 · R.H. 1–5 on F4–C5 (L.H. ② crosses over to E5)',
      lhAnchor: { finger: 5, key: 'A3' },
      rhAnchor: { finger: 1, key: 'F4' },
    },
    practiceTip:
      'Hold the damper pedal across each 4-bar phrase and lift cleanly between phrases. Float L.H. finger 2 smoothly over R.H. to play E5, then contrast the p echo in mm. 5–8 and the tied final chord in mm. 18–20.',
    measures: [
      // Phrase 1 (mm. 1–4)
      bar(1, restBar(3), [n('A3', 'q', { f: 5, dyn: 'mf', slurStart: true }), n('C4', 'q'), n('E4', 'q')], {
        pedal: 'down',
        duet: { rh: [r('h.')], lh: [n('A2', 'q', { f: 5, dyn: 'mp', slurStart: true }), n('E3', 'h', { f: 2, slurEnd: true })] },
      }),
      bar(2, [n('F4', '8', { f: 1 }), n('G4', '8'), n('A4', 'q'), n('C5', 'q')], restBar(3), {
        pedal: 'hold',
        duet: { rh: [n('A3', 'q'), n('G3', 'h', { slurEnd: true })], lh: restBar(3) },
      }),
      bar(3, [n('E5', 'h.', { f: 2, shift: true })], restBar(3), {
        cue: 'L.H. ② over',
        pedal: 'hold',
        duet: { rh: [r('h'), n('E4', 'q', { f: 5 })], lh: [n('A2', 'q', { slurStart: true }), n('E3', 'q'), r('q')] },
      }),
      bar(4, [n('C5', 'h.', { f: 5, slurEnd: true })], restBar(3), {
        cue: 'R.H. 5',
        pedal: 'lift-end',
        duet: { rh: [n('B3', 'q'), n('C4', 'h', { slurEnd: true })], lh: restBar(3) },
      }),

      // Phrase 2 (mm. 5–8, echo)
      bar(5, restBar(3), [n('A3', 'q', { dyn: 'p', slurStart: true }), n('C4', 'q'), n('E4', 'q')], {
        cue: '(echo)',
        pedal: 'down',
        duet: { rh: [r('h.')], lh: [n('A2', 'q', { slurStart: true }), n('E3', 'h', { slurEnd: true })] },
      }),
      bar(6, [n('F4', '8'), n('G4', '8'), n('A4', 'q'), n('C5', 'q')], restBar(3), {
        pedal: 'hold',
        duet: { rh: [n('A3', 'q'), n('G3', 'h', { slurEnd: true })], lh: restBar(3) },
      }),
      bar(7, [n('E5', 'h.', { f: 2, shift: true })], restBar(3), {
        cue: 'L.H. ② over',
        pedal: 'hold',
        duet: { rh: [r('h'), n('E4', 'q', { f: 5 })], lh: [n('A2', 'q', { slurStart: true }), n('E3', 'q'), r('q')] },
      }),
      bar(8, [n('C5', 'h.', { f: 5, slurEnd: true })], restBar(3), {
        cue: 'R.H. 5',
        pedal: 'lift-end',
        duet: { rh: [n('B3', 'q'), n('C4', 'h', { slurEnd: true })], lh: restBar(3) },
      }),

      // Phrase 3 (mm. 9–12)
      bar(9, restBar(3), [n('F3', 'q', { slurStart: true }), n('A3', 'q'), n('C4', 'q')], {
        pedal: 'down',
        duet: { rh: [r('h.')], lh: [n('F2', 'q', { slurStart: true }), n('C3', 'h', { slurEnd: true })] },
      }),
      bar(10, [n('E4', 'h.', { slurEnd: true })], restBar(3), {
        pedal: 'lift-end',
        duet: { rh: [n('G3', 'q'), n('A3', 'h', { slurEnd: true })], lh: restBar(3) },
      }),
      bar(11, restBar(3), [n('G3', 'q', { slurStart: true }), n('B3', 'q'), n('D4', 'q')], {
        pedal: 'down',
        duet: { rh: [r('h.')], lh: [n('G2', 'q', { slurStart: true }), n('D3', 'h', { slurEnd: true })] },
      }),
      bar(12, [n(['E4', 'G4'], 'h.', { slurEnd: true })], restBar(3), {
        pedal: 'lift-end',
        duet: { rh: [n('B3', 'q'), n('D4', 'h', { slurEnd: true })], lh: restBar(3) },
      }),

      // Phrase 4 (mm. 13–16)
      bar(13, restBar(3), [n('A3', 'q', { dyn: 'mf', slurStart: true }), n('C4', 'q'), n('E4', 'q')], {
        pedal: 'down',
        duet: { rh: [r('h.')], lh: [n('A2', 'q', { dyn: 'mp', slurStart: true }), n('E3', 'h', { slurEnd: true })] },
      }),
      bar(14, [n('F4', '8'), n('G4', '8'), n('A4', 'q'), n('C5', 'q')], restBar(3), {
        pedal: 'hold',
        duet: { rh: [n('A3', 'q'), n('G3', 'h', { slurEnd: true })], lh: restBar(3) },
      }),
      bar(15, [n('E5', 'h.', { f: 2, shift: true })], restBar(3), {
        cue: 'L.H. ② over',
        pedal: 'hold',
        duet: { rh: [r('h'), n('E4', 'q', { f: 5 })], lh: [n('A2', 'q', { slurStart: true }), n('E3', 'q'), r('q')] },
      }),
      bar(16, [n('C5', 'h.', { f: 5, slurEnd: true })], restBar(3), {
        cue: 'R.H. 5',
        pedal: 'lift-end',
        duet: { rh: [n('B3', 'q'), n('C4', 'h', { slurEnd: true })], lh: restBar(3) },
      }),

      // Phrase 5 Ending (mm. 17–20)
      bar(17, [n('A4', 'h.', { f: 3, dyn: 'mp', slurStart: true })], restBar(3), {
        pedal: 'down',
        duet: { rh: [n('F4', 'h', { slurStart: true }), n('E4', 'q')], lh: [n('F2', 'h.', { dyn: 'p' })] },
      }),
      bar(18, [n(['F4', 'A4'], 'h.', { f: [1, 3], slurEnd: true })], [n(['F3', 'C4'], 'h.', { f: [5, 1] })], {
        pedal: 'hold',
        duet: { rh: [n('D4', 'h.')], lh: [n('G2', 'h.')] },
      }),
      bar(19, [n(['F4', 'A4'], 'h.', { dyn: 'p', tieStart: true })], [n(['F3', 'C4'], 'h.', { tieStart: true })], {
        pedal: 'hold',
        duet: { rh: [n(['E4', 'A4'], 'h.')], lh: [n('A2', 'h.')] },
      }),
      bar(20, [n(['F4', 'A4'], 'h.', { tieEnd: true })], [n(['F3', 'C4'], 'h.', { tieEnd: true })], {
        pedal: 'lift-end',
        duet: { rh: [n(['E4', 'A4'], 'h.')], lh: [n('A2', 'h.')] },
      }),
    ],
  },

  {
    id: 'a1-u7-500-year-old-melody',
    unitId: 7,
    source: 'adult-book-1',
    sourcePage: 84,
    kind: 'repertoire',
    title: '500-Year-Old Melody',
    subtitle: 'Based on a 16th-Century Italian Melody · Treble Space Notes & Dynamics',
    tempoLabel: 'Moderately',
    defaultBpm: 100,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'L.H. 3–1 on A3–C4 (extends to G3 in m. 7) · R.H. 1–5 on F4–C5',
      lhAnchor: { finger: 3, key: 'A3' },
      rhAnchor: { finger: 1, key: 'F4' },
    },
    practiceTip:
      'Keep the L.H. accompaniment light and supportive under the lyrical Renaissance melody, and bring out every dynamic mark (mf, f–p on repeat, mf, f, p).',
    measures: [
      // Part 1 (mm. 1–8)
      bar(1, [r('h'), r('q'), n('F4', 'q', { f: 1 })], [n('A3', 'q', { f: 3, dyn: 'mf', slurStart: true }), n('B3', 'q'), n('C4', 'q'), r('q')], {
        duet: { rh: [r('q'), n('C4', 'q', { f: 1 }), n('D4', 'q'), n('E4', 'q')], lh: [n('A2', 'w', { f: 5, dyn: 'mp' })] },
      }),
      bar(2, [n('G4', 'h'), n('G4', 'h', { slurEnd: true })], [n(['B3', 'D4'], 'h'), n(['B3', 'D4'], 'h')], {
        duet: { rh: [n('E4', 'h', { f: 2 }), n('E4', 'h', { f: 2 })], lh: [n('B2', 'h'), n('G3', 'h')] },
      }),
      bar(3, [n('A4', 'q', { slurStart: true }), n('G4', 'q'), n('A4', 'q', { f: 3 }), n('C5', 'q', { f: 5 })], restBar(4), {
        duet: { rh: [n('F4', 'q', { f: 3, slurStart: true }), n('C4', 'q', { f: 1 }), n('F4', 'q'), n('A4', 'q')], lh: [n('F2', 'q', { f: 5 }), n('C3', 'q', { f: 2 }), n('F3', 'h', { f: 1 })] },
      }),
      bar(4, [n('G4', 'w', { f: 2, slurEnd: true })], [n(['B3', 'D4'], 'w')], {
        duet: { rh: [n('E4', 'w', { slurEnd: true })], lh: [n('G3', 'h', { f: 2 }), n('E3', 'h', { f: 1 })] },
      }),
      bar(5, [n('F4', 'h', { f: 1 }), n('G4', 'q'), n('G4', 'q')], restBar(4), {
        duet: { rh: [n(['A3', 'F4'], 'h', { f: [1, 5] }), n(['A3', 'D4'], 'q'), n(['A3', 'D4'], 'q')], lh: [n('D3', 'w', { f: 5 })] },
      }),
      bar(6, restBar(4), [n('C4', 'h', { f: 1 }), n('C4', 'h')], {
        duet: { rh: [n(['B3', 'D4'], 'h', { f: [2, 4] }), n(['B3', 'C4'], 'h', { f: [1, 3] })], lh: [n('G3', 'w')] },
      }),
      bar(7, restBar(4), [n('A3', 'q', { slurStart: true }), n('G3', 'q'), n('A3', 'q'), n('B3', 'q')], {
        duet: { rh: [n('D4', 'q', { f: 4, slurStart: true }), n('B3', 'q'), n(['G#3', 'D4'], 'q'), n('F4', 'q')], lh: [n('B2', 'h', { f: 5 }), n('E3', 'h')] },
      }),
      bar(8, restBar(4), [n('A3', 'w', { slurEnd: true })], {
        repeatEnd: true,
        cue: 'repeat!',
        duet: { rh: [n('C4', 'w', { slurEnd: true })], lh: [n('A2', 'h', { f: 2 }), n('E3', 'h', { f: 1 })] },
      }),
      // Part 2 (mm. 9–16, repeated f–p)
      bar(9, [r('h'), n('C5', 'h', { f: 5 })], [n('C4', 'h', { f: 3, dyn: 'f' }), r('h')], {
        repeatStart: true,
        cue: 'f–p on repeat',
        duet: { rh: [r('q'), n(['E3', 'G3', 'C4', 'E4'], 'q'), n(['E3', 'G3', 'C4', 'E4'], 'q'), n(['E3', 'G3', 'C4', 'E4'], 'q')], lh: [n(['A1', 'A2'], 'w', { dyn: 'f' })] },
      }),
      bar(10, [n('A4', 'h'), n('A4', 'h')], [n('C4', 'h'), n('C4', 'h')], {
        duet: { rh: [n('F4', 'q', { f: 4, dyn: 'mf', slurStart: true }), n('E4', 'q'), n('D4', 'q'), n('F4', 'q')], lh: [n('D3', 'q', { f: 5, slurStart: true }), n('A3', 'q', { f: 2 }), n('D4', 'h', { f: 1, slurEnd: true })] },
      }),
      bar(11, [n('B4', 'q', { f: 4, slurStart: true }), n('A4', 'q'), n('G4', 'q'), n('F4', 'q')], restBar(4), {
        duet: { rh: [n('E4', 'w', { slurEnd: true })], lh: [n('A2', 'q', { f: 5, slurStart: true }), n('E3', 'q', { f: 2 }), n('C4', 'h', { slurEnd: true })] },
      }),
      bar(12, [n('G4', 'w', { f: 2, slurEnd: true })], restBar(4), {
        duet: { rh: [r('q'), n(['G3', 'B3', 'D4'], 'q'), n(['F3', 'A3'], 'h', { f: [1, 3] })], lh: [n('D3', 'h', { dyn: 'pp' }), n('C4', 'h')] },
      }),
      bar(13, [r('h'), n('C5', 'h', { f: 5 })], [n('C4', 'h', { f: 3 }), r('h')], {
        duet: { rh: [n(['F3', 'A3'], 'h'), n(['F3', 'A3'], 'h')], lh: [n(['D3', 'A3'], 'h', { f: [5, 1] }), n(['D3', 'A3'], 'h')] },
      }),
      bar(14, [n('A4', 'h'), n('A4', 'h')], [n('C4', 'h'), n('C4', 'h')], {
        duet: { rh: [n('F4', 'q', { f: 4, slurStart: true }), n('E4', 'q'), n('D4', 'q'), n('F4', 'q')], lh: [n('D3', 'q', { f: 5, slurStart: true }), n('A3', 'q'), n('D4', 'h', { slurEnd: true })] },
      }),
      bar(15, [n('B4', 'q', { f: 4, slurStart: true }), n('A4', 'q'), n('G4', 'q'), n('F4', 'q')], restBar(4), {
        duet: { rh: [n('E4', 'w', { slurEnd: true })], lh: [n('A2', 'q', { slurStart: true }), n('E3', 'q'), n('C4', 'h', { slurEnd: true })] },
      }),
      bar(16, [n('G4', 'w', { f: 2, slurEnd: true })], restBar(4), {
        repeatEnd: true,
        cue: 'repeat from m. 9',
        duet: { rh: [n('E4', 'w')], lh: [n('C3', 'h'), n('E3', 'h')] },
      }),
      // Part 3 (mm. 17–24)
      bar(17, [n('B4', 'h', { f: 4, dyn: 'mf' }), n('A4', 'q'), n('A4', 'q')], restBar(4), {
        duet: { rh: [n(['G3', 'B3', 'E4'], 'h'), n(['F3', 'A3', 'D4'], 'h')], lh: [n('E3', 'q', { dyn: 'mp', slurStart: true }), n('B3', 'q'), n('E4', 'h', { slurEnd: true })] },
      }),
      bar(18, restBar(4), [n('C4', 'h'), n('C4', 'h')], {
        duet: { rh: [n(['F3', 'A3', 'C4'], 'h'), n(['F3', 'A3', 'C4'], 'h')], lh: [n('F3', 'q', { f: 3, slurStart: true }), n('C4', 'q', { slurEnd: true }), r('h')] },
      }),
      bar(19, [n('F4', 'q', { f: 1, slurStart: true }), n('G4', 'q'), n('A4', 'q'), n('B4', 'q')], restBar(4), {
        duet: { rh: [n(['E3', 'C4'], 'h'), n(['F3', 'A3', 'D4'], 'h')], lh: [n('E3', 'h', { f: 5 }), n('D3', 'h', { f: 2 })] },
      }),
      bar(20, [n('G4', 'h', { f: 2 }), n('F4', 'q', { f: 1, slurEnd: true }), r('q')], [r('h'), r('q'), n('C4', 'q', { f: 1 })], {
        duet: { rh: [n(['E3', 'G#3', 'B3', 'E4'], 'w')], lh: [n('E3', 'h', { f: 1 }), n('E2', 'h')] },
      }),
      bar(21, [n('F4', 'h', { f: 1 }), n('F4', 'h')], restBar(4), {
        duet: { rh: [n(['E3', 'C4'], 'h'), n(['E3', 'C4'], 'h')], lh: [n('A2', 'q', { slurStart: true }), n('E3', 'q'), n('A3', 'h', { slurEnd: true })] },
      }),
      bar(22, restBar(4), [n('C4', 'h'), n('C4', 'q'), n('C4', 'q')], {
        duet: { rh: [n(['F3', 'A3', 'C4'], 'h'), n(['A3', 'D4'], 'h', { f: [1, 3] })], lh: [n('D3', 'q', { f: 2, slurStart: true }), n('A3', 'q', { f: 1, slurEnd: true }), r('h')] },
      }),
      bar(23, restBar(4), [n('B3', 'q', { slurStart: true }), n('A3', 'q'), n('B3', 'q'), n('C4', 'q')], {
        duet: { rh: [n('D4', 'q', { slurStart: true }), n('C4', 'q'), n(['G#3', 'D4'], 'q'), n('E4', 'q')], lh: [n('E3', 'h'), n('E3', 'h')] },
      }),
      bar(24, restBar(4), [n('A3', 'w', { slurEnd: true })], {
        duet: { rh: [n('C4', 'w', { slurEnd: true })], lh: [n('A2', 'h'), n('E3', 'h')] },
      }),
      // Part 4 Finale (mm. 25–32)
      bar(25, [n('G4', 'h', { f: 1, dyn: 'f' }), n('F4', 'q'), n('F4', 'q')], restBar(4), {
        duet: { rh: [n(['A3', 'C4'], 'h', { f: [2, 5] }), n(['A3', 'D4'], 'h', { f: [1, 5] })], lh: [n('A2', 'q', { f: 5, dyn: 'mf', slurStart: true }), n('E3', 'q'), n('A3', 'h', { slurEnd: true })] },
      }),
      bar(26, restBar(4), [n('C4', 'h'), n('C4', 'h')], {
        duet: { rh: [n('D4', 'q', { f: 3 }), n('A3', 'q', { slurStart: true }), n('F4', 'q'), n('C4', 'q')], lh: [n('D3', 'q', { f: 2 }), n('A3', 'h.', { f: 1 })] },
      }),
      bar(27, [n('F4', 'q', { f: 1, slurStart: true }), n('G4', 'q'), n('A4', 'q'), n('B4', 'q')], restBar(4), {
        duet: { rh: [n('E4', 'h'), n(['G3', 'B3', 'D4'], 'h')], lh: [n('C3', 'q', { slurStart: true }), n('G3', 'q'), n('E3', 'h', { slurEnd: true })] },
      }),
      bar(28, [n('G4', 'h', { f: 2 }), n('F4', 'q', { f: 1, slurEnd: true }), r('q')], [r('h'), r('q'), n('C4', 'q')], {
        duet: { rh: [n('A3', 'q', { f: 1, slurStart: true }), n('D4', 'q', { f: 3 }), n('F4', 'q', { f: 5 }), n('C4', 'q', { slurEnd: true })], lh: [n('F2', 'q', { f: 5 }), n('C3', 'q', { f: 2 }), n('G3', 'h')] },
      }),
      bar(29, [n('F4', 'h', { f: 1, dyn: 'p' }), n('F4', 'h')], restBar(4), {
        duet: { rh: [n(['E3', 'C4'], 'h'), n(['E3', 'C4'], 'h')], lh: [n('A2', 'q', { dyn: 'pp', slurStart: true }), n('E3', 'q'), n('A3', 'h', { slurEnd: true })] },
      }),
      bar(30, restBar(4), [n('C4', 'h'), n('C4', 'q'), n('C4', 'q')], {
        duet: { rh: [n('C4', '8', { f: 3, slurStart: true }), n('B3', '8'), n('A3', '8'), n('B3', '8'), n('C4', 'q'), n('E4', 'q', { slurEnd: true })], lh: [n('D3', 'h', { f: 2, slurStart: true }), n('A3', 'h', { slurEnd: true })] },
      }),
      bar(31, restBar(4), [n('B3', 'q', { slurStart: true }), n('A3', 'q'), n('B3', 'q'), n('C4', 'q')], {
        duet: { rh: [n('D4', 'q', { slurStart: true }), n('C4', 'q'), n(['G#3', 'D4'], 'q'), n('E4', 'q')], lh: [n('E3', 'h'), n('E3', 'h')] },
      }),
      bar(32, restBar(4), [n('A3', 'w', { slurEnd: true })], {
        duet: { rh: [n(['A3', 'C4', 'E4', 'A4'], 'w', { slurEnd: true })], lh: [n('A2', 'w')] },
      }),
    ],
  },

  {
    id: 'a1-u7-f-major-chord-warmup',
    unitId: 7,
    source: 'adult-book-1',
    sourcePage: 86,
    kind: 'warmup',
    title: 'F Major Chord Warm-up',
    subtitle: 'Bass F Major Triad (F–A–C)',
    tempoLabel: 'Rather slowly',
    defaultBpm: 80,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'F Major Position · L.H. 5–3–1 on F3–A3–C4 (or R.H. 1–3–5 an octave higher)',
      lhAnchor: { finger: 5, key: 'F3' },
    },
    practiceTip:
      'Build the F chord cleanly from bottom to top in 3rds (F–A–C), then drop L.H. fingers 5–3–1 together so all three notes ring evenly. Repeat with R.H. 1–3–5 one octave higher.',
    measures: [
      bar(1, restBar(4), [n(['F3', 'C4'], 'q', { f: [5, 1], dyn: 'mf' }), n(['F3', 'C4'], 'q'), n('A3', 'h', { f: 3 })]),
      bar(2, restBar(4), [n(['F3', 'C4'], 'q'), n(['F3', 'C4'], 'q'), n('A3', 'h')]),
      bar(3, restBar(4), [n(['F3', 'A3', 'C4'], 'h', { f: [5, 3, 1] }), n(['F3', 'A3', 'C4'], 'h')]),
      bar(4, restBar(4), [n(['F3', 'A3', 'C4'], 'w')]),
    ],
  },

  {
    id: 'a1-u7-reveille',
    unitId: 7,
    source: 'adult-book-1',
    sourcePage: 86,
    kind: 'repertoire',
    title: 'Reveille',
    subtitle: 'U.S. Army Bugle Call · F Major Chord & Treble F–A–C',
    tempoLabel: 'Briskly',
    defaultBpm: 116,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'F Position · L.H. 5–3–1 on F3–A3–C4 · R.H. 1–3–5 on F4–A4–C5',
      lhAnchor: { finger: 1, key: 'C4' },
      rhAnchor: { finger: 1, key: 'F4' },
    },
    practiceTip:
      'Snap the eighth-note bugle triplets cleanly off each upbeat C4, and hold the tied F major triads solidly in mm. 10–11 and 14–15.',
    measures: [
      bar(1, [r('q')], [n('C4', 'q', { f: 1, dyn: 'mf', slurStart: true })], {
        pickup: true,
        duet: { rh: [r('q')], lh: [r('q')] },
      }),
      bar(2, [n('F4', 'q', { f: 1 }), n('A4', '8', { f: 3 }), n('F4', '8', { f: 1 }), r('q'), n('A4', 'q', { f: 3, slurStart: true })], [r('h'), n('C4', 'q', { slurEnd: true }), r('q')], {
        duet: { rh: [n(['F3', 'A3'], 'q', { f: [1, 3], art: 'accent', dyn: 'mf' }), r('q'), r('h')], lh: [n('F3', 'q', { f: 2, art: 'accent' }), r('q'), r('h')] },
      }),
      bar(3, [n('F4', 'q'), n('A4', '8'), n('F4', '8'), r('q'), n('A4', 'q', { f: 3, slurStart: true })], [r('h'), n('C4', 'q', { slurEnd: true }), r('q')], {
        duet: { rh: [n(['F3', 'A3'], 'q', { art: 'accent' }), r('q'), r('h')], lh: [n('F3', 'q', { art: 'accent' }), r('q'), r('h')] },
      }),
      bar(4, [n('F4', 'q'), n('A4', '8'), n('F4', '8'), r('q'), n('F4', 'q')], [r('h'), n('C4', 'q', { slurEnd: true }), r('q')], {
        duet: { rh: [n(['F3', 'A3'], 'q', { art: 'staccato' }), r('q'), n(['F3', 'C4'], 'q', { art: 'staccato' }), r('q')], lh: [n('F3', 'q', { art: 'staccato' }), r('q'), n('C3', 'q', { art: 'staccato' }), r('q')] },
      }),
      bar(5, [n('A4', 'h'), n('F4', 'q'), r('q')], [r('h'), r('q'), n('C4', 'q', { slurStart: true })], {
        duet: { rh: [n(['F3', 'A3', 'C4'], 'h.'), r('q')], lh: [n('F3', 'h.'), r('q')] },
      }),
      bar(6, [n('F4', 'q'), n('A4', '8'), n('F4', '8'), r('q'), n('A4', 'q', { slurStart: true })], [r('h'), n('C4', 'q', { slurEnd: true }), r('q')], {
        duet: { rh: [n(['F3', 'A3'], 'q', { art: 'accent' }), r('q'), r('h')], lh: [n('F3', 'q', { art: 'accent' }), r('q'), r('h')] },
      }),
      bar(7, [n('F4', 'q'), n('A4', '8'), n('F4', '8'), r('q'), n('A4', 'q', { slurStart: true })], [r('h'), n('C4', 'q', { slurEnd: true }), r('q')], {
        duet: { rh: [n(['F3', 'A3'], 'q', { art: 'accent' }), r('q'), r('h')], lh: [n('F3', 'q', { art: 'accent' }), r('q'), r('h')] },
      }),
      bar(8, [n('F4', 'q'), n('A4', '8'), n('F4', '8'), r('h')], [r('h'), n('C4', 'q'), n('C4', 'q')], {
        duet: { rh: [n(['F3', 'A3'], 'q', { art: 'staccato' }), r('q'), n(['F3', 'C4'], 'q', { art: 'staccato' }), r('q')], lh: [n('F3', 'q', { art: 'staccato' }), r('q'), n('C3', 'q', { art: 'staccato' }), r('q')] },
      }),
      bar(9, [n('F4', 'h.', { slurEnd: true }), n('A4', 'q', { dyn: 'f' })], restBar(4), {
        duet: { rh: [n(['F3', 'A3', 'C4'], 'h.'), r('q')], lh: [n('F3', 'h.'), r('q')] },
      }),
      bar(10, [n('A4', 'q'), n('A4', 'q'), n('A4', 'q'), n('A4', 'q')], [n(['F3', 'A3', 'C4'], 'w', { tieStart: true })], {
        duet: { rh: [n('A3', 'q', { f: 3, art: 'staccato', dyn: 'f' }), n('A3', 'q', { art: 'staccato' }), n('A3', 'q', { art: 'staccato' }), n('A3', 'q', { art: 'staccato' })], lh: [n('F3', 'q', { f: 2, art: 'staccato' }), n('E3', 'q', { art: 'staccato' }), n('D3', 'q', { art: 'staccato' }), n('C3', 'q', { art: 'staccato' })] },
      }),
      bar(11, [n('C5', 'h', { slurStart: true }), n('A4', 'q', { slurEnd: true }), n('F4', 'q', { slurStart: true })], [n(['F3', 'A3', 'C4'], 'w', { tieEnd: true })], {
        duet: { rh: [n('C4', 'h', { f: 5, slurStart: true }), n('A3', 'q', { f: 3 }), n('F3', 'q', { f: 1, slurEnd: true })], lh: [n('F3', 'q', { art: 'staccato' }), n('E3', 'q', { art: 'staccato' }), n('D3', 'q', { art: 'staccato' }), n('C3', 'q', { art: 'staccato' })] },
      }),
      bar(12, [n('A4', 'q'), n('F4', 'q'), n('A4', 'q'), n('F4', 'q')], [n('C4', 'w', { tieStart: true })]),
      bar(13, [n('A4', 'h'), n('F4', 'q', { slurEnd: true }), n('A4', 'q')], [n('C4', 'h.', { tieEnd: true }), r('q')]),
      bar(14, [n('A4', 'q'), n('A4', 'q'), n('A4', 'q'), n('A4', 'q')], [n(['F3', 'A3', 'C4'], 'w', { tieStart: true })]),
      bar(15, [n('C5', 'h', { slurStart: true }), n('A4', 'q'), n('F4', 'q')], [n(['F3', 'A3', 'C4'], 'w', { tieEnd: true })]),
      bar(16, restBar(4), [n('C4', 'q'), n('C4', 'q'), n('C4', 'q'), n('C4', 'q')]),
      bar(17, [n('F4', 'h.', { slurEnd: true })], [r('h'), r('q')], { incompleteEnd: true }),
    ],
  },

  // --- Woven Level 1 Extra Repertoire ---
  {
    id: 'l1-u7-skipping-in-space',
    unitId: 7,
    source: 'level-1',
    sourcePage: 14,
    kind: 'repertoire',
    title: 'Skipping in Space',
    subtitle: 'Level 1 Extra Repertoire · F–A–C–E Space Notes & L.H. Crossover',
    tempoLabel: 'Steady',
    defaultBpm: 96,
    timeSignature: [3, 4],
    keySignature: 'C',
    handPosition: {
      label: 'F–A–C–E Space Notes · R.H. 1–3–5 on F4–A4–C5 (L.H. ② crosses over to E5 in m. 8)',
      rhAnchor: { finger: 1, key: 'F4' },
    },
    practiceTip:
      'Hold the right foot pedal down through the entire piece so the ascending F–A–C–E skips shimmer like floating stars, and cross L.H. finger 2 smoothly over R.H. onto E5 in m. 8.',
    measures: [
      bar(1, [n('F4', 'h.', { f: 1, dyn: 'mf' })], restBar(3), { pedal: 'down' }),
      bar(2, [n('A4', 'h.')], restBar(3), { pedal: 'hold' }),
      bar(3, [n('C5', 'h.')], restBar(3), { pedal: 'hold' }),
      bar(4, [n('A4', 'h.')], restBar(3), { pedal: 'hold' }),
      bar(5, [n('F4', 'q'), n('A4', 'q'), n('C5', 'q')], restBar(3), { pedal: 'hold' }),
      bar(6, [n('F4', 'q'), n('A4', 'q'), n('C5', 'q')], restBar(3), { pedal: 'hold' }),
      bar(7, [n('F4', 'q'), n('A4', 'q'), n('C5', 'q')], restBar(3), { pedal: 'hold' }),
      bar(8, [n('E5', 'h.', { f: 2, shift: true })], restBar(3), { cue: 'L.H. 2 crosses over to E', pedal: 'lift-end' }),
    ],
  },
];
