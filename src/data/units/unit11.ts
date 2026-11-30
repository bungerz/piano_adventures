import { bar, n, r, restBar } from '../helpers';
import type { CourseUnit, Piece } from '../schema';

export const UNIT_11: CourseUnit = {
  id: 11,
  title: 'Intervals: 4ths, 5ths, 6ths',
  subtitle:
    'Recognizing and playing harmonic & melodic 4ths, 5ths, and 6ths across the grand staff, D & G major pentascales, plus classic & folk repertoire.',
  ready: true,
  concepts: [
    {
      title: 'The Interval of a 4th (Line-to-Space)',
      summary:
        'A 4th spans 4 letter names and always moves line-to-space or space-to-line (like C up to F, or D up to G). Hear its bright, fanfare-like leap in Promenade and Chinese Kites.',
      tryKeys: ['C4', 'F4', 'D4', 'G4'],
      tryLabel: 'Play melodic & harmonic 4ths (C–F, D–G)',
    },
    {
      title: 'The Interval of a 5th (Line-to-Line / Space-to-Space)',
      summary:
        'A 5th spans 5 letter names from line-to-line or space-to-space (like D up to A, or G up to D). Feel the open, resonant ring of 5ths under pedal in New Age Sounds and The Lion Sleeps Tonight.',
      tryKeys: ['D3', 'A3', 'D4', 'A4'],
      tryLabel: 'Listen to open 5ths (D–A)',
    },
    {
      title: 'The Interval of a 6th (Line-to-Space)',
      summary:
        'A 6th spans 6 letter names (line-to-space or space-to-line, such as G4 up to E5, or C3 up to A3). Shift smoothly between 5ths and 6ths with thumb or pinky extensions.',
      tryKeys: ['G4', 'E5', 'G4', 'D5'],
      tryLabel: 'Compare a 5th (G–D) and a 6th (G–E)',
    },
  ],
};

