import { bar, n, r, restBar } from '../helpers';
import type { CourseUnit, Piece } from '../schema';

export const UNIT_2: CourseUnit = {
  id: 2,
  title: 'Orientation to the Staff',
  subtitle:
    'The Grand Staff, 4/4 & 3/4 time signatures, reading 2nds (steps) around Middle C (A–B–C–D–E–F), ties, accents, and legato slurs.',
  ready: true,
  concepts: [
    {
      title: 'The Grand Staff & Middle C',
      summary:
        'Treble clef (top) covers notes above Middle C; Bass clef (bottom) covers notes below. Middle C sits on its own ledger line right between the two staves.',
      tryKeys: ['A3', 'B3', 'C4', 'D4', 'E4', 'F4'],
      tryLabel: 'Play A–B–C–D–E–F across Middle C',
    },
    {
      title: 'Reading Steps (2nds) & Ties',
      summary:
        'A 2nd moves line-to-space or space-to-line. A tie joins two identical notes — play the first once and hold for the combined duration.',
      tryKeys: ['B3', 'C4', 'D4', 'E4'],
      tryLabel: 'Step smoothly B–C–D–E',
    },
    {
      title: 'Legato Touch & Slurs',
      summary:
        'A curved slur over different notes means legato (smooth and connected): release each key just as the next finger sinks in.',
      tryKeys: ['C4', 'D4', 'E4', 'F4', 'G4'],
      tryLabel: 'Walk smoothly up C–D–E–F–G',
    },
  ],
};

