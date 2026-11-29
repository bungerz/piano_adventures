import { bar, n, r, restBar } from '../helpers';
import type { CourseUnit, Piece } from '../schema';

export const UNIT_5: CourseUnit = {
  id: 5,
  title: 'More Bass Clef Note Reading',
  subtitle:
    'The Octave, Bass C–D–E–F–G–A–B reading, crisp staccato, repeat signs, ritardando (rit.), and classical symphonic & dance repertoire.',
  ready: true,
  concepts: [
    {
      title: 'The Octave & Bass Clef Reading',
      summary:
        'An octave spans 8 letter names (Bass C3 to Middle C4). Read Bass Clef notes below G3 — Bass F (line 4), E (space 3), D (line 3), and Bass C (space 2) — as effortlessly as Middle C.',
      tryKeys: ['C3', 'D3', 'E3', 'F3', 'G3', 'C4'],
      tryLabel: 'Walk Bass C3–G3 and jump the octave to Middle C4',
    },
    {
      title: 'Crisp Staccato & Dynamic Repeats',
      summary:
        'Release staccato keys quickly from a relaxed wrist for a bouncy, detached sound. Repeat signs with "f–p on repeat" create dramatic echo contrast.',
      tryKeys: ['C4', 'E4', 'G4', 'F4', 'D4'],
      tryLabel: 'Bounce light staccato notes on C–E–G–F–D',
    },
    {
      title: 'Ritardando (rit.) & Phrasing',
      summary:
        'Ritardando (rit.) means gradually slowing down — ease gently into the final phrase of Shepherd\'s Song like a peaceful breath.',
      tryKeys: ['F3', 'A3', 'C4', 'E4', 'G4'],
      tryLabel: 'Arpeggiate Bass F–A–C into R.H. E–G smoothly',
    },
  ],
};

