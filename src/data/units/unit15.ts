import { bar, n, r, restBar } from '../helpers';
import type { CourseUnit, Piece } from '../schema';

export const UNIT_15: CourseUnit = {
  id: 15,
  title: 'The G Major Scale',
  subtitle:
    'One-octave G Major scale (with F# leading tone) in parallel & contrary motion, the G Major key signature, Petzold/Bach Minuet in G, plus Level 1 G-Position repertoire.',
  ready: true,
  concepts: [
    {
      title: 'The G Major Scale & F# Leading Tone',
      summary:
        'A major scale keeps the W–W–H–W–W–W–H step pattern starting on G: G–A–B–C–D–E–F#–G. The raised F# (7th degree) pulls strongly upward to tonic G!',
      tryKeys: ['G4', 'A4', 'B4', 'C5', 'D5', 'E5', 'F#5', 'G5'],
      tryLabel: 'Play the One-Octave G Major Scale (remember F#)',
    },
    {
      title: 'The G Major Key Signature (1 Sharp: F#)',
      summary:
        'Instead of writing a sharp before every F, a single sharp sits on the top F line in treble (and 4th line in bass). Every F in the piece becomes F# automatically.',
      tryKeys: ['F#3', 'G3', 'F#4', 'G4'],
      tryLabel: 'Hear the F# leading tone resolve up to G',
    },
    {
      title: 'Contrary Motion & Light Baroque Touch',
      summary:
        'In G Major contrary motion, both thumbs start on G and mirror outward with matching fingerings (1–2–3–1–2–3–4–5). In Minuet in G, contrast smooth eighth-note slurs with light quarter notes.',
      tryKeys: ['G4', 'D4', 'B4', 'G3'],
      tryLabel: 'Outline the Minuet in G tonic chord & leap',
    },
  ],
};