export const UNIT_2_PIECES: Piece[] = [
  {
    id: 'a1-u2-yankee-doodle',
    unitId: 2,
    source: 'adult-book-1',
    sourcePage: 32,
    kind: 'repertoire',
    title: 'Yankee Doodle',
    subtitle: 'Traditional · 4/4 Time Signature',
    tempoLabel: 'Cheerfully',
    defaultBpm: 108,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'Middle C Position · L.H. 3–2–1 on G3–A3–B3 · R.H. 1–4 on C4–F4',
      lhAnchor: { finger: 1, key: 'B3' },
      rhAnchor: { finger: 1, key: 'C4' },
    },
    practiceTip:
      'Keep both hands resting quietly near Middle C so the handoff from R.H. C4 to L.H. B3 feels effortless.',
    measures: [
      bar(1, [n('C4', 'q', { f: 1, lyric: 'Yan-', dyn: 'f' }), n('C4', 'q', { lyric: 'kee' }), n('D4', 'q', { f: 2, lyric: 'Doo-' }), n('E4', 'q', { f: 3, lyric: 'dle' })], restBar(4), {
        duet: { rh: [r('q'), n(['C4', 'E4'], 'q'), r('q'), n(['C4', 'E4'], 'q')], lh: [n('C3', 'h'), n('G2', 'h')] },
      }),
      bar(2, [n('C4', 'q', { f: 1, lyric: 'went' }), n('E4', 'q', { f: 3, lyric: 'to' }), n('D4', 'h', { f: 2, lyric: 'town' })], restBar(4), {
        duet: { rh: [r('q'), n(['C4', 'E4'], 'q'), r('q'), n(['B3', 'D4'], 'q')], lh: [n('C3', 'h'), n('G2', 'h')] },
      }),
      bar(3, [n('C4', 'q', { f: 1, lyric: 'rid-' }), n('C4', 'q', { lyric: 'ing' }), n('D4', 'q', { f: 2, lyric: 'on' }), n('E4', 'q', { f: 3, lyric: 'a' })], restBar(4), {
        duet: { rh: [r('q'), n(['C4', 'E4'], 'q'), r('q'), n(['C4', 'E4'], 'q')], lh: [n('C3', 'h'), n('G2', 'h')] },
      }),
      bar(4, [n('C4', 'h', { f: 1, lyric: 'po-' }), r('h')], [r('h'), n('B3', 'h', { f: 1, lyric: 'ny,' })], {
        duet: { rh: [r('q'), n(['C4', 'E4'], 'q'), r('q'), n(['B3', 'D4'], 'q')], lh: [n('C3', 'h'), n('G2', 'h')] },
      }),
      bar(5, [n('C4', 'q', { f: 1, lyric: 'stuck' }), n('C4', 'q', { lyric: 'a' }), n('D4', 'q', { f: 2, lyric: 'feath-' }), n('E4', 'q', { f: 3, lyric: 'er' })], restBar(4), {
        duet: { rh: [n('E3', 'h'), n('G3', 'h')], lh: [n('C3', 'w')] },
      }),
      bar(6, [n('F4', 'q', { f: 4, lyric: 'in' }), n('E4', 'q', { f: 3, lyric: 'his' }), n('D4', 'q', { f: 2, lyric: 'cap' }), n('C4', 'q', { f: 1, lyric: 'and' })], restBar(4), {
        duet: { rh: [n('A3', 'h'), n('G3', 'h')], lh: [n('F2', 'h'), n('E2', 'h')] },
      }),
      bar(7, restBar(4), [n('B3', 'q', { f: 1, lyric: 'called' }), n('G3', 'q', { f: 3, lyric: 'it' }), n('A3', 'q', { f: 2, lyric: 'mac-' }), n('B3', 'q', { f: 1, lyric: 'a-' })], {
        duet: { rh: [n('D4', 'h'), n('F3', 'h')], lh: [n('G2', 'w')] },
      }),
      bar(8, [n('C4', 'h', { f: 1, lyric: 'ro-' }), n('C4', 'h', { lyric: 'ni!' })], restBar(4), {
        duet: { rh: [n(['C4', 'E4'], 'h'), n(['C4', 'E4'], 'h')], lh: [n('C3', 'h'), n('C3', 'h')] },
      }),
    ],
  },

  {
    id: 'a1-u2-clock-tower-bells',
    unitId: 2,
    source: 'adult-book-1',
    sourcePage: 33,
    kind: 'repertoire',
    title: 'Clock Tower Bells',
    subtitle: 'Traditional · 3/4 Time & Damper Pedal',
    tempoLabel: 'Moderately',
    defaultBpm: 92,
    timeSignature: [3, 4],
    keySignature: 'C',
    handPosition: {
      label: 'L.H. 3 on G3 · R.H. 1–2–3 on C4–D4–E4',
      lhAnchor: { finger: 3, key: 'G3' },
      rhAnchor: { finger: 1, key: 'C4' },
    },
    practiceTip:
      'Count "1–2–3" smoothly. Hold the damper pedal (if attached) to let the bell tones ring together.',
    measures: [
      bar(1, [n('E4', 'q', { f: 3, dyn: 'f' }), n('C4', 'q', { f: 1 }), n('D4', 'q', { f: 2 })], restBar(3), { pedal: 'down' }),
      bar(2, restBar(3), [n('G3', 'h.', { f: 3 })], { pedal: 'hold' }),
      bar(3, [r('q'), n('D4', 'q', { f: 2 }), n('E4', 'q', { f: 3 })], [n('G3', 'q', { f: 3 }), r('h')], { pedal: 'hold' }),
      bar(4, [n('C4', 'h.', { f: 1 })], restBar(3), { pedal: 'hold' }),
      bar(5, [n('E4', 'q', { f: 3 }), n('D4', 'q', { f: 2 }), n('C4', 'q', { f: 1 })], restBar(3), { pedal: 'hold' }),
      bar(6, restBar(3), [n('G3', 'h.', { f: 3 })], { pedal: 'hold' }),
      bar(7, [r('q'), n('D4', 'q', { f: 2 }), n('E4', 'q', { f: 3 })], [n('G3', 'q'), r('h')], { pedal: 'hold' }),
      bar(8, [n('C4', 'h.', { f: 1 })], restBar(3), { pedal: 'lift-end' }),
    ],
  },

  {
    id: 'a1-u2-catch-falling-star',
    unitId: 2,
    source: 'adult-book-1',
    sourcePage: 35,
    kind: 'repertoire',
    title: 'Catch a Falling Star',
    subtitle: 'Paul Vance & Lee Pockriss · The Tie',
    tempoLabel: 'Cheerfully',
    defaultBpm: 108,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'L.H. 3–2–1 on A3–B3–C4 · R.H. 1–2 on D4–E4',
      lhAnchor: { finger: 2, key: 'B3' },
      rhAnchor: { finger: 1, key: 'D4' },
    },
    practiceTip:
      'Watch the tied whole notes at the end ("day___") — strike Bass A once and hold for 8 full counts, and hold the damper pedal across mm. 7–8!',
    measures: [
      bar(1, restBar(4), [n('C4', 'q', { lyric: 'Catch', dyn: 'mf' }), n('B3', 'q', { f: 2, lyric: 'a' }), n('C4', 'q', { lyric: 'fall-' }), n('B3', 'q', { lyric: 'ing' })], {
        duet: { rh: [n(['C4', 'E4', 'G4'], 'h'), n(['C4', 'E4', 'G4'], 'h')], lh: [n('C3', 'h'), n('G2', 'h')] },
      }),
      bar(2, restBar(4), [n('C4', 'h', { lyric: 'star' }), n('C4', 'h', { lyric: 'and' })], {
        duet: { rh: [n(['C4', 'E4', 'G4'], 'h'), n(['C4', 'E4', 'G4'], 'h')], lh: [n('C3', 'h'), n('G2', 'h')] },
      }),
      bar(3, [n('D4', 'q', { f: 1, lyric: 'put' }), n('D4', 'q', { lyric: 'it' }), n('D4', 'q', { lyric: 'in' }), n('D4', 'q', { lyric: 'your' })], restBar(4), {
        duet: { rh: [n(['B3', 'F4', 'G4'], 'h'), n(['B3', 'F4', 'G4'], 'h')], lh: [n('G2', 'h'), n('B2', 'h')] },
      }),
      bar(4, [n('D4', 'h', { lyric: 'pock-' }), n('E4', 'h', { lyric: 'et,' })], restBar(4), {
        duet: { rh: [n(['B3', 'F4', 'G4'], 'h'), n(['B3', 'F4', 'G4'], 'h')], lh: [n('G2', 'h'), n('B2', 'h')] },
      }),
      bar(5, [n('D4', 'q', { lyric: 'nev-' }), n('D4', 'q', { lyric: 'er' }), n('D4', 'q', { lyric: 'let' }), n('D4', 'q', { lyric: 'it' })], restBar(4), {
        duet: { rh: [n(['B3', 'F4', 'G4'], 'h'), n(['B3', 'F4', 'G4'], 'h')], lh: [n('G2', 'h'), n('D3', 'h')] },
      }),
      bar(6, [n('D4', 'h', { lyric: 'fade' }), r('h')], [r('h'), n('C4', 'h', { f: 1, lyric: 'a-' })], {
        duet: { rh: [n(['B3', 'F4', 'G4'], 'h'), n(['C4', 'E4', 'G4'], 'h')], lh: [n('G2', 'h'), n('C3', 'h')] },
      }),
      bar(7, [r('h'), n('E4', 'h', { f: 2, dyn: 'p', tieStart: true })], [n('C4', 'h', { lyric: 'way.' }), r('h')], {
        pedal: 'down',
        duet: { rh: [n(['C4', 'E4', 'G4'], 'h'), n(['C4', 'E4', 'G4'], 'h')], lh: [n('C3', 'h'), n('G2', 'h')] },
      }),
      bar(8, [n('E4', 'w', { tieEnd: true })], restBar(4), {
        pedal: 'lift-end',
        duet: { rh: [n(['C4', 'E4', 'G4'], 'w')], lh: [n('C3', 'w')] },
      }),
      bar(9, restBar(4), [n('C4', 'q', { lyric: 'Catch', dyn: 'mf' }), n('B3', 'q', { lyric: 'a' }), n('C4', 'q', { lyric: 'fall-' }), n('B3', 'q', { lyric: 'ing' })], {
        duet: { rh: [n(['C4', 'E4', 'G4'], 'h'), n(['C4', 'E4', 'G4'], 'h')], lh: [n('C3', 'h'), n('G2', 'h')] },
      }),
      bar(10, restBar(4), [n('C4', 'h', { lyric: 'star' }), n('C4', 'h', { lyric: 'and' })], {
        duet: { rh: [n(['C4', 'E4', 'G4'], 'h'), n(['C4', 'E4', 'G4'], 'h')], lh: [n('C3', 'h'), n('G2', 'h')] },
      }),
      bar(11, [n('D4', 'q', { f: 1, lyric: 'put' }), n('D4', 'q', { lyric: 'it' }), n('D4', 'q', { lyric: 'in' }), n('D4', 'q', { lyric: 'your' })], restBar(4), {
        duet: { rh: [n(['B3', 'F4', 'G4'], 'h'), n(['B3', 'F4', 'G4'], 'h')], lh: [n('G2', 'h'), n('B2', 'h')] },
      }),
      bar(12, [n('D4', 'h', { lyric: 'pock-' }), n('E4', 'h', { lyric: 'et,' })], restBar(4), {
        duet: { rh: [n(['B3', 'F4', 'G4'], 'h'), n(['B3', 'F4', 'G4'], 'h')], lh: [n('G2', 'h'), n('B2', 'h')] },
      }),
      bar(13, [n('D4', 'q', { lyric: 'save' }), n('D4', 'q', { lyric: 'it' }), n('D4', 'q', { lyric: 'for' }), n('D4', 'q', { lyric: 'a' })], restBar(4), {
        duet: { rh: [n(['B3', 'F4', 'G4'], 'h'), n(['B3', 'F4', 'G4'], 'h')], lh: [n('G2', 'h'), n('D3', 'h')] },
      }),
      bar(14, [n('D4', 'h', { lyric: 'rain-' }), r('h')], [r('h'), n('C4', 'h', { lyric: 'y' })], {
        duet: { rh: [n(['B3', 'F4', 'G4'], 'h'), n(['B3', 'F4', 'G4'], 'h')], lh: [n('G2', 'h'), n('G2', 'h')] },
      }),
      bar(15, restBar(4), [n('A3', 'w', { lyric: 'day.', tieStart: true })], {
        duet: { rh: [n(['C4', 'E4', 'G4'], 'w')], lh: [n('C3', 'w')] },
      }),
      bar(16, restBar(4), [n('A3', 'w', { tieEnd: true })], {
        duet: { rh: [n(['C4', 'E4', 'G4'], 'w')], lh: [n('C3', 'w')] },
      }),
    ],
  },

  {
    id: 'a1-u2-russian-folk-song',
    unitId: 2,
    source: 'adult-book-1',
    sourcePage: 36,
    kind: 'repertoire',
    title: 'Russian Folk Song',
    subtitle: 'Traditional Russian · Bass A & Accented 3rds',
    tempoLabel: 'With spirit',
    defaultBpm: 104,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'L.H. 3–2–1 on A3–B3–C4 · R.H. 1–2–3 on C4–D4–E4',
      lhAnchor: { finger: 3, key: 'A3' },
      rhAnchor: { finger: 1, key: 'C4' },
    },
    practiceTip:
      'Give the accented chords (mm. 1, 4, 13) crisp energy, then drop cleanly to piano (p) in m. 10 for dramatic contrast.',
    measures: [
      // A (1-3)
      bar(
        1,
        [n(['C4', 'E4'], 'q', { f: [1, 3], art: 'accent', dyn: 'f' }), n(['C4', 'E4'], 'q', { art: 'accent' }), n(['C4', 'E4'], 'q', { art: 'accent' }), n(['C4', 'E4'], 'q', { art: 'accent' })],
        [n('A3', 'q', { f: 3, art: 'accent' }), n('A3', 'q', { art: 'accent' }), n('A3', 'q', { art: 'accent' }), n('A3', 'q', { art: 'accent' })],
        {
          cue: 'A',
          duet: { rh: [n(['C4', 'E4'], 'q'), n(['C4', 'E4'], 'q'), n(['C4', 'E4'], 'q'), n(['C4', 'E4'], 'q')], lh: [n('A2', 'h'), n('E2', 'h')] },
        }
      ),
      bar(2, [n('E4', 'q'), n('E4', 'q'), n('D4', 'q'), n('D4', 'q')], restBar(4)),
      bar(3, restBar(4), [n('C4', 'h'), n('B3', 'h')]),
      // A repeat (4-6)
      bar(
        4,
        [n(['C4', 'E4'], 'q', { art: 'accent' }), n(['C4', 'E4'], 'q', { art: 'accent' }), n(['C4', 'E4'], 'q', { art: 'accent' }), n(['C4', 'E4'], 'q', { art: 'accent' })],
        [n('A3', 'q', { art: 'accent' }), n('A3', 'q', { art: 'accent' }), n('A3', 'q', { art: 'accent' }), n('A3', 'q', { art: 'accent' })],
        { cue: 'A' }
      ),
      bar(5, [n('E4', 'q'), n('E4', 'q'), n('D4', 'q'), n('D4', 'q')], restBar(4)),
      bar(6, restBar(4), [n('C4', 'h'), n('B3', 'h')]),
      // B (7-9)
      bar(7, [r('h.'), n('C4', 'q', { f: 1 })], [n('B3', 'h.', { f: 2 }), r('q')], { cue: 'B' }),
      bar(8, [n('D4', 'q'), n('E4', 'q'), n('D4', 'q'), n('C4', 'q')], restBar(4)),
      bar(9, restBar(4), [n('B3', 'h'), n('A3', 'h')]),
      // B repeat p (10-12)
      bar(10, [r('h.'), n('C4', 'q')], [n('B3', 'h.', { dyn: 'p' }), r('q')], { cue: 'B' }),
      bar(11, [n('D4', 'q'), n('E4', 'q'), n('D4', 'q'), n('C4', 'q')], restBar(4)),
      bar(12, restBar(4), [n('B3', 'h'), n('A3', 'h')]),
      // A1 finale f (13-16)
      bar(
        13,
        [n(['C4', 'E4'], 'q', { art: 'accent', dyn: 'f' }), n(['C4', 'E4'], 'q', { art: 'accent' }), n(['C4', 'E4'], 'q', { art: 'accent' }), n(['C4', 'E4'], 'q', { art: 'accent' })],
        [n('A3', 'q', { art: 'accent' }), n('A3', 'q', { art: 'accent' }), n('A3', 'q', { art: 'accent' }), n('A3', 'q', { art: 'accent' })],
        { cue: 'A¹' }
      ),
      bar(14, [n('E4', 'q'), n('E4', 'q'), n('D4', 'q'), n('D4', 'q')], restBar(4)),
      bar(15, [r('h'), n('E4', 'h', { f: 3 })], [n('B3', 'h'), r('h')]),
      bar(16, restBar(4), [n('A3', 'w')]),
    ],
  },

  {
    id: 'a1-u2-midnight-ride',
    unitId: 2,
    source: 'adult-book-1',
    sourcePage: 38,
    kind: 'repertoire',
    title: 'Midnight Ride',
    subtitle: 'Treble F · Legato Slurs in 3/4',
    tempoLabel: 'Fast, urgent',
    defaultBpm: 116,
    timeSignature: [3, 4],
    keySignature: 'C',
    handPosition: {
      label: 'L.H. 3–2–1 on A3–B3–C4 · R.H. 1–2–3 on D4–E4–F4',
      lhAnchor: { finger: 1, key: 'C4' },
      rhAnchor: { finger: 2, key: 'E4' },
    },
    practiceTip:
      'Lean gently on beat 1 of each measure ("ONE-two-three") to feel the galloping 3/4 momentum.',
    measures: [
      bar(1, restBar(3), [n('C4', 'q', { f: 1, art: 'accent', dyn: 'f', slurStart: true }), n('B3', 'q'), n('A3', 'q')]),
      bar(2, restBar(3), [n('C4', 'q', { art: 'accent' }), n('B3', 'q'), n('A3', 'q')]),
      bar(3, restBar(3), [n('C4', 'q', { art: 'accent' }), n('B3', 'q'), n('A3', 'q')]),
      bar(4, [n('E4', 'h.', { f: 2, art: 'accent', slurEnd: true })], restBar(3)),
      bar(5, [n('F4', 'q', { f: 3, art: 'accent', slurStart: true }), n('E4', 'q'), n('D4', 'q')], restBar(3)),
      bar(6, [n('E4', 'h.', { slurEnd: true })], restBar(3)),
      bar(7, [n('F4', 'q', { dyn: 'p', slurStart: true }), n('E4', 'q'), n('D4', 'q')], restBar(3)),
      bar(8, [n('E4', 'h.', { slurEnd: true })], restBar(3)),
      bar(9, restBar(3), [n('C4', 'q', { art: 'accent', dyn: 'f', slurStart: true }), n('B3', 'q'), n('A3', 'q')]),
      bar(10, restBar(3), [n('C4', 'q', { art: 'accent' }), n('B3', 'q'), n('A3', 'q')]),
      bar(11, restBar(3), [n('C4', 'q', { art: 'accent' }), n('B3', 'q'), n('A3', 'q')]),
      bar(12, [n('E4', 'h.', { f: 2, art: 'accent', slurEnd: true })], restBar(3)),
      bar(13, [n('F4', 'q', { f: 3, art: 'accent', slurStart: true }), n('E4', 'q'), n('D4', 'q')], restBar(3)),
      bar(14, [n('E4', 'h.', { slurEnd: true })], restBar(3)),
      bar(15, restBar(3), [n('B3', 'q', { f: 2, art: 'accent', slurStart: true }), n('C4', 'q'), n('B3', 'q')]),
      bar(16, restBar(3), [n('A3', 'h.', { slurEnd: true })]),
      bar(17, [n('F4', 'q', { dyn: 'p', slurStart: true }), n('E4', 'q'), n('D4', 'q')], restBar(3)),
      bar(18, [n('E4', 'h.', { slurEnd: true })], restBar(3)),
      bar(19, restBar(3), [n('B3', 'q', { slurStart: true }), n('C4', 'q'), n('B3', 'q')], { cue: 'rit.' }),
      bar(20, restBar(3), [n('A3', 'h.', { slurEnd: true })]),
    ],
  },

  // --- Woven Faber Piano Adventures Level 1 Extra Repertoire ---
  {
    id: 'l1-u2-firefly',
    unitId: 2,
    source: 'level-1',
    sourcePage: 4,
    kind: 'repertoire',
    title: 'Firefly',
    subtitle: 'Level 1 Extra Repertoire · C Position',
    tempoLabel: 'Moderately',
    defaultBpm: 96,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'C Position · L.H. 5 on C3 · R.H. 1 on C4',
      lhAnchor: { finger: 5, key: 'C3' },
      rhAnchor: { finger: 1, key: 'C4' },
    },
    practiceTip:
      'Spot the skips (G–E and G–E in L.H., C–E–G in m. 13) before you start, and keep L.H. finger 1 ready on G3 for measure 4.',
    measures: [
      bar(1, [n('G4', 'q', { f: 5, lyric: 'Fire', dyn: 'mf' }), n('G4', 'q', { lyric: '-' }), n('E4', 'h', { lyric: 'fly,' })], restBar(4), {
        duet: { rh: [n('E3', 'q'), n('G3', 'q'), n('C4', 'h')], lh: [n('C3', 'w')] },
      }),
      bar(2, [n('G4', 'q', { lyric: 'fire' }), n('G4', 'q', { lyric: '-' }), n('E4', 'h', { lyric: 'fly,' })], restBar(4), {
        duet: { rh: [n('E3', 'q'), n('G3', 'q'), n('C4', 'h')], lh: [n('C3', 'w')] },
      }),
      bar(3, [n('F4', 'q', { lyric: 'light-' }), n('F4', 'q', { lyric: 'ing' }), n('D4', 'q', { lyric: 'up' }), n('F4', 'q', { lyric: 'the' })], restBar(4), {
        duet: { rh: [n('D3', 'q'), n('F3', 'q'), n('B3', 'h')], lh: [n('G2', 'w')] },
      }),
      bar(4, [n('E4', 'q', { lyric: 'eve-' }), n('E4', 'q', { lyric: 'ning' }), r('h')], [r('h'), n('G3', 'h', { f: 1, lyric: 'sky,' })], {
        duet: { rh: [n('E3', 'h'), n('B3', 'h')], lh: [n('C3', 'h'), n('G2', 'h')] },
      }),
      bar(5, [n('C4', 'q', { lyric: 'As' }), r('q'), n('D4', 'q', { lyric: 'fly' }), r('q')], [r('q'), n('G3', 'q', { lyric: 'you' }), r('q'), n('G3', 'q', { lyric: 'your' })], {
        duet: { rh: [n(['E3', 'G3'], 'h'), n(['E3', 'G3'], 'h')], lh: [n('C3', 'w')] },
      }),
      bar(6, [n('E4', 'q', { lyric: 'ti-' }), r('q'), n('F4', 'q', { lyric: 'light' }), r('q')], [r('q'), n('G3', 'q', { lyric: '-ny' }), r('q'), n('G3', 'q', { lyric: 'will' })], {
        duet: { rh: [n(['F3', 'G3'], 'h'), n(['F3', 'G3'], 'h')], lh: [n('G2', 'w')] },
      }),
      bar(7, [n('G4', 'h', { lyric: 'shine' }), n('F4', 'q', { lyric: 'through' }), n('E4', 'q', { lyric: 'the' })], restBar(4), {
        duet: { rh: [n(['E3', 'G3'], 'h'), n(['D3', 'F3'], 'h')], lh: [n('C3', 'h'), n('G2', 'h')] },
      }),
      bar(8, [n('D4', 'w', { lyric: 'night.' })], restBar(4), {
        duet: { rh: [n(['E3', 'G3', 'C4'], 'w')], lh: [n('C3', 'w')] },
      }),
      bar(9, restBar(4), [n('G3', 'q', { f: 1, lyric: 'Fire' }), n('G3', 'q', { lyric: '-' }), n('E3', 'h', { lyric: 'fly,' })], {
        duet: { rh: [n('E3', 'q'), n('G3', 'q'), n('C4', 'h')], lh: [n('C3', 'w')] },
      }),
      bar(10, restBar(4), [n('G3', 'q', { lyric: 'fire' }), n('G3', 'q', { lyric: '-' }), n('E3', 'h', { lyric: 'fly,' })], {
        duet: { rh: [n('E3', 'q'), n('G3', 'q'), n('C4', 'h')], lh: [n('C3', 'w')] },
      }),
      bar(11, [r('h'), n('C4', 'q', { lyric: 'light-' }), n('E4', 'q', { lyric: 'ning' })], [n('D3', 'q', { f: 3, lyric: 'you' }), n('G3', 'q', { lyric: 'make' }), r('h')], {
        duet: { rh: [n(['E3', 'G3'], 'h'), n(['F3', 'G3'], 'h')], lh: [n('C3', 'h'), n('B2', 'h')] },
      }),
      bar(12, [n('D4', 'q', { lyric: 'in' }), n('D4', 'q', { lyric: 'the' }), r('h')], [r('h'), n('G3', 'h', { lyric: 'sky.' })], {
        duet: { rh: [n(['E3', 'G3'], 'h'), n(['D3', 'G3'], 'h')], lh: [n('A2', 'h'), n('G2', 'h')] },
      }),
      bar(13, [n('C4', 'q', { lyric: 'First', dyn: 'p' }), n('E4', 'q', { lyric: "you're" }), n('G4', 'h', { lyric: 'here,' })], restBar(4), {
        duet: { rh: [n(['E3', 'G3'], 'w')], lh: [n('C3', 'w')] },
      }),
      bar(14, restBar(4), [n('C3', 'q', { lyric: 'then' }), n('E3', 'q', { lyric: "you're" }), n('G3', 'h', { lyric: 'there,' })], {
        duet: { rh: [n(['E3', 'G3'], 'w')], lh: [n('C3', 'w')] },
      }),
      bar(15, [n('D4', 'q', { lyric: 'twink-', dyn: 'mf' }), n('F4', 'q', { lyric: 'ling' }), n('E4', 'q', { lyric: 'ev-' }), r('q')], [r('h.'), n('G3', 'q', { lyric: '-ery-' })], {
        duet: { rh: [n(['F3', 'A3'], 'h'), n(['F3', 'G3'], 'h')], lh: [n('F2', 'h'), n('G2', 'h')] },
      }),
      bar(16, [n('C4', 'w', { lyric: 'where.' })], restBar(4), {
        duet: { rh: [n(['E3', 'G3', 'C4'], 'w')], lh: [n('C3', 'w')] },
      }),
    ],
  },

  {
    id: 'l1-u2-legato-steps',
    unitId: 2,
    source: 'level-1',
    sourcePage: 6,
    kind: 'warmup',
    title: 'Legato Steps',
    subtitle: 'Level 1 Extra Repertoire · Smooth Slurs',
    tempoLabel: 'Gliding smoothly',
    defaultBpm: 92,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'C Position · L.H. 1 on G3 · R.H. 1 on C4',
      lhAnchor: { finger: 1, key: 'G3' },
      rhAnchor: { finger: 1, key: 'C4' },
    },
    practiceTip:
      'Walk smoothly from finger to finger with zero gaps, then taper softer into the final dotted half note.',
    measures: [
      bar(1, [n('C4', 'q', { f: 1, dyn: 'mf', slurStart: true }), n('D4', 'q'), n('C4', 'q'), n('D4', 'q')], restBar(4)),
      bar(2, [n('E4', 'q'), n('F4', 'q'), n('G4', 'q', { slurEnd: true }), r('q')], restBar(4)),
      bar(3, restBar(4), [n('G3', 'q', { f: 1, slurStart: true }), n('F3', 'q'), n('G3', 'q'), n('F3', 'q')]),
      bar(4, restBar(4), [n('E3', 'h'), n('D3', 'h')], { cue: 'get softer' }),
      bar(5, restBar(4), [n('C3', 'h.', { dyn: 'p', slurEnd: true }), r('q')]),
    ],
  },
];
