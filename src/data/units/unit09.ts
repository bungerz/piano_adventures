import { bar, n, r, restBar } from '../helpers';
import type { CourseUnit, Piece } from '../schema';

export const UNIT_9: CourseUnit = {
  id: 9,
  title: 'G Pentascales in 3 Locations',
  subtitle:
    'Low G, Bass G, Middle G, and Treble G five-finger positions, Italian tempo marks (Andante, Moderato, Allegro), G and Gsus4 chords, and classical repertoire.',
  ready: true,
  concepts: [
    {
      title: 'G Pentascales in Three Locations',
      summary:
        'Build the G–A–B–C–D pentascale on Low G (G2), Bass G (G3), or Treble G (G4). G is the tonic (1st note) and D is the dominant (5th note).',
      tryKeys: ['G2', 'G3', 'G4'],
      tryLabel: 'Locate all three G anchors: Low G2, Bass G3, Treble G4',
    },
    {
      title: 'The G Major & Gsus4 Chords',
      summary:
        'A G major triad is G–B–D (L.H. 5–3–1). Raise the middle note a half step from B to C (L.H. 5–2–1) to feel the gentle tension of Gsus4 before resolving back to G.',
      tryKeys: ['G3', 'B3', 'D4', 'C4'],
      tryLabel: 'Compare G (G–B–D) and Gsus4 (G–C–D)',
    },
    {
      title: 'Italian Tempo Markings',
      summary:
        'Andante means unhurried walking speed, Moderato is moderate and steady, and Allegro is bright, fast, and lively.',
      tryKeys: ['G4', 'A4', 'B4', 'C5', 'D5'],
      tryLabel: 'Step briskly through Treble G–A–B–C–D',
    },
  ],
};

