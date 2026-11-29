import { bar, n, r, restBar } from '../helpers';
import type { CourseUnit, Piece } from '../schema';

export const UNIT_12: CourseUnit = {
  id: 12,
  title: 'The C Major Scale',
  subtitle:
    'The one-octave C Major scale (thumb-under & 3rd-finger cross-over), parallel vs. contrary motion, Vive la France!, plus Level 1 C-scale & folk repertoire.',
  ready: true,
  concepts: [
    {
      title: 'Thumb-Under & 3rd-Finger Cross-Over',
      summary:
        'To play all 8 notes of the C Major scale smoothly: in R.H. tuck thumb (1) under finger 3 onto F4 ascending, and cross finger 3 over thumb onto E4 descending; L.H. mirrors with 5–4–3–2–1 then 3–2–1.',
      tryKeys: ['C4', 'D4', 'E4', 'F4', 'G4', 'A4', 'B4', 'C5'],
      tryLabel: 'Play the One-Octave C Major Scale ascending',
    },
    {
      title: 'Parallel vs. Contrary Motion',
      summary:
        'Parallel motion moves both hands in the same direction; contrary motion fans outward and inward symmetrically using the exact same finger numbers in both hands simultaneously.',
      tryKeys: ['C4', 'D4', 'E4', 'F4', 'B3', 'A3', 'G3'],
      tryLabel: 'Fan out symmetrically from Middle C (1–2–3–1)',
    },
    {
      title: 'Playing in the Key of C Major',
      summary:
        'A piece in the Key of C Major draws its melody and harmony from the C Major scale and almost always resolves home to tonic C in the bass clef.',
      tryKeys: ['C5', 'B4', 'A4', 'G4', 'F4', 'E4', 'D4', 'C4'],
      tryLabel: 'Descend down the C Major scale to tonic C4',
    },
  ],
};

