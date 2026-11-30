import { bar, n, r, restBar } from '../helpers';
import type { CourseUnit, Piece } from '../schema';

export const UNIT_6: CourseUnit = {
  id: 6,
  title: 'Eighth (8th) Notes',
  subtitle:
    'Eighth-note rhythm ("1 & 2 & 3 &"), mezzo piano (mp), crescendo & diminuendo phrasing, upbeat pickups, C & Csus4 chords, inner ledger B, and classical & folk favorites.',
  ready: true,
  concepts: [
    {
      title: 'Counting Eighth Notes (1 & 2 &)',
      summary:
        'Two eighth notes equal one quarter-note beat. Keep a steady, flowing pulse while counting "1-and 2-and 3-and" in Rameau\'s French Minuet and Grieg\'s Morning.',
      tryKeys: ['G4', 'E4', 'F4', 'D4', 'C4'],
      tryLabel: 'Play flowing eighth-note steps and skips on G–E–F–D–C',
    },
    {
      title: 'Upbeats (Pick-ups) & Fermata',
      summary:
        'An upbeat leads smoothly into beat 1 (the downbeat) of the first full measure. In Happy Birthday, hold the fermata note longer than usual before the final phrase.',
      tryKeys: ['G3', 'A3', 'C4', 'B3'],
      tryLabel: 'Lead from upbeat G3–G3 into A3–G3–C4–B3',
    },
    {
      title: 'C & Csus4 Chords + Inner Ledger B',
      summary:
        'The C major triad (C–E–G, Root–3rd–5th) becomes Csus4 (C–F–G) by raising the 3rd to the 4th — creating gentle tension that resolves peacefully back to C.',
      tryKeys: ['C3', 'F3', 'G3', 'E3'],
      tryLabel: 'Compare Csus4 (C–F–G) resolving to C (C–E–G)',
    },
  ],
};

