import { bar, n, r, restBar } from '../helpers';
import type { CourseUnit, Piece } from '../schema';

export const UNIT_10: CourseUnit = {
  id: 10,
  title: 'Sharps and Flats',
  subtitle:
    'Half steps & whole steps, sharps (♯), flats (♭), naturals (♮), courtesy accidentals, and expressive minor & color repertoire.',
  ready: true,
  concepts: [
    {
      title: 'Half Steps, Sharps & Flats',
      summary:
        'A sharp (♯) raises a key one half step (to the very next key right); a flat (♭) lowers a key one half step (very next key left). Accidentals carry through the whole measure until the barline.',
      tryKeys: ['C4', 'C#4', 'D4', 'Eb4', 'E4'],
      tryLabel: 'Play half steps C–C#–D and E–Eb',
    },
    {
      title: 'The Natural Sign (♮) & Whole Steps',
      summary:
        'A natural (♮) cancels a sharp or flat back to a white key. Two half steps equal one whole step (two keys with one key between, like C–D or D–E).',
      tryKeys: ['Bb3', 'B3', 'C4', 'D4'],
      tryLabel: 'Hear Bb→B♮ resolution and whole step C–D',
    },
    {
      title: 'A Minor & Expressive Color',
      summary:
        'Accidentals unlock minor melodies and bluesy jazz color — notice how G♯ pulls upward to A in Greensleeves, while B♭ gives Romance and Sleeping Beauty Waltz their tender poise.',
      tryKeys: ['A3', 'C4', 'E4', 'G#3'],
      tryLabel: 'Hear A Minor (A–C–E) with leading-tone G#',
    },
  ],
};