export const UNIT_9_PIECES: Piece[] = [
  {
    id: 'a1-u9-g-pentascale-warmups',
    unitId: 9,
    source: 'adult-book-1',
    sourcePage: 97,
    kind: 'warmup',
    title: 'G Pentascale Warm-ups',
    subtitle: 'Treble G, Bass G & Low G Positions',
    tempoLabel: 'Steady',
    defaultBpm: 96,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'G Position · R.H. 1 on G4 · L.H. 5 on G3 then Low G2',
      rhAnchor: { finger: 1, key: 'G4' },
      lhAnchor: { finger: 5, key: 'G3' },
    },
    practiceTip:
      'Play all three 8-bar sections smoothly in sequence: R.H. Treble G (mm. 1–8), L.H. Bass G (mm. 9–16), and L.H. Low G (mm. 17–24), finishing each on a warm blocked G chord.',
    measures: [
      // Section 1: Treble Clef G Warm-up (R.H.)
      bar(1, [n('G4', 'q', { f: 1, dyn: 'mf', slurStart: true }), n('A4', 'q'), n('B4', 'q'), n('C5', 'q')], restBar(4)),
      bar(2, [n('D5', 'q'), n('C5', 'q'), n('B4', 'q'), n('A4', 'q')], restBar(4)),
      bar(3, [n('G4', 'q', { f: 1 }), n('A4', 'q'), n('B4', 'q'), n('G4', 'q')], restBar(4)),
      bar(4, [n('A4', 'q', { f: 2 }), n('B4', 'q'), n('C5', 'q'), n('A4', 'q', { slurEnd: true })], restBar(4)),
      bar(5, [n('G4', 'q', { f: 1, slurStart: true }), n('A4', 'q'), n('B4', 'q'), n('C5', 'q')], restBar(4)),
      bar(6, [n('D5', 'q'), n('C5', 'q'), n('B4', 'q'), n('A4', 'q')], restBar(4)),
      bar(7, [n('G4', 'q'), n('B4', 'q'), n('D5', 'q'), n('B4', 'q')], restBar(4)),
      bar(8, [n('G4', 'h', { slurEnd: true }), n(['G4', 'B4', 'D5'], 'h')], restBar(4)),
      // Section 2: Bass Clef G Warm-up (L.H. G3-D4)
      bar(9, restBar(4), [n('G3', 'q', { f: 5, dyn: 'mf', slurStart: true }), n('A3', 'q'), n('B3', 'q'), n('C4', 'q')]),
      bar(10, restBar(4), [n('D4', 'q'), n('C4', 'q'), n('B3', 'q'), n('A3', 'q')]),
      bar(11, restBar(4), [n('G3', 'q', { f: 5 }), n('A3', 'q'), n('B3', 'q'), n('G3', 'q')]),
      bar(12, restBar(4), [n('A3', 'q', { f: 4 }), n('B3', 'q'), n('C4', 'q'), n('A3', 'q', { slurEnd: true })]),
      bar(13, restBar(4), [n('G3', 'q', { slurStart: true }), n('A3', 'q'), n('B3', 'q'), n('C4', 'q')]),
      bar(14, restBar(4), [n('D4', 'q'), n('C4', 'q'), n('B3', 'q'), n('A3', 'q')]),
      bar(15, restBar(4), [n('G3', 'q'), n('B3', 'q'), n('D4', 'q'), n('B3', 'q')]),
      bar(16, restBar(4), [n('G3', 'h', { slurEnd: true }), n(['G3', 'B3', 'D4'], 'h')]),
      // Section 3: Low G Warm-up (L.H. G2-D3)
      bar(17, restBar(4), [n('G2', 'q', { f: 5, dyn: 'mf', slurStart: true }), n('A2', 'q'), n('B2', 'q'), n('C3', 'q')]),
      bar(18, restBar(4), [n('D3', 'q'), n('C3', 'q'), n('B2', 'q'), n('A2', 'q')]),
      bar(19, restBar(4), [n('G2', 'q', { f: 5 }), n('A2', 'q'), n('B2', 'q'), n('G2', 'q')]),
      bar(20, restBar(4), [n('A2', 'q', { f: 4 }), n('B2', 'q'), n('C3', 'q'), n('A2', 'q', { slurEnd: true })]),
      bar(21, restBar(4), [n('G2', 'q', { f: 5, slurStart: true }), n('A2', 'q'), n('B2', 'q'), n('C3', 'q')]),
      bar(22, restBar(4), [n('D3', 'q'), n('C3', 'q'), n('B2', 'q'), n('A2', 'q')]),
      bar(23, restBar(4), [n('G2', 'q'), n('B2', 'q'), n('D3', 'q'), n('B2', 'q')]),
      bar(24, restBar(4), [n('G2', 'h', { slurEnd: true }), n(['G2', 'B2', 'D3'], 'h')]),
    ],
  },

  {
    id: 'a1-u9-musette',
    unitId: 9,
    source: 'adult-book-1',
    sourcePage: 98,
    kind: 'repertoire',
    title: 'Musette',
    subtitle: 'From the Anna Magdalena Bach Notebook · Allegro in G Position',
    tempoLabel: 'Allegro',
    defaultBpm: 112,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'G Position · L.H. 5 on G2 · R.H. 1–5 on G4–D5',
      lhAnchor: { finger: 5, key: 'G2' },
      rhAnchor: { finger: 1, key: 'G4' },
    },
    practiceTip:
      'Keep the L.H. bagpipe drone (G2–D3) crisp and detached while the R.H. alternates smooth eighth-note cascades with buoyant staccato echoes.',
    measures: [
      bar(
        1,
        [n('D5', 'h', { f: 5, dyn: 'f', slurStart: true }), n('C5', '8', { f: 4 }), n('B4', '8', { f: 3 }), n('A4', '8', { f: 2 }), n('G4', '8', { f: 1, slurEnd: true })],
        [n('G2', 'q', { f: 5, art: 'staccato' }), n('D3', 'q', { f: 1, art: 'staccato' }), n('G2', 'q', { f: 5, art: 'staccato' }), n('D3', 'q', { f: 1, art: 'staccato' })]
      ),
      bar(
        2,
        [n('D5', 'h', { slurStart: true }), n('C5', '8'), n('B4', '8'), n('A4', '8'), n('G4', '8', { slurEnd: true })],
        [n('G2', 'q', { art: 'staccato' }), n('D3', 'q', { art: 'staccato' }), n('G2', 'q', { art: 'staccato' }), n('D3', 'q', { art: 'staccato' })]
      ),
      bar(
        3,
        [n('B4', '8', { f: 3, dyn: 'p', slurStart: true }), n('C5', '8'), n('D5', 'q', { art: 'staccato', slurEnd: true }), n('C5', 'q', { art: 'staccato' }), n('B4', 'q', { art: 'staccato' })],
        [n('G2', '8', { f: 3, slurStart: true }), n('A2', '8'), n('B2', 'q', { art: 'staccato', slurEnd: true }), n('A2', 'q', { art: 'staccato' }), n('G2', 'q', { art: 'staccato' })]
      ),
      bar(
        4,
        [n('A4', 'q', { art: 'staccato' }), n('D5', 'q', { f: 5, art: 'staccato' }), n('B4', 'q', { art: 'staccato' }), n('G4', 'q', { art: 'staccato' })],
        [n('A2', 'q', { art: 'staccato' }), n('D3', 'q', { f: 1, art: 'staccato' }), n('B2', 'q', { art: 'staccato' }), n('G2', 'q', { art: 'staccato' })]
      ),
      bar(
        5,
        [n('D5', 'h', { f: 5, dyn: 'f', slurStart: true }), n('C5', '8'), n('B4', '8'), n('A4', '8'), n('G4', '8', { slurEnd: true })],
        [n('G2', 'q', { f: 5, art: 'staccato' }), n('D3', 'q', { art: 'staccato' }), n('G2', 'q', { art: 'staccato' }), n('D3', 'q', { art: 'staccato' })]
      ),
      bar(
        6,
        [n('D5', 'h', { slurStart: true }), n('C5', '8'), n('B4', '8'), n('A4', '8'), n('G4', '8', { slurEnd: true })],
        [n('G2', 'q', { art: 'staccato' }), n('D3', 'q', { art: 'staccato' }), n('G2', 'q', { art: 'staccato' }), n('D3', 'q', { art: 'staccato' })]
      ),
      bar(
        7,
        [n('B4', '8', { f: 3, dyn: 'p', slurStart: true }), n('C5', '8'), n('D5', 'q', { art: 'staccato', slurEnd: true }), n('C5', 'q', { art: 'staccato' }), n('B4', 'q', { art: 'staccato' })],
        [n('G2', '8', { f: 3, slurStart: true }), n('A2', '8'), n('B2', 'q', { art: 'staccato', slurEnd: true }), n('A2', 'q', { art: 'staccato' }), n('G2', 'q', { art: 'staccato' })]
      ),
      bar(
        8,
        [n('A4', 'q', { art: 'staccato' }), n('D5', 'q', { art: 'staccato' }), n('G4', 'h')],
        [n('A2', 'q', { art: 'staccato' }), n('D3', 'q', { art: 'staccato' }), n('G2', 'h')]
      ),
    ],
  },

  {
    id: 'a1-u9-american-fiddle-tune',
    unitId: 9,
    source: 'adult-book-1',
    sourcePage: 99,
    kind: 'repertoire',
    title: 'American Fiddle Tune',
    subtitle: 'Turkey in the Straw · Moderato in G Position',
    tempoLabel: 'Moderato',
    defaultBpm: 104,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'G Position · L.H. 5–1 on G3–D4 · R.H. 1–5 on G4–D5',
      lhAnchor: { finger: 5, key: 'G3' },
      rhAnchor: { finger: 1, key: 'G4' },
    },
    practiceTip:
      'Snap the opening two-hand 5ths boldly in mm. 1–4, then lighten your touch for the crisp staccato "oom-pah" L.H. chords in mm. 5–12!',
    measures: [
      bar(
        1,
        [n(['G4', 'D5'], 'h', { f: [1, 5], art: 'accent', dyn: 'f' }), r('h')],
        [r('h'), n(['G3', 'D4'], 'h', { f: [5, 1], art: 'accent' })],
        { pedal: 'down' }
      ),
      bar(
        2,
        [n(['G4', 'D5'], 'q', { art: 'accent' }), n(['G4', 'D5'], 'q', { art: 'accent' }), r('h')],
        [r('h'), n(['G3', 'D4'], 'h', { art: 'accent' })],
        { pedal: 'hold' }
      ),
      bar(
        3,
        [n(['G4', 'D5'], 'q', { art: 'staccato' }), n(['G4', 'D5'], 'q', { art: 'staccato' }), r('h')],
        [r('h'), n(['G3', 'D4'], 'q', { art: 'staccato' }), n(['G3', 'D4'], 'q', { art: 'staccato' })],
        { pedal: 'lift-end' }
      ),
      bar(
        4,
        [n('A4', 'h.', { f: 2, art: 'accent' }), n('B4', '8', { f: 3, dyn: 'mp', slurStart: true }), n('A4', '8')],
        [n('D4', 'h.', { f: 1, art: 'accent' }), r('q')]
      ),
      bar(
        5,
        [n('G4', 'q', { f: 1, art: 'staccato', slurEnd: true }), n('G4', 'q', { art: 'staccato' }), n('G4', 'q', { art: 'staccato' }), r('q')],
        [n(['G3', 'B3', 'D4'], 'q', { art: 'staccato' }), r('q'), r('q'), n('B3', '8', { slurStart: true }), n('C4', '8')]
      ),
      bar(
        6,
        [r('h'), r('q'), n('G4', '8', { slurStart: true }), n('A4', '8')],
        [n('D4', 'q', { art: 'staccato', slurEnd: true }), n('D4', 'q', { art: 'staccato' }), n('D4', 'q', { art: 'staccato' }), r('q')]
      ),
      bar(
        7,
        [n('B4', 'q', { art: 'staccato', slurEnd: true }), n('B4', 'q', { art: 'staccato' }), n('B4', '8', { slurStart: true }), n('A4', '8'), n('G4', '8'), n('A4', '8')],
        restBar(4)
      ),
      bar(
        8,
        [n('B4', 'q'), n('G4', 'q', { art: 'staccato', slurEnd: true }), n('G4', 'q', { art: 'staccato' }), n('B4', '8', { slurStart: true }), n('A4', '8')],
        [r('q'), n(['C4', 'D4'], 'q', { f: [2, 1], art: 'staccato' }), n(['C4', 'D4'], 'q', { art: 'staccato' }), r('q')]
      ),
      bar(
        9,
        [n('G4', 'q', { art: 'staccato', slurEnd: true }), n('G4', 'q', { art: 'staccato' }), n('G4', 'q', { art: 'staccato' }), r('q')],
        [n(['G3', 'B3', 'D4'], 'q', { art: 'staccato' }), r('q'), r('q'), n('B3', '8', { slurStart: true }), n('C4', '8')]
      ),
      bar(
        10,
        [r('h'), r('q'), n('G4', '8', { slurStart: true }), n('A4', '8')],
        [n('D4', 'q', { art: 'staccato', slurEnd: true }), n('D4', 'q', { art: 'staccato' }), n('D4', 'q', { art: 'staccato' }), r('q')]
      ),
      bar(
        11,
        [n('B4', 'q', { art: 'staccato', slurEnd: true }), n('D5', 'q', { art: 'staccato' }), n('D5', '8', { slurStart: true }), n('B4', '8'), n('A4', '8'), n('B4', '8')],
        restBar(4)
      ),
      bar(
        12,
        [n('C5', 'q', { art: 'staccato', slurEnd: true }), n('G4', 'q', { dyn: 'mf', art: 'staccato' }), n('G4', 'q', { art: 'staccato' }), r('q')],
        [r('q'), n(['C4', 'D4'], 'q', { art: 'staccato' }), n(['B3', 'D4'], 'q', { art: 'staccato' }), r('q')]
      ),
      bar(
        13,
        [n(['G4', 'D5'], 'h', { art: 'accent', dyn: 'f' }), r('h')],
        [r('h'), n(['G3', 'D4'], 'h', { art: 'accent' })],
        { pedal: 'down' }
      ),
      bar(
        14,
        [n(['G4', 'D5'], 'q', { art: 'accent' }), n(['G4', 'D5'], 'q', { art: 'accent' }), r('h')],
        [r('h'), n(['G3', 'D4'], 'h', { art: 'accent' })],
        { pedal: 'hold' }
      ),
      bar(
        15,
        [n(['G4', 'D5'], 'q', { art: 'staccato' }), n(['G4', 'D5'], 'q', { art: 'staccato' }), r('h')],
        [r('h'), n(['G3', 'D4'], 'q', { art: 'staccato' }), n(['G3', 'D4'], 'q', { art: 'staccato' })],
        { pedal: 'lift-end' }
      ),
      bar(
        16,
        [n('G4', 'h'), r('h')],
        [r('h'), n(['G3', 'B3', 'D4'], 'q', { arts: ['staccato', 'accent'] }), r('q')]
      ),
    ],
  },

  {
    id: 'a1-u9-theme-by-mozart',
    unitId: 9,
    source: 'adult-book-1',
    sourcePage: 100,
    kind: 'repertoire',
    title: 'Theme by Mozart',
    subtitle: 'From Sonata in A Major, K. 331 · G & Gsus4 Chords',
    tempoLabel: 'Andante',
    defaultBpm: 76,
    timeSignature: [3, 4],
    keySignature: 'C',
    handPosition: {
      label: 'G Position · L.H. 5–1 on G3–D4 · R.H. 1–5 on G4–D5',
      lhAnchor: { finger: 5, key: 'G3' },
      rhAnchor: { finger: 3, key: 'B4' },
    },
    practiceTip:
      'Listen to the gentle warmth as the L.H. shifts from the G triad (5–3–1) to Gsus4 (5–2–1) in m. 3, then passes the singing melody back and forth between hands.',
    measures: [
      // Mm. 1-8
      bar(
        1,
        [n('B4', 'q', { f: 3, dyn: 'mp', slurStart: true }), n('C5', 'q'), n('B4', 'q')],
        [n(['G3', 'B3', 'D4'], 'h.', { f: [5, 3, 1], tieStart: true })],
        { duet: { rh: [n('G3', 'h.', { f: 1, tieStart: true })], lh: [n('G2', 'h.', { f: 5, dyn: 'p' })] } }
      ),
      bar(
        2,
        [n('D5', 'h', { slurEnd: true }), n('D5', 'q')],
        [n(['G3', 'B3', 'D4'], 'h', { tieEnd: true }), r('q')],
        { duet: { rh: [n('G3', 'h', { tieEnd: true }), n('G3', 'q')], lh: [n('D3', 'h.', { f: 1 })] } }
      ),
      bar(
        3,
        [n('A4', 'q', { f: 2, slurStart: true }), n('B4', 'q'), n('A4', 'q')],
        [n(['G3', 'C4', 'D4'], 'h.', { f: [5, 2, 1], tieStart: true })],
        { duet: { rh: [n('A3', 'h.', { tieStart: true })], lh: [n('C3', 'h.')] } }
      ),
      bar(
        4,
        [n('C5', 'h', { slurEnd: true }), n('C5', 'q')],
        [n(['G3', 'C4', 'D4'], 'h', { tieEnd: true }), r('q')],
        { duet: { rh: [n('A3', 'h', { tieEnd: true }), n('A3', 'q', { f: 2 })], lh: [n('D3', 'h.')] } }
      ),
      bar(
        5,
        [n('G4', 'h', { f: 1 }), n('A4', 'q')],
        [n('B3', 'h', { f: 3 }), n('C4', 'q')],
        { duet: { rh: [n('G3', 'h'), n('G3', 'q')], lh: [n('E2', 'h.', { f: 5 })] } }
      ),
      bar(
        6,
        [n('A4', 'h'), n('A4', 'q')],
        [n('C4', 'h'), n('C4', 'q')],
        { duet: { rh: [n('F#3', 'h'), n('F#3', 'q')], lh: [n('A2', 'h.', { f: 3 })] } }
      ),
      bar(
        7,
        [n('B4', 'q', { f: 3, slurStart: true }), n('D5', 'q'), n('C5', 'q')],
        [n('D4', 'h.', { f: 1, tieStart: true })],
        { duet: { rh: [n('E3', 'q'), n('G3', 'q'), n('F#3', 'q')], lh: [n('B2', 'h.')] } }
      ),
      bar(
        8,
        [n('B4', 'h'), n('A4', 'q', { slurEnd: true })],
        [n('D4', 'h', { tieEnd: true }), r('q')],
        { duet: { rh: [n('G3', 'h', { slurStart: true }), n('F#3', 'q', { slurEnd: true })], lh: [n('D3', 'h.')] } }
      ),
      // Mm. 9-16
      bar(
        9,
        [n('B4', 'q', { f: 3, slurStart: true }), n('C5', 'q'), n('B4', 'q')],
        [n(['G3', 'B3', 'D4'], 'h.', { tieStart: true })],
        { duet: { rh: [n('G3', 'h.', { f: 1, tieStart: true })], lh: [n('G2', 'h.', { f: 2 })] } }
      ),
      bar(
        10,
        [n('D5', 'h', { slurEnd: true }), n('D5', 'q')],
        [n(['G3', 'B3', 'D4'], 'h', { tieEnd: true }), r('q')],
        { duet: { rh: [n('G3', 'h', { tieEnd: true }), n('B3', 'q', { f: 4 })], lh: [n('D3', 'h.', { f: 1 })] } }
      ),
      bar(
        11,
        [n('A4', 'q', { slurStart: true }), n('B4', 'q'), n('A4', 'q')],
        [n(['G3', 'C4', 'D4'], 'h.', { tieStart: true })],
        { duet: { rh: [n('A3', 'h.', { tieStart: true })], lh: [n('F#2', 'h.', { f: 5 })] } }
      ),
      bar(
        12,
        [n('C5', 'h', { slurEnd: true }), n('C5', 'q')],
        [n(['G3', 'C4', 'D4'], 'h', { tieEnd: true }), r('q')],
        { duet: { rh: [n('A3', 'h', { tieEnd: true }), n('A3', 'q', { f: 2 })], lh: [n('D3', 'h.')] } }
      ),
      bar(
        13,
        [n('G4', 'h', { f: 1, slurStart: true }), n('A4', 'q')],
        [n('B3', 'h', { f: 3, slurStart: true }), n('C4', 'q')],
        { duet: { rh: [n(['G3', 'B3', 'D4'], 'h'), n(['A3', 'C4'], 'q')], lh: [n('E2', 'h'), n('A2', 'q', { f: 3 })] } }
      ),
      bar(
        14,
        [n('B4', 'h'), n('C5', 'q')],
        [n('D4', 'h', { slurEnd: true }), r('q')],
        { duet: { rh: [n(['G3', 'B3'], 'h'), n('E4', 'q', { f: 5 })], lh: [n('B2', 'h', { f: 1 }), n('C2', 'q', { f: 5 })] } }
      ),
      bar(
        15,
        [n('B4', 'h', { f: 3 }), n('A4', 'q')],
        [n('D4', 'h', { f: 1, slurStart: true }), n('C4', 'q')],
        { duet: { rh: [n(['G3', 'D4'], 'h', { f: [1, 4] }), n(['F#3', 'C4'], 'q', { f: [1, 3] })], lh: [n('D2', 'h', { f: 4 }), n('D3', 'q', { f: 1 })] } }
      ),
      bar(
        16,
        [n('G4', 'h.', { slurEnd: true })],
        [n('B3', 'h.', { slurEnd: true })],
        { duet: { rh: [n(['G3', 'B3'], 'h.', { f: [1, 2] })], lh: [n('D3', 'h.')] } }
      ),
      // Mm. 17-24 (L.H. Solo Melodic Bridge)
      bar(
        17,
        restBar(3),
        [n('B3', 'q', { dyn: 'mf', slurStart: true }), n('C4', 'q'), n('B3', 'q')],
        { duet: { rh: [n('G3', 'h.', { f: 1, tieStart: true })], lh: [n('G2', 'h.', { f: 5, dyn: 'p' })] } }
      ),
      bar(
        18,
        restBar(3),
        [n('D4', 'h', { slurEnd: true }), n('D4', 'q')],
        { duet: { rh: [n('G3', 'h', { tieEnd: true }), n('G3', 'q')], lh: [n('D3', 'h.', { f: 1 })] } }
      ),
      bar(
        19,
        restBar(3),
        [n('A3', 'q', { f: 4, slurStart: true }), n('B3', 'q'), n('A3', 'q')],
        { duet: { rh: [n('A3', 'h.', { tieStart: true })], lh: [n('C3', 'h.')] } }
      ),
      bar(
        20,
        restBar(3),
        [n('C4', 'h', { slurEnd: true }), n('C4', 'q')],
        { duet: { rh: [n('A3', 'h', { tieEnd: true }), n('A3', 'q', { f: 2 })], lh: [n('D3', 'h.')] } }
      ),
      bar(
        21,
        restBar(3),
        [n('G3', 'h', { f: 5 }), n('A3', 'q')],
        { duet: { rh: [n('G3', 'h'), n('G3', 'q')], lh: [n('E2', 'h.', { f: 5 })] } }
      ),
      bar(
        22,
        restBar(3),
        [n('A3', 'h'), n('A3', 'q')],
        { duet: { rh: [n('F#3', 'h'), n('F#3', 'q')], lh: [n('A2', 'h.', { f: 3 })] } }
      ),
      bar(
        23,
        restBar(3),
        [n('B3', 'q', { slurStart: true }), n('D4', 'q'), n('C4', 'q')],
        { duet: { rh: [n('E3', 'q'), n('G3', 'q'), n('F#3', 'q')], lh: [n('B2', 'h.')] } }
      ),
      bar(
        24,
        restBar(3),
        [n('B3', 'h'), n('A3', 'q', { slurEnd: true })],
        { duet: { rh: [n('G3', 'h', { slurStart: true }), n('F#3', 'q', { slurEnd: true })], lh: [n('D3', 'h.')] } }
      ),
      // Mm. 25-32 (Finale Return)
      bar(
        25,
        [n('B4', 'q', { dyn: 'mp', slurStart: true }), n('C5', 'q'), n('B4', 'q')],
        [n(['G3', 'B3', 'D4'], 'h.', { tieStart: true })],
        { duet: { rh: [n('G3', 'h.', { f: 1, tieStart: true })], lh: [n('G2', 'h.', { f: 2 })] } }
      ),
      bar(
        26,
        [n('D5', 'h', { slurEnd: true }), n('D5', 'q')],
        [n(['G3', 'B3', 'D4'], 'h', { tieEnd: true }), r('q')],
        { duet: { rh: [n('G3', 'h', { tieEnd: true }), n('B3', 'q', { f: 4 })], lh: [n('D3', 'h.', { f: 1 })] } }
      ),
      bar(
        27,
        [n('A4', 'q', { slurStart: true }), n('B4', 'q'), n('A4', 'q')],
        [n(['G3', 'C4', 'D4'], 'h.', { tieStart: true })],
        { duet: { rh: [n('A3', 'h.', { tieStart: true })], lh: [n('F#2', 'h.', { f: 5 })] } }
      ),
      bar(
        28,
        [n('C5', 'h', { slurEnd: true }), n('C5', 'q')],
        [n(['G3', 'C4', 'D4'], 'h', { tieEnd: true }), r('q')],
        { duet: { rh: [n('A3', 'h', { tieEnd: true }), n('A3', 'q', { f: 2 })], lh: [n('D3', 'h.')] } }
      ),
      bar(
        29,
        [n('G4', 'h', { f: 1, slurStart: true }), n('A4', 'q')],
        [n('B3', 'h', { f: 3, slurStart: true }), n('C4', 'q')],
        { duet: { rh: [n(['G3', 'B3', 'D4'], 'h'), n(['A3', 'C4'], 'q')], lh: [n('E2', 'h'), n('A2', 'q', { f: 3 })] } }
      ),
      bar(
        30,
        [n('B4', 'h'), n('C5', 'q')],
        [n('D4', 'h', { slurEnd: true }), r('q')],
        { duet: { rh: [n(['G3', 'B3'], 'h'), n('E4', 'q', { f: 5 })], lh: [n('B2', 'h', { f: 1 }), n('C2', 'q', { f: 5 })] } }
      ),
      bar(
        31,
        [n('B4', 'h'), n('A4', 'q')],
        [n('D4', 'h', { slurStart: true }), n('C4', 'q')],
        { cue: 'rit.', duet: { rh: [n(['G3', 'D4'], 'h', { f: [1, 4] }), n(['F#3', 'C4'], 'q', { f: [1, 3] })], lh: [n('D2', 'h', { f: 4 }), n('D3', 'q', { f: 1 })] } }
      ),
      bar(
        32,
        [n('G4', 'h.', { slurEnd: true })],
        [n('B3', 'h.', { slurEnd: true })],
        { duet: { rh: [n(['G3', 'B3'], 'h.', { f: [1, 2] })], lh: [n('D3', 'h.')] } }
      ),
    ],
  },

  // --- Woven Level 1 Extra Repertoire ---
  {
    id: 'l1-u9-scarf-dance',
    unitId: 9,
    source: 'level-1',
    sourcePage: 37,
    kind: 'repertoire',
    title: 'Scarf Dance',
    subtitle: 'Mauro Giuliani · Level 1 Extra Repertoire · Treble Clef Both Hands',
    tempoLabel: 'Rather fast',
    defaultBpm: 112,
    timeSignature: [3, 4],
    keySignature: 'C',
    handPosition: {
      label: 'Both Hands Treble Clef · L.H. 5–1 on C4–G4 · R.H. 1–5 on C5–G5 (3 on Eb5)',
      lhAnchor: { finger: 5, key: 'C4' },
      rhAnchor: { finger: 1, key: 'C5' },
    },
    practiceTip:
      'Keep the L.H. sustained open 5th (C4 + G4) light and ringing while your R.H. plays in C minor (with Eb5 on finger 3). Observe f–p on repeat in both sections!',
    measures: [
      bar(1, [n('C5', 'h', { f: 1, dyn: 'f' }), n('D5', 'q')], [n(['C4', 'G4'], 'h.', { f: [5, 1], tieStart: true })], { repeatStart: true, cue: 'f–p on repeat' }),
      bar(2, [n('E5', 'h'), n('D5', 'q')], [n(['C4', 'G4'], 'h.', { tieEnd: true, tieStart: true })]),
      bar(3, [n('Eb5', 'q', { slurStart: true }), n('F5', 'q'), n('Eb5', 'q')], [n(['C4', 'G4'], 'h.', { tieEnd: true, tieStart: true })]),
      bar(4, [n('D5', 'h.', { slurEnd: true })], [n(['C4', 'G4'], 'h.', { tieEnd: true, tieStart: true })]),
      bar(5, [n('F5', 'h', { f: 4, slurStart: true }), n('G5', 'q')], [n(['C4', 'G4'], 'h.', { tieEnd: true, tieStart: true })]),
      bar(6, [n('Eb5', 'h'), n('C5', 'q')], [n(['C4', 'G4'], 'h.', { tieEnd: true, tieStart: true })]),
      bar(7, [n('D5', 'h.')], [n(['C4', 'G4'], 'h.', { tieEnd: true, tieStart: true })]),
      bar(8, [n('C5', 'h.', { slurEnd: true })], [n(['C4', 'G4'], 'h.', { tieEnd: true })], { repeatEnd: true }),
      bar(9, [n('D5', 'h', { f: 2, dyn: 'f', slurStart: true }), n('Eb5', 'q')], [n('G4', 'h.', { f: 1, tieStart: true })], { repeatStart: true, cue: 'f–p on repeat' }),
      bar(10, [n('D5', 'h.', { slurEnd: true })], [n('G4', 'h.', { tieEnd: true })]),
      bar(11, [n('D5', 'q', { slurStart: true }), n('F5', 'q'), n('Eb5', 'q')], [n('G4', 'h.', { tieStart: true })]),
      bar(12, [n('D5', 'h.', { slurEnd: true })], [n('G4', 'h.', { tieEnd: true })]),
      bar(13, [n('F5', 'h', { f: 4, slurStart: true }), n('G5', 'q')], [n(['C4', 'G4'], 'h.', { tieStart: true })]),
      bar(14, [n('Eb5', 'h'), n('C5', 'q')], [n(['C4', 'G4'], 'h.', { tieEnd: true, tieStart: true })]),
      bar(15, [n('D5', 'h.')], [n(['C4', 'G4'], 'h.', { tieEnd: true, tieStart: true })]),
      bar(16, [n('C5', 'h.', { slurEnd: true })], [n(['C4', 'G4'], 'h.', { tieEnd: true })], { repeatEnd: true }),
    ],
  },
];