export const UNIT_12_PIECES: Piece[] = [
  // 1. One Octave C Major Scale — p. 129 (top)
  {
    id: 'a1-u12-c-major-scale',
    unitId: 12,
    source: 'adult-book-1',
    sourcePage: 129,
    kind: 'technique',
    title: 'One Octave C Major Scale',
    subtitle: 'R.H. & L.H. Parallel Scale · Thumb Under & Cross Over',
    tempoLabel: 'Slowly, evenly',
    defaultBpm: 88,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'C Major Scale · L.H. 5 on C3 · R.H. 1 on C4 (tuck thumb under at F4 / cross 3 over at A3)',
      lhAnchor: { finger: 5, key: 'C3' },
      rhAnchor: { finger: 1, key: 'C4' },
    },
    practiceTip:
      'Practice hands alone slowly first: keep your thumb relaxed and prepare the tuck under finger 3 before you even strike E4.',
    measures: [
      // R.H. ascending & descending (mm. 1-4)
      bar(1, [n('C4', 'q', { f: 1, dyn: 'f' }), n('D4', 'q', { f: 2 }), n('E4', 'q', { f: 3 }), n('F4', 'q', { f: 1 })], restBar(4)),
      bar(2, [n('G4', 'q', { f: 2 }), n('A4', 'q', { f: 3 }), n('B4', 'q', { f: 4 }), n('C5', 'q', { f: 5 })], restBar(4)),
      bar(3, [n('B4', 'q', { f: 4 }), n('A4', 'q', { f: 3 }), n('G4', 'q', { f: 2 }), n('F4', 'q', { f: 1 })], restBar(4)),
      bar(4, [n('E4', 'q', { f: 3 }), n('D4', 'q', { f: 2 }), n('C4', 'h', { f: 1 })], restBar(4), { repeatEnd: true }),
      // L.H. ascending & descending (mm. 5-8)
      bar(5, restBar(4), [n('C3', 'q', { f: 5, dyn: 'f' }), n('D3', 'q', { f: 4 }), n('E3', 'q', { f: 3 }), n('F3', 'q', { f: 2 })]),
      bar(6, restBar(4), [n('G3', 'q', { f: 1 }), n('A3', 'q', { f: 3 }), n('B3', 'q', { f: 2 }), n('C4', 'q', { f: 1 })]),
      bar(7, restBar(4), [n('B3', 'q', { f: 2 }), n('A3', 'q', { f: 3 }), n('G3', 'q', { f: 1 }), n('F3', 'q', { f: 2 })]),
      bar(8, restBar(4), [n('E3', 'q', { f: 3 }), n('D3', 'q', { f: 4 }), n('C3', 'h', { f: 5 })], { repeatEnd: true }),
    ],
  },

  // 2. C Major Scale in Contrary Motion — p. 129 (bottom)
  {
    id: 'a1-u12-c-scale-contrary',
    unitId: 12,
    source: 'adult-book-1',
    sourcePage: 129,
    kind: 'warmup',
    title: 'C Major Scale in Contrary Motion',
    subtitle: 'Mirrored Fingerings (Both Hands Together)',
    tempoLabel: 'Steady',
    defaultBpm: 88,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'Middle C Contrary · L.H. 1 & R.H. 1 share C4 (or L.H. 1 on C4, R.H. 1 on C4/E4)',
      lhAnchor: { finger: 1, key: 'C4' },
      rhAnchor: { finger: 1, key: 'C4' },
    },
    practiceTip:
      'Both hands always strike the exact same finger number simultaneously — tuck both thumbs under on beat 4 (R.H. F4, L.H. G3)!',
    measures: [
      bar(1, [n('C4', 'q', { f: 1, dyn: 'mp' }), n('D4', 'q', { f: 2 }), n('E4', 'q', { f: 3 }), n('F4', 'q', { f: 1 })], [n('C4', 'q', { f: 1 }), n('B3', 'q', { f: 2 }), n('A3', 'q', { f: 3 }), n('G3', 'q', { f: 1 })]),
      bar(2, [n('G4', 'q', { f: 2 }), n('A4', 'q', { f: 3 }), n('B4', 'q', { f: 4 }), n('C5', 'q', { f: 5 })], [n('F3', 'q', { f: 2 }), n('E3', 'q', { f: 3 }), n('D3', 'q', { f: 4 }), n('C3', 'q', { f: 5 })]),
      bar(3, [n('B4', 'q', { f: 4 }), n('A4', 'q', { f: 3 }), n('G4', 'q', { f: 2 }), n('F4', 'q', { f: 1 })], [n('D3', 'q', { f: 4 }), n('E3', 'q', { f: 3 }), n('F3', 'q', { f: 2 }), n('G3', 'q', { f: 1 })]),
      bar(4, [n('E4', 'q', { f: 3 }), n('D4', 'q', { f: 2 }), n('C4', 'h', { f: 1 })], [n('A3', 'q', { f: 3 }), n('B3', 'q', { f: 2 }), n('C4', 'h', { f: 1 })], { repeatEnd: true }),
    ],
  },

  // 3. Vive la France! — pp. 130–131
  {
    id: 'a1-u12-vive-la-france',
    unitId: 12,
    source: 'adult-book-1',
    sourcePage: 130,
    kind: 'repertoire',
    title: 'Vive la France!',
    subtitle: 'French Folk Song · Descending C Major Scale & Parallel Motion',
    tempoLabel: 'Cheerfully',
    defaultBpm: 112,
    timeSignature: [3, 4],
    keySignature: 'C',
    handPosition: {
      label: 'C Major Scale Position · L.H. 5 on C3 · R.H. 1–5 on F4–C5 (cross 3 over to E4 in m.6)',
      lhAnchor: { finger: 5, key: 'C3' },
      rhAnchor: { finger: 5, key: 'C5' },
    },
    practiceTip:
      'Think "Vi-ve la" in upbeat 3/4 time, watch the smooth finger-3 cross-over in m. 6 and m. 18, and highlight the rising parallel phrases in mm. 9–16.',
    measures: [
      bar(1, [n('C5', 'q', { f: 5, lyric: 'Vi-', dyn: 'f' }), n('C5', 'q', { lyric: 've' }), n('C5', 'q', { lyric: 'la' })], [n('C3', 'h.', { f: 5 })], {
        duet: { rh: [r('q'), n(['E3', 'G3'], '8'), n('C4', '8'), n('G3', 'q')], lh: [n('C3', 'h.')] },
      }),
      bar(2, [n('B4', 'q', { f: 4, lyric: 'Vi-' }), n('B4', 'q', { lyric: 've' }), n('B4', 'q', { lyric: 'la' })], [n('G3', 'h.', { f: 1 })], {
        duet: { rh: [r('q'), n(['F3', 'G3'], '8'), n('D4', '8'), n('G3', 'q')], lh: [n('G2', 'h.')] },
      }),
      bar(3, [n('A4', 'q', { lyric: 'Vi-', slurStart: true }), n('B4', 'q', { lyric: 've' }), n('C5', 'q', { lyric: 'la' })], [n('F3', 'h.')], {
        duet: { rh: [r('q'), n(['F3', 'A3'], '8'), n('C4', '8'), n('A3', 'q')], lh: [n('F2', 'h'), n('D3', 'q', { f: 1 })] },
      }),
      bar(4, [n('G4', 'h.', { f: 2, lyric: 'France!', slurEnd: true })], [n('E3', 'h.', { f: 3 })], {
        duet: { rh: [r('q'), n(['E3', 'G3'], '8'), n('C4', '8'), n('G3', 'q')], lh: [n('G2', 'h.')] },
      }),
      bar(5, [n('F4', 'q', { f: 1, dyn: 'mf' }), n('F4', 'q'), n('F4', 'q')], [n(['D3', 'A3'], 'h.', { f: [5, 1] })], {
        duet: { rh: [r('q'), n('F3', '8'), n('D3', '8'), n('A2', 'q')], lh: [n('D3', 'h.')] },
      }),
      bar(6, [n('E4', 'q', { f: 3 }), n('E4', 'q'), n('E4', 'q')], [n(['C3', 'G3'], 'h.', { f: [5, 1] })], {
        duet: { rh: [r('q'), n('E3', '8'), n('C3', '8'), n('G3', 'q')], lh: [n('G2', 'h'), n('G2', '8', { f: 1 }), n('A2', '8', { f: 2 })] },
      }),
      bar(7, [n('D4', 'q'), n('D4', 'q'), n('D4', 'q')], [n('F3', 'h.')], {
        duet: { rh: [r('q'), n('F3', '8'), n('D3', '8'), n('A3', 'q')], lh: [n('B2', 'h'), n('G2', 'q')] },
      }),
      bar(8, [n('C4', 'h.', { dyn: 'p' })], [n(['E3', 'G3'], 'h.')], {
        duet: { rh: [r('q'), n(['E3', 'G3'], '8'), n('C4', '8'), n('G3', 'q')], lh: [n('C3', 'h.')] },
      }),
      // Parallel motion ascending lines (mm. 9-16)
      bar(9, [n('C4', 'q', { f: 1, dyn: 'p', slurStart: true }), n('D4', 'q'), n('E4', 'q')], [n('C3', 'q', { f: 5, slurStart: true }), n('D3', 'q'), n('E3', 'q')], {
        duet: { rh: [n(['E3', 'G3'], 'q'), n(['F3', 'A3'], 'q'), n(['G3', 'B3'], 'q')], lh: [n('C2', '8'), n('C3', 'q'), n('C3', 'q'), r('8')] },
      }),
      bar(10, [n('C4', 'q', { f: 1 }), n('D4', 'q'), n('E4', 'q')], [n('C3', 'q', { f: 5 }), n('D3', 'q'), n('E3', 'q')], {
        duet: { rh: [n(['E3', 'G3'], 'q'), n(['F3', 'A3'], 'q'), n(['G3', 'B3'], 'q')], lh: [n('C2', '8'), n('C3', 'q'), n('C3', 'q'), r('8')] },
      }),
      bar(11, [n('C4', 'q'), n('D4', 'q'), n('E4', 'q')], [n('C3', 'q'), n('D3', 'q'), n('E3', 'q')], {
        duet: { rh: [n(['Eb3', 'G3'], 'q'), n(['F3', 'A3'], 'q'), n(['G3', 'B3'], 'q')], lh: [n('C2', '8'), n('C3', 'q'), n('C3', 'q'), r('8')] },
      }),
      bar(12, [n('G4', 'h', { dyn: 'mf', slurEnd: true }), r('q')], [n('G3', 'h', { slurEnd: true }), r('q')], {
        duet: { rh: [n(['D3', 'B3'], 'h.')], lh: [n('G2', '8'), n('C3', '8'), n('D3', 'q'), n('E3', 'q')] },
      }),
      bar(13, [n('D4', 'q', { f: 2, dyn: 'p', slurStart: true }), n('E4', 'q'), n('F4', 'q')], [n('D3', 'q', { f: 4, slurStart: true }), n('E3', 'q'), n('F3', 'q')], {
        duet: { rh: [n(['F3', 'A3'], 'q'), n(['G3', 'B3'], 'q'), n(['A3', 'C4'], 'q')], lh: [n('D3', '8'), n('F3', '8'), n('G3', 'h')] },
      }),
      bar(14, [n('D4', 'q', { f: 2 }), n('E4', 'q'), n('F4', 'q')], [n('D3', 'q', { f: 4 }), n('E3', 'q'), n('F3', 'q')], {
        duet: { rh: [n(['F3', 'A3'], 'q'), n(['G3', 'B3'], 'q'), n(['A3', 'C4'], 'q')], lh: [n('D3', '8'), n('F3', '8'), n('G3', 'h')] },
      }),
      bar(15, [n('D4', 'q'), n('E4', 'q'), n('F4', 'q')], [n('D3', 'q'), n('E3', 'q'), n('F3', 'q')], {
        duet: { rh: [n(['F3', 'A3'], 'q'), n(['G3', 'B3'], 'q'), n(['A3', 'C4'], 'q')], lh: [n('D3', '8'), n('F3', '8'), n('G3', 'h')] },
      }),
      bar(16, [n('G4', 'h', { dyn: 'mf', slurEnd: true }), r('q')], [n('G3', 'h', { slurEnd: true }), r('q')], {
        duet: { rh: [n(['D3', 'B3'], 'h'), n('G3', 'q')], lh: [n('G2', '8'), n('D3', '8'), n('B3', 'h')] },
      }),
      // Descending C major scale finale (mm. 17-20)
      bar(17, [n('C5', 'q', { f: 5, dyn: 'f', slurStart: true }), n('B4', 'q', { f: 4 }), n('A4', 'q', { f: 3 })], [n(['C3', 'E3', 'G3'], 'h.', { f: [5, 3, 1] })], {
        duet: { rh: [n('E3', 'q', { f: 1 }), n('C4', 'q', { f: 5 }), n('B3', 'q', { f: 4 })], lh: [n('C3', 'h', { f: 1 }), n('A2', 'q')] },
      }),
      bar(18, [n('G4', 'q', { f: 2 }), n('F4', 'q', { f: 1 }), n('E4', 'q', { f: 3 })], [n(['C3', 'F3', 'A3'], 'h.')], {
        duet: { rh: [n('A3', 'q'), n('G3', 'q'), n('E3', 'q')], lh: [n('F2', 'q'), n('E2', 'q'), n('D2', 'q')] },
      }),
      bar(19, [n('D4', 'q', { f: 2 }), n('D4', 'q', { art: 'staccato', slurEnd: true }), n('D4', 'q', { art: 'staccato' })], [n('G3', 'q', { f: 2, slurStart: true }), n('F3', 'q', { art: 'staccato', slurEnd: true }), n('G3', 'q', { art: 'staccato' })], {
        duet: { rh: [r('8'), n('D3', '8'), n('F3', 'q', { art: 'staccato' }), n('F3', 'q', { art: 'staccato' })], lh: [n('B2', 'q'), n('G2', 'q', { art: 'staccato' }), n('G2', 'q', { art: 'staccato' })] },
      }),
      bar(20, [n('C4', 'h.', { dyn: 'p' })], [n(['C3', 'E3', 'G3'], 'h.')], {
        duet: { rh: [n(['E3', 'G3'], 'h.')], lh: [n('C3', 'q'), n('C2', 'h')] },
      }),
    ],
  },

  // --- Woven Level 1 Extra Repertoire ---
  // 4. Level 1 Extra: Girl on a Bicycle (l1_idx_5.png p. 39, top)
  {
    id: 'l1-u12-girl-on-bicycle',
    unitId: 12,
    source: 'level-1',
    sourcePage: 39,
    kind: 'repertoire',
    title: 'Girl on a Bicycle',
    subtitle: 'Level 1 Extra Repertoire · Ferdinand Beyer (C Scale Patterns)',
    tempoLabel: 'Wheeling along',
    defaultBpm: 112,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'C Position · L.H. 5–1 on C3–G3 · R.H. 1–5 on C4–G4',
      lhAnchor: { finger: 5, key: 'C3' },
      rhAnchor: { finger: 1, key: 'C4' },
    },
    practiceTip:
      'Keep the R.H. stepwise cycling melody light and continuous over the steady L.H. tonic (C3) and dominant (G3) anchor notes.',
    measures: [
      bar(1, [n('C4', 'q', { f: 1, lyric: 'Rid-', dyn: 'mf' }), n('D4', 'q', { lyric: 'ing' }), n('E4', 'q', { lyric: 'up' }), n('F4', 'q', { lyric: 'and' })], [n('C3', 'w', { f: 5 })]),
      bar(2, [n('G4', 'q', { f: 5, lyric: 'down' }), n('F4', 'q', { lyric: 'the' }), n('E4', 'q', { lyric: 'hills,' }), n('D4', 'q', { lyric: 'I' })], [n('G3', 'w', { f: 1 })]),
      bar(3, [n('C4', 'q', { lyric: 'know' }), n('D4', 'q', { lyric: 'I' }), n('E4', 'q', { lyric: 'will' }), n('F4', 'q', { lyric: 'not' })], [n('C3', 'w')]),
      bar(4, [n('G4', 'q', { lyric: 'take' }), n('F4', 'q', { lyric: 'a' }), n('E4', 'q', { lyric: 'spill.' }), n('D4', 'q', { lyric: 'I' })], [n('G3', 'w')]),
      bar(5, [n('C4', 'q', { f: 1, lyric: 'zoom' }), n('D4', 'q', { lyric: 'a-' }), n('E4', 'q', { lyric: 'round' }), n('F4', 'q', { lyric: 'my' })], [n('C3', 'w')]),
      bar(6, [n('G4', 'q', { lyric: 'neigh-' }), n('F4', 'q', { lyric: 'bor-' }), n('E4', 'q', { lyric: 'hood' }), n('D4', 'q', { lyric: 'each' })], [n('G3', 'w')]),
      bar(7, [n('C4', 'q', { f: 1, lyric: 'day' }), n('E4', 'q', { f: 3, lyric: 'when' }), n('D4', 'q', { f: 2, lyric: 'school' }), n('E4', 'q', { f: 3, lyric: 'is' })], [n('C3', 'h', { f: 5 }), n('G3', 'h', { f: 1 })]),
      bar(8, [n('C4', 'w', { lyric: 'done!' })], [n('C3', 'w', { f: 5 })]),
    ],
  },

  // 5. Level 1 Extra: Boy on a Bicycle (l1_idx_5.png p. 39, bottom)
  {
    id: 'l1-u12-boy-on-bicycle',
    unitId: 12,
    source: 'level-1',
    sourcePage: 39,
    kind: 'repertoire',
    title: 'Boy on a Bicycle',
    subtitle: 'Level 1 Extra Repertoire · L.H. Stepwise Runs Under R.H. Tonic & Dominant',
    tempoLabel: 'Pedaling along',
    defaultBpm: 112,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'C Position · L.H. 5–1 on C3–G3 · R.H. 1–5 on C4–G4',
      lhAnchor: { finger: 5, key: 'C3' },
      rhAnchor: { finger: 1, key: 'C4' },
    },
    practiceTip:
      'Now L.H. takes the active stepwise pedaling melody while R.H. holds clean whole notes on tonic C4 and dominant G4.',
    measures: [
      bar(1, [n('C4', 'w', { f: 1, dyn: 'mf' })], [n('C3', 'q', { f: 5, lyric: 'Cy-' }), n('D3', 'q', { lyric: 'cling' }), n('E3', 'q', { lyric: 'is' }), n('F3', 'q', { lyric: 'my' })]),
      bar(2, [n('G4', 'w', { f: 5 })], [n('G3', 'q', { f: 1, lyric: "fa-" }), n('F3', 'q', { lyric: "v'rite" }), n('E3', 'q', { lyric: 'sport,' }), n('D3', 'q', { lyric: 'I' })]),
      bar(3, [n('C4', 'w')], [n('C3', 'q', { lyric: 'e-' }), n('D3', 'q', { lyric: 'ven' }), n('E3', 'q', { lyric: 'did' }), n('F3', 'q', { lyric: 'a' })]),
      bar(4, [n('G4', 'w')], [n('G3', 'q', { lyric: 'school' }), n('F3', 'q', { lyric: 're-' }), n('E3', 'q', { lyric: 'port' }), n('D3', 'q', { lyric: 'a-' })]),
      bar(5, [n('C4', 'w')], [n('C3', 'q', { lyric: 'bout' }), n('D3', 'q', { lyric: 'my' }), n('E3', 'q', { lyric: 'ten-' }), n('F3', 'q', { lyric: 'speed' })]),
      bar(6, [n('G4', 'w')], [n('G3', 'q', { lyric: 'bi-' }), n('F3', 'q', { lyric: 'cy-' }), n('E3', 'q', { lyric: 'cle' }), n('D3', 'q', { f: 4, lyric: 'and' })]),
      bar(7, [n('C4', 'h', { f: 1 }), n('G4', 'h', { f: 5 })], [n('C3', 'q', { f: 5, lyric: 'how' }), n('E3', 'q', { f: 3, lyric: 'I' }), n('G3', 'q', { f: 1, lyric: 'love' }), n('E3', 'q', { f: 3, lyric: 'to' })]),
      bar(8, [n('C4', 'w')], [n('C3', 'w', { f: 5, lyric: 'ride!' })]),
    ],
  },
];
