import { bar, n, r, restBar } from '../helpers';
import type { CourseUnit, Piece } from '../schema';

export const UNIT_1: CourseUnit = {
  id: 1,
  title: 'Introduction to Playing',
  subtitle:
    'Keyboard geography, finger numbers (1–5), black-key groups, white-key alphabet, intervals of 2nds & 3rds, and the C Pentascale.',
  ready: true,
  concepts: [
    {
      title: 'Rounded Hand & Finger Numbers',
      summary:
        'Thumbs are 1, index 2, middle 3, ring 4, pinky 5. Let your arms hang loosely, curve your fingers softly, and play the thumb on its side tip.',
      tryKeys: ['C4', 'D4', 'E4', 'F4', 'G4'],
      tryLabel: 'Play R.H. 1–2–3–4–5 on C–D–E–F–G',
    },
    {
      title: '2 & 3 Black-Key Landmarks',
      summary:
        'Use the alternating groups of 2 and 3 black keys to locate every white key instantly — D sits right in the middle of the 2-black-key group.',
      tryKeys: ['C#4', 'D#4', 'F#4', 'G#4', 'A#4'],
      tryLabel: 'Feel the 2-black and 3-black groups',
    },
    {
      title: 'Steps (2nds), Skips (3rds) & Dynamics',
      summary:
        'A 2nd moves to the very next key; a 3rd skips one key (played broken or blocked together). Notice piano (p, soft) and forte (f, loud).',
      tryKeys: ['C4', 'E4'],
      tryLabel: 'Play a blocked 3rd (C + E together)',
    },
  ],
};