export const UNIT_6_PIECES: Piece[] = [
  {
    id: 'a1-u6-french-minuet',
    unitId: 6,
    source: 'adult-book-1',
    sourcePage: 71,
    kind: 'repertoire',
    title: 'French Minuet',
    subtitle: 'Jean-Philippe Rameau · Eighth Notes in 3/4 Time',
    tempoLabel: 'Flowing smoothly, rather slowly',
    defaultBpm: 76,
    timeSignature: [3, 4],
    keySignature: 'C',
    handPosition: {
      label: 'C Position · L.H. 3–1 on G3–B3 · R.H. 1–5 on C4–G4',
      lhAnchor: { finger: 1, key: 'B3' },
      rhAnchor: { finger: 5, key: 'G4' },
    },
    practiceTip:
      'Keep every eighth-note pair completely even ("1 + 2 + 3 +") and spot all the 3rds (skips) versus 2nds (steps).',
    measures: [
      bar(1, [n('G4', '8', { f: 5, dyn: 'mp', slurStart: true }), n('E4', '8'), n('F4', '8'), n('G4', '8'), n('D4', '8'), n('E4', '8')], restBar(3), {
        duet: { rh: [r('q'), n('D4', 'q', { f: 5 }), n('C4', 'q')], lh: [n('E3', 'h.', { f: 1, dyn: 'p', slurStart: true })] },
      }),
      bar(2, [n('F4', '8', { f: 4 }), n('E4', '8'), n('D4', '8'), n('E4', '8'), n('C4', '8'), n('D4', '8')], restBar(3), {
        duet: { rh: [n('B3', 'q'), n('C4', 'q'), n('A3', 'q', { slurEnd: true })], lh: restBar(3) },
      }),
      bar(3, [n('E4', '8', { f: 3 }), n('G4', '8'), n('F4', '8'), n('E4', '8'), n('D4', '8'), n('C4', '8')], restBar(3), {
        duet: { rh: [n('C4', 'h.')], lh: [r('h'), n('F3', 'q')] },
      }),
      bar(4, [n('D4', '8'), n('C4', '8'), r('h')], [r('q'), n('B3', '8', { f: 1 }), n('A3', '8'), n('G3', 'q', { slurEnd: true })], {
        duet: { rh: [n('A3', 'h', { f: 3, slurStart: true }), n('G3', 'q', { slurEnd: true })], lh: restBar(3) },
      }),
      bar(5, [n('G4', '8', { f: 5, slurStart: true }), n('E4', '8'), n('F4', '8'), n('G4', '8'), n('D4', '8'), n('E4', '8')], restBar(3), {
        duet: { rh: [n('G3', 'h', { f: 1, slurStart: true }), n('B3', 'q', { slurEnd: true })], lh: restBar(3) },
      }),
      bar(6, [n('F4', '8', { f: 4 }), n('E4', '8'), n('D4', '8'), n('E4', '8'), n('C4', '8'), n('D4', '8')], restBar(3), {
        duet: { rh: [n('F3', 'h', { f: 1, slurStart: true }), n('B3', 'q', { slurEnd: true })], lh: restBar(3) },
      }),
      bar(7, [n('E4', '8', { f: 3 }), n('G4', '8'), n('F4', '8'), n('E4', '8'), n('D4', '8'), n('E4', '8')], [n('G3', 'h', { f: 3, slurStart: true }), n('B3', 'q', { f: 1, slurEnd: true })], {
        duet: { rh: [r('q'), n('A3', 'h')], lh: [n('G3', 'q'), r('q'), n('E3', 'q')] },
      }),
      bar(8, [n('C4', 'h.', { slurEnd: true })], restBar(3), {
        duet: { rh: [n('G3', 'h.')], lh: [n('E3', 'q', { f: 1, art: 'staccato' }), n('D3', 'q', { f: 2, art: 'staccato' }), n('C3', 'q', { art: 'staccato' })] },
      }),
    ],
  },

  {
    id: 'a1-u6-morning',
    unitId: 6,
    source: 'adult-book-1',
    sourcePage: 72,
    kind: 'repertoire',
    title: 'Morning',
    subtitle: 'Edvard Grieg (from Peer Gynt Suite No. 1) · Long 8-Bar Phrases',
    tempoLabel: 'Gently moving',
    defaultBpm: 92,
    timeSignature: [3, 4],
    keySignature: 'C',
    handPosition: {
      label: 'C Position · L.H. 5–1 on C3–G3 · R.H. 1–5 on C4–G4',
      lhAnchor: { finger: 1, key: 'G3' },
      rhAnchor: { finger: 5, key: 'G4' },
    },
    practiceTip:
      'Shape each 8-measure phrase with a gentle swell (crescendo then diminuendo) and keep the eighth-note turns in mm. 4, 12, and 20 silky smooth.',
    measures: [
      // 1st phrase (mm. 1–8)
      bar(1, restBar(3), [n('G3', 'q', { f: 1, dyn: 'mp', slurStart: true }), n('E3', 'q', { f: 3 }), n('D3', 'q')], {
        duet: { rh: [n(['G3', 'B3', 'D4'], 'h.', { f: [1, 2, 4] })], lh: [n('G3', 'h.', { f: 5, dyn: 'p' })] },
      }),
      bar(2, restBar(3), [n('C3', 'q'), n('D3', 'q'), n('E3', 'q')], {
        duet: { rh: [n(['E3', 'G3', 'C4'], 'h.')], lh: [n('C4', 'h.', { f: 1 })] },
      }),
      bar(3, restBar(3), [n('G3', 'q'), n('E3', 'q'), n('D3', 'q')], {
        duet: { rh: [n(['G3', 'B3', 'D4'], 'h.')], lh: [n('G3', 'h.')] },
      }),
      bar(4, restBar(3), [n('C3', 'q'), n('D3', '8', { f: 4 }), n('E3', '8', { f: 3 }), n('D3', '8', { f: 4 }), n('E3', '8', { f: 3 })], {
        duet: { rh: [n(['E3', 'G3', 'C4'], 'h.')], lh: [n('G3', 'h.')] },
      }),
      bar(5, restBar(3), [n('G3', 'q', { f: 1 }), n('E3', 'q'), n('G3', 'q')], {
        duet: { rh: [n(['G3', 'B3', 'D4'], 'h.')], lh: [n('G3', 'h.')] },
      }),
      bar(6, [n('A3', 'q', { f: 2 }), r('q'), n('A3', 'q')], [r('q'), n('F3', 'q'), r('q')], {
        duet: { rh: [n(['A3', 'C4', 'E4'], 'h.')], lh: [n('D3', 'h.')] },
      }),
      bar(7, restBar(3), [n('G3', 'q'), n('E3', 'q'), n('D3', 'q')], {
        duet: { rh: [n(['G3', 'B3', 'D4'], 'h.', { tieStart: true })], lh: [n('G3', 'h.', { tieStart: true })] },
      }),
      bar(8, restBar(3), [n('C3', 'h', { slurEnd: true }), r('q')], {
        duet: { rh: [n(['G3', 'B3', 'D4'], 'h.', { tieEnd: true })], lh: [n('G3', 'h.', { tieEnd: true })] },
      }),
      // 2nd phrase (mm. 9–16)
      bar(9, [n('G4', 'q', { f: 5, dyn: 'mf', slurStart: true }), n('E4', 'q'), n('D4', 'q')], [n(['C3', 'E3', 'G3'], 'h.', { f: [5, 3, 1], tieStart: true })], {
        duet: { rh: [n('D4', 'h.')], lh: [n('G3', 'h.', { f: 1, dyn: 'mp' })] },
      }),
      bar(10, [n('C4', 'q'), n('D4', 'q'), n('E4', 'q')], [n(['C3', 'E3', 'G3'], 'h.', { tieEnd: true })], {
        duet: { rh: [n(['B3', 'D4'], 'h.')], lh: [n('E3', 'h.')] },
      }),
      bar(11, [n('G4', 'q'), n('E4', 'q'), n('D4', 'q')], [n(['C3', 'E3', 'G3'], 'h.', { tieStart: true })], {
        duet: { rh: [n('C4', 'h.')], lh: [n('F3', 'h.')] },
      }),
      bar(12, [n('C4', 'q'), n('D4', '8', { f: 2 }), n('E4', '8', { f: 3 }), n('D4', '8', { f: 2 }), n('E4', '8', { f: 3 })], [n(['C3', 'E3', 'G3'], 'h.', { tieEnd: true })], {
        duet: { rh: [n(['B3', 'D4'], 'h.')], lh: [n('E3', 'h.')] },
      }),
      bar(13, [n('G4', 'q', { f: 5 }), n('E4', 'q'), n('G4', 'q')], restBar(3), {
        duet: { rh: [n('D4', 'h.')], lh: [n('F3', 'h.')] },
      }),
      bar(14, [n('F4', 'q'), n('E4', 'q'), n('D4', 'q')], restBar(3), {
        duet: { rh: [n(['B3', 'D4'], 'h.')], lh: [n('G3', 'h.')] },
      }),
      bar(15, [n('E4', 'h.', { f: 3, tieStart: true })], [n(['C3', 'E3', 'G3'], 'h.', { tieStart: true })], {
        pedal: 'down',
        duet: { rh: [n('C4', 'h.')], lh: [n('G3', 'h.')] },
      }),
      bar(16, [n('E4', 'h.', { tieEnd: true, slurEnd: true })], [n(['C3', 'E3', 'G3'], 'h.', { tieEnd: true })], {
        pedal: 'lift-end',
        duet: { rh: [n('C4', 'h'), n('G3', 'q')], lh: [n('G3', 'h.')] },
      }),
      // 3rd phrase (mm. 17–24)
      bar(17, restBar(3), [n('G3', 'q', { f: 1, dyn: 'mp', slurStart: true }), n('E3', 'q'), n('D3', 'q')]),
      bar(18, restBar(3), [n('C3', 'q'), n('D3', 'q'), n('E3', 'q')]),
      bar(19, restBar(3), [n('G3', 'q'), n('E3', 'q'), n('D3', 'q')]),
      bar(20, restBar(3), [n('C3', 'q'), n('D3', '8'), n('E3', '8'), n('D3', '8'), n('E3', '8')]),
      bar(21, restBar(3), [n('G3', 'q'), n('E3', 'q'), n('G3', 'q')]),
      bar(22, [n('E4', 'q'), n('C4', 'q'), n('E4', 'q')], restBar(3)),
      bar(23, [n('G4', 'h.', { tieStart: true })], restBar(3)),
      bar(24, [n('G4', 'h.', { tieEnd: true, slurEnd: true })], [n(['C3', 'E3'], 'h.', { f: [5, 3] })]),
    ],
  },

  {
    id: 'a1-u6-taps',
    unitId: 6,
    source: 'adult-book-1',
    sourcePage: 74,
    kind: 'repertoire',
    title: 'Taps',
    subtitle: 'U.S. Army Bugle Call · Upbeat Pickup & Dotted Half Notes',
    tempoLabel: 'Peacefully',
    defaultBpm: 72,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'C Position · L.H. 3–1 on G3–B3 (shifts to 5–3–1 on C3–E3–G3 at m. 5) · R.H. 1–5 on C4–G4',
      lhAnchor: { finger: 3, key: 'G3' },
      rhAnchor: { finger: 1, key: 'C4' },
    },
    practiceTip:
      'Enter calmly on beat 4 ("4 and" = G3–G3) so the downbeat C4 lands like a warm evening bugle call; notice the 3-beat final measure complements the 1-beat pickup.',
    measures: [
      bar(1, [r('q')], [n('G3', '8', { f: 3, dyn: 'mp', lyric: 'Day', slurStart: true }), n('G3', '8', { lyric: 'is' })], {
        pickup: true,
        duet: { rh: [r('q')], lh: [r('q')] },
      }),
      bar(2, [n('C4', 'h.', { f: 1, lyric: 'done,', slurEnd: true }), r('q')], [r('h'), r('q'), n('G3', '8', { lyric: 'gone', slurStart: true }), n('C4', '8', { f: 1, lyric: 'the' })], {
        duet: { rh: [n(['E3', 'G3', 'C4'], 'w')], lh: [n('C3', 'h'), n('G2', 'h')] },
      }),
      bar(3, [n('E4', 'h.', { f: 3, lyric: 'sun,', slurEnd: true }), r('q')], [r('h'), r('q'), n('G3', '8', { lyric: 'from', slurStart: true }), n('C4', '8', { lyric: 'the' })], {
        duet: { rh: [n(['G3', 'C4', 'E4'], 'w')], lh: [n('C3', 'h'), n('G2', 'h')] },
      }),
      bar(4, [n('E4', 'q', { lyric: 'lake,', slurEnd: true }), r('q'), n('E4', 'q', { lyric: 'hill,', slurEnd: true }), r('q')], [r('q'), n('G3', '8', { lyric: 'from', slurStart: true }), n('C4', '8', { lyric: 'the' }), r('q'), n('G3', '8', { lyric: 'from', slurStart: true }), n('C4', '8', { lyric: 'the' })], {
        duet: { rh: [n(['G3', 'D4'], 'h'), n(['G3', 'D4'], 'h')], lh: [n('G2', 'h'), n('G2', 'h')] },
      }),
      bar(5, [n('E4', 'h.', { lyric: 'sky.', slurEnd: true }), n('C4', '8', { lyric: 'All', slurStart: true }), n('E4', '8', { lyric: 'is' })], restBar(4), {
        cue: 'prepare L.H.',
        duet: { rh: [n(['G3', 'C4', 'E4'], 'w')], lh: [n('C3', 'h'), n('G2', 'h')] },
      }),
      bar(6, [n('G4', 'h', { lyric: 'well,', dyn: 'mf' }), n('E4', 'q', { lyric: 'safe-' }), n('C4', 'q', { lyric: 'ly' })], [n(['C3', 'E3', 'G3'], 'w', { f: [5, 3, 1], shift: true })], {
        duet: { rh: [n('G3', 'q'), n('F3', 'q'), n('E3', 'q'), n('D3', 'q')], lh: [n('C3', 'w', { dyn: 'mp' })] },
      }),
      bar(7, [r('w')], [n('G3', 'h.', { lyric: 'rest,' }), n('G3', '8', { lyric: 'God', slurStart: true }), n('G3', '8', { lyric: 'is' })], {
        duet: { rh: [n(['F3', 'G3'], 'h.'), n('F3', 'q')], lh: [n('B2', 'h'), n('G2', 'h')] },
      }),
      bar(8, [n('C4', 'h.', { lyric: 'nigh.', dyn: 'p', slurEnd: true })], [r('h'), r('q')], {
        incompleteEnd: true,
        duet: { rh: [n('E3', 'h.')], lh: [n('C3', 'h.')] },
      }),
    ],
  },

  {
    id: 'a1-u6-happy-birthday',
    unitId: 6,
    source: 'adult-book-1',
    sourcePage: 75,
    kind: 'repertoire',
    title: 'Happy Birthday',
    subtitle: 'Traditional · Upbeat in 3/4 & Fermata',
    tempoLabel: 'With spirit',
    defaultBpm: 100,
    timeSignature: [3, 4],
    keySignature: 'C',
    handPosition: {
      label: 'C Position · L.H. 3–1 on G3–B3 (shifts to 5–1 on C3–G3 at m. 8) · R.H. 1–5 on C4–G4',
      lhAnchor: { finger: 3, key: 'G3' },
      rhAnchor: { finger: 1, key: 'C4' },
    },
    practiceTip:
      'Lead cleanly off beat 3 ("3 and") into each phrase, and pause proudly on the fermata A3 in m. 7 before the final resolution.',
    measures: [
      bar(1, [r('q')], [n('G3', '8', { f: 3, dyn: 'mf', slurStart: true }), n('G3', '8')], {
        pickup: true,
        duet: { rh: [r('q')], lh: [r('q')] },
      }),
      bar(2, [r('q'), r('q'), n('C4', 'q', { f: 1 })], [n('A3', 'q'), n('G3', 'q'), r('q')], {
        duet: { rh: [r('q'), n(['E3', 'G3', 'C4'], 'q', { f: [1, 2, 5] }), n(['E3', 'G3', 'C4'], 'q')], lh: [n('C3', 'h.', { f: 5, dyn: 'mp' })] },
      }),
      bar(3, [r('h'), r('q')], [n(['G3', 'B3'], 'h', { f: [3, 1], slurEnd: true }), n('G3', '8', { slurStart: true }), n('G3', '8')], {
        duet: { rh: [r('q'), n(['F3', 'G3', 'B3'], 'h')], lh: [n('G2', 'h.', { f: 2 })] },
      }),
      bar(4, [r('q'), r('q'), n('D4', 'q')], [n('A3', 'q'), n('G3', 'q'), r('q')], {
        duet: { rh: [r('q'), n(['F3', 'G3'], 'q'), n(['F3', 'G3'], 'q')], lh: [n('B2', 'h.')] },
      }),
      bar(5, [n('C4', 'h'), r('q')], [n(['E3', 'G3'], 'h', { f: [5, 3], slurEnd: true }), n('G3', '8', { slurStart: true }), n('G3', '8')], {
        duet: { rh: [r('q'), n(['E3', 'G3'], 'h')], lh: [n('C3', 'h.')] },
      }),
      bar(6, [n('G4', 'q'), n('E4', 'q'), n('C4', 'q')], restBar(3), {
        duet: { rh: [r('q'), n(['E3', 'G3'], 'q'), n(['E3', 'G3'], 'q')], lh: [n('C3', 'h'), n('E2', 'q', { f: 5 })] },
      }),
      bar(7, [r('q'), r('q'), n('F4', '8', { f: 4, slurStart: true }), n('F4', '8')], [n('B3', 'q', { dyn: 'f' }), n('A3', 'q', { art: 'fermata', slurEnd: true }), r('q')], {
        duet: { rh: [n(['F3', 'A3'], 'h', { art: 'fermata', dyn: 'mf' }), n('F3', 'q')], lh: [n('F2', 'h', { art: 'fermata' }), n('Bb2', 'q', { f: 2, slurStart: true })] },
      }),
      bar(8, [n('E4', 'q', { f: 3 }), n('C4', 'q'), n('D4', 'q')], [n(['C3', 'E3', 'G3'], 'h', { f: [5, 3, 1], shift: true }), n('G3', 'q')], {
        duet: { rh: [n(['E3', 'G3'], 'h'), n(['F3', 'G3'], 'q')], lh: [n('C3', 'h', { f: 3, slurEnd: true }), n('G2', 'q')] },
      }),
      bar(9, [n('C4', 'h', { slurEnd: true })], [n(['E3', 'G3'], 'h')], {
        incompleteEnd: true,
        duet: { rh: [n(['E3', 'G3', 'C4'], 'h')], lh: [n('C3', 'h', { f: 1, slurStart: true })] },
      }),
    ],
  },

  {
    id: 'a1-u6-english-folk-song',
    unitId: 6,
    source: 'adult-book-1',
    sourcePage: 76,
    kind: 'repertoire',
    title: 'English Folk Song',
    subtitle: 'Traditional · C Major Chord (Root–3rd–5th, Blocked & Broken)',
    tempoLabel: 'Cheerfully',
    defaultBpm: 108,
    timeSignature: [3, 4],
    keySignature: 'C',
    handPosition: {
      label: 'C Position · L.H. 5–3–1 on C3–E3–G3 · R.H. 1–3–5 on C4–E4–G4',
      lhAnchor: { finger: 5, key: 'C3' },
      rhAnchor: { finger: 3, key: 'E4' },
    },
    practiceTip:
      'Every note in this piece belongs to the C major triad (C, E, G) — contrast the warm tied blocked chords with the crisp staccato G3 quarters and broken R.H. chords.',
    measures: [
      bar(1, [n('E4', 'h', { f: 3, dyn: 'mf', slurStart: true }), n('G4', 'q')], [n(['C3', 'E3', 'G3'], 'h.', { f: [5, 3, 1], tieStart: true })]),
      bar(2, [n('C4', 'h'), n('E4', 'q', { slurEnd: true })], [n(['C3', 'E3', 'G3'], 'h.', { tieEnd: true })]),
      bar(3, restBar(3), [n('G3', 'q', { art: 'staccato' }), n('G3', 'q', { art: 'staccato' }), n('G3', 'q', { art: 'staccato' })]),
      bar(4, [n('C4', 'q', { slurStart: true }), n('E4', 'q'), n('G4', 'q', { slurEnd: true })], restBar(3)),
      bar(5, [n('E4', 'h', { slurStart: true }), n('G4', 'q')], [n(['C3', 'E3', 'G3'], 'h.', { tieStart: true })]),
      bar(6, [n('C4', 'h'), n('E4', 'q', { slurEnd: true })], [n(['C3', 'E3', 'G3'], 'h.', { tieEnd: true })]),
      bar(7, restBar(3), [n('G3', 'q', { art: 'staccato' }), n('G3', 'q', { art: 'staccato' }), n('G3', 'q', { art: 'staccato' })]),
      bar(8, [n('C4', 'h.')], restBar(3)),
      bar(9, restBar(3), [n('G3', 'q', { art: 'staccato', dyn: 'f' }), n('G3', 'q', { art: 'staccato' }), n('G3', 'q', { art: 'staccato' })]),
      bar(10, [n('C4', 'q', { slurStart: true }), n('E4', 'q'), n('G4', 'q', { slurEnd: true })], restBar(3)),
      bar(11, restBar(3), [n('G3', 'q', { art: 'staccato', dyn: 'p' }), n('G3', 'q', { art: 'staccato' }), n('G3', 'q', { art: 'staccato' })]),
      bar(12, [n('C4', 'q', { slurStart: true }), n('E4', 'q'), n('G4', 'q', { slurEnd: true })], restBar(3)),
      bar(13, [n('E4', 'h', { dyn: 'mf', slurStart: true }), n('G4', 'q')], [n(['C3', 'E3', 'G3'], 'h.', { tieStart: true })]),
      bar(14, [n('C4', 'h'), n('E4', 'q', { slurEnd: true })], [n(['C3', 'E3', 'G3'], 'h.', { tieEnd: true })]),
      bar(15, restBar(3), [n('G3', 'q', { art: 'staccato' }), n('G3', 'q', { art: 'staccato' }), n('G3', 'q', { art: 'staccato' })]),
      bar(16, [n('C4', 'h.')], restBar(3)),
    ],
  },

  {
    id: 'a1-u6-gavotte',
    unitId: 6,
    source: 'adult-book-1',
    sourcePage: 77,
    kind: 'repertoire',
    title: 'Gavotte',
    subtitle: 'George Frideric Handel · C & Csus4 Chords with Two Upbeats',
    tempoLabel: 'Moderately',
    defaultBpm: 92,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'C Position · L.H. 5–1 on C3–G3 · R.H. 1–5 on C4–G4',
      lhAnchor: { finger: 5, key: 'C3' },
      rhAnchor: { finger: 3, key: 'E4' },
    },
    practiceTip:
      'Feel the graceful dance lift on beats 3–4 ("3, 4-and") and listen to the Csus4 (C–F–G) harmony resolving warmly into C (C–E–G).',
    measures: [
      bar(1, [n('E4', 'q', { f: 3, dyn: 'mf', slurStart: true }), n('F4', '8'), n('E4', '8')], [n(['C3', 'E3', 'G3'], 'h', { f: [5, 3, 1] })], { pickup: true, cue: 'C' }),
      bar(2, [n('D4', 'q', { f: 2 }), n('G4', 'q', { f: 5, slurEnd: true }), n('C4', 'q', { f: 1, slurStart: true }), n('D4', '8'), n('E4', '8')], [n(['C3', 'F3', 'G3'], 'h', { f: [5, 2, 1] }), n('E3', 'q', { f: 3, slurStart: true }), n('F3', '8'), n('G3', '8')], { cue: 'Csus4' }),
      bar(3, [n('E4', 'q', { f: 3 }), n('D4', 'q', { slurEnd: true }), n('F4', 'q', { f: 4, slurStart: true }), n('G4', '8'), n('F4', '8')], [n('G3', 'q', { f: 1 }), n('G3', 'q', { slurEnd: true }), r('h')]),
      bar(4, [n('E4', 'q'), n('D4', '8'), n('C4', '8'), n('D4', 'q'), n('C4', 'q')], [r('h'), n(['C3', 'F3', 'G3'], 'h')], { cue: 'Csus4' }),
      bar(5, [n('C4', 'h', { slurEnd: true }), n('E4', 'q', { f: 3, dyn: 'p', slurStart: true }), n('F4', '8'), n('E4', '8')], [n(['C3', 'E3', 'G3'], 'h'), n(['C3', 'E3', 'G3'], 'h')], { cue: 'C' }),
      bar(6, [n('D4', 'q'), n('G4', 'q', { slurEnd: true }), n('C4', 'q', { f: 1, slurStart: true }), n('D4', '8'), n('E4', '8')], [n(['C3', 'F3', 'G3'], 'h'), n('E3', 'q', { f: 3, slurStart: true }), n('F3', '8'), n('G3', '8')], { cue: 'Csus4' }),
      bar(7, [n('E4', 'q', { f: 3 }), n('D4', 'q', { slurEnd: true }), n('F4', 'q', { slurStart: true }), n('G4', '8'), n('F4', '8')], [n('G3', 'q', { f: 1 }), n('G3', 'q', { slurEnd: true }), r('h')]),
      bar(8, [n('E4', 'q'), n('D4', '8'), n('C4', '8'), n('D4', 'q'), n('C4', 'q')], [r('h'), n(['C3', 'F3', 'G3'], 'h')], { cue: 'Csus4' }),
      bar(9, [n('C4', 'h', { slurEnd: true })], [n(['C3', 'E3', 'G3'], 'h')], { incompleteEnd: true, cue: 'C' }),
    ],
  },

  {
    id: 'a1-u6-simple-gifts',
    unitId: 6,
    source: 'adult-book-1',
    sourcePage: 79,
    kind: 'repertoire',
    title: 'Simple Gifts',
    subtitle: 'Traditional Shaker Melody · Inner Ledger B & Csus4',
    tempoLabel: 'Rather slowly',
    defaultBpm: 76,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'C Position · L.H. 5–1 on C3–G3 · R.H. thumb extends or finger 2 crosses to B3',
      lhAnchor: { finger: 1, key: 'G3' },
      rhAnchor: { finger: 1, key: 'C4' },
    },
    practiceTip:
      'Practice the thumb extension (m. 4) and finger-2 crossover (m. 5) onto inner ledger note B3 before playing straight through.',
    measures: [
      bar(1, [r('q')], [n('G3', '8', { f: 1, dyn: 'mp', lyric: "'Tis", slurStart: true }), n('G3', '8', { lyric: 'the' })], {
        pickup: true,
        duet: { rh: [r('q')], lh: [r('q')] },
      }),
      bar(2, [n('C4', 'q', { f: 1, lyric: 'gift' }), n('C4', '8', { lyric: 'to' }), n('D4', '8', { lyric: 'be' }), n('E4', '8', { lyric: 'sim-' }), n('C4', '8', { lyric: 'ple,' }), n('D4', '8', { lyric: "'tis" }), n('E4', '8', { lyric: 'the' })], restBar(4), {
        duet: { rh: [r('8'), n('E3', '8', { slurStart: true }), n('G3', '8'), n('E3', '8', { slurEnd: true }), r('8'), n('E3', '8', { slurStart: true }), n('G3', '8'), n('E3', '8', { slurEnd: true })], lh: [n('C3', 'h', { f: 2, dyn: 'p' }), n('B2', 'h')] },
      }),
      bar(3, [n('F4', 'q', { lyric: 'gift' }), n('E4', '8', { lyric: 'to' }), n('D4', '8', { lyric: 'be' }), n('C4', 'q', { lyric: 'free,', slurEnd: true }), n('D4', '8', { f: 2, lyric: "'tis", slurStart: true }), n('C4', '8', { lyric: 'the' })], [n(['C3', 'E3', 'G3'], 'w')], {
        cue: 'C',
        duet: { rh: [r('8'), n('F3', '8', { slurStart: true }), n('G3', '8'), n('F3', '8', { slurEnd: true }), r('8'), n('F3', '8', { slurStart: true }), n('G3', '8'), n('F3', '8', { slurEnd: true })], lh: [n('A2', 'h'), n('G2', 'h')] },
      }),
      bar(4, [n('D4', 'q', { f: 2, lyric: 'gift' }), n('D4', 'q', { lyric: 'to' }), n('D4', 'q', { lyric: 'come' }), n('C4', 'q', { lyric: 'down' })], [n(['C3', 'F3', 'G3'], 'w')], {
        cue: 'Csus4',
        duet: { rh: [r('8'), n('F3', '8', { slurStart: true }), n('G3', '8'), n('F3', '8', { slurEnd: true }), r('8'), n('F3', '8', { slurStart: true }), n('G3', '8'), n('F3', '8', { slurEnd: true })], lh: [n('B2', 'h'), n('G2', 'h')] },
      }),
      bar(5, [n('D4', '8', { lyric: 'where' }), n('E4', '8', { lyric: 'we' }), n('D4', '8', { f: 2, lyric: 'ought' }), n('B3', '8', { f: 1, shift: true, lyric: 'to' }), r('h')], [r('h'), n('G3', 'q', { lyric: 'be,', slurEnd: true }), n('G3', 'q', { lyric: 'and', slurStart: true })], {
        cue: 'extend',
        duet: { rh: [r('8'), n('F3', '8', { slurStart: true }), n(['F3', 'A3'], '8', { f: [2, 5] }), n('F3', '8', { slurEnd: true }), r('8'), n('F3', '8', { slurStart: true }), n(['F3', 'G3'], '8', { f: [2, 3] }), n('F3', '8', { slurEnd: true })], lh: [n('B2', 'h', { f: 1 }), n('G2', 'h', { f: 3 })] },
      }),
      bar(6, [n('C4', '8', { f: 1, lyric: 'when' }), n('B3', '8', { f: 2, shift: true, lyric: 'we' }), n('C4', '8', { f: 1, lyric: 'find' }), n('D4', '8', { lyric: 'our-' }), n('E4', 'q', { lyric: 'selves' }), n('D4', '8', { lyric: 'in' }), n('D4', '8', { lyric: 'the' })], restBar(4), {
        cue: 'cresc. · cross over',
        duet: { rh: [r('8'), n('E3', '8', { slurStart: true }), n('G3', '8'), n('E3', '8', { slurEnd: true }), r('8'), n('F3', '8', { slurStart: true }), n('A3', '8'), n('F3', '8', { slurEnd: true })], lh: [n('C3', 'h', { f: 5 }), n('F3', 'h')] },
      }),
      bar(7, [n('F4', 'q', { f: 3, lyric: 'place' }), n('G4', 'q', { lyric: 'just' }), n('A4', 'q', { lyric: 'right,', slurEnd: true }), n('G4', 'q', { lyric: "'twill", slurStart: true })], [n('C3', 'q', { f: 5, slurStart: true }), n('E3', 'q'), n('G3', 'q', { slurEnd: true }), r('q')], {
        duet: { rh: [r('8'), n('E3', '8', { slurStart: true }), n('G3', '8'), n('E3', '8', { slurEnd: true }), r('8'), n('F3', '8', { slurStart: true }), n('G3', '8'), n('F3', '8', { slurEnd: true })], lh: [n('G3', 'h', { f: 3 }), n('B3', 'h', { f: 1 })] },
      }),
      bar(8, [n('E4', 'q', { dyn: 'mf', lyric: 'be' }), n('E4', '8', { lyric: 'in' }), n('E4', '8', { lyric: 'the' }), n('F4', 'q', { lyric: 'val-' }), n('E4', '8', { lyric: 'ley' }), n('D4', '8', { lyric: 'of' })], [n(['C3', 'F3', 'G3'], 'w')], {
        cue: 'Csus4',
        duet: { rh: [r('8'), n('F3', '8', { slurStart: true }), n('G3', '8'), n('F3', '8', { slurEnd: true }), r('8'), n('F3', '8', { slurStart: true }), n('G3', '8'), n('F3', '8', { slurEnd: true })], lh: [n('A2', 'h', { f: 5, dyn: 'mp' }), n('D3', 'h', { f: 2 })] },
      }),
      bar(9, [n('C4', 'q', { lyric: 'love' }), n('D4', '8', { lyric: 'and' }), n('D4', '8', { lyric: 'de-' }), n('C4', 'q', { dyn: 'p', lyric: 'light.', slurEnd: true })], [n(['C3', 'E3', 'G3'], 'q'), n(['C3', 'F3', 'G3'], 'q'), n(['C3', 'E3', 'G3'], 'q')], {
        incompleteEnd: true,
        cue: 'C · Csus4 · C',
        duet: { rh: [r('8'), n('E3', '8', { slurStart: true }), n('G3', '8'), n('F3', '8'), n('E3', 'q', { slurEnd: true })], lh: [n('C3', 'q', { f: 1 }), n('G3', 'q'), n('C3', 'q')] },
      }),
    ],
  },

  // --- Woven Level 1 Extra Repertoire ---
  {
    id: 'l1-u6-the-juggler',
    unitId: 6,
    source: 'level-1',
    sourcePage: 19,
    kind: 'repertoire',
    title: 'The Juggler',
    subtitle: 'Level 1 Extra Repertoire · Octave C Tosses & Blocked 3rds',
    tempoLabel: 'Brightly',
    defaultBpm: 112,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'Middle C / C Position · L.H. 1 on C4 (shifts to C3–G3 in m. 15) · R.H. 1–3 on C5–E5 (crosses to C3 in mm. 10, 12, 14)',
      lhAnchor: { finger: 1, key: 'C4' },
      rhAnchor: { finger: 1, key: 'C5' },
    },
    practiceTip:
      'Keep the staccato R.H. 3rds light and springy, and arc smoothly over your L.H. with R.H. finger 2 when "juggling" low Bass C3!',
    measures: [
      bar(1, [r('q'), n(['C5', 'E5'], 'q', { f: [1, 3], art: 'staccato', lyric: 'ples,' }), r('q'), n(['C5', 'E5'], 'q', { art: 'staccato', lyric: 'es,' })], [n('C4', 'q', { f: 1, art: 'staccato', dyn: 'mf', lyric: 'Ap-' }), r('q'), n('B3', 'q', { art: 'staccato', lyric: 'peach-' }), r('q')]),
      bar(2, [r('q'), n(['C5', 'E5'], 'q', { art: 'staccato', lyric: 'or' }), r('q'), r('q')], [n('A3', 'q', { art: 'staccato', lyric: 'pears,' }), r('q'), n('G3', 'h', { lyric: 'grapes,' })]),
      bar(3, restBar(4), [n('C4', 'q', { lyric: 'he', slurStart: true }), n('G3', 'q', { lyric: 'can' }), n('A3', 'q', { lyric: 'jug-' }), n('B3', 'q', { lyric: 'gle' })]),
      bar(4, restBar(4), [n('D4', 'q', { lyric: 'chi-' }), n('C4', 'q', { lyric: 'na' }), n('B3', 'q', { lyric: 'plates,' }), n('A3', 'q', { lyric: 'or', slurEnd: true })]),
      bar(5, [r('q'), n(['C5', 'E5'], 'q', { art: 'staccato', lyric: 'ing' }), r('q'), n(['C5', 'E5'], 'q', { art: 'staccato', lyric: 'and' })], [n('C4', 'q', { art: 'staccato', lyric: 'bowl-' }), r('q'), n('B3', 'q', { art: 'staccato', lyric: 'pins' }), r('q')]),
      bar(6, [r('q'), n(['C5', 'E5'], 'q', { art: 'staccato', lyric: 'ber' }), r('q'), r('q')], [n('A3', 'q', { art: 'staccato', lyric: 'rub-' }), r('q'), n('G3', 'h', { lyric: 'balls.' })]),
      bar(7, restBar(4), [n('C4', 'q', { lyric: 'He', slurStart: true }), n('G3', 'q', { lyric: 'can' }), n('A3', 'q', { lyric: 'toss' }), n('B3', 'q', { lyric: 'them' })]),
      bar(8, [r('q'), n(['C5', 'E5'], 'q', { art: 'staccato' }), n(['C5', 'E5'], 'h')], [n('C4', 'w', { lyric: 'all!', slurEnd: true })]),
      bar(9, [n('C5', 'q', { f: 1, art: 'staccato', dyn: 'mp', lyric: 'Throws' }), r('q'), r('h')], [r('h'), n('C4', 'q', { f: 1, art: 'staccato', lyric: 'fast.' }), r('q')], { cue: 'R.H. crosses over' }),
      bar(10, restBar(4), [n('C3', 'q', { f: 2, shift: true, art: 'staccato', lyric: 'Spins' }), r('q'), n('C4', 'q', { f: 1, art: 'staccato', lyric: "'round." }), r('q')], { cue: 'R.H. over / L.H.' }),
      bar(11, [n('C5', 'q', { f: 1, shift: true, art: 'staccato', lyric: 'Noth-' }), n('C5', 'q', { art: 'staccato', lyric: 'ing' }), r('h')], [r('h'), n('C4', 'q', { f: 1, art: 'staccato', lyric: 'will' }), r('q')], { cue: 'R.H. over' }),
      bar(12, restBar(4), [n('C3', 'q', { f: 2, shift: true, art: 'staccato', lyric: 'touch' }), r('q'), n('C4', 'q', { f: 1, art: 'staccato', lyric: 'ground.' }), r('q')], { cue: 'R.H. over / L.H.' }),
      bar(13, [n('C5', 'q', { f: 1, shift: true, art: 'staccato', lyric: 'Three' }), n('C5', 'q', { art: 'staccato', lyric: "C's" }), r('h')], [r('h'), n('C4', 'q', { f: 1, art: 'staccato', lyric: 'fly-' }), n('C4', 'q', { art: 'staccato', lyric: 'ing' })], { cue: 'R.H. over' }),
      bar(14, restBar(4), [n('C3', 'q', { f: 2, shift: true, art: 'staccato', lyric: 'in' }), n('C3', 'q', { art: 'staccato', lyric: 'the' }), n('C4', 'q', { f: 1, art: 'staccato', lyric: 'air.' }), r('q')], { cue: 'R.H. over / L.H.' }),
      bar(15, restBar(4), [n('C4', 'q', { f: 2, dyn: 'f', lyric: 'Try', slurStart: true }), n('G3', 'q', { lyric: 'it' }), n('A3', 'q', { lyric: 'if' }), n('B3', 'q', { lyric: 'you' })]),
      bar(16, [r('q'), r('q'), n(['C5', 'E5'], 'q', { f: [1, 3], shift: true, art: 'staccato' }), r('q')], [n('C4', 'w', { lyric: 'dare!', slurEnd: true })]),
    ],
  },
];