export const UNIT_15_PIECES: Piece[] = [
  // 1. One Octave G Major Scale (p. 155, top)
  {
    id: 'a1-u15-g-major-scale',
    unitId: 15,
    source: 'adult-book-1',
    sourcePage: 155,
    kind: 'technique',
    title: 'One Octave G Major Scale',
    subtitle: 'R.H. & L.H. Parallel Octave Scale (F# Leading Tone)',
    tempoLabel: 'Slowly, evenly',
    defaultBpm: 88,
    timeSignature: [4, 4],
    keySignature: 'G',
    handPosition: {
      label: 'G Major Scale · L.H. 5 on G2 · R.H. 1 on G4 (thumb under at C5, 4 on F#5)',
      lhAnchor: { finger: 5, key: 'G2' },
      rhAnchor: { finger: 1, key: 'G4' },
    },
    practiceTip:
      'Practice hands alone first with crisp thumb-under (1 on C5 in R.H.) and finger-3 cross-over (L.H. on E3), remembering F# on the way up and down.',
    measures: [
      // R.H. ascending & descending (mm. 1–4)
      bar(1, [n('G4', 'q', { f: 1, dyn: 'f', slurStart: true }), n('A4', 'q', { f: 2 }), n('B4', 'q', { f: 3 }), n('C5', 'q', { f: 1 })], restBar(4)),
      bar(2, [n('D5', 'q', { f: 2 }), n('E5', 'q', { f: 3 }), n('F#5', 'q', { f: 4 }), n('G5', 'q', { f: 5 })], restBar(4)),
      bar(3, [n('F#5', 'q', { f: 4 }), n('E5', 'q', { f: 3 }), n('D5', 'q', { f: 2 }), n('C5', 'q', { f: 1 })], restBar(4)),
      bar(4, [n('B4', 'q', { f: 3 }), n('A4', 'q', { f: 2 }), n('G4', 'h', { f: 1, slurEnd: true })], restBar(4), { repeatEnd: true }),
      // L.H. ascending & descending (mm. 5–8)
      bar(5, restBar(4), [n('G2', 'q', { f: 5, dyn: 'f', slurStart: true }), n('A2', 'q', { f: 4 }), n('B2', 'q', { f: 3 }), n('C3', 'q', { f: 2 })]),
      bar(6, restBar(4), [n('D3', 'q', { f: 1 }), n('E3', 'q', { f: 3 }), n('F#3', 'q', { f: 2 }), n('G3', 'q', { f: 1 })]),
      bar(7, restBar(4), [n('F#3', 'q', { f: 2 }), n('E3', 'q', { f: 3 }), n('D3', 'q', { f: 1 }), n('C3', 'q', { f: 2 })]),
      bar(8, restBar(4), [n('B2', 'q', { f: 3 }), n('A2', 'q', { f: 4 }), n('G2', 'h', { f: 5, slurEnd: true })], { repeatEnd: true }),
    ],
  },

  // 2. G Major Scale in Contrary Motion (p. 155, bottom)
  {
    id: 'a1-u15-g-scale-contrary',
    unitId: 15,
    source: 'adult-book-1',
    sourcePage: 155,
    kind: 'warmup',
    title: 'G Major Scale in Contrary Motion',
    subtitle: 'Mirrored Fingerings (Both Hands Together)',
    tempoLabel: 'Steady',
    defaultBpm: 88,
    timeSignature: [4, 4],
    keySignature: 'G',
    handPosition: {
      label: 'G Major Contrary · L.H. 1 on G3 · R.H. 1 on G4 (identical fingerings)',
      lhAnchor: { finger: 1, key: 'G3' },
      rhAnchor: { finger: 1, key: 'G4' },
    },
    practiceTip:
      'Both hands always press the exact same finger number together — tuck both thumbs under simultaneously on beat 4 (R.H. C5, L.H. D3).',
    measures: [
      bar(1, [n('G4', 'q', { f: 1, dyn: 'mp', slurStart: true }), n('A4', 'q', { f: 2 }), n('B4', 'q', { f: 3 }), n('C5', 'q', { f: 1 })], [n('G3', 'q', { f: 1, slurStart: true }), n('F#3', 'q', { f: 2 }), n('E3', 'q', { f: 3 }), n('D3', 'q', { f: 1 })]),
      bar(2, [n('D5', 'q', { f: 2 }), n('E5', 'q', { f: 3 }), n('F#5', 'q', { f: 4 }), n('G5', 'q', { f: 5 })], [n('C3', 'q', { f: 2 }), n('B2', 'q', { f: 3 }), n('A2', 'q', { f: 4 }), n('G2', 'q', { f: 5 })]),
      bar(3, [n('F#5', 'q', { f: 4 }), n('E5', 'q', { f: 3 }), n('D5', 'q', { f: 2 }), n('C5', 'q', { f: 1 })], [n('A2', 'q', { f: 4 }), n('B2', 'q', { f: 3 }), n('C3', 'q', { f: 2 }), n('D3', 'q', { f: 1 })]),
      bar(4, [n('B4', 'q', { f: 3 }), n('A4', 'q', { f: 2 }), n('G4', 'h', { f: 1, slurEnd: true })], [n('E3', 'q', { f: 3 }), n('F#3', 'q', { f: 2 }), n('G3', 'h', { f: 1, slurEnd: true })], { repeatEnd: true }),
    ],
  },

  // 3. Minuet in G (pp. 156–157)
  {
    id: 'a1-u15-minuet-in-g',
    unitId: 15,
    source: 'adult-book-1',
    sourcePage: 156,
    kind: 'repertoire',
    title: 'Minuet in G',
    subtitle: 'Christian Petzold (Notebook for Anna Magdalena Bach)',
    tempoLabel: 'Moderato',
    defaultBpm: 96,
    timeSignature: [3, 4],
    keySignature: 'G',
    handPosition: {
      label: 'G Major Position · L.H. 5 on G3 · R.H. 1–5 on G4–D5 (extend to G5)',
      lhAnchor: { finger: 5, key: 'G3' },
      rhAnchor: { finger: 5, key: 'D5' },
    },
    practiceTip:
      'Circle every F# in your mind before playing! Keep the staccato quarter notes light and detached like a graceful Baroque dance.',
    measures: [
      bar(1, [n('D5', 'q', { f: 5, dyn: 'p', slurStart: true }), n('G4', '8', { f: 1 }), n('A4', '8', { f: 2 }), n('B4', '8', { f: 3 }), n('C5', '8', { f: 4 })], [n(['G3', 'B3', 'D4'], 'h', { f: [5, 3, 1] }), n('A3', 'q', { f: 4 })]),
      bar(2, [n('D5', 'q', { f: 5 }), n('G4', 'q', { f: 1, art: 'staccato', slurEnd: true }), n('G4', 'q', { art: 'staccato' })], [n('B3', 'h.', { f: 3 })]),
      bar(3, [n('E5', 'q', { f: 3, dyn: 'mp', slurStart: true }), n('C5', '8'), n('D5', '8'), n('E5', '8'), n('F#5', '8')], [n('C4', 'h.', { f: 2 })]),
      bar(4, [n('G5', 'q', { f: 5 }), n('G4', 'q', { f: 1, art: 'staccato', slurEnd: true }), n('G4', 'q', { art: 'staccato' })], [n('B3', 'h.', { f: 3 })]),
      bar(5, [n('C5', 'q', { f: 4, dyn: 'mf', slurStart: true }), n('D5', '8'), n('C5', '8'), n('B4', '8'), n('A4', '8')], [n('A3', 'h.', { f: 4 })]),
      bar(6, [n('B4', 'q', { f: 3 }), n('C5', '8'), n('B4', '8'), n('A4', '8'), n('G4', '8')], [n('G3', 'h.', { f: 5 })]),
      bar(7, [n('F#4', 'q', { f: 2 }), n('G4', '8', { f: 1 }), n('A4', '8', { f: 2 }), n('B4', '8', { f: 3 }), n('G4', '8', { f: 1 })], [n('D4', 'h.', { f: 1, tieStart: true })]),
      bar(8, [n('B4', 'q', { f: 3 }), n('A4', 'h', { f: 2, slurEnd: true })], [n('D4', 'h.', { tieEnd: true })]),
      bar(9, [n('D5', 'q', { f: 5, dyn: 'p', slurStart: true }), n('G4', '8'), n('A4', '8'), n('B4', '8'), n('C5', '8')], [n(['G3', 'B3', 'D4'], 'h', { f: [5, 3, 1] }), n('A3', 'q', { f: 4 })]),
      bar(10, [n('D5', 'q'), n('G4', 'q', { art: 'staccato', slurEnd: true }), n('G4', 'q', { art: 'staccato' })], [n('B3', 'h.')]),
      bar(11, [n('E5', 'q', { f: 3, dyn: 'mp', slurStart: true }), n('C5', '8'), n('D5', '8'), n('E5', '8'), n('F#5', '8')], [n('C4', 'h.')]),
      bar(12, [n('G5', 'q', { slurEnd: true }), n('G4', 'q', { art: 'staccato' }), n('G4', 'q', { art: 'staccato' })], [n('B3', 'h.')]),
      bar(13, [n('C5', 'q', { f: 4, dyn: 'mf', slurStart: true }), n('D5', '8'), n('C5', '8'), n('B4', '8'), n('A4', '8')], [n('A3', 'h.', { f: 4 })]),
      bar(14, [n('B4', 'q', { f: 3 }), n('C5', '8'), n('B4', '8'), n('A4', '8'), n('G4', '8')], [n('G3', 'h.', { f: 5 })]),
      bar(15, [n('A4', 'q', { f: 2 }), n('B4', '8'), n('A4', '8'), n('G4', '8', { f: 1 }), n('F#4', '8', { f: 2 })], [n('C4', 'q', { f: 2, slurStart: true }), n('D4', 'q', { slurEnd: true }), r('q')]),
      bar(16, [n('G4', 'h.', { f: 1, slurEnd: true })], [n(['G3', 'B3', 'D4'], 'h.')]),
    ],
  },

  // 4. Level 1 Extra: Warm-Up in G & Chords in G (l1_idx_7.png p. 49)
  {
    id: 'l1-u15-warmup-in-g',
    unitId: 15,
    source: 'level-1',
    sourcePage: 49,
    kind: 'warmup',
    title: 'Warm-Up in G & Chords in G',
    subtitle: 'Level 1 Extra Repertoire · Tonic, Dominant & I–V7–I in G',
    tempoLabel: 'Steady & Smoothly',
    defaultBpm: 92,
    timeSignature: [4, 4],
    keySignature: 'G',
    handPosition: {
      label: 'G Position · L.H. 5 on G2 · R.H. 1 on G4 (bass G2–D3 & treble G4–D5)',
      lhAnchor: { finger: 5, key: 'G2' },
      rhAnchor: { finger: 1, key: 'G4' },
    },
    practiceTip:
      'Hear G (tonic) stepping up to D (dominant), then feel the smooth shift from G (I) to D7 (F#–C–D) in the final chord cadence.',
    measures: [
      bar(1, [n('G4', 'q', { f: 1, lyric: 'Ton-', dyn: 'mf', slurStart: true }), n('A4', 'q', { lyric: 'ic' }), n('B4', 'q', { lyric: 'up' }), n('C5', 'q', { lyric: 'to' })], restBar(4)),
      bar(2, [n('D5', 'q', { art: 'staccato', lyric: 'dom-', slurEnd: true }), n('D5', 'q', { art: 'staccato', lyric: 'i-' }), n('D5', 'q', { art: 'staccato', lyric: 'nant.' }), r('q')], restBar(4)),
      bar(3, restBar(4), [n('G2', 'q', { f: 5, lyric: 'Ton-', slurStart: true }), n('A2', 'q', { lyric: 'ic' }), n('B2', 'q', { lyric: 'up' }), n('C3', 'q', { lyric: 'to' })]),
      bar(4, restBar(4), [n('D3', 'q', { art: 'staccato', lyric: 'dom-', slurEnd: true }), n('D3', 'q', { art: 'staccato', lyric: 'i-' }), n('D3', 'q', { art: 'staccato', lyric: 'nant.' }), r('q')]),
      bar(5, restBar(4), [n('G2', 'q', { f: 5, lyric: 'Sec-', slurStart: true }), n('A2', 'q', { lyric: 'onds' }), n('B2', 'q', { lyric: 'in' }), n('A2', 'q', { lyric: 'Bass' })]),
      bar(6, restBar(4), [n('C3', 'q', { lyric: 'G' }), n('B2', 'q', { lyric: 'Pos-' }), n('A2', 'q', { lyric: 'i-' }), n('G2', 'q', { lyric: 'tion,' })]),
      bar(7, restBar(4), [n('G2', 'q', { art: 'staccato', lyric: 'now' }), n('B2', 'q', { art: 'staccato', lyric: 'play' }), n('D3', 'q', { art: 'staccato', lyric: 'thirds' }), n('B2', 'q', { art: 'staccato', lyric: 'with' })]),
      bar(8, restBar(4), [n('G2', 'h.', { lyric: 'ease.', slurEnd: true }), r('q')]),
      // Chords in G cadence (4/4 bar equivalents matching broken I -> blocked I -> V7 -> I)
      bar(9, [r('h'), n('G4', 'q', { f: 1, dyn: 'mp', slurStart: true }), n('B4', 'q')], [n('G2', 'q', { f: 5, slurStart: true }), n('B2', 'q'), n('D3', 'h')]),
      bar(10, [n('D5', 'h'), n(['G4', 'B4', 'D5'], 'h', { f: [1, 3, 5] })], [n(['G2', 'B2', 'D3'], 'h', { f: [5, 3, 1] }), r('h')]),
      bar(11, [r('h'), n(['C5', 'D5'], 'h', { f: [4, 5] })], [n(['F#2', 'C3', 'D3'], 'h', { f: [5, 2, 1] }), r('h')]),
      bar(12, [n(['G4', 'B4', 'D5'], 'w', { slurEnd: true })], [n(['G2', 'B2', 'D3'], 'w', { slurEnd: true })]),
    ],
  },

  // 5. Level 1 Extra: Dinosaur Stomp (l1_idx_7.png p. 51)
  {
    id: 'l1-u15-dinosaur-stomp',
    unitId: 15,
    source: 'level-1',
    sourcePage: 51,
    kind: 'repertoire',
    title: 'Dinosaur Stomp',
    subtitle: 'Level 1 Extra Repertoire · Bass G Position & F# Accidentals',
    tempoLabel: 'Slow and heavy',
    defaultBpm: 96,
    timeSignature: [4, 4],
    keySignature: 'G',
    handPosition: {
      label: 'Bass G L.H. / Middle G R.H. · L.H. 5 on G2 · R.H. 1–3 on G4–B4 (cross L.H. 2 to F#2)',
      lhAnchor: { finger: 5, key: 'G2' },
      rhAnchor: { finger: 1, key: 'G4' },
    },
    practiceTip:
      'Keep the L.H. bass footsteps heavy and accented ("Crash! Boom!"), and cross L.H. finger 2 cleanly to F#2 before stepping back up to G2.',
    measures: [
      bar(1, restBar(4), [n('G2', 'q', { f: 5, art: 'accent', lyric: 'Crash!', dyn: 'f' }), r('q'), n('B2', 'q', { f: 3, art: 'accent', lyric: 'Boom!' }), r('q')]),
      bar(2, restBar(4), [n('C3', 'q', { f: 2, art: 'accent', lyric: 'Thunk!' }), r('q'), n('F#2', 'q', { f: 2, art: 'accent', lyric: 'Make', slurStart: true }), n('G2', 'q', { f: 1, lyric: 'way,' })]),
      bar(3, restBar(4), [n('G2', 'q', { f: 5, art: 'accent', lyric: 'Crash!' }), r('q'), n('B2', 'q', { art: 'accent', lyric: 'Boom!' }), r('q')]),
      bar(4, restBar(4), [n('C3', 'q', { f: 2, art: 'accent', lyric: 'Thunk!' }), r('q'), n('F#2', 'q', { f: 2, art: 'accent', lyric: 'Love', slurStart: true }), n('G2', 'q', { f: 1, lyric: 'to' })]),
      bar(5, restBar(4), [n('G2', 'q', { f: 5, art: 'accent', lyric: 'roar', slurEnd: true }), r('q'), n('B2', 'q', { art: 'accent', lyric: 'and' }), r('q')]),
      bar(6, restBar(4), [n('C3', 'q', { art: 'accent', lyric: 'do' }), r('q'), n('F#2', 'q', { f: 2, art: 'accent', lyric: 'my', slurStart: true }), n('G2', 'q', { f: 1 })]),
      bar(7, restBar(4), [n('D3', 'q', { f: 1, art: 'accent', lyric: 'pre-' }), n('C3', 'q', { lyric: 'his-' }), n('B2', 'q', { lyric: 'tor-' }), n('A2', 'q', { lyric: 'ic' })]),
      bar(8, restBar(4), [n('D3', 'q', { art: 'accent', lyric: 'danc-' }), n('C3', 'q', { lyric: 'ing,' }), n('B2', 'q', { lyric: 'All' }), n('A2', 'q', { lyric: 'the', slurEnd: true })]),
      bar(9, [r('q'), n(['G4', 'B4'], 'q', { f: [1, 3], lyric: 'tree' }), r('q'), n(['G4', 'B4'], 'q', { lyric: 'trunks' })], [n('G2', 'q', { art: 'accent' }), r('q'), n('B2', 'q', { art: 'accent' }), r('q')]),
      bar(10, [r('q'), n(['A4', 'C5'], 'q', { f: [1, 4], lyric: 'break,' }), r('h')], [n('C3', 'q', { art: 'accent' }), r('q'), n('F#2', 'q', { f: 2, art: 'accent', lyric: 'the', slurStart: true }), n('G2', 'q', { f: 1, lyric: 'earth' })]),
      bar(11, [r('q'), n(['G4', 'B4'], 'q', { lyric: 'cracks' }), r('q'), n(['G4', 'B4'], 'q', { lyric: 'and' })], [n('G2', 'q', { art: 'accent', slurEnd: true }), r('q'), n('B2', 'q', { art: 'accent' }), r('q')]),
      bar(12, [r('q'), n(['A4', 'C5'], 'q', { lyric: 'shakes,' }), r('h')], [n('C3', 'q', { art: 'accent' }), r('q'), n('F#2', 'q', { f: 2, art: 'accent', lyric: 'Love', slurStart: true }), n('G2', 'q', { f: 1, lyric: 'to' })]),
      bar(13, [r('q'), n(['G4', 'B4'], 'q', { lyric: 'roar' }), r('q'), n(['G4', 'B4'], 'q', { lyric: 'and' })], [n('G2', 'q', { art: 'accent', slurEnd: true }), r('q'), n('B2', 'q', { art: 'accent' }), r('q')]),
      bar(14, [r('q'), n(['A4', 'C5'], 'q', { lyric: 'do' }), r('q'), n(['F#4', 'C5'], 'q', { f: [1, 4], lyric: 'the' })], [n('C3', 'q', { art: 'accent' }), r('q'), n('F#2', 'q', { f: 2, art: 'accent' }), r('q')]),
      bar(15, [n('D5', 'q', { f: 5, art: 'accent', lyric: 'Di-' }), n('C5', 'q', { art: 'accent', lyric: 'no-' }), n('B4', 'h', { art: 'accent', lyric: 'saur' })], [n('D3', 'q', { f: 1, art: 'accent' }), n('C3', 'q', { art: 'accent' }), n('B2', 'h', { art: 'accent' })]),
      bar(16, [n('G4', 'q', { art: 'accent', lyric: 'Stomp!' }), r('q'), r('h')], [n('G2', 'q', { art: 'accent' }), r('q'), n('G1', 'q', { f: 3, art: 'accent' }), r('q')]),
    ],
  },
];