export const UNIT_10_PIECES: Piece[] = [
  {
    id: 'a1-u10-half-time-band',
    unitId: 10,
    source: 'adult-book-1',
    sourcePage: 105,
    kind: 'repertoire',
    title: 'Half-Time Band',
    subtitle: 'A Major Pentascale (C♯) · Half Steps & Accents',
    tempoLabel: 'With pep',
    defaultBpm: 112,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'A Pentascale · L.H. 5–1 on A2–E3 · R.H. 1–5 on A3–E4 (4 on C♯ in mm. 2, 4, 6; 3 on C♯ in mm. 1, 9, 11, 13)',
      lhAnchor: { finger: 5, key: 'A2' },
      rhAnchor: { finger: 1, key: 'A3' },
    },
    practiceTip:
      'Keep finger 4 ready on C♯ in R.H. (and finger 2 on L.H. C♯ — "still C♯" in m. 14!), snap the rests cleanly, and jump L.H. finger 5 down 8va bassa to A1 in the final bar.',
    measures: [
      bar(
        1,
        [n('A3', 'q', { f: 1, dyn: 'mf' }), r('q'), n('C#4', 'q', { f: 3 }), r('q')],
        [n('A2', 'q', { f: 5 }), r('q'), n('C#3', 'q', { f: 3 }), r('q')]
      ),
      bar(
        2,
        [n('D4', 'q', { f: 4 }), r('q'), n('C#4', 'q', { f: 4, shift: true, art: 'accent', slurStart: true }), n('D4', 'q', { f: 5 })],
        [n('D3', 'q', { f: 2 }), r('q'), n('C#3', 'q', { f: 2, shift: true, art: 'accent', slurStart: true }), n('D3', 'q', { f: 1 })]
      ),
      bar(
        3,
        [n('A3', 'q', { f: 1, slurEnd: true }), r('q'), n('C#4', 'q'), r('q')],
        [n('A2', 'q', { f: 5, slurEnd: true }), r('q'), n('C#3', 'q'), r('q')]
      ),
      bar(
        4,
        [n('D4', 'q'), r('q'), n('C#4', 'q', { f: 4, shift: true, art: 'accent', slurStart: true }), n('D4', 'q')],
        [n('D3', 'q'), r('q'), n('C#3', 'q', { f: 2, shift: true, art: 'accent', slurStart: true }), n('D3', 'q')]
      ),
      bar(
        5,
        [n('A3', 'q', { f: 1, slurEnd: true }), r('q'), n('C#4', 'q'), r('q')],
        [n('A2', 'q', { f: 5, slurEnd: true }), r('q'), n('C#3', 'q'), r('q')]
      ),
      bar(
        6,
        [n('D4', 'q'), r('q'), n('C#4', 'q', { f: 4, shift: true }), r('q')],
        [n('D3', 'q'), r('q'), n('C#3', 'q', { f: 2, shift: true }), r('q')]
      ),
      bar(
        7,
        [n('E4', 'q', { f: 5, slurStart: true }), n('D4', 'q'), n('C#4', 'q'), n('B3', 'q', { slurEnd: true })],
        [n('E3', 'q', { f: 1, slurStart: true }), n('D3', 'q'), n('C#3', 'q'), n('B2', 'q', { slurEnd: true })]
      ),
      bar(
        8,
        [n('E4', 'q', { slurStart: true }), n('D4', 'q'), n('C#4', 'q'), n('B3', 'q', { slurEnd: true })],
        [n('E3', 'q', { slurStart: true }), n('D3', 'q'), n('C#3', 'q'), n('B2', 'q', { slurEnd: true })]
      ),
      bar(
        9,
        [r('q'), n(['A3', 'C#4'], 'q', { f: [1, 3], dyn: 'f', art: 'accent' }), r('q'), n(['A3', 'C#4'], 'q', { art: 'accent' })],
        [n('A2', 'q', { f: 5, art: 'accent' }), r('q'), n('C#3', 'q', { art: 'accent' }), r('q')]
      ),
      bar(
        10,
        [r('q'), n(['A3', 'D4'], 'q', { f: [1, 4], art: 'accent' }), r('h')],
        [n('D3', 'q', { art: 'accent' }), r('q'), n('C#3', 'q', { f: 2, shift: true, art: 'accent', slurStart: true }), n('D3', 'q')]
      ),
      bar(
        11,
        [r('q'), n(['A3', 'C#4'], 'q', { art: 'accent' }), r('q'), n(['A3', 'C#4'], 'q', { art: 'accent' })],
        [n('A2', 'q', { art: 'accent', slurEnd: true }), r('q'), n('C#3', 'q', { art: 'accent' }), r('q')]
      ),
      bar(
        12,
        [r('q'), n(['A3', 'D4'], 'q', { art: 'accent' }), r('h')],
        [n('D3', 'q', { art: 'accent' }), r('q'), n('C#3', 'q', { f: 2, shift: true, art: 'accent', slurStart: true }), n('D3', 'q')]
      ),
      bar(
        13,
        [r('q'), n(['A3', 'C#4'], 'q', { art: 'accent' }), r('q'), n(['A3', 'C#4'], 'q', { art: 'accent' })],
        [n('A2', 'q', { art: 'accent', slurEnd: true }), r('q'), n('C#3', 'q', { art: 'accent' }), r('q')]
      ),
      bar(
        14,
        restBar(4),
        [n('D3', 'q', { art: 'accent' }), n('D3', 'q'), n('C#3', 'q', { f: 2, shift: true, art: 'accent' }), n('C#3', 'q')],
        { cue: 'still C♯ (beat 4)' }
      ),
      bar(
        15,
        [n('E4', 'q', { f: 5, art: 'accent' }), n('D4', 'q', { art: 'accent' }), n('C#4', 'h', { art: 'accent' })],
        [n('E3', 'q', { f: 1, art: 'accent' }), n('D3', 'q', { art: 'accent' }), n('C#3', 'h', { art: 'accent' })]
      ),
      bar(
        16,
        [n('A3', 'q', { f: 1, art: 'accent' }), r('q'), r('h')],
        [n('A2', 'q', { f: 5, art: 'accent' }), r('q'), n('A1', 'q', { f: 5, shift: true, art: 'accent' }), r('q')],
        { cue: 'L.H. 8va bassa (beat 3)' }
      ),
    ],
  },

  {
    id: 'a1-u10-greensleeves',
    unitId: 10,
    source: 'adult-book-1',
    sourcePage: 106,
    kind: 'repertoire',
    title: 'Greensleeves',
    subtitle: 'English Folk Song · Sharps in A Minor (F♯ & G♯)',
    tempoLabel: 'Gently moving',
    defaultBpm: 92,
    timeSignature: [3, 4],
    keySignature: 'C',
    handPosition: {
      label: 'Middle A/C Position · L.H. 2 on A3 (5–1 on E3–B3) · R.H. 1–5 on C4–G4',
      lhAnchor: { finger: 2, key: 'A3' },
      rhAnchor: { finger: 1, key: 'C4' },
    },
    practiceTip:
      'Listen to the haunting color of F♯ and G♯ in the L.H. melodic minor lines, and let the R.H. and L.H. trade phrases seamlessly.',
    measures: [
      // Pickup (before m. 1)
      bar(
        1,
        [r('q')],
        [n('A3', 'q', { f: 2, dyn: 'mp', lyric: 'A-', slurStart: true })],
        {
          pickup: true,
          duet: { rh: [r('q')], lh: [r('q')] },
        }
      ),
      // m. 1
      bar(
        2,
        [n('C4', 'h', { f: 1, lyric: 'las,', slurStart: true }), n('D4', 'q', { lyric: 'my' })],
        restBar(3),
        { duet: { rh: [n('E3', 'q', { f: 1 }), n('A3', 'q'), n('C4', 'q')], lh: [n('A2', 'h.', { f: 5 })] } }
      ),
      // m. 2
      bar(
        3,
        [n('E4', 'q', { lyric: 'love' }), n('F4', 'q', { f: 4 }), n('E4', 'q', { f: 3, lyric: 'you' })],
        restBar(3),
        { duet: { rh: [n('E4', 'h.')], lh: [r('h.')] } }
      ),
      // m. 3
      bar(
        4,
        [n('D4', 'h', { lyric: 'do' }), r('q')],
        [r('q'), r('q'), n('B3', 'q', { f: 1, lyric: 'me' })],
        { duet: { rh: [n('G3', 'q'), n('B3', 'q'), n('D4', 'q')], lh: [n('G2', 'h.')] } }
      ),
      // m. 4
      bar(
        5,
        restBar(3),
        [n('G3', 'q', { lyric: 'wrong' }), n('A3', 'q'), n('B3', 'q', { lyric: 'to', slurEnd: true })],
        { duet: { rh: [n('D4', 'h.')], lh: [r('h.')] } }
      ),
      // m. 5
      bar(
        6,
        [n('C4', 'h', { lyric: 'cast' }), r('q')],
        [r('q'), r('q'), n('A3', 'q', { f: 2, lyric: 'me' })],
        { duet: { rh: [n('E3', 'q'), n('A3', 'q'), n('C4', 'q')], lh: [n('A2', 'h.')] } }
      ),
      // m. 6
      bar(
        7,
        restBar(3),
        [n('A3', 'q', { lyric: 'off' }), n('G#3', 'q'), n('A3', 'q', { lyric: 'dis-' })],
        { duet: { rh: [n('C4', 'h.')], lh: [r('h.')] } }
      ),
      // m. 7
      bar(
        8,
        restBar(3),
        [n('B3', 'h', { lyric: 'cour-' }), n('G#3', 'q', { f: 3, lyric: 'teous-' })],
        { duet: { rh: [n('E3', 'q'), n('G#3', 'q'), n('B3', 'q')], lh: [n('E2', 'h.')] } }
      ),
      // m. 8
      bar(
        9,
        restBar(3),
        [n('E3', 'h', { f: 5, lyric: 'ly.', slurEnd: true }), n('A3', 'q', { lyric: 'And', slurStart: true })],
        { duet: { rh: [n('E3', 'q'), n('G#3', 'q'), n('B3', 'q')], lh: [n('E2', 'h.')] } }
      ),
      // m. 9
      bar(
        10,
        [n('C4', 'h', { lyric: 'I' }), n('D4', 'q', { lyric: 'have' })],
        restBar(3),
        { duet: { rh: [n('E3', 'q'), n('A3', 'q'), n('C4', 'q')], lh: [n('A2', 'h.')] } }
      ),
      // m. 10
      bar(
        11,
        [n('E4', 'q', { lyric: 'loved' }), n('F4', 'q', { f: 4 }), n('E4', 'q', { lyric: 'you' })],
        restBar(3),
        { duet: { rh: [n('E4', 'h.')], lh: [r('h.')] } }
      ),
      // m. 11
      bar(
        12,
        [n('D4', 'h', { lyric: 'oh' }), r('q')],
        [r('q'), r('q'), n('B3', 'q', { lyric: 'so' })],
        { duet: { rh: [n('G3', 'q'), n('B3', 'q'), n('D4', 'q')], lh: [n('G2', 'h.')] } }
      ),
      // m. 12
      bar(
        13,
        restBar(3),
        [n('G3', 'q', { lyric: 'long,' }), n('A3', 'q', { lyric: 'de-' }), n('B3', 'q')],
        { duet: { rh: [n('D4', 'h.')], lh: [r('h.')] } }
      ),
      // m. 13
      bar(
        14,
        [n('C4', 'q', { lyric: 'light-' }), r('q'), r('q')],
        [r('q'), n('B3', 'q'), n('A3', 'q', { lyric: 'ing' })],
        { duet: { rh: [n('E3', 'q'), n('A3', 'q'), n('C4', 'q')], lh: [n('A2', 'h.')] } }
      ),
      // m. 14
      bar(
        15,
        restBar(3),
        [n('G#3', 'q', { f: 3, lyric: 'in' }), n('F#3', 'q', { f: 4 }), n('G#3', 'q', { lyric: 'your' })],
        { duet: { rh: [n('E3', 'q'), n('B3', 'q'), n('E4', 'q')], lh: [n('E2', 'h.')] } }
      ),
      // m. 15
      bar(
        16,
        restBar(3),
        [n('A3', 'h', { f: 2, lyric: 'com-' }), n('A3', 'q', { lyric: 'pa-' })],
        { duet: { rh: [r('q'), n('E4', 'q'), n('C4', 'q')], lh: [n('A2', 'h.')] } }
      ),
      // m. 16
      bar(
        17,
        [n(['A3', 'C4'], 'h.', { f: [1, 3], lyric: 'ny.', slurEnd: true })],
        [n('A3', 'h.', { slurEnd: true })],
        { duet: { rh: [n(['A3', 'C4'], 'h.')], lh: [n('A2', 'h.')] } }
      ),
      // m. 17 (Chorus: "Greensleeves was all my joy")
      bar(
        18,
        [n(['C4', 'G4'], 'h.', { dyn: 'mf', lyric: 'Green-', slurStart: true })],
        restBar(3),
        { duet: { rh: [r('8'), n('G3', '8', { f: 1 }), n('C4', 'q', { f: 3 }), n('D4', 'q')], lh: [n('C2', 'h.', { tieStart: true })] } }
      ),
      // m. 18
      bar(
        19,
        [n(['C4', 'G4'], 'q', { lyric: 'sleeves' }), n('F#4', 'q', { f: 4 }), n('E4', 'q', { f: 3, lyric: 'was' })],
        restBar(3),
        { duet: { rh: [n(['G3', 'E4'], 'h.')], lh: [n('C2', 'h.', { tieEnd: true })] } }
      ),
      // m. 19
      bar(
        20,
        [n('D4', 'h', { lyric: 'all' }), r('q')],
        [r('q'), r('q'), n('B3', 'q', { lyric: 'my' })],
        { duet: { rh: [r('8'), n('D3', '8', { f: 1 }), n('G3', 'q', { f: 3 }), n('A3', 'q')], lh: [n('G2', 'h.', { tieStart: true })] } }
      ),
      // m. 20
      bar(
        21,
        restBar(3),
        [n('G3', 'q', { lyric: 'joy,' }), n('A3', 'q'), n('B3', 'q', { slurEnd: true })],
        { duet: { rh: [n(['D3', 'G3', 'B3'], 'h.')], lh: [n('G2', 'h.', { tieEnd: true })] } }
      ),
      // m. 21
      bar(
        22,
        [n('C4', 'h', { lyric: 'Green-', slurStart: true }), r('q')],
        [r('q'), r('q'), n('A3', 'q')],
        { duet: { rh: [r('8'), n('E3', '8'), n('A3', 'q'), n('B3', 'q')], lh: [n('A2', 'h.', { tieStart: true })] } }
      ),
      // m. 22
      bar(
        23,
        restBar(3),
        [n('A3', 'q', { lyric: 'sleeves' }), n('G#3', 'q'), n('A3', 'q', { lyric: 'was' })],
        { duet: { rh: [n(['E3', 'A3', 'C4'], 'h.')], lh: [n('A2', 'h.', { tieEnd: true })] } }
      ),
      // m. 23
      bar(
        24,
        restBar(3),
        [n('B3', 'h', { lyric: 'my' }), n('G#3', 'q', { f: 3, lyric: 'de-' })],
        { duet: { rh: [r('q'), n('G#3', 'q', { f: 1 }), n('A#3', 'q')], lh: [n('E2', 'h.', { tieStart: true })] } }
      ),
      // m. 24
      bar(
        25,
        restBar(3),
        [n('E3', 'h.', { f: 5, lyric: 'light.', slurEnd: true })],
        { duet: { rh: [n('G#3', 'q'), n('A3', 'q'), n('B3', 'q')], lh: [n('E2', 'h.', { tieEnd: true })] } }
      ),
      // m. 25
      bar(
        26,
        [n(['C4', 'G4'], 'h.', { dyn: 'mp', lyric: 'Green-', slurStart: true })],
        restBar(3),
        { duet: { rh: [r('8'), n('G3', '8'), n('C4', 'q'), n('D4', 'q')], lh: [n('C2', 'h.', { tieStart: true })] } }
      ),
      // m. 26
      bar(
        27,
        [n(['C4', 'G4'], 'q', { lyric: 'sleeves' }), n('F#4', 'q', { lyric: 'was' }), n('E4', 'q', { lyric: 'my' })],
        restBar(3),
        { duet: { rh: [n(['G3', 'E4'], 'h.')], lh: [n('C2', 'h.', { tieEnd: true })] } }
      ),
      // m. 27
      bar(
        28,
        [n('D4', 'h', { lyric: 'heart' }), r('q')],
        [r('q'), r('q'), n('B3', 'q', { lyric: 'of' })],
        { duet: { rh: [r('8'), n('D3', '8'), n('G3', 'q'), n('A3', 'q')], lh: [n('G2', 'h.', { tieStart: true })] } }
      ),
      // m. 28
      bar(
        29,
        restBar(3),
        [n('G3', 'q', { lyric: 'gold,' }), n('A3', 'q'), n('B3', 'q', { lyric: 'and' })],
        { duet: { rh: [n(['D3', 'G3', 'B3'], 'h.')], lh: [n('G2', 'h.', { tieEnd: true })] } }
      ),
      // m. 29
      bar(
        30,
        [n('C4', 'q', { lyric: 'who' }), r('q'), r('q')],
        [r('q'), n('B3', 'q', { lyric: 'but' }), n('A3', 'q', { lyric: 'my' })],
        { duet: { rh: [n('E3', '8'), n('A3', '8'), n('C4', 'h')], lh: [n('A2', 'h.')] } }
      ),
      // m. 30
      bar(
        31,
        restBar(3),
        [n('G#3', 'q', { f: 3, lyric: 'la-' }), n('F#3', 'q'), n('G#3', 'q', { lyric: 'dy' })],
        { duet: { rh: [n('E3', '8'), n('B3', '8'), n('F#4', 'h')], lh: [n('E2', 'h.')] } }
      ),
      // m. 31
      bar(
        32,
        restBar(3),
        [n('A3', 'h.', { lyric: 'Green-' })],
        { duet: { rh: [r('q'), n('E4', 'q'), n('C4', 'q')], lh: [n('A2', 'h.', { tieStart: true })] } }
      ),
      // m. 32
      bar(
        33,
        [n(['C4', 'E4'], 'h', { dyn: 'p', lyric: 'sleeves.', slurEnd: true })],
        [n('A3', 'h', { slurEnd: true })],
        {
          incompleteEnd: true,
          duet: { rh: [n(['A3', 'C4'], 'h')], lh: [n('A2', 'h', { tieEnd: true })] },
        }
      ),
    ],
  },

  {
    id: 'a1-u10-romance',
    unitId: 10,
    source: 'adult-book-1',
    sourcePage: 109,
    kind: 'repertoire',
    title: 'Romance',
    subtitle: 'From A Little Night Music (Mozart) · Rules for Flats (B♭)',
    tempoLabel: 'Peacefully',
    defaultBpm: 80,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'L.H. 5–1 on F3–C4 (3 on A3, 2 on B♭3) · R.H. 1–4 on C4–F4 (2 on D4)',
      lhAnchor: { finger: 3, key: 'A3' },
      rhAnchor: { finger: 2, key: 'D4' },
    },
    practiceTip:
      'Notice in m. 3 that the flat on B♭3 carries through the entire measure ("still B♭" on beat 3!), and shape the graceful eighth-note turn in mm. 14–15.',
    measures: [
      bar(1, restBar(4), [n('A3', 'q', { f: 3, dyn: 'mp' }), r('q'), n('A3', 'q'), r('q')]),
      bar(2, restBar(4), [n('G3', 'h.'), n('C4', 'q', { slurStart: true })]),
      bar(3, [r('h'), r('q'), n('D4', 'q', { f: 2 })], [n('Bb3', 'q'), n('G3', 'q'), n('Bb3', 'q'), r('q')], { cue: 'still B♭ (beat 3)' }),
      bar(4, restBar(4), [n('C4', 'q'), n('A3', 'q'), n('C4', 'q', { slurEnd: true }), r('q')]),
      bar(5, [n('F4', 'q', { f: 4 }), n('E4', 'h'), n('E4', 'q')], restBar(4)),
      bar(6, [n('D4', 'q'), n('D4', 'h'), n('C4', 'q')], restBar(4)),
      bar(7, restBar(4), [n('C4', 'q', { slurStart: true }), n('Bb3', 'q', { slurEnd: true }), n('Bb3', 'q', { slurStart: true }), n('A3', 'q', { slurEnd: true })]),
      bar(8, restBar(4), [n('C4', 'q', { slurStart: true }), n('Bb3', 'q'), n('G3', 'h', { slurEnd: true })]),
      bar(9, restBar(4), [n('A3', 'q'), r('q'), n('A3', 'q'), r('q')]),
      bar(10, restBar(4), [n('G3', 'h.'), n('C4', 'q', { slurStart: true })]),
      bar(11, [r('h'), r('q'), n('D4', 'q')], [n('Bb3', 'q'), n('G3', 'q'), n('Bb3', 'q'), r('q')]),
      bar(12, restBar(4), [n('C4', 'q'), n('A3', 'q'), n('C4', 'q', { slurEnd: true }), r('q')]),
      bar(13, [n('F4', 'q', { dyn: 'mf', slurStart: true }), n('C4', 'q', { slurEnd: true }), r('h')], [r('h'), n('C4', 'q', { slurStart: true }), n('A3', 'q', { slurEnd: true })]),
      bar(14, [r('q'), n('E4', 'q'), r('h')], [n('G3', 'q'), r('q'), n('C4', '8', { slurStart: true }), n('Bb3', '8'), n('A3', '8'), n('G3', '8')]),
      bar(15, restBar(4), [n('F3', 'h'), n('A3', '8', { f: 3 }), n('G3', '8'), n('F3', '8'), n('G3', '8')], { cue: 'rit.' }),
      bar(16, restBar(4), [n('F3', 'w', { f: 5, slurEnd: true })]),
    ],
  },

  {
    id: 'a1-u10-sleeping-beauty-waltz',
    unitId: 10,
    source: 'adult-book-1',
    sourcePage: 110,
    kind: 'repertoire',
    title: 'Sleeping Beauty Waltz',
    subtitle: 'Peter Ilyich Tchaikovsky · The Natural Sign (♮)',
    tempoLabel: 'Andante',
    defaultBpm: 96,
    timeSignature: [3, 4],
    keySignature: 'C',
    handPosition: {
      label: 'L.H. 5–1 on F3–C4 (2 on B♭3/B♮3) · R.H. 1–5 on C4–G4 (2 on D4, 4 on F4; shifts 1 on C4 in m. 11)',
      lhAnchor: { finger: 2, key: 'Bb3' },
      rhAnchor: { finger: 2, key: 'D4' },
    },
    practiceTip:
      'Keep the waltz accompaniment chords crisp and gentle beneath the lyrical melody, watch for B♭ vs. courtesy B♮ (m. 6) and E♭ throughout a measure, and hold the tied B♭3 into m. 32.',
    measures: [
      bar(1, [r('q'), n(['D4', 'F4'], 'q', { f: [2, 4], dyn: 'p', art: 'staccato' }), n(['D4', 'F4'], 'q', { art: 'staccato' })], [n('Bb3', 'h.', { f: 2, dyn: 'mf', slurStart: true })]),
      bar(2, [r('q'), n(['D4', 'F4'], 'q', { art: 'staccato' }), n(['D4', 'F4'], 'q', { art: 'staccato' })], [n('F3', 'h.')]),
      bar(3, restBar(3), [n('Bb3', 'h'), n('F3', 'q')]),
      bar(4, restBar(3), [n('G3', 'q'), n('Bb3', 'q'), n('G3', 'q')]),
      bar(5, [r('q'), r('q'), n('C4', 'q', { slurStart: true })], [n('A3', 'h'), r('q')]),
      bar(6, [n('D4', 'h'), r('q')], [r('q'), r('q'), n('B3', 'q', { f: 2 })]),
      bar(7, [n('C4', 'h.', { tieStart: true })], [r('q'), n(['G3', 'Bb3'], 'q', { f: [5, 3], dyn: 'p', art: 'staccato' }), n(['G3', 'Bb3'], 'q', { art: 'staccato' })]),
      bar(8, [n('C4', 'h.', { tieEnd: true, slurEnd: true })], [n(['G3', 'Bb3'], 'h.')]),
      bar(9, [n('E4', 'h.', { dyn: 'mf', slurStart: true })], [r('q'), n(['G3', 'Bb3'], 'q', { art: 'staccato' }), n(['G3', 'Bb3'], 'q', { art: 'staccato' })]),
      bar(10, [n('F4', 'h.', { f: 3 })], [r('q'), n(['A3', 'Bb3'], 'q', { f: [4, 2], art: 'staccato' }), n(['A3', 'Bb3'], 'q', { art: 'staccato' })]),
      bar(11, [n('Eb4', 'h', { f: 2 }), n('C4', 'q', { f: 1, shift: true })], restBar(3)),
      bar(12, [n('Eb4', 'q', { f: 3 }), n('D4', 'q'), n('C4', 'q')], restBar(3)),
      bar(13, [n('G4', 'h'), n('F4', 'q')], restBar(3)),
      bar(14, [n('Eb4', 'h'), n('D4', 'q')], restBar(3)),
      bar(15, [n('D4', 'q'), n('C4', 'q'), r('q')], [r('q'), r('q'), n('B3', 'q')]),
      bar(16, [n('C4', 'q', { slurEnd: true }), r('q'), r('q')], [r('q'), n('G3', 'q', { f: 4, slurStart: true }), n('A3', 'q')]),
      bar(17, [r('q'), n(['D4', 'F4'], 'q', { dyn: 'p', art: 'staccato' }), n(['D4', 'F4'], 'q', { art: 'staccato' })], [n('Bb3', 'h.')]),
      bar(18, [r('q'), n(['D4', 'F4'], 'q', { art: 'staccato' }), n(['D4', 'F4'], 'q', { art: 'staccato' })], [n('F3', 'h.')]),
      bar(19, restBar(3), [n('Bb3', 'h'), n('F3', 'q')]),
      bar(20, restBar(3), [n('G3', 'q', { f: 3 }), n('Bb3', 'q', { f: 2 }), n('B3', 'q', { f: 1, slurEnd: true })]),
      bar(21, [n('C4', 'h.', { slurStart: true })], [r('q'), n('A3', 'q', { f: 4, art: 'staccato' }), n('A3', 'q', { art: 'staccato' })]),
      bar(22, [n('D4', 'h.')], [r('q'), n(['A3', 'C4'], 'q', { art: 'staccato' }), n(['A3', 'C4'], 'q', { art: 'staccato' })]),
      bar(23, [n('Eb4', 'h.', { tieStart: true })], [r('q'), n(['G3', 'Eb4'], 'q', { art: 'staccato' }), n(['G3', 'Eb4'], 'q', { art: 'staccato' })]),
      bar(24, [n('Eb4', 'q', { tieEnd: true, slurEnd: true }), n('C4', '8', { f: 1, slurStart: true }), n('D4', '8'), n('Eb4', '8'), n('F4', '8')], [n(['G3', 'Eb4'], 'q'), r('q'), r('q')]),
      bar(25, [n('F4', 'h.', { f: 5, dyn: 'f' })], [r('q'), n(['Ab3', 'D4'], 'q', { art: 'staccato' }), n(['Ab3', 'D4'], 'q', { art: 'staccato' })]),
      bar(26, [n('F4', 'h.')], [r('q'), n(['Ab3', 'D4'], 'q', { art: 'staccato' }), n(['Ab3', 'D4'], 'q', { art: 'staccato' })]),
      bar(27, [n('Eb4', 'h'), n('C4', 'q')], [r('q'), n(['G3', 'Eb4'], 'q', { art: 'staccato' }), r('q')]),
      bar(28, [n('Eb4', 'q'), n('D4', 'q'), n('C4', 'q')], restBar(3)),
      bar(29, [n('G4', 'h'), n('F4', 'q')], restBar(3)),
      bar(30, [n('Eb4', 'q'), n('D4', 'q'), n('C4', 'q')], restBar(3)),
      bar(31, [r('q'), n(['D4', 'F4'], 'q', { art: 'staccato' }), n(['D4', 'F4'], 'q', { art: 'staccato' })], [n('Bb3', 'h.', { tieStart: true })]),
      bar(32, [n(['D4', 'F4'], 'h.', { dyn: 'p', slurEnd: true })], [n('Bb3', 'h.', { tieEnd: true })], { cue: 'still B♭ (tied)' }),
    ],
  },

  {
    id: 'a1-u10-summer-mountain-rain',
    unitId: 10,
    source: 'adult-book-1',
    sourcePage: 112,
    kind: 'repertoire',
    title: 'Summer Mountain Rain',
    subtitle: 'Whole Steps · Thunder, Rain & Emerging Sunshine',
    tempoLabel: 'Moderately slow',
    defaultBpm: 88,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'Whole-Tone Picture Piece · L.H. 3–2 on C–D · R.H. 1–2–3–5 on F♯–G♯–A♯–D (diagram-guided black keys)',
      lhAnchor: { finger: 3, key: 'C2' },
      rhAnchor: { finger: 5, key: 'D5' },
    },
    practiceTip:
      'Hold the damper pedal down throughout to blend the rolling low C–D thunder, shimmering black-key rain drops, and radiant sunshine chords.',
    measures: [
      bar(1, restBar(4), [n(['C1', 'D1'], 'h', { f: [3, 2], dyn: 'f', lyric: 'Thun-' }), n(['C2', 'D2'], 'h', { f: [3, 2], shift: true, lyric: 'der' })], { pedal: 'down', cue: 'L.H. 8va bassa (beat 1)' }),
      bar(2, restBar(4), [n(['C3', 'D3'], 'w', { f: [3, 2], shift: true, lyric: 'rolls.' })], { pedal: 'hold' }),
      bar(3, restBar(4), [n(['C1', 'D1'], 'h', { f: [3, 2], dyn: 'p', lyric: 'Ech-' }), n(['C2', 'D2'], 'h', { f: [3, 2], lyric: 'oes' })], { pedal: 'hold', cue: 'L.H. 8va bassa (beat 1)' }),
      bar(4, restBar(4), [n(['C3', 'D3'], 'w', { f: [3, 2], lyric: 'soft.' })], { pedal: 'hold' }),
      bar(5, [n('D5', '8', { f: 5, dyn: 'mp', lyric: 'Rain' }), n('Bb4', '8', { f: 3, lyric: 'is' }), n('Ab4', '8', { f: 2, lyric: 'fall-' }), n('F#4', '8', { f: 1, lyric: 'ing.' }), n('D5', '8', { f: 5 }), n('Bb4', '8', { f: 3 }), n('Ab4', '8', { f: 2 }), n('F#4', '8', { f: 1 })], restBar(4), { pedal: 'hold' }),
      bar(6, [n('D5', '8', { f: 5 }), n('Bb4', '8', { f: 3 }), n('Ab4', '8', { f: 2 }), n('F#4', '8', { f: 1 }), n('D5', '8', { f: 5 }), n('Bb4', '8', { f: 3 }), n('Ab4', '8', { f: 2 }), n('F#4', '8', { f: 1 })], restBar(4), { pedal: 'hold', cue: '(prepare L.H.)' }),
      bar(7, restBar(4), [n(['C1', 'D1'], 'h', { f: [3, 2], dyn: 'p' }), n(['C1', 'D1'], 'h', { f: [3, 2] })], { pedal: 'hold', cue: 'L.H. 8va bassa' }),
      bar(8, restBar(4), [n(['C3', 'D3'], 'w', { art: 'fermata' })], { pedal: 'hold' }),
      bar(9, [r('q'), n('F#3', '8', { f: 2, lyric: 'com-' }), n('G#3', '8', { f: 3, lyric: 'ing' }), n('Bb3', 'h', { f: 4, lyric: 'out.' })], [n('C3', '8', { f: 3, dyn: 'mp', lyric: 'Sun' }), n('D3', '8', { f: 2, lyric: 'is' }), r('q'), r('h')], { pedal: 'hold' }),
      bar(10, [r('q'), n('F#4', '8', { f: 2 }), n('G#4', '8', { f: 3 }), n('Bb4', 'h', { f: 4 })], [n('C4', '8', { f: 3 }), n('D4', '8', { f: 2 }), r('q'), r('h')], { pedal: 'hold' }),
      bar(11, [r('q'), n('F#5', '8', { f: 2 }), n('G#5', '8', { f: 3 }), n('Bb5', 'h', { f: 4 })], [n('C5', '8', { f: 3, dyn: 'mf' }), n('D5', '8', { f: 2 }), r('q'), r('h')], { pedal: 'hold', cue: '8va' }),
      bar(12, [n(['F#5', 'G#5', 'Bb5'], 'w', { f: [2, 3, 4], dyn: 'f' })], [n(['C5', 'D5'], 'w', { f: [3, 2] })], { pedal: 'hold', cue: '(8va)' }),
      bar(13, [n('D6', '8', { f: 5, dyn: 'mf', lyric: 'Rain' }), n('Bb5', '8', { f: 3, lyric: 'is' }), n('Ab5', '8', { f: 2, lyric: 'stop-' }), n('F#5', '8', { f: 1, lyric: 'ping.' }), n('D6', '8', { f: 5 }), n('Bb5', '8', { f: 3 }), n('Ab5', '8', { f: 2 }), n('F#5', '8', { f: 1 })], restBar(4), { pedal: 'hold', cue: '(still 8va) · ritardando' }),
      bar(14, [n('D6', '8', { f: 5 }), n('Bb5', '8', { f: 3 }), n('Ab5', '8', { f: 2 }), n('F#5', '8', { f: 1 }), n('D6', '8', { f: 5 }), n('Bb5', '8', { f: 3 }), n('Ab5', '8', { f: 2 }), n('F#5', '8', { f: 1 })], restBar(4), { pedal: 'hold' }),
      bar(15, restBar(4), [n(['C1', 'D1'], 'w', { f: [3, 2], dyn: 'p', lyric: 'Was that thunder?' })], { pedal: 'hold', cue: 'L.H. 8va bassa' }),
      bar(16, [n(['F#5', 'Ab5', 'Bb5', 'D6'], 'h', { f: [1, 2, 3, 5], dyn: 'f' }), n(['F#5', 'Ab5', 'Bb5', 'D6'], 'h', { f: [1, 2, 3, 5], dyn: 'mf', lyric: 'The rainbow shimmers!' })], restBar(4), { pedal: 'hold', cue: '8va' }),
      bar(17, [n(['F#6', 'Ab6', 'Bb6', 'D7'], 'w', { f: [1, 2, 3, 5], dyn: 'p' })], restBar(4), { pedal: 'lift-end', cue: '15ma · Hold and let the sound ring!' }),
    ],
  },

  // --- Woven Level 1 Extra Repertoire ---
  {
    id: 'l1-u10-merlin-the-wizard',
    unitId: 10,
    source: 'level-1',
    sourcePage: 32,
    kind: 'repertoire',
    title: 'Merlin the Wizard',
    subtitle: 'Level 1 Extra Repertoire · Sharps & Pedal',
    tempoLabel: 'Mysteriously',
    defaultBpm: 92,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'C Position with F♯ · L.H. 5–1 on C3–G3 · R.H. 1–5 on C4–G4',
      lhAnchor: { finger: 5, key: 'C3' },
      rhAnchor: { finger: 1, key: 'C4' },
    },
    practiceTip:
      'Use the right foot pedal for the entire piece (heel on the floor!) and raise your wrist gently to reach F♯ smoothly.',
    measures: [
      bar(1, restBar(4), [n('C3', 'h', { f: 5, dyn: 'mp', lyric: 'Deep', slurStart: true }), n('D3', 'q', { lyric: 'in' }), n('E3', 'q', { lyric: 'the' })], {
        pedal: 'down',
        duet: { rh: [n(['F#5', 'A5', 'C6', 'E6'], 'w', { f: [1, 2, 3, 5], dyn: 'p' })], lh: restBar(4) },
      }),
      bar(2, restBar(4), [n('F#3', 'h', { lyric: 'for-' }), n('F#3', 'h', { lyric: 'est,', slurEnd: true })], {
        pedal: 'hold',
        duet: { rh: [n(['A5', 'C6'], 'h'), n(['A5', 'C6'], 'h')], lh: restBar(4) },
      }),
      bar(3, [n('C4', 'h', { f: 1, lyric: 'Mer-', slurStart: true }), n('D4', 'q', { lyric: 'lin' }), n('E4', 'q', { lyric: 'ap-' })], restBar(4), {
        pedal: 'hold',
        duet: { rh: [n(['F#5', 'A5', 'C6', 'E6'], 'w')], lh: restBar(4) },
      }),
      bar(4, [n('F#4', 'w', { lyric: 'pears.', slurEnd: true })], restBar(4), {
        pedal: 'hold',
        duet: { rh: [n(['A5', 'C6'], 'w')], lh: restBar(4) },
      }),
      bar(5, restBar(4), [n('C3', 'q', { f: 5, lyric: "He's", slurStart: true }), n('D3', 'q', { lyric: 'the' }), n('E3', 'q', { lyric: 'mag-' }), n('F#3', 'q', { lyric: 'ic' })], {
        pedal: 'hold',
        duet: { rh: [n('F#6', 'q', { f: 4 }), n('E6', 'q'), n('D6', 'q'), n('C6', 'q')], lh: restBar(4) },
      }),
      bar(6, [n('C4', 'q', { lyric: 'wiz-', slurStart: true }), n('D4', 'q', { lyric: 'ard' }), n('E4', 'q', { lyric: 'with' }), n('F#4', 'q', { lyric: 'the' })], restBar(4), {
        pedal: 'hold',
        duet: { rh: [n('G#5', 'q', { f: 4 }), n('F#5', 'q'), n('E#5', 'q'), n('E5', 'q')], lh: restBar(4) },
      }),
      bar(7, [n('E4', 'h', { lyric: 'long' }), n('C4', 'h', { lyric: 'white' })], restBar(4), {
        pedal: 'hold',
        duet: { rh: [n('D5', 'h', { f: 2 }), n('E5', 'h')], lh: restBar(4) },
      }),
      bar(8, [n('D4', 'w', { dyn: 'p', lyric: 'beard!', slurEnd: true })], restBar(4), {
        pedal: 'lift-end',
        duet: { rh: [n(['C5', 'D5', 'F#5', 'A5'], 'w', { dyn: 'pp' })], lh: restBar(4) },
      }),
    ],
  },

  {
    id: 'l1-u10-super-secret-agent',
    unitId: 10,
    source: 'level-1',
    sourcePage: 34,
    kind: 'repertoire',
    title: 'The Super Secret Agent',
    subtitle: 'Level 1 Extra Repertoire · Flats (E♭ & B♭)',
    tempoLabel: 'Slowly',
    defaultBpm: 88,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'C Position with Flats · L.H. 1 on C4 (2 on Bb3) · R.H. 1 on C4 & C5 (3 on Eb)',
      lhAnchor: { finger: 1, key: 'C4' },
      rhAnchor: { finger: 1, key: 'C4' },
    },
    practiceTip:
      'Sneak cleanly through the chromatic E♭ motifs (mm. 1–2) and answer with L.H. B♭3–A3–B♭3–C4 — play forte (f) first, then piano (p) on repeat!',
    measures: [
      bar(1, [n('C4', 'q', { f: 1, dyn: 'f', slurStart: true }), n('D4', 'q'), n('Eb4', 'q', { art: 'staccato', slurEnd: true }), r('q')], restBar(4), {
        cue: 'f–p on repeat',
        duet: { rh: [n(['G2', 'E3'], 'h', { art: 'accent', slurStart: true }), n(['Ab2', 'Eb3'], 'q', { art: 'staccato', slurEnd: true }), r('q')], lh: [n('C2', 'h', { art: 'accent', slurStart: true }), n('C3', 'q', { art: 'staccato', slurEnd: true }), r('q')] },
      }),
      bar(2, [n('C5', 'q', { f: 1, shift: true, slurStart: true }), n('D5', 'q'), n('Eb5', 'q', { art: 'staccato', slurEnd: true }), r('q')], restBar(4), {
        duet: { rh: [n(['G2', 'E3'], 'h', { art: 'accent', slurStart: true }), n(['Ab2', 'Eb3'], 'q', { art: 'staccato', slurEnd: true }), r('q')], lh: [n('C2', 'h', { art: 'accent', slurStart: true }), n('C3', 'q', { art: 'staccato', slurEnd: true }), r('q')] },
      }),
      bar(3, restBar(4), [n('C4', 'q', { f: 1, slurStart: true }), n('Bb3', 'q'), n('A3', 'q'), n('Bb3', 'q')], {
        duet: { rh: restBar(4), lh: [n('C3', 'q'), n('D3', 'q'), n('Eb3', 'q'), n('D3', 'q')] },
      }),
      bar(4, restBar(4), [n('C4', 'h', { slurEnd: true }), n('C4', 'h')], {
        repeatEnd: true,
        duet: { rh: [r('q'), n('G3', 'q', { slurStart: true }), n('Ab3', 'q'), n('G3', 'q', { slurEnd: true })], lh: [n('C3', 'q'), r('q'), r('h')] },
      }),
    ],
  },
];