export const UNIT_11_PIECES: Piece[] = [
  // 1. Promenade (from Pictures at an Exhibition) — p. 117
  {
    id: 'a1-u11-promenade',
    unitId: 11,
    source: 'adult-book-1',
    sourcePage: 117,
    kind: 'repertoire',
    title: 'Promenade',
    subtitle: 'Modest Mussorgsky (Pictures at an Exhibition) · Focus on 4ths',
    tempoLabel: 'Slow march',
    defaultBpm: 76,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'L.H. 2 on G3 · R.H. 1 on C4 (4th intervals across & within staves)',
      lhAnchor: { finger: 2, key: 'G3' },
      rhAnchor: { finger: 1, key: 'C4' },
    },
    practiceTip:
      'Keep the slow march dignified and steady; listen for the bold 4ths linking L.H. F3–C4 and R.H. D4–G4.',
    measures: [
      bar(
        1,
        [r('h'), n('C4', 'q', { f: 1 }), n('D4', '8', { slurStart: true }), n('G4', '8')],
        [n('G3', 'q', { f: 2, dyn: 'f' }), n('F3', 'q'), r('h')],
        {
          duet: {
            rh: [r('h'), r('q'), n('D3', '8'), n('G3', '8')],
            lh: [n('G2', 'q', { f: 3 }), n('F2', 'q'), n('C3', 'q', { f: 1 }), r('q')],
          },
        }
      ),
      bar(
        2,
        [n('E4', 'q', { f: 3, slurEnd: true }), n('D4', '8', { slurStart: true }), n('G4', '8'), n('E4', 'q', { slurEnd: true }), n('C4', 'q')],
        restBar(4),
        {
          duet: {
            rh: [n('E3', 'q'), n('D3', '8'), n('G3', '8'), n('E3', 'q'), n('C3', 'q')],
            lh: [r('w')],
          },
        }
      ),
      bar(
        3,
        [n('D4', 'q'), r('q'), r('h')],
        [r('q'), n('A3', 'q'), n('G3', 'h')],
        {
          duet: {
            rh: [n('D3', 'q'), r('q'), r('h')],
            lh: [r('q'), n('A2', 'q', { f: 3 }), n('G2', 'h')],
          },
        }
      ),
      bar(
        4,
        [r('h'), n('C4', 'q', { f: 1 }), n('D4', '8', { slurStart: true }), n('G4', '8')],
        [n('G3', 'q'), n('F3', 'q'), r('h')],
        {
          duet: {
            rh: [n(['G3', 'B3', 'D4'], 'q', { f: [1, 2, 4] }), n(['G3', 'B3', 'D4'], 'q'), n('D3', 'q'), n('E3', '8', { f: 5 }), n('D3', '8', { f: 4 })],
            lh: [n(['G2', 'B2'], 'q'), n(['G2', 'B2'], 'q'), n('C3', 'q'), n('B2', 'q')],
          },
        }
      ),
      bar(
        5,
        [n('E4', 'q', { slurEnd: true }), n('D4', '8', { slurStart: true }), n('G4', '8'), n('E4', 'q', { slurEnd: true }), n('C4', 'q')],
        restBar(4),
        {
          duet: {
            rh: [n(['G3', 'C4'], 'q'), n('D3', '8'), n('G3', '8'), n(['G3', 'C4'], 'q'), n(['G3', 'C4'], 'q')],
            lh: [n('C3', 'q'), n('B2', 'q'), n('C3', 'q'), n(['A2', 'E3'], 'q')],
          },
        }
      ),
      bar(
        6,
        [n('F4', 'q'), n('D4', 'q', { f: 2 }), n('C4', 'h', { f: 1 })],
        [r('q'), n('E3', 'q', { f: 4 }), n('D3', 'h', { f: 5 })],
        {
          cue: 'rit.',
          duet: {
            rh: [n('F3', 'q'), n(['G3', 'B3'], 'q'), n(['G3', 'C4'], 'h')],
            lh: [n('D3', 'q'), n(['G2', 'B2'], 'q'), n('C3', 'h')],
          },
        }
      ),
    ],
  },

  // 2. Chinese Kites — p. 118
  {
    id: 'a1-u11-chinese-kites',
    unitId: 11,
    source: 'adult-book-1',
    sourcePage: 118,
    kind: 'repertoire',
    title: 'Chinese Kites',
    subtitle: '4ths & 5ths in G Pentascale (with Damper Pedal)',
    tempoLabel: 'Moderato',
    defaultBpm: 96,
    timeSignature: [3, 4],
    keySignature: 'C',
    handPosition: {
      label: 'G Pentascale · L.H. 4–1 on A3–D4 · R.H. 1–5 on G4–D5',
      lhAnchor: { finger: 4, key: 'A3' },
      rhAnchor: { finger: 2, key: 'A4' },
    },
    practiceTip:
      'Hold the damper pedal down throughout so the accented open 4ths (A–D) and 5ths (G–D) float like kites in the wind.',
    measures: [
      bar(1, [n(['A4', 'D5'], 'h.', { f: [2, 5], art: 'accent', dyn: 'f' })], restBar(3), { pedal: 'down' }),
      bar(2, [n(['G4', 'D5'], 'h.', { f: [1, 4], art: 'accent' })], restBar(3), { pedal: 'hold' }),
      bar(3, [n(['A4', 'D5'], 'q', { art: 'accent' }), n(['A4', 'D5'], 'q'), n(['A4', 'D5'], 'q')], restBar(3), { pedal: 'hold' }),
      bar(4, [n(['G4', 'D5'], 'h.', { art: 'accent' })], restBar(3), { pedal: 'hold' }),
      bar(5, [n('D5', 'q', { f: 5, dyn: 'mf', slurStart: true }), n('B4', 'q'), n('A4', 'q')], [n(['G3', 'D4'], 'h.', { f: [4, 1], tieStart: true })], { pedal: 'hold' }),
      bar(6, [n('G4', 'q'), n('A4', 'q'), n('B4', 'q')], [n(['G3', 'D4'], 'h.', { tieEnd: true, tieStart: true })], { pedal: 'hold' }),
      bar(7, [n('A4', 'h'), n('B4', 'q')], [n(['G3', 'D4'], 'h.', { tieEnd: true, tieStart: true })], { pedal: 'hold' }),
      bar(8, [n('A4', 'h', { slurEnd: true }), r('q')], [n(['G3', 'D4'], 'h', { tieEnd: true }), r('q')], { pedal: 'hold' }),
      bar(9, restBar(3), [n(['A3', 'D4'], 'h.', { f: [4, 1], art: 'accent', dyn: 'f' })], { pedal: 'hold' }),
      bar(10, restBar(3), [n(['G3', 'D4'], 'h.', { f: [5, 2], art: 'accent' })], { pedal: 'hold' }),
      bar(11, restBar(3), [n(['A3', 'D4'], 'q', { art: 'accent' }), n(['A3', 'D4'], 'q'), n(['A3', 'D4'], 'q')], { pedal: 'hold' }),
      bar(12, restBar(3), [n(['G3', 'D4'], 'h.', { art: 'accent' })], { pedal: 'hold' }),
      bar(13, [n('D5', 'q', { dyn: 'mf', slurStart: true }), n('B4', 'q'), n('A4', 'q')], [n(['G3', 'D4'], 'h.', { tieStart: true })], { pedal: 'hold' }),
      bar(14, [n('G4', 'q'), n('A4', 'q'), n('D5', 'q')], [n(['G3', 'D4'], 'h.', { tieEnd: true, tieStart: true })], { pedal: 'hold' }),
      bar(15, [n('A4', 'h'), n('G4', 'q')], [n(['G3', 'D4'], 'h.', { tieEnd: true, tieStart: true })], { pedal: 'hold' }),
      bar(16, [n('B4', 'h.', { slurEnd: true })], [n(['G3', 'D4'], 'h.', { tieEnd: true })], { pedal: 'hold' }),
      bar(17, restBar(3), [n(['A3', 'D4'], 'h.', { dyn: 'f' })], { cue: 'rit.', pedal: 'hold' }),
      bar(18, [n(['A4', 'D5'], 'h.', { f: [2, 5], dyn: 'mp' })], restBar(3), { pedal: 'hold' }),
      bar(19, [n(['A5', 'D6'], 'h.', { f: [2, 5], shift: true, dyn: 'p', tieStart: true })], restBar(3), { cue: '8va', pedal: 'hold' }),
      bar(20, [n(['A5', 'D6'], 'h.', { tieEnd: true })], restBar(3), { cue: '8va', pedal: 'lift-end' }),
    ],
  },

  // 3. Danny Boy — p. 119
  {
    id: 'a1-u11-danny-boy',
    unitId: 11,
    source: 'adult-book-1',
    sourcePage: 119,
    kind: 'repertoire',
    title: 'Danny Boy',
    subtitle: 'Irish Melody · Expressive 4ths & Tied Harmonies',
    tempoLabel: 'Andante',
    defaultBpm: 72,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'L.H. 4–1 on F3–C4 · R.H. 1–5 on C4–G4 (finger 4 on F4 at end)',
      lhAnchor: { finger: 2, key: 'B3' },
      rhAnchor: { finger: 1, key: 'C4' },
    },
    practiceTip:
      'Shape each four-bar lyrical phrase like a singer breathing; at the ending (m. 15–16), keep R.H. F4 tied with finger 4 while 1 and 2 glide up from D to E.',
    measures: [
      // Pickup bar (3 beats) + mm. 2–17 (matching boxed Faber bars 4, 8, 12)
      bar(
        1,
        [r('q'), r('q'), n('C4', 'q', { f: 1, lyric: 'ny' })],
        [n('B3', 'q', { f: 2, dyn: 'mp', lyric: 'Oh,', slurStart: true }), n('C4', 'q', { lyric: 'Dan-', slurEnd: true }), r('q')],
        { pickup: true }
      ),
      bar(
        2,
        [n('D4', 'h.', { lyric: 'Boy,', slurStart: true }), n('C4', 'q', { lyric: 'the' })],
        [n(['F3', 'B3'], 'w', { f: [4, 1], tieStart: true })]
      ),
      bar(
        3,
        [n('D4', 'q', { f: 2, lyric: 'pipes,' }), n('G4', 'q', { f: 5, lyric: 'the' }), n('E4', 'q', { lyric: 'pipes' }), n('D4', 'q', { lyric: 'are' })],
        [n(['F3', 'B3'], 'w', { tieEnd: true })]
      ),
      bar(
        4,
        [n('C4', 'q', { lyric: 'call-', slurEnd: true }), r('q'), r('h')],
        [r('q'), n('C4', 'q', { f: 1, lyric: '-' }), n(['E3', 'G3'], 'h', { f: [5, 3], lyric: 'ing' })]
      ),
      bar(
        5,
        [r('h'), n('E4', 'q', { f: 2, lyric: 'glen', slurStart: true }), n('F4', 'q', { lyric: 'to' })],
        [r('q'), n('C4', 'q', { dyn: 'mf', lyric: 'from' }), r('h')]
      ),
      bar(
        6,
        [n('G4', 'h.', { lyric: 'glen,' }), n('A4', 'q', { lyric: 'and' })],
        restBar(4)
      ),
      bar(
        7,
        [n('G4', 'q', { lyric: 'down' }), n('E4', 'q', { lyric: 'the' }), r('q'), n('E4', 'q', { lyric: 'tain-' })],
        [r('h'), n('C4', 'q', { lyric: 'moun-' }), r('q')]
      ),
      bar(
        8,
        [n('D4', 'w', { f: 1, lyric: 'side.', slurEnd: true })],
        [n('B3', 'h', { f: 2 }), n('G3', 'h')]
      ),
      bar(
        9,
        [r('h'), r('q'), n('C4', 'q', { f: 1, lyric: "mer's" })],
        [n('B3', 'q', { dyn: 'mp', lyric: 'The' }), n('C4', 'q', { f: 2, lyric: 'sum-' }), n('D4', 'q'), r('q')]
      ),
      bar(
        10,
        [n('D4', 'h.', { lyric: 'gone,', slurStart: true }), n('C4', 'q', { lyric: 'and' })],
        [n(['F3', 'B3'], 'w', { tieStart: true })]
      ),
      bar(
        11,
        [n('D4', 'q', { lyric: 'all' }), n('G4', 'q', { lyric: 'the' }), n('E4', 'q', { lyric: 'ros-' }), n('D4', 'q', { lyric: 'es' })],
        [n(['F3', 'B3'], 'w', { tieEnd: true })]
      ),
      bar(
        12,
        [n('C4', 'q', { lyric: 'fall-', slurEnd: true }), r('q'), r('h')],
        [r('q'), n('C4', 'q', { lyric: '-' }), n(['E3', 'G3'], 'h', { lyric: 'ing.' })]
      ),
      bar(
        13,
        [r('h'), r('q'), n('C4', 'q', { lyric: 'ny' })],
        [r('q'), n('B3', 'q', { dyn: 'mf', lyric: 'Oh,' }), n('C4', 'q', { lyric: 'Dan-' }), r('q')]
      ),
      bar(
        14,
        [n('D4', 'q', { f: 2, lyric: 'Boy,', slurStart: true }), n('G4', 'q', { f: 5, lyric: 'oh,' }), n('E4', 'q', { lyric: 'Dan-' }), n('D4', 'q', { lyric: 'ny' })],
        [n(['F3', 'B3'], 'w', { f: [4, 1] })]
      ),
      bar(
        15,
        [n('C4', 'q', { lyric: 'Boy,', slurEnd: true }), r('q'), r('h')],
        [r('q'), n('C4', 'q', { lyric: 'I' }), n('A3', 'q', { lyric: 'love' }), n('B3', 'q', { lyric: 'you' })],
        { cue: 'rit.' }
      ),
      bar(
        16,
        [r('h'), n(['D4', 'F4'], 'h', { f: [1, 4], dyn: 'p', tieStart: true })],
        [n('C4', 'w', { lyric: 'so.', tieStart: true })]
      ),
      bar(
        17,
        [n(['E4', 'F4'], 'w', { f: [2, 4], tieEnd: true, art: 'fermata' })],
        [n('C4', 'w', { tieEnd: true, art: 'fermata' })]
      ),
    ],
  },

  // 4. New Age Sounds — p. 120
  {
    id: 'a1-u11-new-age-sounds',
    unitId: 11,
    source: 'adult-book-1',
    sourcePage: 120,
    kind: 'repertoire',
    title: 'New Age Sounds',
    subtitle: 'Focus on 5ths · D Minor Pentascale & Pedal Sweep',
    tempoLabel: 'Andante',
    defaultBpm: 76,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'D Minor Pentascale · L.H. 5–1 on D3–A3 · R.H. 1–5 on D4–A4 (with F#4/G#4)',
      lhAnchor: { finger: 1, key: 'A3' },
      rhAnchor: { finger: 5, key: 'A4' },
    },
    practiceTip:
      'Hold the damper pedal down across the entire piece so the falling 5ths, 4ths, and 3rds blend into a rich shimmering tapestry; echo p on each repeat.',
    measures: [
      bar(1, [n('A4', 'q', { f: 5, dyn: 'mf', slurStart: true }), n('D4', 'q', { slurEnd: true }), r('h')], [r('h'), n('A3', 'h', { f: 1 })], { repeatStart: true, cue: 'p on repeat', pedal: 'down' }),
      bar(2, [n('G4', 'q', { f: 4, slurStart: true }), n('D4', 'q', { slurEnd: true }), r('h')], [r('h'), n('A3', 'h')], { pedal: 'hold' }),
      bar(3, [n('F#4', 'q', { f: 3, slurStart: true }), n('D4', 'q', { slurEnd: true }), r('h')], [r('h'), n('A3', 'h')], { pedal: 'hold' }),
      bar(4, [n('E4', 'w', { f: 2 })], restBar(4), { repeatEnd: true, pedal: 'hold' }),
      bar(5, [n('D4', 'q', { f: 1, dyn: 'f' }), r('q'), r('h')], [r('q'), n('A3', 'q', { f: 1, slurStart: true }), n('D3', 'h', { slurEnd: true })], { repeatStart: true, cue: 'p on repeat', pedal: 'hold' }),
      bar(6, [n('D4', 'q'), r('q'), r('h')], [r('q'), n('A3', 'q', { slurStart: true }), n('E3', 'h', { f: 4, slurEnd: true })], { pedal: 'hold' }),
      bar(7, [n('D4', 'q'), r('q'), r('h')], [r('q'), n('A3', 'q', { slurStart: true }), n('F#3', 'h', { slurEnd: true })], { pedal: 'hold' }),
      bar(8, [n(['E4', 'G#4'], 'w', { f: [1, 3] })], restBar(4), { repeatEnd: true, pedal: 'hold' }),
      bar(9, [n('A4', 'q', { f: 5, dyn: 'mf', slurStart: true }), n('D4', 'q', { slurEnd: true }), r('h')], [r('h'), n('G3', 'h', { f: 5 })], { pedal: 'hold' }),
      bar(10, [n('G4', 'q', { f: 4, slurStart: true }), n('D4', 'q', { slurEnd: true }), r('h')], [r('h'), n('G3', 'h')], { pedal: 'hold' }),
      bar(11, [n('F#4', 'q', { f: 3, slurStart: true }), n('D4', 'q', { slurEnd: true }), r('h')], [r('h'), n('G3', 'h')], { pedal: 'hold' }),
      bar(12, [n('E4', 'h', { slurStart: true }), n('E4', 'h', { slurEnd: true })], restBar(4), { pedal: 'hold' }),
      bar(13, [n(['D4', 'A4'], 'w', { dyn: 'p' })], [n(['D3', 'A3'], 'w')], { pedal: 'lift-end' }),
    ],
  },

  // 5. Aria (from The Marriage of Figaro) — p. 121
  {
    id: 'a1-u11-aria-figaro',
    unitId: 11,
    source: 'adult-book-1',
    sourcePage: 121,
    kind: 'repertoire',
    title: 'Aria (from The Marriage of Figaro)',
    subtitle: 'Wolfgang Amadeus Mozart · D Major Pentascale & Pedal Sweeps',
    tempoLabel: 'Moderato',
    defaultBpm: 96,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'D Pentascale · L.H. 5–1 on D3–A3 · R.H. 1–5 on D4–A4 (with F#4)',
      lhAnchor: { finger: 5, key: 'D3' },
      rhAnchor: { finger: 5, key: 'A4' },
    },
    practiceTip:
      'Keep the repeated eighth-note turn crisp; in mm. 5, 6, 9, and 11, pass the rising D-major arpeggio smoothly from L.H. to R.H.',
    measures: [
      // Pickup + mm. 2–13 (matching Faber boxed bars 4, 7, 10)
      bar(1, [n('A4', '8', { f: 5, dyn: 'mp' }), n('A4', '8')], [r('q')], { pickup: true }),
      bar(2, [n('F#4', 'q', { f: 3 }), n('A4', '8'), n('A4', '8'), n('E4', 'q'), n('A4', '8'), n('A4', '8')], [n('D3', 'w', { f: 5 })]),
      bar(3, [n('G4', 'q', { f: 4, slurStart: true }), n('E4', 'q', { slurEnd: true }), r('q'), n('A4', '8'), n('A4', '8')], [n('A3', 'w', { f: 1 })]),
      bar(4, [n('E4', 'q'), n('A4', '8'), n('A4', '8'), n('E4', 'q'), n('A4', '8'), n('A4', '8')], [n('G3', 'w')]),
      bar(5, [n('F#4', 'q', { f: 3, slurStart: true }), n('D4', 'q', { slurEnd: true }), r('h')], [n('D3', 'h.', { f: 5 }), n('D3', '8', { slurStart: true }), n('F#3', '8')]),
      bar(6, [r('h'), n('D4', 'q', { f: 1 }), r('8'), n('D4', '8', { f: 1 })], [n('A3', 'q', { slurEnd: true }), n('F#3', '8', { f: 3, slurStart: true }), n('A3', '8'), r('q'), n('A3', '8', { f: 1 }), r('8')], { pedal: 'down' }),
      bar(7, [n('F#4', 'q', { dyn: 'f', slurStart: true }), n('D4', 'h', { slurEnd: true }), r('8'), n('D4', '8')], [r('h'), r('q'), n('A3', '8', { dyn: 'p' }), r('8')], { pedal: 'lift' }),
      bar(8, [r('w')], [n('A3', 'q', { f: 1 }), n('F#3', '8', { f: 3, slurStart: true }), n('A3', '8'), n('A3', 'q', { slurEnd: true }), n('E3', '8', { f: 4, slurStart: true }), n('A3', '8')]),
      bar(9, [r('q'), n(['D4', 'F#4'], 'q', { art: 'staccato' }), n(['D4', 'F#4'], 'q', { art: 'staccato' }), r('q')], [n('F#3', 'h.', { f: 3, slurEnd: true }), n('D3', '8', { slurStart: true }), n('F#3', '8')]),
      bar(10, [r('h'), n('D4', 'q'), r('8'), n('D4', '8', { f: 1 })], [n('A3', 'q', { slurEnd: true }), n('F#3', '8', { slurStart: true }), n('A3', '8'), r('q'), n('A3', '8', { f: 1 }), r('8')], { pedal: 'down' }),
      bar(11, [n('F#4', 'q', { dyn: 'f', slurStart: true }), n('D4', 'h', { slurEnd: true }), r('8'), n('D4', '8')], [r('h'), r('q'), n('A3', '8'), r('8')], { pedal: 'lift' }),
      bar(12, [r('w')], [n('A3', 'q'), n('F#3', '8', { f: 3, slurStart: true }), n('A3', '8'), n('A3', 'q', { slurEnd: true }), n('E3', '8', { f: 4, slurStart: true }), n('A3', '8')]),
      bar(13, [r('q'), n('D4', 'q', { art: 'accent' }), n('D4', 'q', { art: 'accent' })], [n('D3', 'q', { f: 5, slurEnd: true }), n(['D3', 'F#3', 'A3'], 'q', { art: 'accent' }), n(['D3', 'F#3', 'A3'], 'q', { art: 'accent' })], { incompleteEnd: true }),
    ],
  },

  // 6. Sixth Sense — p. 122
  {
    id: 'a1-u11-sixth-sense',
    unitId: 11,
    source: 'adult-book-1',
    sourcePage: 122,
    kind: 'warmup',
    title: 'Sixth Sense',
    subtitle: 'Exploring 5ths & 6ths in Treble and Bass',
    tempoLabel: 'Steady',
    defaultBpm: 92,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'L.H. 5–1 on G2–D3 (6ths F2–D3, G2–E3) · R.H. 1–5 on G4–D5 (6ths F4–D5, G4–E5)',
      lhAnchor: { finger: 5, key: 'G2' },
      rhAnchor: { finger: 1, key: 'G4' },
    },
    practiceTip:
      'Keep your 5th finger anchored on top in R.H. while your thumb reaches down a step for the 6th (G4 to F4), then mirror the stretch in L.H. (G2–D3)!',
    measures: [
      bar(1, [n(['G4', 'D5'], 'h', { f: [1, 5], dyn: 'mf' }), n(['F4', 'D5'], 'h', { f: [1, 5], shift: true })], restBar(4)),
      bar(2, [n(['G4', 'D5'], 'h'), n(['G4', 'E5'], 'h', { f: [1, 5], shift: true })], restBar(4)),
      bar(3, [n(['G4', 'D5'], 'h'), r('h')], [n(['G2', 'D3'], 'h', { f: [5, 1] }), n(['F2', 'D3'], 'h', { f: [5, 1], shift: true })]),
      bar(4, restBar(4), [n(['G2', 'D3'], 'h'), n(['G2', 'E3'], 'h', { f: [5, 1], shift: true })]),
      bar(5, restBar(4), [n(['G2', 'C3'], 'w')]),
    ],
  },

  // 7. The Lion Sleeps Tonight — p. 123
  {
    id: 'a1-u11-lion-sleeps',
    unitId: 11,
    source: 'adult-book-1',
    sourcePage: 123,
    kind: 'repertoire',
    title: 'The Lion Sleeps Tonight',
    subtitle: 'Weiss, Peretti, Creatore & Linda · D Pentascale & 5th/6th Bass',
    tempoLabel: 'Flowing gently',
    defaultBpm: 96,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'D Pentascale · L.H. 5–3–1 on D3–F#3–A3 (reach to B3) · R.H. 1–5 on D4–A4',
      lhAnchor: { finger: 5, key: 'D3' },
      rhAnchor: { finger: 1, key: 'D4' },
    },
    practiceTip:
      'Count "1–2, 3, 4 | 1, 2, 3–4" cleanly over the tied syncopations while L.H. glides smoothly from D triad (D–F#–A) to a 6th (D–B) and back to 5th (D–A).',
    measures: [
      bar(1, [n('D4', 'h', { f: 1, lyric: 'In', dyn: 'mf' }), n('E4', 'q', { lyric: 'the' }), n('F#4', 'q', { lyric: 'jun-', tieStart: true })], [n(['D3', 'F#3', 'A3'], 'w', { f: [5, 3, 1], tieStart: true })], {
        duet: { rh: [n('D3', 'h', { f: 2 }), n('F#3', 'q'), n('G3', 'q', { tieStart: true })], lh: [n('D2', 'w', { f: 5, dyn: 'mp', tieStart: true })] },
      }),
      bar(2, [n('F#4', 'q', { tieEnd: true }), n('E4', 'q', { lyric: 'gle,' }), n('F#4', 'h', { lyric: 'the' })], [n(['D3', 'F#3', 'A3'], 'w', { tieEnd: true })], {
        duet: { rh: [n('G3', 'q', { tieEnd: true }), n('F#3', 'q'), n('G3', 'h')], lh: [n('D2', 'w', { tieEnd: true })] },
      }),
      bar(3, [n('G4', 'h', { f: 4, lyric: 'might-' }), n('F#4', 'q', { lyric: 'y' }), n('E4', 'q', { lyric: 'jun-', tieStart: true })], [n(['D3', 'B3'], 'w', { f: [5, 1], shift: true, tieStart: true })], {
        duet: { rh: [n('A3', 'h'), n('G3', 'q'), n('F#3', 'q', { tieStart: true })], lh: [n('G2', 'w', { tieStart: true })] },
      }),
      bar(4, [n('E4', 'q', { tieEnd: true }), n('D4', 'q', { lyric: 'gle,' }), n('E4', 'h', { lyric: 'the' })], [n(['D3', 'B3'], 'w', { tieEnd: true })], {
        duet: { rh: [n('F#3', 'q', { tieEnd: true }), n('D3', 'q'), n('F#3', 'h')], lh: [n('G2', 'w', { tieEnd: true })] },
      }),
      bar(5, [n('F#4', 'h', { lyric: 'li-' }), n('E4', 'h', { lyric: 'on' })], [n(['D3', 'A3'], 'w', { f: [5, 1], shift: true, tieStart: true })], {
        duet: { rh: [n('A3', 'h'), n('G3', 'h')], lh: [n('D2', 'w', { tieStart: true })] },
      }),
      bar(6, [n('D4', 'h', { lyric: 'sleeps' }), n('F#4', 'h', { lyric: 'to-' })], [n(['D3', 'A3'], 'w', { tieEnd: true })], {
        duet: { rh: [n('F#3', 'h'), n('A3', 'h')], lh: [n('D2', 'w', { tieEnd: true })] },
      }),
      bar(7, [n('E4', 'h', { lyric: 'night.' }), r('h')], [r('h'), n('A3', 'q', { f: 1 }), n('A3', 'q', { tieStart: true })], {
        pedal: 'down',
        duet: { rh: [n(['F#3', 'A3'], 'w', { tieStart: true })], lh: [r('q'), n('A2', 'q'), n('A1', 'q', { tieStart: true }), r('q')] },
      }),
      bar(8, restBar(4), [n('A3', 'q', { tieEnd: true }), n('A3', 'q'), n('A3', 'h')], {
        pedal: 'hold',
        duet: { rh: [n(['G3', 'B3'], 'w')], lh: [n('A1', 'q', { tieEnd: true }), n('A1', 'q'), n('A2', 'h')] },
      }),
      bar(9, [n('A4', 'h', { f: 5, lyric: 'In' }), n('F#4', 'q', { lyric: 'the' }), n('E4', 'q', { lyric: 'jun-', tieStart: true })], [n(['D3', 'F#3', 'A3'], 'w', { tieStart: true })], {
        pedal: 'lift',
        duet: { rh: [n('D3', 'h'), n('G3', 'q'), n('F#3', 'q', { tieStart: true })], lh: [n('D2', 'w', { tieStart: true })] },
      }),
      bar(10, [n('E4', 'q', { tieEnd: true }), n('F#4', 'q', { lyric: 'gle,' }), n('A4', 'h', { lyric: 'the' })], [n(['D3', 'F#3', 'A3'], 'w', { tieEnd: true })], {
        duet: { rh: [n('F#3', 'q', { tieEnd: true }), n('G3', 'q'), n('D3', 'h')], lh: [n('D2', 'w', { tieEnd: true })] },
      }),
      bar(11, [n('G4', 'h', { lyric: 'might-' }), n('F#4', 'q', { lyric: 'y' }), n('E4', 'q', { lyric: 'jun-', tieStart: true })], [n(['D3', 'B3'], 'w', { f: [5, 1], tieStart: true })], {
        duet: { rh: [n('A3', 'h'), n('G3', 'q'), n('F#3', 'q', { tieStart: true })], lh: [n('G2', 'w', { tieStart: true })] },
      }),
      bar(12, [n('E4', 'q', { tieEnd: true }), n('D4', 'q', { lyric: 'gle,' }), n('E4', 'h', { lyric: 'the' })], [n(['D3', 'B3'], 'w', { tieEnd: true })], {
        duet: { rh: [n('F#3', 'q', { tieEnd: true }), n('D3', 'q'), n('F#3', 'h')], lh: [n('G2', 'w', { tieEnd: true })] },
      }),
      bar(13, [n('F#4', 'h', { lyric: 'li-' }), n('E4', 'h', { lyric: 'on' })], [n(['D3', 'A3'], 'w', { tieStart: true })], {
        duet: { rh: [n('A3', 'h'), n('G3', 'h')], lh: [n('D2', 'w', { tieStart: true })] },
      }),
      bar(14, [n('D4', 'h', { lyric: 'sleeps' }), n('F#4', 'h', { lyric: 'to-' })], [n(['D3', 'A3'], 'w', { tieEnd: true })], {
        duet: { rh: [n('F#3', 'h'), n('A3', 'h')], lh: [n('D2', 'w', { tieEnd: true })] },
      }),
      bar(15, [n('E4', 'h', { lyric: 'night.' }), r('h')], [r('h'), n('A3', 'q'), n('A3', 'q', { tieStart: true })], {
        cue: 'rit.',
        pedal: 'down',
        duet: { rh: [n(['F#3', 'A3'], 'w')], lh: [r('q'), n('A2', 'q'), n('A1', 'q', { tieStart: true }), r('q')] },
      }),
      bar(16, restBar(4), [n('A3', 'q', { tieEnd: true }), n('A3', 'q'), n('A3', 'h')], {
        pedal: 'hold',
        duet: { rh: [n(['G3', 'B3'], 'w')], lh: [n('A1', 'q', { tieEnd: true }), n('A1', 'q'), n('A2', 'h')] },
      }),
      bar(17, [n('F#4', 'w', { dyn: 'p' })], [n(['D3', 'F#3', 'A3'], 'w')], {
        pedal: 'lift-end',
        duet: { rh: [n('A3', 'w')], lh: [n('D2', 'w', { dyn: 'p' })] },
      }),
    ],
  },

  // 8. Nobody Knows the Trouble I've Seen — pp. 124–125
  {
    id: 'a1-u11-nobody-knows',
    unitId: 11,
    source: 'adult-book-1',
    sourcePage: 124,
    kind: 'repertoire',
    title: "Nobody Knows the Trouble I've Seen",
    subtitle: 'Spiritual · Warm 6ths, Pedal & Parallel Motion',
    tempoLabel: 'Moderately, with feeling',
    defaultBpm: 80,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'L.H. 5–1 on E3–C4 (and B3/D4) · R.H. 1–5 on C4–G4 (reach B3 at m. 8)',
      lhAnchor: { finger: 2, key: 'B3' },
      rhAnchor: { finger: 3, key: 'E4' },
    },
    practiceTip:
      'Let the melody weave warmly between R.H. and L.H. with singing legato, supporting the 5ths and 6ths cleanly under pedal, and observe Fine (m. 16) after D.C. al Fine (m. 32).',
    measures: [
      // Section A (mm. 1-4)
      bar(1, [n('E4', 'q', { f: 3, lyric: 'No', dyn: 'mf', slurStart: true }), r('q'), r('h')], [r('q'), n('B3', 'h', { f: 2, lyric: 'bod-' }), n('C4', 'q', { f: 1, lyric: 'y' })]),
      bar(2, [n('C4', 'h.', { lyric: 'knows' }), n('D4', 'q', { lyric: 'the' })], restBar(4)),
      bar(3, [n('E4', 'q', { f: 3, lyric: 'trou-' }), n('E4', 'q', { lyric: 'ble' }), n('E4', 'h', { lyric: "I've" })], [n(['E3', 'C4'], 'w', { f: [5, 1], shift: true })], { pedal: 'down' }),
      bar(4, [n('E4', 'w', { lyric: 'seen,', slurEnd: true })], [n(['F3', 'C4'], 'w')], { pedal: 'lift-end' }),
      // mm. 5-8
      bar(5, [n('E4', 'q', { lyric: 'no', slurStart: true }), r('q'), r('h')], [r('q'), n('B3', 'h', { f: 2, shift: true, lyric: 'bod-' }), n('C4', 'q', { f: 1, lyric: 'y' })]),
      bar(6, [n('C4', 'h', { lyric: 'knows' }), n('C4', 'h', { lyric: 'my', slurEnd: true })], restBar(4)),
      bar(7, [r('w')], [n('D4', 'h', { lyric: 'sor-' }), n('C4', 'h', { lyric: 'row.', tieStart: true })]),
      bar(8, [n(['B3', 'G4'], 'w', { f: [1, 5], dyn: 'p' })], [n('C4', 'w', { tieEnd: true })]),
      // mm. 9-12
      bar(9, [n('E4', 'q', { lyric: 'No', dyn: 'mf', slurStart: true }), r('q'), r('h')], [r('q'), n('B3', 'h', { lyric: 'bod-' }), n('C4', 'q', { lyric: 'y' })]),
      bar(10, [n('C4', 'h.', { lyric: 'knows' }), n('D4', 'q', { lyric: 'the' })], restBar(4)),
      bar(11, [n('E4', 'q', { lyric: 'trou-' }), n('E4', 'q', { lyric: 'ble' }), n('E4', 'h', { lyric: "I've" })], [n(['E3', 'C4'], 'w', { f: [5, 1], shift: true })], { pedal: 'down' }),
      bar(12, [n('E4', 'w', { lyric: 'seen,', slurEnd: true })], [n(['F3', 'C4'], 'w')], { pedal: 'lift-end' }),
      // mm. 13-16 (Fine)
      bar(13, [n(['C4', 'G4'], 'h.', { f: [1, 5], art: 'accent', dyn: 'f', lyric: 'glo-', slurStart: true }), n('E4', 'q', { lyric: 'ry' })], [n('A3', 'w', { f: 3, art: 'accent' })]),
      bar(14, [n('D4', 'h', { lyric: 'hal-' }), n('E4', 'h', { lyric: 'le-' })], [n(['B3', 'C4'], 'w')]),
      bar(15, [n('C4', 'h', { f: 1, lyric: 'lu-' }), n('C4', 'h', { lyric: 'jah!', tieStart: true })], [r('h'), n('B3', 'h', { f: 2, slurStart: true })]),
      bar(16, [n('C4', 'h', { tieEnd: true, slurEnd: true }), n('E4', 'h', { dyn: 'mp', lyric: 'Some-' })], [n(['G3', 'C4'], 'h', { slurEnd: true }), r('h')], { fine: true }),
      // mm. 17-24 (Verse)
      bar(17, [n('G4', 'h', { f: 5, lyric: 'times' }), n('G4', 'h', { lyric: "I'm" })], [n('C4', 'h', { f: 1 }), n('C4', 'h')], { pedal: 'down' }),
      bar(18, [n('F4', 'h', { lyric: 'up,' }), n('E4', 'h', { f: 3, lyric: 'some-' })], [n('C4', 'h'), n('A3', 'h', { f: 3 })], { pedal: 'hold' }),
      bar(19, [n('F4', 'h', { lyric: 'times' }), n('F4', 'h', { lyric: "I'm" })], [n('C4', 'h'), n('C4', 'h')], { pedal: 'hold' }),
      bar(20, [n('E4', 'w', { lyric: 'down.' })], [n('G3', 'w')], { pedal: 'lift-end' }),
      bar(21, [n('G4', 'w', { lyric: 'Oh,', dyn: 'f' })], [r('h'), n(['F3', 'C4'], 'h')]),
      bar(22, [n('G4', 'w', { lyric: 'yes,' })], [r('h'), n(['F3', 'D4'], 'h')]),
      bar(23, [n('E4', 'w', { lyric: 'Lord!', tieStart: true })], [r('h'), n(['E3', 'C4'], 'h')]),
      bar(24, [n('E4', 'h', { tieEnd: true }), n('E4', 'h', { dyn: 'mp', lyric: 'Some-' })], [n(['E3', 'C4'], 'h'), r('h')]),
      // mm. 25-32 (D.C. al Fine)
      bar(25, [n('G4', 'h', { lyric: 'times' }), n('G4', 'h', { lyric: "I'm" })], [n('C4', 'h'), n('C4', 'h')], { pedal: 'down' }),
      bar(26, [n('G4', 'h', { lyric: 'al-' }), n('F4', 'h', { lyric: 'most' })], [n('C4', 'h'), n('A3', 'h')], { pedal: 'hold' }),
      bar(27, [n('F4', 'h', { lyric: 'to' }), n('F4', 'h', { lyric: 'the' })], [n('C4', 'h'), n('C4', 'h')], { pedal: 'hold' }),
      bar(28, [n('E4', 'w', { lyric: 'ground.' })], [n('G3', 'w')], { pedal: 'lift-end' }),
      bar(29, [n('G4', 'w', { lyric: 'Oh,', dyn: 'f' })], [r('h'), n(['F3', 'C4'], 'h')]),
      bar(30, [n('G4', 'w', { lyric: 'yes,' })], [r('h'), n(['F3', 'D4'], 'h')]),
      bar(31, [n('E4', 'w', { lyric: 'Lord!', tieStart: true })], [r('h'), n('B3', 'h', { slurStart: true })]),
      bar(32, [n('E4', 'h', { tieEnd: true }), r('h')], [n(['G3', 'C4'], 'h', { slurEnd: true }), r('h')], { dcAlFine: true }),
    ],
  },

  // --- Woven Level 1 Extra Repertoire ---
  // 9. Level 1 Extra: The Talking Tuba (l1_idx_2.png p. 22)
  {
    id: 'l1-u11-talking-tuba',
    unitId: 11,
    source: 'level-1',
    sourcePage: 22,
    kind: 'repertoire',
    title: 'The Talking Tuba',
    subtitle: 'Level 1 Extra Repertoire · Oom-Pah 4ths (C–F)',
    tempoLabel: 'Moderately fast',
    defaultBpm: 112,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'C Position · L.H. 5–1 on C3–G3 · R.H. 1–4 on C4–F4 (shifts to C5–F5 at m. 8)',
      lhAnchor: { finger: 5, key: 'C3' },
      rhAnchor: { finger: 1, key: 'C4' },
    },
    practiceTip:
      'Bounce the L.H. bass notes and R.H. blocked 4ths (C4+F4) cleanly like an oom-pah tuba band, smooth out the melodic bass response, and prepare R.H. up to C5–F5 for the final staccato chord!',
    measures: [
      bar(1, [r('q'), n(['C4', 'F4'], 'q', { f: [1, 4], art: 'staccato', dyn: 'f' }), r('q'), n(['C4', 'F4'], 'q', { art: 'staccato' })], [n('F3', 'q', { f: 2, art: 'staccato' }), r('q'), n('C3', 'q', { art: 'staccato' }), r('q')]),
      bar(2, [r('q'), n(['C4', 'F4'], 'q', { art: 'staccato' }), r('q'), n(['C4', 'F4'], 'q', { art: 'staccato' })], [n('F3', 'q', { art: 'staccato' }), r('q'), n('C3', 'q', { art: 'staccato' }), r('q')]),
      bar(3, restBar(4), [n('E3', 'q', { f: 3, dyn: 'mf', slurStart: true }), n('G3', 'q'), n('E3', 'q'), n('C3', 'q', { slurEnd: true })]),
      bar(4, [n('E4', 'q', { slurStart: true }), n('G4', 'q'), n('E4', 'q'), n('C4', 'q', { slurEnd: true })], restBar(4)),
      bar(5, [r('q'), n(['C4', 'F4'], 'q', { art: 'staccato', dyn: 'f' }), r('q'), n(['C4', 'F4'], 'q', { art: 'staccato' })], [n('F3', 'q', { art: 'staccato' }), r('q'), n('C3', 'q', { art: 'staccato' }), r('q')]),
      bar(6, [r('q'), n(['C4', 'F4'], 'q', { art: 'staccato' }), r('q'), n(['C4', 'F4'], 'q', { art: 'staccato' })], [n('F3', 'q', { art: 'staccato' }), r('q'), n('C3', 'q', { art: 'staccato' }), r('q')]),
      bar(7, restBar(4), [n('E3', 'q', { dyn: 'mf', slurStart: true }), n('G3', 'q'), n('E3', 'q'), n('C3', 'q')], { cue: '(prepare R.H.)' }),
      bar(8, [r('h'), n(['C5', 'F5'], 'q', { f: [1, 4], shift: true, art: 'staccato', dyn: 'f' }), r('q')], [n('F3', 'h', { slurEnd: true }), r('h')]),
    ],
  },

  // 10. Level 1 Extra: Rain Forest (l1_idx_2.png p. 24)
  {
    id: 'l1-u11-rain-forest',
    unitId: 11,
    source: 'level-1',
    sourcePage: 24,
    kind: 'repertoire',
    title: 'Rain Forest',
    subtitle: 'Level 1 Extra Repertoire · Glowing Fifths with Pedal',
    tempoLabel: 'Moving gently',
    defaultBpm: 88,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'F Position · L.H. 5–1 on F3–C4 · R.H. 1–5 on F4–C5 (8va at m. 8)',
      lhAnchor: { finger: 5, key: 'F3' },
      rhAnchor: { finger: 1, key: 'F4' },
    },
    practiceTip:
      'Keep the damper pedal held throughout the piece so the rising broken 5ths (F–C) and shimmering blocked 5ths echo softly through the forest.',
    measures: [
      bar(1, [r('h'), n('F4', 'q', { f: 1, slurStart: true }), n('C5', 'q', { slurEnd: true })], [n('F3', 'q', { f: 5, dyn: 'mp', slurStart: true }), n('C4', 'q', { slurEnd: true }), r('h')], { pedal: 'down' }),
      bar(2, [r('h'), n('F4', 'q', { slurStart: true }), n('C5', 'q', { slurEnd: true })], [n('F3', 'q', { slurStart: true }), n('C4', 'q', { slurEnd: true }), r('h')], { pedal: 'hold' }),
      bar(3, restBar(4), [n(['F3', 'C4'], 'w', { tieStart: true })], { pedal: 'hold' }),
      bar(4, [n(['F4', 'C5'], 'w')], [n(['F3', 'C4'], 'w', { tieEnd: true })], { pedal: 'hold' }),
      bar(5, [n('A4', 'h', { f: 3 }), n('F4', 'h')], restBar(4), { pedal: 'hold' }),
      bar(6, [n('A4', 'q', { f: 3 }), n('A4', 'q'), n('F4', 'h', { f: 1 })], [n('A3', 'q', { f: 3 }), n('A3', 'q'), n('C4', 'h', { f: 1 })], { pedal: 'hold' }),
      bar(7, [n(['F4', 'C5'], 'w')], [n(['F3', 'C4'], 'w', { tieStart: true })], { pedal: 'hold' }),
      bar(8, [n(['F5', 'C6'], 'w', { f: [1, 5], shift: true, dyn: 'p' })], [n(['F3', 'C4'], 'w', { tieEnd: true })], { cue: '8va', pedal: 'lift-end' }),
    ],
  },
];
