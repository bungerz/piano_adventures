import { bar, n, r, restBar } from '../helpers';
import type { CourseUnit, Piece } from '../schema';

export const UNIT_8: CourseUnit = {
  id: 8,
  title: 'Treble C Pentascale',
  subtitle:
    'Treble C–D–E–F–G five-finger position, reading 2nds, 3rds & repeated notes, eighth-note patterns, and syncopated rhythms.',
  ready: true,
  concepts: [
    {
      title: 'Treble C–D–E–F–G Pentascale',
      summary:
        'Place R.H. thumb (1) on Treble C (3rd space) so fingers 1–5 cover C5–D5–E5–F5–G5 — alternating space–line–space–line–space up the top of the treble staff.',
      tryKeys: ['C5', 'D5', 'E5', 'F5', 'G5'],
      tryLabel: 'Play R.H. 1–2–3–4–5 on Treble C–G',
    },
    {
      title: 'Reading 2nds, 3rds & Repeated Notes',
      summary:
        'Spot steps (line-to-space), skips (space-to-space / line-to-line), and repeated tones quickly across Treble C position rather than decoding every single note in isolation.',
      tryKeys: ['C5', 'E5', 'G5', 'F5', 'D5'],
      tryLabel: 'Hear skips (C–E–G) vs. steps (F–E–D)',
    },
    {
      title: 'Independent Hands & Octave Shifts',
      summary:
        'Hold L.H. sustained 5ths and dotted halves steadily while the R.H. dances above, and prepare R.H. jumps cleanly between Middle C and Treble C.',
      tryKeys: ['C3', 'G3', 'C5', 'E5'],
      tryLabel: 'Anchor L.H. C3+G3 against R.H. C5+E5',
    },
  ],
};