export const UNIT_5_PIECES: Piece[] = [
  {
    id: 'a1-u5-staccato-warmup',
    unitId: 5,
    source: 'adult-book-1',
    sourcePage: 64,
    kind: 'warmup',
    title: 'Staccato Warm-up',
    subtitle: 'Crisp Detached Touch · R.H. & L.H. in C Pentascale',
    tempoLabel: 'Moderately',
    defaultBpm: 96,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'C Pentascale · R.H. 1–5 on C4–G4 · L.H. 5–1 on C3–G3',
      rhAnchor: { finger: 1, key: 'C4' },
      lhAnchor: { finger: 5, key: 'C3' },
    },
    practiceTip:
      'Keep your fingertips close to the keys and rebound lightly with a loose wrist — play mf first, then p on repeat!',
    measures: [
      // R.H. Warm-up (mm. 1–4)
      bar(1, [n('C4', 'q', { f: 1, art: 'staccato', dyn: 'mf' }), n('C4', 'q', { art: 'staccato' }), n('D4', 'q', { f: 2, art: 'staccato' }), n('D4', 'q', { art: 'staccato' })], restBar(4)),
      bar(2, [n('E4', 'q', { f: 3, art: 'staccato' }), n('E4', 'q', { art: 'staccato' }), n('F4', 'q', { f: 4, art: 'staccato' }), n('F4', 'q', { art: 'staccato' })], restBar(4)),
      bar(3, [n('G4', 'q', { f: 5, art: 'staccato' }), n('F4', 'q', { art: 'staccato' }), n('E4', 'q', { art: 'staccato' }), n('D4', 'q', { art: 'staccato' })], restBar(4)),
      bar(4, [n('C4', 'w')], restBar(4), { repeatEnd: true }),
      // L.H. Warm-up (mm. 5–8)
      bar(5, restBar(4), [n('C3', 'q', { f: 5, art: 'staccato', dyn: 'mf' }), n('C3', 'q', { art: 'staccato' }), n('D3', 'q', { f: 4, art: 'staccato' }), n('D3', 'q', { art: 'staccato' })]),
      bar(6, restBar(4), [n('E3', 'q', { f: 3, art: 'staccato' }), n('E3', 'q', { art: 'staccato' }), n('F3', 'q', { f: 2, art: 'staccato' }), n('F3', 'q', { art: 'staccato' })]),
      bar(7, restBar(4), [n('G3', 'q', { f: 1, art: 'staccato' }), n('F3', 'q', { art: 'staccato' }), n('E3', 'q', { art: 'staccato' }), n('D3', 'q', { art: 'staccato' })]),
      bar(8, restBar(4), [n('C3', 'w')], { repeatEnd: true }),
    ],
  },

  {
    id: 'a1-u5-surprise-symphony',
    unitId: 5,
    source: 'adult-book-1',
    sourcePage: 64,
    kind: 'repertoire',
    title: 'Theme from the "Surprise" Symphony',
    subtitle: 'Franz Joseph Haydn · The Octave & Staccato',
    tempoLabel: 'Cheerfully',
    defaultBpm: 112,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'Octave C Position · L.H. 5 on C3 (shifts to 1 on G3 in m. 7) · R.H. 1 on C4',
      lhAnchor: { finger: 5, key: 'C3' },
      rhAnchor: { finger: 1, key: 'C4' },
    },
    practiceTip:
      'Keep the melody light, crisp, and piano (p) an octave apart — then spring the forte accented C major chord in m. 8!',
    measures: [
      bar(1, [n('C4', 'q', { f: 1, art: 'staccato', dyn: 'p' }), n('C4', 'q', { art: 'staccato' }), n('E4', 'q', { art: 'staccato' }), n('E4', 'q', { art: 'staccato' })], [n('C3', 'q', { f: 5, art: 'staccato' }), n('C3', 'q', { art: 'staccato' }), n('E3', 'q', { art: 'staccato' }), n('E3', 'q', { art: 'staccato' })]),
      bar(2, [n('G4', 'q', { art: 'staccato' }), n('G4', 'q', { art: 'staccato' }), n('E4', 'h')], [n('G3', 'q', { art: 'staccato' }), n('G3', 'q', { art: 'staccato' }), n('E3', 'h')]),
      bar(3, [n('F4', 'q', { art: 'staccato' }), n('F4', 'q', { art: 'staccato' }), n('D4', 'q', { art: 'staccato' }), n('D4', 'q', { art: 'staccato' })], restBar(4)),
      bar(4, restBar(4), [n('B3', 'q', { f: 1, art: 'staccato' }), n('B3', 'q', { art: 'staccato' }), n('G3', 'h')]),
      bar(5, [n('C4', 'q', { art: 'staccato' }), n('C4', 'q', { art: 'staccato' }), n('E4', 'q', { art: 'staccato' }), n('E4', 'q', { art: 'staccato' })], [n('C3', 'q', { f: 5, art: 'staccato' }), n('C3', 'q', { art: 'staccato' }), n('E3', 'q', { art: 'staccato' }), n('E3', 'q', { art: 'staccato' })]),
      bar(6, [n('G4', 'q', { art: 'staccato' }), n('G4', 'q', { art: 'staccato' }), n('E4', 'h')], [n('G3', 'q', { art: 'staccato' }), n('G3', 'q', { art: 'staccato' }), n('E3', 'h')]),
      bar(7, [n('F4', 'q', { art: 'staccato' }), n('D4', 'q', { art: 'staccato' }), r('h')], [r('h'), n('G3', 'q', { f: 1, art: 'staccato' }), n('F3', 'q', { art: 'staccato' })]),
      bar(8, [n('C4', 'q', { art: 'staccato' }), n('E4', 'q', { art: 'staccato' }), n('C4', 'q', { art: 'accent', dyn: 'f' }), r('q')], [r('h'), n(['C3', 'E3', 'G3'], 'q', { f: [5, 3, 1], art: 'accent' }), r('q')]),
    ],
  },

  {
    id: 'a1-u5-hungarian-dance',
    unitId: 5,
    source: 'adult-book-1',
    sourcePage: 65,
    kind: 'repertoire',
    title: 'Hungarian Dance',
    subtitle: 'Johannes Brahms · Repeat Signs & Bass Reading',
    tempoLabel: 'Quickly, spirited',
    defaultBpm: 126,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'L.H. 5–1 on C3–G3 (shifts 3 on E3 in m. 9) · R.H. 1–3 on C4–E4',
      lhAnchor: { finger: 1, key: 'G3' },
      rhAnchor: { finger: 1, key: 'C4' },
    },
    practiceTip:
      'Both sections repeat with dynamic flair: lean strongly into each accented beat 1, then bounce lightly on the staccato bass quarter notes.',
    measures: [
      // Section A (mm. 1–6) with repeat
      bar(1, [n('C4', 'q', { f: 1, art: 'accent', dyn: 'f' }), r('q'), r('h')], [r('q'), n('G3', 'q', { f: 1, art: 'staccato', slurStart: true }), n('G3', 'q', { art: 'staccato' }), n('G3', 'q', { art: 'staccato', slurEnd: true })], {
        repeatStart: true,
        duet: { rh: [r('q'), n(['E3', 'G3'], 'q', { f: [1, 3], art: 'staccato' }), r('q'), n(['E3', 'G3'], 'q', { art: 'staccato' })], lh: [n('C3', 'q', { f: 1, art: 'staccato' }), r('q'), n('G2', 'q', { art: 'staccato' }), r('q')] },
      }),
      bar(2, restBar(4), [n('G3', 'q', { slurStart: true }), n('F3', 'q'), n('E3', 'q'), n('F3', 'q')], {
        duet: { rh: [r('q'), n(['D3', 'F3'], 'q', { art: 'staccato' }), r('q'), n(['D3', 'F3'], 'q', { art: 'staccato' })], lh: [n('B2', 'q', { art: 'staccato' }), r('q'), n('G2', 'q', { art: 'staccato' }), r('q')] },
      }),
      bar(3, restBar(4), [n('G3', 'h', { slurEnd: true }), n('G3', 'h')], {
        duet: { rh: [r('q'), n(['E3', 'G3'], 'q', { art: 'staccato' }), r('q'), n(['E3', 'G3'], 'q', { art: 'staccato' })], lh: [n('C3', 'q', { art: 'staccato' }), r('q'), n('G2', 'q', { art: 'staccato' }), r('q')] },
      }),
      bar(4, [n('C4', 'q', { art: 'accent' }), r('q'), r('h')], [r('q'), n('G3', 'q', { art: 'staccato', slurStart: true }), n('G3', 'q', { art: 'staccato' }), n('G3', 'q', { art: 'staccato', slurEnd: true })], {
        duet: { rh: [r('q'), n(['E3', 'G3'], 'q', { art: 'staccato' }), r('q'), n(['E3', 'G3'], 'q', { art: 'staccato' })], lh: [n('C3', 'q', { art: 'staccato' }), r('q'), n('G2', 'q', { art: 'staccato' }), r('q')] },
      }),
      bar(5, restBar(4), [n('G3', 'q', { slurStart: true }), n('F3', 'q'), n('E3', 'q'), n('D3', 'q')], {
        duet: { rh: [r('q'), n(['F3', 'G3'], 'q', { art: 'staccato' }), r('q'), n(['F3', 'G3'], 'q', { art: 'staccato' })], lh: [n('B2', 'h', { slurStart: true }), n('D3', 'q'), n('F3', 'q', { slurEnd: true })] },
      }),
      bar(6, restBar(4), [n('C3', 'h', { slurEnd: true }), n('C3', 'h')], {
        repeatEnd: true,
        duet: { rh: [r('q'), n(['E3', 'G3'], 'q', { art: 'staccato' }), r('q'), n(['E3', 'G3'], 'q', { art: 'staccato' })], lh: [n('C3', 'q', { art: 'staccato' }), r('q'), n('C3', 'q', { art: 'staccato' }), r('q')] },
      }),
      // Section B (mm. 7–14) with repeat
      bar(7, [n('E4', 'h', { f: 3, art: 'accent', dyn: 'f' }), n('F4', 'h', { art: 'accent' })], [n('E3', 'h', { f: 3, art: 'accent' }), n('F3', 'h', { art: 'accent' })], {
        repeatStart: true,
        duet: { rh: [r('q'), n(['E3', 'G3'], 'q', { art: 'staccato' }), r('q'), n(['E3', 'A3'], 'q', { art: 'staccato' })], lh: [n('C3', 'q', { art: 'staccato' }), r('q'), n('F2', 'q', { art: 'staccato' }), r('q')] },
      }),
      bar(8, [n('E4', 'h', { art: 'accent' }), n('D4', 'h', { art: 'accent' })], [n('E3', 'h', { art: 'accent' }), n('D3', 'h', { art: 'accent' })], {
        duet: { rh: [r('q'), n(['E3', 'G3'], 'q', { art: 'staccato' }), r('q'), n(['F3', 'G3'], 'q', { art: 'staccato' })], lh: [n('C3', 'q', { art: 'staccato' }), r('q'), n('G2', 'q', { art: 'staccato' }), r('q')] },
      }),
      bar(9, restBar(4), [n('E3', 'q', { f: 3, art: 'staccato' }), n('E3', 'q', { art: 'staccato' }), n('G3', 'q', { art: 'staccato' }), n('G3', 'q', { art: 'staccato' })], {
        duet: { rh: [r('q'), n(['E3', 'G3'], 'q', { art: 'staccato' }), r('q'), n(['F3', 'G3'], 'q', { art: 'staccato' })], lh: [n('C3', 'q', { art: 'staccato' }), r('q'), n('B2', 'q', { art: 'staccato' }), r('q')] },
      }),
      bar(10, [r('q'), n('C4', 'q'), r('h')], [n('A3', 'q', { slurStart: true }), r('q'), n('G3', 'h', { slurEnd: true })], {
        duet: { rh: [r('q'), n(['E3', 'A3'], 'q', { art: 'staccato' }), r('q'), n(['E3', 'G3'], 'q', { art: 'staccato' })], lh: [n('C3', 'q', { art: 'staccato' }), r('q'), n('C3', 'q', { art: 'staccato' }), r('q')] },
      }),
      bar(11, [n('E4', 'h', { art: 'accent' }), n('F4', 'h', { art: 'accent' })], [n('E3', 'h', { art: 'accent' }), n('F3', 'h', { art: 'accent' })], {
        duet: { rh: [r('q'), n(['E3', 'G3'], 'q', { art: 'staccato' }), r('q'), n(['E3', 'A3'], 'q', { art: 'staccato' })], lh: [n('C3', 'q', { art: 'staccato' }), r('q'), n('F2', 'q', { art: 'staccato' }), r('q')] },
      }),
      bar(12, [n('E4', 'h', { art: 'accent' }), n('D4', 'h', { art: 'accent' })], [n('E3', 'h', { art: 'accent' }), n('D3', 'h', { art: 'accent' })], {
        duet: { rh: [r('q'), n(['E3', 'G3'], 'q', { art: 'staccato' }), r('q'), n(['F3', 'G3'], 'q', { art: 'staccato' })], lh: [n('C3', 'q', { art: 'staccato' }), r('q'), n('G2', 'q', { art: 'staccato' }), r('q')] },
      }),
      bar(13, restBar(4), [n('G3', 'q', { slurStart: true }), n('F3', 'q'), n('E3', 'q'), n('D3', 'q')], {
        duet: { rh: [r('q'), n(['F3', 'G3'], 'q', { art: 'staccato' }), r('q'), n(['F3', 'G3'], 'q', { art: 'staccato' })], lh: [n('B2', 'h', { slurStart: true }), n('D3', 'q'), n('F3', 'q', { slurEnd: true })] },
      }),
      bar(14, [r('q'), n('C4', 'q', { art: 'staccato' }), r('h')], [n('C3', 'q', { art: 'staccato', slurEnd: true }), r('q'), n('C3', 'h')], {
        repeatEnd: true,
        duet: { rh: [n(['E3', 'G3', 'C4'], 'h'), n(['E3', 'G3'], 'h')], lh: [n('C3', 'h'), n('G2', 'h')] },
      }),
    ],
  },

  {
    id: 'a1-u5-shepherds-song',
    unitId: 5,
    source: 'adult-book-1',
    sourcePage: 66,
    kind: 'repertoire',
    title: "Shepherd's Song",
    subtitle: 'Ludwig van Beethoven (From Symphony No. 6) · ritardando',
    tempoLabel: 'Peacefully',
    defaultBpm: 92,
    timeSignature: [3, 4],
    keySignature: 'C',
    handPosition: {
      label: 'L.H. 5–3–1 on F3–A3–C4 · R.H. 1–5 on C4–G4 (shifts in m. 18)',
      lhAnchor: { finger: 5, key: 'F3' },
      rhAnchor: { finger: 1, key: 'C4' },
    },
    practiceTip:
      'Hold the damper pedal smoothly across the opening four-bar sweeps, and slow down tenderly (ritardando) on the final F major arpeggio.',
    measures: [
      bar(1, restBar(3), [n('F3', 'q', { f: 5, dyn: 'p', slurStart: true }), n('A3', 'q', { f: 3 }), n('C4', 'q', { f: 1 })], {
        pedal: 'down',
        duet: { rh: [r('h'), n('A3', 'q', { f: 3 })], lh: [n('F2', 'q', { f: 5, slurStart: true }), n('C3', 'q', { f: 2 }), n('F3', 'q', { f: 1 })] },
      }),
      bar(2, [n('C4', 'q', { f: 1 }), r('h')], [r('q'), n('C4', 'q'), n('A3', 'q', { slurEnd: true })], {
        duet: { rh: [n('A3', 'q'), r('h')], lh: [r('q'), n('A3', 'q'), n('F3', 'q', { slurEnd: true })] },
      }),
      bar(3, restBar(3), [n('F3', 'q', { slurStart: true }), n('A3', 'q'), n('C4', 'q')], {
        duet: { rh: [r('h'), n('A3', 'q')], lh: [n('F2', 'q', { slurStart: true }), n('C3', 'q'), n('F3', 'q')] },
      }),
      bar(4, [n('C4', 'q'), r('h')], [r('q'), n('C4', 'q'), n('A3', 'q', { slurEnd: true })], {
        duet: { rh: [n('A3', 'q'), r('h')], lh: [r('q'), n('A3', 'q'), n('F3', 'q', { slurEnd: true })] },
      }),
      bar(5, [n('E4', 'h.', { f: 3, dyn: 'mp', slurStart: true })], [n('F3', 'q', { f: 5 }), n('A3', 'q'), n('C4', 'q')], {
        duet: { rh: [n('C4', 'h.', { f: 5, slurStart: true })], lh: [n('F2', 'q', { f: 5, dyn: 'p' }), n('C3', 'q', { f: 2 }), n('F3', 'q', { f: 1 })] },
      }),
      bar(6, [n('C4', 'h'), n('G4', 'q')], restBar(3), {
        duet: { rh: [n('A3', 'h.')], lh: [r('q'), n('C3', 'q'), n('F3', 'q', { slurEnd: true })] },
      }),
      bar(7, [n('E4', 'h.', { f: 3 })], [n('F3', 'q', { f: 5 }), n('A3', 'q'), n('C4', 'q')], {
        duet: { rh: [n('C4', 'h.')], lh: [n('F2', 'q', { slurStart: true }), n('C3', 'q'), n('F3', 'q')] },
      }),
      bar(8, [n('C4', 'h', { slurEnd: true }), r('q')], [r('h'), n('C4', 'q', { f: 1, slurStart: true })], {
        duet: { rh: [n('A3', 'h.', { slurEnd: true })], lh: [r('q'), n('C3', 'q'), n('F3', 'q', { slurEnd: true })] },
      }),
      bar(9, [n('C4', 'h', { slurStart: true }), n('E4', 'q')], restBar(3), {
        duet: { rh: [r('h'), n('A3', 'q', { f: 3 })], lh: [n('E2', 'q', { slurStart: true }), n('C3', 'q'), n('G3', 'q')] },
      }),
      bar(10, [n('G4', 'h'), n('E4', 'q')], restBar(3), {
        duet: { rh: [n('A3', 'q'), r('h')], lh: [r('q'), n('C4', 'q'), n('G3', 'q', { slurEnd: true })] },
      }),
      bar(11, [n('F4', 'h.', { f: 4, tieStart: true })], [r('q'), n(['B3', 'C4'], 'q', { f: [2, 1], art: 'staccato', dyn: 'p' }), n(['B3', 'C4'], 'q', { art: 'staccato' })], {
        duet: { rh: [n('A3', 'q', { slurStart: true }), n('B3', 'q', { f: 2 }), n('D4', 'q', { f: 5 })], lh: [n('G3', 'q', { f: 2 }), n('A3', 'q', { f: 1 }), r('q')] },
      }),
      bar(12, [n('F4', 'h.', { tieEnd: true, slurEnd: true })], [n(['B3', 'C4'], 'h.')], {
        duet: { rh: [n('C4', 'q'), n('B3', 'q'), n('A3', 'q', { slurEnd: true })], lh: [r('h'), n('G3', 'q')] },
      }),
      bar(13, [n('F4', 'h.', { f: 4, dyn: 'mp', slurStart: true })], [r('q'), n(['B3', 'C4'], 'q', { art: 'staccato' }), n(['B3', 'C4'], 'q', { art: 'staccato' })], {
        duet: { rh: [r('h'), n('B3', 'q', { f: 2 })], lh: [n('F2', 'q', { f: 5, slurStart: true }), n('G3', 'q', { f: 2 }), r('q')] },
      }),
      bar(14, [n('D4', 'h'), n('G4', 'q')], restBar(3), {
        duet: { rh: [n('A3', 'h.', { slurEnd: true })], lh: [r('h.')] },
      }),
      bar(15, [n('E4', 'h.', { f: 3 })], [r('q'), n(['G3', 'B3', 'C4'], 'q', { art: 'staccato' }), n(['G3', 'B3', 'C4'], 'q', { art: 'staccato' })], {
        duet: { rh: [r('h'), n('G3', 'q', { f: 1 })], lh: [n('E2', 'q', { slurStart: true }), n('G3', 'q'), r('q')] },
      }),
      bar(16, [n('C4', 'h', { slurEnd: true }), n('E4', 'q', { slurStart: true })], restBar(3), {
        duet: { rh: [n('A3', 'h.', { slurEnd: true })], lh: [r('h.')] },
      }),
      bar(17, [n('D4', 'h', { slurEnd: true }), r('q')], [r('h'), n('G3', 'q', { f: 2, slurStart: true })], {
        duet: { rh: [n(['G3', 'B3'], 'h.', { f: [3, 5] })], lh: [n('F3', 'h.')] },
      }),
      bar(18, restBar(3), [n('C4', 'h', { f: 1 }), n('G3', 'q', { f: 3, slurEnd: true })], {
        duet: { rh: [n(['G3', 'B3'], 'h.')], lh: [n('G3', 'h.')] },
      }),
      bar(19, [r('q'), n('C4', 'h', { tieStart: true, slurStart: true })], [n('A3', 'q'), r('h')], {
        duet: { rh: [n(['F3', 'A3'], 'h.', { tieStart: true })], lh: [n('C3', 'h.', { tieStart: true })] },
      }),
      bar(20, [n('C4', 'h.', { tieEnd: true, slurEnd: true })], [n(['F3', 'A3', 'C4'], 'h.', { f: [5, 3, 1] })], {
        duet: { rh: [n(['F3', 'A3'], 'h.', { tieEnd: true })], lh: [n('C3', 'h.', { tieEnd: true })] },
      }),
      bar(21, restBar(3), [n('F3', 'q', { dyn: 'p', slurStart: true }), n('A3', 'q'), n('C4', 'q')], {
        duet: { rh: [r('h'), n('A3', 'q')], lh: [n('F2', 'q', { dyn: 'pp', slurStart: true }), n('C3', 'q'), n('F3', 'q')] },
      }),
      bar(22, [n('C4', 'q'), r('h')], [r('q'), n('C4', 'q'), n('A3', 'q', { slurEnd: true })], {
        duet: { rh: [n('A3', 'q'), r('h')], lh: [r('q'), n('A3', 'q'), n('F3', 'q', { slurEnd: true })] },
      }),
      bar(23, restBar(3), [n('F3', 'q', { slurStart: true }), n('A3', 'q'), n('C4', 'q', { slurEnd: true })], {
        duet: { rh: [r('h.')], lh: [n('F2', 'q', { slurStart: true }), n('C3', 'q'), n('F3', 'q', { slurEnd: true })] },
      }),
      bar(24, restBar(3), [n('F2', 'h.', { f: 3, dyn: 'pp' })], {
        pedal: 'lift',
        duet: { rh: [r('h.')], lh: [n('F2', 'h.')] },
      }),
    ],
  },

  // --- Woven Level 1 Extra Repertoire ---
  {
    id: 'l1-u5-young-hunter',
    unitId: 5,
    source: 'level-1',
    sourcePage: 13,
    kind: 'repertoire',
    title: 'Young Hunter',
    subtitle: 'Level 1 Extra Repertoire · Staccato, Ties & Bass D–G',
    tempoLabel: 'Moderately',
    defaultBpm: 100,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'L.H. 4–1 on D3–G3 · R.H. 1–4 on E4–A4',
      lhAnchor: { finger: 1, key: 'G3' },
      rhAnchor: { finger: 4, key: 'A4' },
    },
    practiceTip:
      'Hold the tied A4 whole notes steadily while your L.H. sings the quiet (p) descending G–F–E–D answer underneath.',
    measures: [
      bar(1, [n('A4', 'q', { f: 4, art: 'staccato', lyric: 'Hunt-', dyn: 'mf' }), n('A4', 'q', { art: 'staccato', lyric: 'er' }), n('A4', 'q', { art: 'staccato', lyric: 'that' }), n('A4', 'q', { art: 'staccato', lyric: 'is' })], restBar(4), {
        repeatStart: true,
        duet: { rh: [n(['D3', 'A3', 'D4'], 'w', { f: [1, 2, 5] })], lh: [n('D3', 'w', { f: 1, dyn: 'mf' })] },
      }),
      bar(2, [n('A4', 'q', { lyric: 'nev-', slurStart: true }), n('G4', 'q', { art: 'staccato', lyric: 'er', slurEnd: true }), n('F4', 'h', { lyric: 'seen,', tieStart: true })], restBar(4), {
        duet: { rh: [n(['G3', 'C4'], 'w', { f: [1, 3] })], lh: [n('C3', 'w', { f: 2 })] },
      }),
      bar(3, [n('F4', 'w', { tieStart: true, tieEnd: true })], [n('G3', 'q', { f: 1, dyn: 'p', slurStart: true }), n('F3', 'q'), n('E3', 'q'), n('D3', 'q')], {
        duet: { rh: [n('B2', 'w', { f: 1 })], lh: [n('G2', 'w', { f: 3, dyn: 'p' })] },
      }),
      bar(4, [n('F4', 'w', { tieEnd: true })], [n('E3', 'w', { slurEnd: true })], {
        repeatEnd: true,
        duet: { rh: [n('A2', 'w', { f: 2 })], lh: [n('D2', 'w', { f: 5 })] },
      }),
      // Repeat verse (mm. 5–8)
      bar(5, [n('A4', 'q', { f: 4, art: 'staccato', lyric: 'runs', dyn: 'mf' }), n('A4', 'q', { art: 'staccato', lyric: 'a-' }), n('A4', 'q', { art: 'staccato', lyric: 'mong' }), n('A4', 'q', { art: 'staccato', lyric: 'the' })], restBar(4), {
        duet: { rh: [n(['D3', 'A3', 'D4'], 'w', { f: [1, 2, 5] })], lh: [n('D3', 'w', { f: 1, dyn: 'mf' })] },
      }),
      bar(6, [n('A4', 'q', { lyric: 'ev-', slurStart: true }), n('G4', 'q', { art: 'staccato', lyric: 'er-', slurEnd: true }), n('F4', 'h', { lyric: 'green.', tieStart: true })], restBar(4), {
        duet: { rh: [n(['G3', 'C4'], 'w', { f: [1, 3] })], lh: [n('C3', 'w', { f: 2 })] },
      }),
      bar(7, [n('F4', 'w', { tieStart: true, tieEnd: true })], [n('G3', 'q', { f: 1, dyn: 'p', slurStart: true }), n('F3', 'q'), n('E3', 'q'), n('D3', 'q')], {
        duet: { rh: [n('B2', 'w', { f: 1 })], lh: [n('G2', 'w', { f: 3, dyn: 'p' })] },
      }),
      bar(8, [n('F4', 'w', { tieEnd: true })], [n('E3', 'w', { slurEnd: true })], {
        duet: { rh: [n('A2', 'w', { f: 2 })], lh: [n('D2', 'w', { f: 5 })] },
      }),
      // Middle section (mm. 9–12)
      bar(9, [n('G4', 'w', { f: 3, lyric: 'Lies', dyn: 'f' })], [n('G3', 'w', { f: 1 })], {
        duet: { rh: [n('B2', 'q', { f: 1, slurStart: true }), n('G3', 'q'), n('G3', 'q', { art: 'staccato' }), n('G3', 'q', { art: 'staccato' })], lh: [n(['G2', 'D3'], 'w', { dyn: 'mf' })] },
      }),
      bar(10, [n('E4', 'w', { f: 1, lyric: 'low,' })], [n('E3', 'w', { f: 3 })], {
        duet: { rh: [r('q'), n('E3', 'q', { f: 3, art: 'staccato', slurEnd: true }), n('E3', 'h')], lh: [n(['C3', 'G3'], 'w')] },
      }),
      bar(11, [n('G4', 'q', { f: 3, art: 'staccato', lyric: 'waits', dyn: 'p' }), n('G4', 'q', { art: 'staccato', lyric: 'for' }), n('G4', 'q', { art: 'staccato', lyric: 'buf-' }), n('G4', 'q', { art: 'staccato', lyric: 'fa-' })], [n('G3', 'q', { f: 1, art: 'staccato' }), n('G3', 'q', { art: 'staccato' }), n('G3', 'q', { art: 'staccato' }), n('G3', 'q', { art: 'staccato' })], {
        duet: { rh: [n(['B2', 'G3'], 'q', { art: 'staccato' }), n(['B2', 'G3'], 'q', { art: 'staccato' }), n(['B2', 'G3'], 'q', { art: 'staccato' }), n(['B2', 'G3'], 'q', { art: 'staccato' })], lh: restBar(4) },
      }),
      bar(12, [n('E4', 'w', { lyric: 'lo.' })], [n('E3', 'w')], {
        duet: { rh: [n('C3', 'w')], lh: [n('G2', 'q', { f: 1 }), n('F2', 'q'), n('E2', 'q'), n('D2', 'q')] },
      }),
      // Finale (mm. 13–16)
      bar(13, [n('A4', 'q', { f: 4, art: 'staccato', lyric: 'Lives', dyn: 'mf' }), n('A4', 'q', { art: 'staccato', lyric: 'be-' }), n('A4', 'q', { art: 'staccato', lyric: 'side' }), n('A4', 'q', { art: 'staccato', lyric: 'the' })], restBar(4), {
        duet: { rh: [n(['D3', 'A3', 'D4'], 'w', { f: [1, 2, 5] })], lh: [n('D3', 'w', { f: 1, dyn: 'mf' })] },
      }),
      bar(14, [n('A4', 'q', { lyric: 'rush-', slurStart: true }), n('G4', 'q', { art: 'staccato', lyric: 'ing', slurEnd: true }), n('F4', 'h', { lyric: 'stream.', tieStart: true })], restBar(4), {
        duet: { rh: [n(['G3', 'C4'], 'w', { f: [1, 3] })], lh: [n('C3', 'w', { f: 2 })] },
      }),
      bar(15, [n('F4', 'w', { tieStart: true, tieEnd: true })], [n('G3', 'q', { f: 1, dyn: 'p', slurStart: true }), n('F3', 'q'), n('E3', 'q'), n('D3', 'q')], {
        duet: { rh: [n('B2', 'w', { f: 1 })], lh: [n('G2', 'w', { f: 3, dyn: 'p' })] },
      }),
      bar(16, [n('F4', 'w', { tieEnd: true })], [n('E3', 'w', { slurEnd: true })], {
        duet: { rh: [n('A2', 'w', { f: 2 })], lh: [n('D2', 'w', { f: 5 })] },
      }),
    ],
  },

  {
    id: 'l1-u5-half-time-show',
    unitId: 5,
    source: 'level-1',
    sourcePage: 15,
    kind: 'repertoire',
    title: 'Half-Time Show',
    subtitle: 'Level 1 Extra Repertoire · Bass C–G 5ths & Marching Pulse',
    tempoLabel: 'Moderately fast',
    defaultBpm: 112,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'L.H. 5–1 on C3–G3 · R.H. 1–4 on C4–F4',
      lhAnchor: { finger: 5, key: 'C3' },
      rhAnchor: { finger: 1, key: 'C4' },
    },
    practiceTip:
      'Keep the steady marching-band pulse across both verses and hold the tied Bass C–G open 5ths solidly underneath.',
    measures: [
      // Verse 1 (mm. 1–8)
      bar(1, [r('h'), n('C4', 'q', { f: 1, lyric: 'field' }), n('D4', 'q', { lyric: 'they' })], [n('G3', 'q', { f: 1, dyn: 'f', lyric: 'Up' }), n('G3', 'q', { lyric: 'the' }), r('h')], { repeatStart: true }),
      bar(2, [n('E4', 'w', { lyric: 'come,' })], restBar(4)),
      bar(3, [n('E4', 'q', { f: 3, lyric: 'march-' }), n('D4', 'q', { lyric: 'ing' }), n('E4', 'q', { lyric: 'band' }), n('C4', 'q', { lyric: 'at' })], [n(['C3', 'G3'], 'w', { f: [5, 1], tieStart: true })]),
      bar(4, [n('D4', 'h', { lyric: 'half-' }), n('D4', 'h', { lyric: 'time.' })], [n(['C3', 'G3'], 'w', { tieEnd: true })]),
      bar(5, [r('h'), n('C4', 'q', { lyric: 'so' }), n('D4', 'q', { lyric: 'much' })], [n('G3', 'q', { lyric: 'Hav-' }), n('G3', 'q', { lyric: 'ing' }), r('h')]),
      bar(6, [n('F4', 'w', { lyric: 'fun' })], restBar(4)),
      bar(7, [n('E4', 'q', { lyric: 'play-' }), n('D4', 'q', { lyric: 'ing' }), n('C4', 'q', { lyric: 'at' }), n('D4', 'q', { lyric: 'the' })], [n(['C3', 'G3'], 'w', { tieStart: true })]),
      bar(8, [n('C4', 'w', { lyric: 'game.' })], [n(['C3', 'G3'], 'w', { tieEnd: true })], { repeatEnd: true }),
      // Verse 2 (mm. 9–16)
      bar(9, [r('h'), n('C4', 'q', { f: 1, lyric: 'field' }), n('D4', 'q', { lyric: 'they' })], [n('G3', 'q', { f: 1, dyn: 'f', lyric: 'Down' }), n('G3', 'q', { lyric: 'the' }), r('h')]),
      bar(10, [n('E4', 'w', { lyric: 'go,' })], restBar(4)),
      bar(11, [n('E4', 'q', { f: 3, lyric: 'march-' }), n('D4', 'q', { lyric: 'ing' }), n('E4', 'q', { lyric: 'band' }), n('C4', 'q', { lyric: 'at' })], [n(['C3', 'G3'], 'w', { f: [5, 1], tieStart: true })]),
      bar(12, [n('D4', 'h', { lyric: 'half-' }), n('D4', 'h', { lyric: 'time.' })], [n(['C3', 'G3'], 'w', { tieEnd: true })]),
      bar(13, [r('h'), n('C4', 'q', { lyric: 'mu-' }), n('D4', 'q', { lyric: 'sic' })], [n('G3', 'q', { lyric: 'What' }), n('G3', 'q', { lyric: 'a' }), r('h')]),
      bar(14, [n('F4', 'w', { lyric: 'show' })], restBar(4)),
      bar(15, [n('E4', 'q', { lyric: 'for' }), n('D4', 'q', { lyric: 'the' }), n('C4', 'q', { lyric: 'foot-' }), n('D4', 'q', { lyric: 'ball' })], [n(['C3', 'G3'], 'w', { tieStart: true })]),
      bar(16, [n('C4', 'w', { lyric: 'game!' })], [n(['C3', 'G3'], 'w', { tieEnd: true })]),
    ],
  },
];