export const UNIT_1_PIECES: Piece[] = [
  {
    id: 'a1-u1-amazing-grace',
    unitId: 1,
    source: 'adult-book-1',
    sourcePage: 12,
    kind: 'pre-staff',
    title: 'Amazing Grace',
    subtitle: 'Words by John Newton · Early American Melody',
    tempoLabel: 'Slowly',
    defaultBpm: 72,
    timeSignature: [3, 4],
    keySignature: 'C',
    handPosition: {
      label: 'Black Keys · L.H. 3–2 on C#–D# · R.H. 1–2–3–5 on F#–G#–A#–C#',
      lhAnchor: { finger: 3, key: 'C#4' },
      rhAnchor: { finger: 1, key: 'F#4' },
    },
    practiceTip:
      'Find the 2-black-key group with L.H. 3–2 and the 3-black-key group with R.H. 1–2–3 (plus 5 on high C#). Listen for long, singing tones.',
    measures: [
      bar(1, [r('q')], [n('C#4', 'q', { f: 3, lyric: 'A-', dyn: 'f' })], {
        pickup: true,
        duet: { rh: [r('q')], lh: [r('q')] },
      }),
      bar(
        2,
        [n('F#4', 'h', { f: 1, lyric: 'maz-' }), n('A#4', '8', { f: 3, lyric: 'ing' }), n('F#4', '8', { f: 1 })],
        restBar(3),
        { duet: { rh: [n(['F#3', 'A#3'], 'h.')], lh: [n('F#2', 'h.')] } }
      ),
      bar(
        3,
        [n('A#4', 'h', { f: 3, lyric: 'grace,' }), n('G#4', 'q', { f: 2, lyric: 'how' })],
        restBar(3),
        { duet: { rh: [n(['F#3', 'C#4'], 'h.')], lh: [n('F#2', 'h.')] } }
      ),
      bar(
        4,
        [n('F#4', 'h', { f: 1, lyric: 'sweet' }), r('q')],
        [r('h'), n('D#4', 'q', { f: 2, lyric: 'the' })],
        { duet: { rh: [n(['F#3', 'B3'], 'h.')], lh: [n('B2', 'h.')] } }
      ),
      bar(
        5,
        restBar(3),
        [n('C#4', 'h', { f: 3, lyric: 'sound' }), n('C#4', 'q', { lyric: 'that' })],
        { duet: { rh: [n(['F#3', 'A#3'], 'h.')], lh: [n('F#2', 'h.')] } }
      ),
      bar(
        6,
        [n('F#4', 'h', { f: 1, lyric: 'saved' }), n('A#4', '8', { f: 3, lyric: 'a' }), n('F#4', '8', { f: 1 })],
        restBar(3),
        { duet: { rh: [n(['F#3', 'A#3'], 'h.')], lh: [n('F#2', 'h.')] } }
      ),
      bar(
        7,
        [n('A#4', 'h', { f: 3, lyric: 'wretch' }), n('G#4', 'q', { f: 2, lyric: 'like' })],
        restBar(3),
        { duet: { rh: [n(['F#3', 'A#3'], 'h.')], lh: [n('D#2', 'h.')] } }
      ),
      bar(
        8,
        [n('C#5', 'h.', { f: 5, lyric: 'me!' })],
        restBar(3),
        { duet: { rh: [n(['G#3', 'C#4'], 'h.')], lh: [n('C#3', 'h.')] } }
      ),
      bar(
        9,
        [r('h'), n('A#4', 'q', { f: 3, lyric: 'I' })],
        restBar(3),
        { duet: { rh: [n(['G#3', 'C#4'], 'h.')], lh: [n('C#3', 'h.')] } }
      ),
      bar(
        10,
        [n('C#5', 'h', { f: 5, lyric: 'once' }), n('C#5', '8', { f: 5, lyric: 'was' }), n('A#4', '8', { f: 3 })],
        restBar(3),
        { duet: { rh: [n(['F#3', 'A#3'], 'h.')], lh: [n('F#2', 'h.')] } }
      ),
      bar(
        11,
        [n('F#4', 'h', { f: 1, lyric: 'lost,' }), r('q')],
        [r('h'), n('C#4', 'q', { f: 3, lyric: 'but' })],
        { duet: { rh: [n(['F#3', 'A#3'], 'h.')], lh: [n('F#2', 'h.')] } }
      ),
      bar(
        12,
        [r('h'), n('F#4', 'q', { f: 1, lyric: 'am' })],
        [n('D#4', 'h', { f: 2, lyric: 'now' }), r('q')],
        { duet: { rh: [n(['F#3', 'B3'], 'h.')], lh: [n('B2', 'h.')] } }
      ),
      bar(
        13,
        restBar(3),
        [n('D#4', '8', { f: 2 }), n('C#4', '8', { f: 3 }), n('C#4', 'h', { lyric: 'found.' })],
        { duet: { rh: [n(['F#3', 'A#3'], 'h.')], lh: [n('F#2', 'h.')] } }
      ),
      bar(
        14,
        [r('h'), n('F#4', 'q', { f: 1, lyric: 'Was' })],
        [r('h'), n('C#4', 'q', { f: 3, lyric: 'Was' })],
        { duet: { rh: [n(['F#3', 'A#3'], 'h.')], lh: [n('F#2', 'h.')] } }
      ),
      bar(
        15,
        [n('F#4', 'h', { lyric: 'blind,' }), n('A#4', '8', { f: 3, lyric: 'but' }), n('F#4', '8', { f: 1 })],
        restBar(3),
        { duet: { rh: [n(['F#3', 'A#3'], 'h.')], lh: [n('F#2', 'h.')] } }
      ),
      bar(
        16,
        [n('A#4', 'h', { f: 3, lyric: 'now' }), n('G#4', 'q', { f: 2, lyric: 'I' })],
        restBar(3),
        { duet: { rh: [n(['F#3', 'C#4'], 'h.')], lh: [n('C#3', 'h.')] } }
      ),
      bar(
        17,
        [n('F#4', 'h', { f: 1, lyric: 'see.' })],
        [r('h')],
        { incompleteEnd: true, duet: { rh: [n(['F#3', 'A#3'], 'h')], lh: [n('F#2', 'h')] } }
      ),
    ],
  },

  {
    id: 'a1-u1-camptown-races',
    unitId: 1,
    source: 'adult-book-1',
    sourcePage: 15,
    kind: 'pre-staff',
    title: 'Camptown Races',
    subtitle: 'Stephen Foster · Black Keys',
    tempoLabel: 'Cheerfully',
    defaultBpm: 96,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'Black Keys · L.H. 4–3–2 on F#–G#–A# · R.H. 2–3 on C#–D#',
      lhAnchor: { finger: 4, key: 'F#3' },
      rhAnchor: { finger: 2, key: 'C#4' },
    },
    practiceTip:
      'Keep a bouncy, steady pulse. Notice how the stem direction separates R.H. (up) and L.H. (down).',
    measures: [
      bar(
        1,
        [n('C#4', 'q', { f: 2, lyric: 'Camp-', dyn: 'f' }), n('C#4', 'q', { f: 2, lyric: 'town' }), r('q'), n('C#4', 'q', { f: 2, lyric: '-dies' })],
        [r('h'), n('A#3', 'q', { f: 2, lyric: 'la-' }), r('q')],
        { duet: { rh: [r('q'), n(['F#3', 'A#3', 'C#4'], 'q'), r('q'), n(['F#3', 'A#3', 'C#4'], 'q')], lh: [n('F#2', 'h'), n('C#3', 'h')] } }
      ),
      bar(
        2,
        [n('D#4', 'q', { f: 3, lyric: 'sing' }), n('C#4', 'q', { f: 2, lyric: 'this' }), r('h')],
        [r('h'), n('A#3', 'h', { f: 2, lyric: 'song,' })],
        { duet: { rh: [r('q'), n(['F#3', 'A#3', 'C#4'], 'q'), r('q'), n(['F#3', 'A#3', 'C#4'], 'q')], lh: [n('F#2', 'h'), n('C#3', 'h')] } }
      ),
      bar(
        3,
        restBar(4),
        [n('A#3', 'q', { f: 2, lyric: 'doo-' }), n('G#3', 'h.', { f: 3, lyric: 'dah,' })],
        { duet: { rh: [r('q'), n(['F#3', 'G#3', 'C#4'], 'q'), r('q'), n(['F#3', 'G#3', 'C#4'], 'q')], lh: [n('C#3', 'h'), n('G#2', 'h')] } }
      ),
      bar(
        4,
        restBar(4),
        [n('A#3', 'q', { f: 2, lyric: 'doo-' }), n('G#3', 'h.', { f: 3, lyric: 'dah;' })],
        { duet: { rh: [r('q'), n(['F#3', 'G#3', 'C#4'], 'q'), r('q'), n(['F#3', 'G#3', 'C#4'], 'q')], lh: [n('C#3', 'h'), n('G#2', 'h')] } }
      ),
      bar(
        5,
        [n('C#4', 'q', { f: 2, lyric: 'Camp-' }), n('C#4', 'q', { f: 2, lyric: 'town' }), r('q'), n('C#4', 'q', { f: 2, lyric: 'track' })],
        [r('h'), n('A#3', 'q', { f: 2, lyric: 'race' }), r('q')],
        { duet: { rh: [r('q'), n(['F#3', 'A#3', 'C#4'], 'q'), r('q'), n(['F#3', 'A#3', 'C#4'], 'q')], lh: [n('F#2', 'h'), n('C#3', 'h')] } }
      ),
      bar(
        6,
        [n('D#4', 'q', { f: 3, lyric: 'five' }), n('C#4', 'q', { f: 2, lyric: 'miles' }), r('h')],
        [r('h'), n('A#3', 'h', { f: 2, lyric: 'long,' })],
        { duet: { rh: [r('q'), n(['F#3', 'A#3', 'C#4'], 'q'), r('q'), n(['F#3', 'A#3', 'C#4'], 'q')], lh: [n('F#2', 'h'), n('C#3', 'h')] } }
      ),
      bar(
        7,
        restBar(4),
        [n('G#3', 'h', { f: 3, lyric: 'oh,' }), n('A#3', 'q', { f: 2, lyric: 'doo-' }), n('G#3', 'q', { f: 3, lyric: 'dah' })],
        { duet: { rh: [r('q'), n(['F#3', 'G#3', 'C#4'], 'q'), r('q'), n(['F#3', 'G#3', 'C#4'], 'q')], lh: [n('C#3', 'h'), n('C#2', 'h')] } }
      ),
      bar(
        8,
        restBar(4),
        [n('F#3', 'w', { f: 4, lyric: 'day.' })],
        { duet: { rh: [n(['F#3', 'A#3', 'C#4'], 'w')], lh: [n('F#2', 'w')] } }
      ),
    ],
  },

  {
    id: 'a1-u1-music-alphabet',
    unitId: 1,
    source: 'adult-book-1',
    sourcePage: 16,
    kind: 'pre-staff',
    title: 'Music Alphabet Melody',
    subtitle: 'White Key Names A–G',
    tempoLabel: 'Moderately',
    defaultBpm: 92,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'White Keys · R.H. Finger 3 from A3 up to G4 and back',
      rhAnchor: { finger: 3, key: 'A3' },
    },
    practiceTip:
      'Say each white-key letter name aloud as you play with finger 3 — first forte (f), then piano (p) on repeat.',
    measures: [
      bar(1, [n('A3', 'q', { f: 3, dyn: 'f' }), n('B3', 'q', { f: 3 }), n('C4', 'q', { f: 3 }), n('D4', 'q', { f: 3 })], restBar(4), {
        cue: 'f–p on repeat',
        duet: { rh: [n(['C4', 'E4'], 'h'), n(['B3', 'D4'], 'h')], lh: [n('A2', 'h'), n('G2', 'h')] },
      }),
      bar(2, [n('E4', 'q', { f: 3 }), n('F4', 'q', { f: 3 }), n('G4', 'h', { f: 3 })], restBar(4), {
        duet: { rh: [n(['C4', 'E4'], 'h'), n(['B3', 'D4'], 'h')], lh: [n('F2', 'h'), n('G2', 'h')] },
      }),
      bar(3, [n('G4', 'q', { f: 3 }), n('F4', 'q', { f: 3 }), n('E4', 'q', { f: 3 }), n('D4', 'q', { f: 3 })], restBar(4), {
        duet: { rh: [n(['B3', 'D4'], 'h'), n(['C4', 'E4'], 'h')], lh: [n('G2', 'h'), n('A2', 'h')] },
      }),
      bar(4, [n('C4', 'q', { f: 3 }), n('B3', 'q', { f: 3 }), n('A3', 'h', { f: 3 })], restBar(4), {
        repeatEnd: true,
        duet: { rh: [n(['A3', 'C4'], 'w')], lh: [n('A2', 'w')] },
      }),
    ],
  },

  {
    id: 'a1-u1-merrily-cde',
    unitId: 1,
    source: 'adult-book-1',
    sourcePage: 19,
    kind: 'pre-staff',
    title: 'Merrily We Roll Along (C–D–E)',
    subtitle: 'Traditional · Blocked 3rds',
    tempoLabel: 'Lively',
    defaultBpm: 108,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'C–D–E Keys · L.H. 3–2–1 on C3–E3 · R.H. 1–2–3 on C4–E4',
      lhAnchor: { finger: 3, key: 'C3' },
      rhAnchor: { finger: 1, key: 'C4' },
    },
    practiceTip:
      'Drop gently into the blocked 3rds (C + E together) with relaxed wrists.',
    measures: [
      bar(1, [n('E4', 'q', { f: 3, dyn: 'p' }), n('D4', 'q', { f: 2 }), n('C4', 'q', { f: 1 }), n('D4', 'q', { f: 2 })], restBar(4), {
        duet: { rh: [n('G3', 'w')], lh: [n('C3', 'h'), n('G2', 'h')] },
      }),
      bar(2, [n('E4', 'q', { f: 3 }), n(['C4', 'E4'], 'q', { f: [1, 3] }), n(['C4', 'E4'], 'h', { f: [1, 3] })], restBar(4), {
        duet: { rh: [n('G3', 'w')], lh: [n('C3', 'w')] },
      }),
      bar(3, [n('D4', 'q', { f: 2 }), n('D4', 'q'), n('D4', 'h')], restBar(4), {
        duet: { rh: [n('G3', 'w')], lh: [n('G2', 'h'), n('B2', 'h')] },
      }),
      bar(4, [n('E4', 'q', { f: 3 }), n(['C4', 'E4'], 'q', { f: [1, 3] }), n(['C4', 'E4'], 'h')], restBar(4), {
        duet: { rh: [n('G3', 'w')], lh: [n('C3', 'w')] },
      }),
      bar(5, restBar(4), [n('E3', 'q', { f: 1 }), n('D3', 'q', { f: 2 }), n('C3', 'q', { f: 3 }), n('D3', 'q', { f: 2 })], {
        duet: { rh: [n('G3', 'w')], lh: [n('C3', 'h'), n('G2', 'h')] },
      }),
      bar(6, restBar(4), [n('E3', 'q', { f: 1 }), n(['C3', 'E3'], 'q', { f: [3, 1] }), n(['C3', 'E3'], 'h')], {
        duet: { rh: [n('G3', 'w')], lh: [n('C3', 'w')] },
      }),
      bar(7, restBar(4), [n('D3', 'q', { f: 2 }), n('D3', 'q', { f: 2 }), n('E3', 'q', { f: 1 }), n('D3', 'q', { f: 2 })], {
        duet: { rh: [n('G3', 'h'), n('F3', 'h')], lh: [n('G2', 'w')] },
      }),
      bar(8, restBar(4), [n('C3', 'w', { f: 3 })], {
        duet: { rh: [n(['E3', 'G3'], 'w')], lh: [n('C3', 'w')] },
      }),
    ],
  },

  {
    id: 'a1-u1-merrily-fga',
    unitId: 1,
    source: 'adult-book-1',
    sourcePage: 21,
    kind: 'pre-staff',
    title: 'Merrily We Roll Along (F–G–A)',
    subtitle: 'Traditional · Transposing to F–G–A',
    tempoLabel: 'Lively',
    defaultBpm: 108,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'F–G–A Keys · L.H. 3–2–1 on F3–A3 · R.H. 1–2–3 on F4–A4',
      lhAnchor: { finger: 3, key: 'F3' },
      rhAnchor: { finger: 1, key: 'F4' },
    },
    practiceTip:
      'Same finger pattern, new home on F–G–A — notice how your ear recognizes the transposed melody immediately.',
    measures: [
      bar(1, [n('A4', 'q', { f: 3, dyn: 'f' }), n('G4', 'q', { f: 2 }), n('F4', 'q', { f: 1 }), n('G4', 'q', { f: 2 })], restBar(4)),
      bar(2, [n('A4', 'q', { f: 3 }), n(['F4', 'A4'], 'q'), n(['F4', 'A4'], 'h')], restBar(4)),
      bar(3, [n('G4', 'q', { f: 2 }), n('G4', 'q'), n('G4', 'h')], restBar(4)),
      bar(4, [n('A4', 'q', { f: 3 }), n(['F4', 'A4'], 'q'), n(['F4', 'A4'], 'h')], restBar(4)),
      bar(5, restBar(4), [n('A3', 'q', { f: 1 }), n('G3', 'q', { f: 2 }), n('F3', 'q', { f: 3 }), n('G3', 'q', { f: 2 })]),
      bar(6, restBar(4), [n('A3', 'q', { f: 1 }), n(['F3', 'A3'], 'q'), n(['F3', 'A3'], 'h')]),
      bar(7, restBar(4), [n('G3', 'q', { f: 2 }), n('G3', 'q', { f: 2 }), n('A3', 'q', { f: 1 }), n('G3', 'q', { f: 2 })]),
      bar(8, restBar(4), [n('F3', 'w', { f: 3 })]),
    ],
  },

  {
    id: 'a1-u1-c-pentascale',
    unitId: 1,
    source: 'adult-book-1',
    sourcePage: 22,
    kind: 'warmup',
    title: 'C Pentascale Warm-up',
    subtitle: '5-Finger Scale in 2nds',
    tempoLabel: 'Moderately',
    defaultBpm: 96,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'C Pentascale · L.H. 5 on C3 · R.H. 1 on C4',
      lhAnchor: { finger: 5, key: 'C3' },
      rhAnchor: { finger: 1, key: 'C4' },
    },
    practiceTip:
      'Keep quarter notes steady and even across all 5 fingers. Play forte (f) first, then piano (p) on repeat.',
    measures: [
      bar(1, [n('C4', 'q', { f: 1, dyn: 'f' }), n('D4', 'q', { f: 2 }), n('E4', 'q', { f: 3 }), n('F4', 'q', { f: 4 })], restBar(4), {
        cue: 'f–p on repeat',
      }),
      bar(2, [n('G4', 'q', { f: 5 }), n('F4', 'q', { f: 4 }), n('E4', 'q', { f: 3 }), n('D4', 'q', { f: 2 })], restBar(4)),
      bar(3, [n('C4', 'q', { f: 1 }), n('D4', 'q', { f: 2 }), n('E4', 'q', { f: 3 }), n('F4', 'q', { f: 4 })], restBar(4)),
      bar(4, [n('G4', 'w', { f: 5 })], restBar(4)),
      bar(5, restBar(4), [n('G3', 'q', { f: 1 }), n('F3', 'q', { f: 2 }), n('E3', 'q', { f: 3 }), n('D3', 'q', { f: 4 })]),
      bar(6, restBar(4), [n('C3', 'q', { f: 5 }), n('D3', 'q', { f: 4 }), n('E3', 'q', { f: 3 }), n('F3', 'q', { f: 2 })]),
      bar(7, restBar(4), [n('G3', 'q', { f: 1 }), n('F3', 'q', { f: 2 }), n('E3', 'q', { f: 3 }), n('D3', 'q', { f: 4 })]),
      bar(8, restBar(4), [n('C3', 'w', { f: 5 })], { repeatEnd: true }),
    ],
  },

  {
    id: 'a1-u1-warmup-3rds',
    unitId: 1,
    source: 'adult-book-1',
    sourcePage: 23,
    kind: 'warmup',
    title: 'Warm-up with 3rds',
    subtitle: 'Broken 3rds in C Pentascale',
    tempoLabel: 'Moderately slow',
    defaultBpm: 84,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'C Pentascale · L.H. 5–3–1 on C3–E3–G3 · R.H. 1–3–5 on C4–E4–G4',
      lhAnchor: { finger: 5, key: 'C3' },
      rhAnchor: { finger: 1, key: 'C4' },
    },
    practiceTip:
      'Skip one key and one finger each time (1–3–5). Depress the damper pedal throughout to hear the C chord shimmer, and repeat piano (p).',
    measures: [
      bar(1, [n('C4', 'q', { f: 1, dyn: 'f' }), n('E4', 'q', { f: 3 }), n('G4', 'h', { f: 5 })], restBar(4), {
        cue: 'f–p on repeat',
        pedal: 'down',
      }),
      bar(2, [n('G4', 'q', { f: 5 }), n('E4', 'q', { f: 3 }), n('C4', 'h', { f: 1 })], restBar(4), { pedal: 'hold' }),
      bar(3, [n('C4', 'q', { f: 1 }), n('C4', 'q'), n('E4', 'q', { f: 3 }), n('E4', 'q')], restBar(4), { pedal: 'hold' }),
      bar(4, [n('G4', 'w', { f: 5 })], restBar(4), { pedal: 'hold' }),
      bar(5, restBar(4), [n('G3', 'q', { f: 1 }), n('E3', 'q', { f: 3 }), n('C3', 'h', { f: 5 })], { pedal: 'hold' }),
      bar(6, restBar(4), [n('C3', 'q', { f: 5 }), n('E3', 'q', { f: 3 }), n('G3', 'h', { f: 1 })], { pedal: 'hold' }),
      bar(7, restBar(4), [n('G3', 'q', { f: 1 }), n('G3', 'q'), n('E3', 'q', { f: 3 }), n('E3', 'q')], { pedal: 'hold' }),
      bar(8, restBar(4), [n('C3', 'w', { f: 5 })], { repeatEnd: true, pedal: 'lift-end' }),
    ],
  },

  {
    id: 'a1-u1-ode-to-joy',
    unitId: 1,
    source: 'adult-book-1',
    sourcePage: 24,
    kind: 'repertoire',
    title: 'Ode to Joy',
    subtitle: 'Theme from the 9th Symphony — Ludwig van Beethoven',
    tempoLabel: 'Moderately',
    defaultBpm: 98,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'C Pentascale · L.H. 5 on C3 · R.H. 1 on C4',
      lhAnchor: { finger: 5, key: 'C3' },
      rhAnchor: { finger: 1, key: 'C4' },
    },
    practiceTip:
      'Notice the A–A¹–B–A¹ form: R.H. leads (mm. 1–4), L.H. answers (mm. 5–8), Section B grows louder into L.H. G3 (mm. 9–12), then both hands join together proudly in m. 13!',
    measures: [
      // Section A (R.H.)
      bar(1, [n('E4', 'q', { f: 3, dyn: 'f' }), n('E4', 'q'), n('F4', 'q', { f: 4 }), n('G4', 'q', { f: 5 })], restBar(4), {
        cue: 'A',
        duet: { rh: [n('G3', 'q'), n('C4', 'q'), n('B3', 'q'), n('C4', 'q')], lh: [n('C3', 'w')] },
      }),
      bar(2, [n('G4', 'q', { f: 5 }), n('F4', 'q', { f: 4 }), n('E4', 'q', { f: 3 }), n('D4', 'q', { f: 2 })], restBar(4), {
        duet: { rh: [n('B3', 'h'), n('G3', 'h')], lh: [n('G2', 'w')] },
      }),
      bar(3, [n('C4', 'q', { f: 1 }), n('C4', 'q'), n('D4', 'q', { f: 2 }), n('E4', 'q', { f: 3 })], restBar(4), {
        duet: { rh: [n('G3', 'h'), n('C4', 'h')], lh: [n('A2', 'h'), n('F2', 'h')] },
      }),
      bar(4, [n('E4', 'q', { f: 3 }), n('D4', 'q', { f: 2 }), n('D4', 'h')], restBar(4), {
        duet: { rh: [n('G3', 'h'), n('B3', 'h')], lh: [n('G2', 'w')] },
      }),
      // Section A1 (L.H.)
      bar(5, restBar(4), [n('E3', 'q', { f: 3 }), n('E3', 'q'), n('F3', 'q', { f: 2 }), n('G3', 'q', { f: 1 })], {
        cue: 'A¹',
        duet: { rh: [n('C4', 'h'), n('G3', 'h')], lh: [n('C3', 'w')] },
      }),
      bar(6, restBar(4), [n('G3', 'q', { f: 1 }), n('F3', 'q', { f: 2 }), n('E3', 'q', { f: 3 }), n('D3', 'q', { f: 4 })], {
        duet: { rh: [n('B3', 'h'), n('G3', 'h')], lh: [n('G2', 'w')] },
      }),
      bar(7, restBar(4), [n('C3', 'q', { f: 5 }), n('C3', 'q'), n('D3', 'q', { f: 4 }), n('E3', 'q', { f: 3 })], {
        duet: { rh: [n('E3', 'h'), n('A3', 'h')], lh: [n('A2', 'h'), n('F2', 'h')] },
      }),
      bar(8, restBar(4), [n('D3', 'q', { f: 4 }), n('C3', 'q', { f: 5 }), n('C3', 'h')], {
        duet: { rh: [n(['E3', 'G3'], 'w')], lh: [n('C3', 'w')] },
      }),
      // Section B (R.H. with L.H. G3 in m.12)
      bar(9, [n('D4', 'q', { f: 2, dyn: 'p' }), n('D4', 'q'), n('E4', 'q', { f: 3 }), n('C4', 'q', { f: 1 })], restBar(4), {
        cue: 'B',
        duet: { rh: [n('G3', 'h'), n('C4', 'h')], lh: [n('G2', 'w')] },
      }),
      bar(10, [n('D4', 'q', { f: 2 }), n('F4', 'q', { f: 4 }), n('E4', 'q', { f: 3 }), n('C4', 'q', { f: 1 })], restBar(4), {
        cue: 'growing louder',
        duet: { rh: [n('B3', 'h'), n('C4', 'h')], lh: [n('G2', 'w')] },
      }),
      bar(11, [n('D4', 'q', { f: 2 }), n('F4', 'q', { f: 4 }), n('E4', 'q', { f: 3 }), n('D4', 'q', { f: 2 })], restBar(4), {
        duet: { rh: [n('B3', 'h'), n('G3', 'h')], lh: [n('G2', 'w')] },
      }),
      bar(12, [n('C4', 'q', { f: 1 }), n('D4', 'q', { f: 2 }), r('h')], [r('h'), n('G3', 'h', { f: 1 })], {
        duet: { rh: [n('C4', 'h'), n('B3', 'h')], lh: [n('A2', 'h'), n('G2', 'h')] },
      }),
      // Section A1 Finale (Both Hands Together!)
      bar(
        13,
        [n('E4', 'q', { f: 3, dyn: 'f' }), n('E4', 'q'), n('F4', 'q', { f: 4 }), n('G4', 'q', { f: 5 })],
        [n('E3', 'q', { f: 3 }), n('E3', 'q'), n('F3', 'q', { f: 2 }), n('G3', 'q', { f: 1 })],
        {
          cue: 'A¹ · Play hands together.',
          duet: { rh: [n(['C4', 'E4'], 'h'), n(['C4', 'G4'], 'h')], lh: [n('C3', 'w')] },
        }
      ),
      bar(
        14,
        [n('G4', 'q', { f: 5 }), n('F4', 'q', { f: 4 }), n('E4', 'q', { f: 3 }), n('D4', 'q', { f: 2 })],
        [n('G3', 'q', { f: 1 }), n('F3', 'q', { f: 2 }), n('E3', 'q', { f: 3 }), n('D3', 'q', { f: 4 })],
        { duet: { rh: [n(['B3', 'D4'], 'w')], lh: [n('G2', 'w')] } }
      ),
      bar(
        15,
        [n('C4', 'q', { f: 1 }), n('C4', 'q'), n('D4', 'q', { f: 2 }), n('E4', 'q', { f: 3 })],
        [n('C3', 'q', { f: 5 }), n('C3', 'q'), n('D3', 'q', { f: 4 }), n('E3', 'q', { f: 3 })],
        { duet: { rh: [n(['A3', 'C4'], 'h'), n(['A3', 'C4'], 'h')], lh: [n('A2', 'h'), n('F2', 'h')] } }
      ),
      bar(
        16,
        [n('D4', 'q', { f: 2 }), n('C4', 'q', { f: 1 }), n('C4', 'h')],
        [n('D3', 'q', { f: 4 }), n('C3', 'q', { f: 5 }), n('C3', 'h')],
        { duet: { rh: [n(['G3', 'C4', 'E4'], 'w')], lh: [n('C3', 'w')] } }
      ),
    ],
  },
];