export const UNIT_8_PIECES: Piece[] = [
  {
    id: 'a1-u8-may-dance',
    unitId: 8,
    source: 'adult-book-1',
    sourcePage: 90,
    kind: 'repertoire',
    title: 'May Dance',
    subtitle: 'Treble C Pentascale · 3/4 Time & Eighth Notes',
    tempoLabel: 'Cheerfully',
    defaultBpm: 104,
    timeSignature: [3, 4],
    keySignature: 'C',
    handPosition: {
      label: 'Treble C Position · L.H. 1 on C4 (4–1 on G3–C4) · R.H. 1–5 on C5–G5',
      lhAnchor: { finger: 1, key: 'C4' },
      rhAnchor: { finger: 1, key: 'C5' },
    },
    practiceTip:
      'Count "1 and 2 and 3 and" steadily so the crisp staccato beat-3 landings feel light and buoyant.',
    measures: [
      bar(
        1,
        [n('C5', '8', { f: 1, dyn: 'mf', slurStart: true }), n('D5', '8'), n('E5', '8'), n('F5', '8'), n('G5', 'q', { art: 'staccato', slurEnd: true })],
        [n('C4', 'h.', { f: 1 })],
        { duet: { rh: [n('C3', '8'), n('B2', '8'), n('C3', '8'), n('D3', '8'), n('E3', 'q', { art: 'staccato' })], lh: restBar(3) } }
      ),
      bar(
        2,
        [n('C5', '8', { f: 1, slurStart: true }), n('D5', '8'), n('E5', '8'), n('F5', '8'), n('G5', 'q', { art: 'staccato', slurEnd: true })],
        [n('C4', 'h.')],
        { duet: { rh: [n('C3', '8'), n('B2', '8'), n('C3', '8'), n('D3', '8'), n('E3', 'q', { art: 'staccato' })], lh: restBar(3) } }
      ),
      bar(
        3,
        [r('q'), n('F5', 'q', { f: 4, slurStart: true }), n('D5', 'q')],
        [n('B3', 'h.')],
        { duet: { rh: [n('D3', 'q'), n('G2', 'q'), n('B2', 'q')], lh: restBar(3) } }
      ),
      bar(
        4,
        [n(['C5', 'E5'], 'q', { f: [1, 3], art: 'staccato', slurEnd: true }), n(['C5', 'E5'], 'q', { art: 'staccato' }), n(['C5', 'E5'], 'q', { art: 'staccato' })],
        [n('C4', 'q', { art: 'staccato' }), n('C4', 'q', { art: 'staccato' }), n('C4', 'q', { art: 'staccato' })],
        { duet: { rh: [n('C3', 'q', { art: 'staccato' }), n('E3', '8'), n('D3', '8'), n('E3', 'q', { art: 'staccato' })], lh: restBar(3) } }
      ),
      bar(
        5,
        [n('C5', '8', { dyn: 'p', slurStart: true }), n('D5', '8'), n('E5', '8'), n('F5', '8'), n('G5', 'q', { art: 'staccato', slurEnd: true })],
        [n('C4', 'h.')],
        { duet: { rh: [n('C3', '8'), n('B2', '8'), n('C3', '8'), n('D3', '8'), n('E3', 'q', { art: 'staccato' })], lh: restBar(3) } }
      ),
      bar(
        6,
        [n('C5', '8', { slurStart: true }), n('D5', '8'), n('E5', '8'), n('F5', '8'), n('G5', 'q', { art: 'staccato', slurEnd: true })],
        [n('C4', 'h.')],
        { duet: { rh: [n('C3', '8'), n('B2', '8'), n('C3', '8'), n('D3', '8'), n('E3', 'q', { art: 'staccato' })], lh: restBar(3) } }
      ),
      bar(
        7,
        [r('q'), n('F5', '8', { slurStart: true }), n('E5', '8'), n('D5', '8'), n('E5', '8')],
        [n('B3', 'h.')],
        { duet: { rh: [n('D3', 'q'), n('G2', 'q'), n('B2', 'q')], lh: restBar(3) } }
      ),
      bar(
        8,
        [n('C5', 'h.', { slurEnd: true })],
        [n('C4', 'h.')],
        { duet: { rh: [n(['C3', 'E3'], 'h.')], lh: restBar(3) } }
      ),
    ],
  },

  {
    id: 'a1-u8-when-the-saints',
    unitId: 8,
    source: 'adult-book-1',
    sourcePage: 91,
    kind: 'repertoire',
    title: 'When the Saints Go Marching In',
    subtitle: 'Traditional · Treble C Position & 3rds',
    tempoLabel: 'Lively',
    defaultBpm: 120,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'Treble C Position · L.H. 5–1 on C3–G3 · R.H. 1–5 on C5–G5',
      lhAnchor: { finger: 5, key: 'C3' },
      rhAnchor: { finger: 1, key: 'C5' },
    },
    practiceTip:
      'Keep the steady marching pulse through tied whole notes — notice how the L.H. echoes the pickup motive ("go march-ing in") in mm. 1, 3, 7, and 11!',
    measures: [
      bar(
        1,
        [n('C5', 'q', { f: 1, dyn: 'mf', lyric: 'Oh,', slurStart: true }), n('E5', 'q', { lyric: 'when' }), n('F5', 'q', { lyric: 'the' })],
        [r('h.')],
        { pickup: true }
      ),
      bar(
        2,
        [n(['C5', 'G5'], 'w', { f: [1, 5], lyric: 'saints', slurEnd: true })],
        [r('q'), n('C3', 'q', { f: 5, slurStart: true }), n('E3', 'q'), n('F3', 'q')]
      ),
      bar(
        3,
        [r('q'), n('C5', 'q', { lyric: 'go', slurStart: true }), n('E5', 'q', { lyric: 'march-' }), n('F5', 'q', { lyric: 'ing' })],
        [n('G3', 'w', { slurEnd: true })]
      ),
      bar(
        4,
        [n(['C5', 'G5'], 'w', { lyric: 'in,', slurEnd: true })],
        [r('q'), n('C3', 'q', { slurStart: true }), n('E3', 'q'), n('F3', 'q')]
      ),
      bar(
        5,
        [r('q'), n('C5', 'q', { lyric: 'Oh,', slurStart: true }), n('E5', 'q', { lyric: 'when' }), n('F5', 'q', { lyric: 'the' })],
        [n('G3', 'w', { slurEnd: true })]
      ),
      bar(
        6,
        [n('G5', 'h', { lyric: 'saints' }), n('E5', 'h', { lyric: 'go' })],
        [n(['C3', 'E3'], 'w')]
      ),
      bar(
        7,
        [n('C5', 'h', { lyric: 'march-' }), n('E5', 'h', { lyric: 'ing' })],
        [n(['C3', 'E3'], 'w')]
      ),
      bar(
        8,
        [n('D5', 'w', { lyric: 'in,', slurEnd: true })],
        [r('q'), n('D3', 'q', { f: 4, lyric: '(go', slurStart: true }), n('E3', 'q', { lyric: 'march-' }), n('F3', 'q', { lyric: 'ing' })]
      ),
      bar(
        9,
        [r('q'), n('E5', 'q', { f: 3, lyric: 'Oh,', slurStart: true }), n('E5', 'q', { lyric: 'how' }), n('D5', 'q', { lyric: 'I' })],
        [n('G3', 'q', { f: 1, lyric: 'in)', slurEnd: true }), r('h.')]
      ),
      bar(
        10,
        [n('C5', 'h', { lyric: 'want' }), n('C5', 'h', { lyric: 'to' })],
        [n(['C3', 'E3'], 'w', { tieStart: true })]
      ),
      bar(
        11,
        [n('E5', 'h', { lyric: 'be' }), n('G5', 'q', { lyric: 'in' }), n('G5', 'q', { lyric: 'that' })],
        [n(['C3', 'E3'], 'w', { tieEnd: true })]
      ),
      bar(
        12,
        [n('G5', 'q', { f: 5, lyric: 'num-' }), n('F5', 'h.', { f: 4, lyric: 'ber,', tieStart: true })],
        [r('h'), n('D3', 'q', { f: 4, lyric: '(yes,', slurStart: true }), n('E3', 'q', { lyric: 'I' })]
      ),
      bar(
        13,
        [n('F5', 'h', { tieEnd: true, slurEnd: true }), n('E5', 'q', { f: 3, dyn: 'f', lyric: 'when', slurStart: true }), n('F5', 'q', { lyric: 'the' })],
        [n('F3', 'h', { f: 2, lyric: 'do)', slurEnd: true }), n('E3', 'q', { slurStart: true }), n('F3', 'q')]
      ),
      bar(
        14,
        [n('G5', 'h', { lyric: 'saints' }), n('E5', 'h', { lyric: 'go' })],
        [n('G3', 'h'), n('E3', 'h')]
      ),
      bar(
        15,
        [n('D5', 'h', { lyric: 'march-' }), n('D5', 'h', { lyric: 'ing' })],
        [n('D3', 'h'), n('D3', 'h')]
      ),
      bar(
        16,
        [n('C5', 'w', { lyric: 'in.', slurEnd: true })],
        [n('C3', 'h', { slurEnd: true }), n('G3', 'q', { art: 'staccato' }), n('G3', 'q', { art: 'staccato' })]
      ),
      bar(
        17,
        [r('q')],
        [n('C3', 'q', { arts: ['accent', 'staccato'] })],
        { incompleteEnd: true }
      ),
    ],
  },

  {
    id: 'a1-u8-african-celebration',
    unitId: 8,
    source: 'adult-book-1',
    sourcePage: 92,
    kind: 'repertoire',
    title: 'African Celebration',
    subtitle: 'Traditional African Melody · C Position to Treble C',
    tempoLabel: 'Quickly, with energy',
    defaultBpm: 120,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'C Position (m. 1) → Treble C Position (m. 25) · L.H. 5–1 on C3–G3',
      lhAnchor: { finger: 5, key: 'C3' },
      rhAnchor: { finger: 1, key: 'C4' },
    },
    practiceTip:
      'Keep the L.H. open-5th ostinato steady like talking drums; during the 4-bar interlude (mm. 21–24), shift R.H. smoothly up to Treble C5!',
    measures: [
      // Drum Intro (mm. 1-4)
      bar(1, restBar(4), [n(['C3', 'G3'], 'h', { f: [5, 1], art: 'accent', dyn: 'f' }), n(['C3', 'G3'], 'q'), n(['C3', 'G3'], 'q')], { pedal: 'down' }),
      bar(2, restBar(4), [n(['C3', 'G3'], 'h'), n(['C3', 'G3'], 'h')], { pedal: 'hold' }),
      bar(3, restBar(4), [n(['C3', 'G3'], 'h', { art: 'accent' }), n(['C3', 'G3'], 'q'), n(['C3', 'G3'], 'q')], { pedal: 'hold' }),
      bar(4, restBar(4), [n(['C3', 'G3'], 'h'), n(['C3', 'G3'], 'h')], { pedal: 'lift' }),
      // Section A (Middle C Position, mm. 5-12)
      bar(5, [n('C4', 'q', { f: 1, dyn: 'mp' }), n('C4', '8', { slurStart: true }), n('D4', '8'), n('E4', 'q', { slurEnd: true }), n('E4', 'q')], [n(['C3', 'G3'], 'w', { tieStart: true })]),
      bar(6, [n('F4', 'q', { f: 4 }), n('F4', 'q'), n('E4', 'q'), n('E4', 'q')], [n(['C3', 'G3'], 'w', { tieEnd: true })]),
      bar(7, [n('C4', 'q', { f: 1 }), n('C4', '8', { slurStart: true }), n('D4', '8'), n('E4', 'q', { slurEnd: true }), n('E4', 'q')], [n(['C3', 'G3'], 'w', { f: [5, 1], tieStart: true })]),
      bar(8, [n('D4', 'q'), n('D4', 'q'), n('C4', 'h')], [n(['C3', 'G3'], 'w', { tieEnd: true })]),
      bar(9, [n('C4', 'q'), n('C4', '8', { slurStart: true }), n('D4', '8'), n('E4', 'q', { slurEnd: true }), n('E4', 'q')], [n(['C3', 'G3'], 'w', { tieStart: true })]),
      bar(10, [n('F4', 'q'), n('F4', 'q'), n('E4', 'q'), n('E4', 'q')], [n(['C3', 'G3'], 'w', { tieEnd: true })]),
      bar(11, [n('C4', 'q'), n('C4', '8', { slurStart: true }), n('D4', '8'), n('E4', 'q', { slurEnd: true }), n('E4', 'q')], [n(['C3', 'G3'], 'w', { tieStart: true })]),
      bar(12, [n('D4', 'q'), n('D4', 'q'), n('C4', 'h')], [n(['C3', 'G3'], 'w', { tieEnd: true })]),
      // Call & Response (mm. 13-20)
      bar(13, [n('G4', 'w', { f: 5, dyn: 'mf', tieStart: true })], [n(['C3', 'G3'], 'h'), n(['C3', 'G3'], 'q', { art: 'staccato' }), n(['C3', 'G3'], 'q', { art: 'staccato' })]),
      bar(14, [n('G4', 'q', { tieEnd: true }), n('E4', 'q', { f: 3 }), n('F4', 'q'), n('D4', 'q')], [n(['C3', 'G3'], 'w', { tieStart: true })]),
      bar(15, [n('D4', 'q', { slurStart: true }), n('E4', 'h.', { slurEnd: true })], [n(['C3', 'G3'], 'h', { tieEnd: true }), n('F3', 'q', { f: 2 }), n('D3', 'q', { f: 4 })]),
      bar(16, restBar(4), [n('E3', 'h', { f: 3, slurStart: true }), n('G3', 'h', { f: 1, slurEnd: true })]),
      bar(17, [n('G4', 'w', { f: 5, tieStart: true })], [n(['C3', 'G3'], 'h'), n(['C3', 'G3'], 'q', { art: 'staccato' }), n(['C3', 'G3'], 'q', { art: 'staccato' })]),
      bar(18, [n('G4', 'q', { tieEnd: true }), n('E4', 'q', { f: 3 }), n('F4', 'q'), n('D4', 'q')], [n(['C3', 'G3'], 'w', { tieStart: true })]),
      bar(19, [n('C4', 'w')], [n(['C3', 'G3'], 'h', { tieEnd: true }), n('F3', 'q', { f: 2 }), n('D3', 'q')]),
      bar(20, restBar(4), [n('C3', 'h'), r('h')]),
      // Drum Interlude (mm. 21-24)
      bar(21, restBar(4), [n(['C3', 'G3'], 'h', { art: 'accent', dyn: 'f' }), n(['C3', 'G3'], 'q'), n(['C3', 'G3'], 'q')], { pedal: 'down' }),
      bar(22, restBar(4), [n(['C3', 'G3'], 'h'), n(['C3', 'G3'], 'h')], { pedal: 'hold' }),
      bar(23, restBar(4), [n(['C3', 'G3'], 'h', { art: 'accent' }), n(['C3', 'G3'], 'q'), n(['C3', 'G3'], 'q')], { pedal: 'hold' }),
      bar(24, restBar(4), [n(['C3', 'G3'], 'h'), n(['C3', 'G3'], 'h')], { pedal: 'lift' }),
      // Section A1 (Treble C Position, mm. 25-32)
      bar(25, [n('C5', 'q', { f: 1, shift: true, dyn: 'mf' }), n('C5', '8', { slurStart: true }), n('D5', '8'), n('E5', 'q', { slurEnd: true }), n('E5', 'q')], [n(['C3', 'G3'], 'w', { tieStart: true })]),
      bar(26, [n('F5', 'q', { f: 4 }), n('F5', 'q'), n('E5', 'q'), n('E5', 'q')], [n(['C3', 'G3'], 'w', { tieEnd: true })]),
      bar(27, [n('C5', 'q', { f: 1 }), n('C5', '8', { slurStart: true }), n('D5', '8'), n('E5', 'q', { slurEnd: true }), n('E5', 'q')], [n(['C3', 'G3'], 'w', { tieStart: true })]),
      bar(28, [n('D5', 'q'), n('D5', 'q'), n('C5', 'h')], [n(['C3', 'G3'], 'w', { tieEnd: true })]),
      bar(29, [n('C5', 'q'), n('C5', '8', { slurStart: true }), n('D5', '8'), n('E5', 'q', { slurEnd: true }), n('E5', 'q')], [n(['C3', 'G3'], 'w', { tieStart: true })]),
      bar(30, [n('F5', 'q'), n('F5', 'q'), n('E5', 'q'), n('E5', 'q')], [n(['C3', 'G3'], 'w', { tieEnd: true })]),
      bar(31, [n('C5', 'q'), n('C5', '8', { slurStart: true }), n('D5', '8'), n('E5', 'q', { slurEnd: true }), n('E5', 'q')], [n(['C3', 'G3'], 'w', { tieStart: true })]),
      bar(32, [n('D5', 'q'), n('D5', 'q'), n('C5', 'h')], [n(['C3', 'G3'], 'w', { tieEnd: true })]),
      // Finale Call & Response + Coda (mm. 33-44)
      bar(33, [n('G5', 'w', { f: 5, dyn: 'f', tieStart: true })], [n(['C3', 'G3'], 'h'), n(['C3', 'G3'], 'q', { art: 'staccato' }), n(['C3', 'G3'], 'q', { art: 'staccato' })]),
      bar(34, [n('G5', 'q', { tieEnd: true }), n('E5', 'q', { f: 3 }), n('F5', 'q'), n('D5', 'q')], [n(['C3', 'G3'], 'w', { tieStart: true })]),
      bar(35, [n('D5', 'q', { f: 3, slurStart: true }), n('E5', 'h.', { f: 5, slurEnd: true })], [n(['C3', 'G3'], 'h', { tieEnd: true }), n('F3', 'q'), n('D3', 'q')]),
      bar(36, restBar(4), [n('E3', 'h', { slurStart: true }), n('G3', 'h', { slurEnd: true })]),
      bar(37, [n('G5', 'w', { f: 5, tieStart: true })], [n(['C3', 'G3'], 'h'), n(['C3', 'G3'], 'q', { art: 'staccato' }), n(['C3', 'G3'], 'q', { art: 'staccato' })]),
      bar(38, [n('G5', 'q', { tieEnd: true }), n('E5', 'q', { f: 3 }), n('F5', 'q'), n('D5', 'q')], [n(['C3', 'G3'], 'w', { tieStart: true })]),
      bar(39, [n('C5', 'w')], [n(['C3', 'G3'], 'h', { tieEnd: true }), n('F3', 'q', { f: 2 }), n('D3', 'q')]),
      bar(40, restBar(4), [n('C3', 'h', { f: 5 }), r('h')]),
      bar(41, [r('h'), n(['D5', 'G5'], 'q', { dyn: 'mf' }), n(['D5', 'G5'], 'q')], [n(['C3', 'G3'], 'h'), r('h')], { pedal: 'down' }),
      bar(42, [r('h'), n(['D5', 'G5'], 'h')], [n(['C3', 'G3'], 'h'), r('h')], { cue: 'rit.', pedal: 'hold' }),
      bar(43, [r('h'), n(['C4', 'G4'], 'h', { f: [1, 5], shift: true })], [n('C3', 'q', { slurStart: true }), n('G3', 'q', { slurEnd: true }), r('h')], { pedal: 'hold' }),
      bar(44, restBar(4), [n('C2', 'h', { f: 3, shift: true }), r('h')], { cue: 'L.H. 8va bassa', pedal: 'lift-end' }),
    ],
  },

  // --- Woven Level 1 Extra Repertoire ---
  {
    id: 'l1-u8-paper-airplane',
    unitId: 8,
    source: 'level-1',
    sourcePage: 17,
    kind: 'repertoire',
    title: 'Paper Airplane',
    subtitle: 'Level 1 Extra Repertoire · Notes in Treble C Position',
    tempoLabel: 'Steady',
    defaultBpm: 100,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'Treble C Position · R.H. 1–5 on C5–G5',
      rhAnchor: { finger: 1, key: 'C5' },
    },
    practiceTip:
      'Notice the pure stepwise motion in mm. 1–2 and 5–6, followed by clear 3rds (skips) at the end of each line.',
    measures: [
      bar(1, [n('C5', 'q', { f: 1, dyn: 'mf', lyric: 'With' }), n('D5', 'q', { lyric: 'a' }), n('E5', 'q', { lyric: 'toss' }), n('F5', 'q', { lyric: 'my' })], restBar(4), {
        duet: { rh: [n(['E3', 'G3', 'C4'], 'w')], lh: [n('C3', 'w')] },
      }),
      bar(2, [n('G5', 'q', { lyric: 'pa-' }), n('F5', 'q', { lyric: 'per' }), n('E5', 'q', { lyric: 'air-' }), n('D5', 'q', { lyric: 'plane' })], restBar(4), {
        duet: { rh: [n(['F3', 'G3', 'B3'], 'w')], lh: [n('D3', 'w')] },
      }),
      bar(3, [n('C5', 'h', { lyric: 'takes' }), n('E5', 'h', { lyric: 'to' })], restBar(4), {
        duet: { rh: [n(['E3', 'G3', 'C4'], 'w')], lh: [n('E3', 'w')] },
      }),
      bar(4, [n('G5', 'h.', { lyric: 'flight.' }), r('q')], restBar(4), {
        duet: { rh: [n(['F3', 'G3', 'B3'], 'h'), n(['F3', 'G3', 'B3'], 'h')], lh: [n('G3', 'h'), n('G2', 'h')] },
      }),
      bar(5, [n('G5', 'q', { f: 5, lyric: 'Will' }), n('F5', 'q', { lyric: 'the' }), n('E5', 'q', { lyric: 'wind' }), n('D5', 'q', { lyric: 'then' })], restBar(4), {
        duet: { rh: [n(['E3', 'G3', 'C4'], 'w')], lh: [n('C3', 'w')] },
      }),
      bar(6, [n('C5', 'q', { lyric: 'take' }), n('D5', 'q', { lyric: 'it' }), n('E5', 'q', { lyric: 'high' }), n('F5', 'q', { lyric: 'and' })], restBar(4), {
        duet: { rh: [n(['Eb3', 'G3', 'C4'], 'w')], lh: [n('Ab2', 'w')] },
      }),
      bar(7, [n('G5', 'h', { lyric: 'out' }), n('E5', 'h', { lyric: 'of' })], restBar(4), {
        duet: { rh: [n(['D3', 'G3', 'B3'], 'h'), n(['D3', 'F3', 'Ab3'], 'h')], lh: [n('G2', 'h'), n('G2', 'h')] },
      }),
      bar(8, [n('C5', 'h.', { lyric: 'sight?' }), r('q')], restBar(4), {
        duet: { rh: [n(['E3', 'G3', 'A3', 'C4'], 'w')], lh: [n('C2', 'w')] },
      }),
    ],
  },

  {
    id: 'l1-u8-soaring-eagle',
    unitId: 8,
    source: 'level-1',
    sourcePage: 18,
    kind: 'repertoire',
    title: 'Soaring Eagle',
    subtitle: 'Level 1 Extra Repertoire · Mezzo Piano (mp) & Pedal',
    tempoLabel: 'Moderately',
    defaultBpm: 96,
    timeSignature: [3, 4],
    keySignature: 'C',
    handPosition: {
      label: 'Treble C Position · L.H. 1 on C4 · R.H. 1–5 on C5–G5',
      lhAnchor: { finger: 1, key: 'C4' },
      rhAnchor: { finger: 1, key: 'C5' },
    },
    practiceTip:
      'Step through the three dynamic terraces smoothly — forte (f) in m. 1, mezzo forte (mf) in m. 3, and mezzo piano (mp) in m. 5 — before L.H. echoes softly at the end.',
    measures: [
      bar(1, [n('C5', 'q', { f: 1, dyn: 'f', lyric: 'Soar-', slurStart: true }), n('D5', 'q', { lyric: 'ing' }), n('E5', 'q', { lyric: 'and' })], restBar(3), { pedal: 'down' }),
      bar(2, [n('G5', 'q', { lyric: 'soar-' }), n('E5', 'q', { lyric: 'ing,' }), n('C5', 'q', { lyric: 'the', slurEnd: true })], restBar(3), { pedal: 'hold' }),
      bar(3, [n('C5', 'q', { dyn: 'mf', lyric: 'ea-', slurStart: true }), n('D5', 'q', { lyric: "gle's" }), n('E5', 'q', { lyric: 'ex-' })], restBar(3), { pedal: 'hold' }),
      bar(4, [n('G5', 'q', { lyric: 'plor-' }), n('E5', 'q', { lyric: 'ing' }), n('C5', 'q', { lyric: 'the', slurEnd: true })], restBar(3), { pedal: 'hold' }),
      bar(5, [n('D5', 'q', { dyn: 'mp', lyric: 'wide', slurStart: true }), n('E5', 'q', { lyric: 'o-' }), n('F5', 'q', { lyric: 'pen' })], restBar(3), { pedal: 'hold' }),
      bar(6, [n('D5', 'q', { lyric: 'coun-' }), n('E5', 'q', { lyric: 'try' }), n('F5', 'q', { lyric: "that's" })], restBar(3), { pedal: 'hold' }),
      bar(7, [n('E5', 'h.', { lyric: 'home.', tieStart: true })], [r('q'), n('C4', 'q', { f: 1, dyn: 'p', slurStart: true }), n('G3', 'q')], { pedal: 'hold' }),
      bar(8, [n('E5', 'h.', { tieEnd: true, slurEnd: true })], [n('C3', 'h.', { slurEnd: true })], { pedal: 'lift-end' }),
    ],
  },
];
