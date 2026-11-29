import { bar, n, r, restBar } from '../helpers';
import type { CourseUnit, Piece } from '../schema';

export const UNIT_3: CourseUnit = {
  id: 3,
  title: 'Reading Reinforcement',
  subtitle:
    'Treble G (G-clef landmark), Bass G & Bass F (F-clef landmark), hands-together parallel melodies, blocked 2nds & 3rds, and graceful slurs.',
  ready: true,
  concepts: [
    {
      title: 'Treble G & Bass F Landmarks',
      summary:
        'The treble clef curls around the 2nd line — Treble G (a 5th above Middle C). The two dots of the bass clef frame the 4th line — Bass F (a 5th below Middle C).',
      tryKeys: ['F3', 'C4', 'G4'],
      tryLabel: 'Play the three anchor landmarks: Bass F, Middle C, Treble G',
    },
    {
      title: 'Hands-Together Coordination',
      summary:
        'In Chant of the Monks, let your R.H. teach your L.H. the same stepwise melody one octave lower — same note names, mirrored finger numbers.',
      tryKeys: ['C3', 'C4'],
      tryLabel: 'Strike C3 + C4 together cleanly',
    },
    {
      title: 'Phrasing & Wrist Breath',
      summary:
        'Lift your wrist gently at the end of each slur, just as a singer takes a breath between phrases.',
      tryKeys: ['E4', 'G4', 'F4', 'D4', 'C4'],
      tryLabel: 'Play a breathing 5-note phrase',
    },
  ],
};

export const UNIT_3_PIECES: Piece[] = [
  {
    id: 'a1-u3-chant-monk',
    unitId: 3,
    source: 'adult-book-1',
    sourcePage: 42,
    kind: 'warmup',
    title: 'Chant of the Monk',
    subtitle: 'Treble Clef G · Stepwise Phrasing',
    tempoLabel: 'Rather slowly, floating',
    defaultBpm: 80,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'C Pentascale · R.H. 1–5 on C4–G4',
      rhAnchor: { finger: 1, key: 'C4' },
    },
    practiceTip:
      'Lift your wrist lightly at the end of measure 2 ("lift") so the phrase breathes naturally.',
    measures: [
      bar(1, [n('C4', 'q', { f: 1, lyric: 'Al-', dyn: 'f', slurStart: true }), n('D4', 'q'), n('E4', 'q', { lyric: 'le-' }), n('F4', 'q')], restBar(4), {
        duet: { rh: [n('E3', 'q'), n('F3', 'q'), n('G3', 'q'), n('A3', 'q')], lh: [n('C3', 'w')] },
      }),
      bar(2, [n('G4', 'q', { f: 5, lyric: 'lu-' }), n('F4', 'q'), n('E4', 'h', { lyric: 'ia,', slurEnd: true })], restBar(4), {
        duet: { rh: [n('B3', 'q'), n('A3', 'q'), n('G3', 'h')], lh: [n('C3', 'w')] },
      }),
      bar(3, [n('D4', 'q', { f: 2, lyric: 'Al-', slurStart: true }), n('C4', 'q'), n('D4', 'q'), n('E4', 'q')], restBar(4), {
        duet: { rh: [n('F3', 'h'), n('G3', 'h')], lh: [n('G2', 'w')] },
      }),
      bar(4, [n('F4', 'q', { f: 4, lyric: 'le-' }), n('E4', 'q'), n('D4', 'h', { lyric: 'lu-' })], restBar(4), {
        duet: { rh: [n('A3', 'q'), n('G3', 'q'), n('F3', 'h')], lh: [n('G2', 'w')] },
      }),
      bar(5, [n('C4', 'w', { f: 1, lyric: 'ia.', slurEnd: true })], restBar(4), {
        repeatEnd: true,
        duet: { rh: [n(['E3', 'G3'], 'w')], lh: [n('C3', 'w')] },
      }),
    ],
  },

  {
    id: 'a1-u3-chant-monks',
    unitId: 3,
    source: 'adult-book-1',
    sourcePage: 43,
    kind: 'repertoire',
    title: 'Chant of the Monks',
    subtitle: 'Both Hands Together in Octaves',
    tempoLabel: 'Rather slowly, flowing',
    defaultBpm: 76,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'C Pentascale · L.H. 5 on C3 · R.H. 1 on C4',
      lhAnchor: { finger: 5, key: 'C3' },
      rhAnchor: { finger: 1, key: 'C4' },
    },
    practiceTip:
      'Try R.H. alone, then L.H. alone, then both hands together — listen for both voices singing in crisp unison an octave apart.',
    measures: [
      bar(
        1,
        [n('C4', 'q', { f: 1, lyric: 'Al-', dyn: 'f', slurStart: true }), n('D4', 'q'), n('E4', 'q', { lyric: 'le-' }), n('F4', 'q')],
        [n('C3', 'q', { f: 5, slurStart: true }), n('D3', 'q'), n('E3', 'q'), n('F3', 'q')]
      ),
      bar(
        2,
        [n('G4', 'q', { f: 5, lyric: 'lu-' }), n('F4', 'q'), n('E4', 'h', { lyric: 'ia,', slurEnd: true })],
        [n('G3', 'q', { f: 1 }), n('F3', 'q'), n('E3', 'h', { slurEnd: true })]
      ),
      bar(
        3,
        [n('D4', 'q', { f: 2, lyric: 'Al-', slurStart: true }), n('C4', 'q', { f: 1 }), n('D4', 'q', { f: 2 }), n('E4', 'q')],
        [n('D3', 'q', { f: 4, slurStart: true }), n('C3', 'q', { f: 5 }), n('D3', 'q', { f: 4 }), n('E3', 'q')]
      ),
      bar(
        4,
        [n('F4', 'q', { f: 4, lyric: 'le-' }), n('E4', 'q'), n('D4', 'h', { lyric: 'lu-' })],
        [n('F3', 'q', { f: 2 }), n('E3', 'q'), n('D3', 'h')]
      ),
      bar(
        5,
        [n('C4', 'w', { f: 1, lyric: 'ia.', slurEnd: true })],
        [n('C3', 'w', { f: 5, slurEnd: true })]
      ),
      bar(
        6,
        [n('C4', 'q', { f: 1, lyric: 'Al-', dyn: 'p', slurStart: true }), n('D4', 'q'), n('E4', 'q', { lyric: 'le-' }), n('F4', 'q')],
        [n('C3', 'q', { f: 5, slurStart: true }), n('D3', 'q'), n('E3', 'q'), n('F3', 'q')]
      ),
      bar(
        7,
        [n('G4', 'q', { f: 5, lyric: 'lu-' }), n('F4', 'q'), n('E4', 'h', { lyric: 'ia,', slurEnd: true })],
        [n('G3', 'q', { f: 1 }), n('F3', 'q'), n('E3', 'h', { slurEnd: true })]
      ),
      bar(
        8,
        [n('D4', 'q', { f: 2, lyric: 'Al-', slurStart: true }), n('C4', 'q', { f: 1 }), n('D4', 'q'), n('E4', 'q')],
        [n('D3', 'q', { f: 4, slurStart: true }), n('C3', 'q', { f: 5 }), n('D3', 'q'), n('E3', 'q')]
      ),
      bar(
        9,
        [n('F4', 'q', { lyric: 'le-' }), n('E4', 'q'), n('D4', 'h', { lyric: 'lu-' })],
        [n('F3', 'q'), n('E3', 'q'), n('D3', 'h')]
      ),
      bar(
        10,
        [n('C4', 'w', { f: 1, lyric: 'ia.', slurEnd: true })],
        [n('C3', 'w', { f: 5, slurEnd: true })]
      ),
    ],
  },

  {
    id: 'a1-u3-shining-stars',
    unitId: 3,
    source: 'adult-book-1',
    sourcePage: 44,
    kind: 'repertoire',
    title: 'Shining Stars',
    subtitle: 'Bass Clef G · Blocked 2nds & 3rds with Coda',
    tempoLabel: 'Moving gently',
    defaultBpm: 92,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'L.H. 3–2–1 on G3–A3–B3 · R.H. 1–3–5 on C4–E4–G4',
      lhAnchor: { finger: 2, key: 'A3' },
      rhAnchor: { finger: 3, key: 'E4' },
    },
    practiceTip:
      'Keep the tone luminous and balanced; in mm. 9–12, feel the warm blocked 2nds (L.H. G3+A3) answering the R.H. 3rds (C4+E4).',
    measures: [
      // Section A
      bar(1, [n('E4', 'q', { f: 3, dyn: 'f', slurStart: true }), n('D4', 'q'), n('C4', 'q'), r('q')], [r('h.'), n('A3', 'q', { f: 2 })], { pedal: 'down' }),
      bar(2, restBar(4), [n('G3', 'h', { f: 3 }), n('A3', 'h', { slurEnd: true })]),
      bar(3, [n('E4', 'q', { slurStart: true }), n('D4', 'q'), n('C4', 'q'), r('q')], [r('h.'), n('A3', 'q')]),
      bar(4, restBar(4), [n('G3', 'w', { slurEnd: true })]),
      // Echo p
      bar(5, [n('E4', 'q', { dyn: 'p', slurStart: true }), n('D4', 'q'), n('C4', 'q'), r('q')], [r('h.'), n('A3', 'q')]),
      bar(6, restBar(4), [n('G3', 'h'), n('A3', 'h', { slurEnd: true })]),
      bar(7, [n('E4', 'q', { slurStart: true }), n('D4', 'q'), n('C4', 'q'), r('q')], [r('h.'), n('A3', 'q')]),
      bar(8, restBar(4), [n('G3', 'w', { slurEnd: true })]),
      // Section B (Blocked 2nds & 3rds)
      bar(9, restBar(4), [n(['G3', 'A3'], 'h', { f: [3, 2], dyn: 'f' }), n(['G3', 'A3'], 'h')]),
      bar(10, [n(['C4', 'E4'], 'h', { f: [1, 3] }), n(['C4', 'E4'], 'h')], restBar(4)),
      bar(11, restBar(4), [n(['G3', 'A3'], 'h', { dyn: 'p' }), n(['G3', 'A3'], 'h')]),
      bar(12, [n(['C4', 'E4'], 'w')], restBar(4)),
      // Section A1
      bar(13, [n('E4', 'q', { dyn: 'f', slurStart: true }), n('D4', 'q'), n('C4', 'q'), r('q')], [r('h.'), n('A3', 'q')]),
      bar(14, restBar(4), [n('G3', 'h'), n('A3', 'h')]),
      bar(15, restBar(4), [n('A3', 'h'), n('A3', 'h')]),
      bar(16, [n('C4', 'w', { slurEnd: true })], restBar(4)),
      // Coda (Both hands shimmer higher)
      bar(17, [n(['C4', 'E4'], 'w', { f: [1, 3] })], [n(['G3', 'A3'], 'w', { f: [3, 2] })]),
      bar(18, [n(['C5', 'E5'], 'w', { dyn: 'p' })], [n(['G4', 'A4'], 'w')]),
      bar(19, [n(['C6', 'E6'], 'w', { dyn: 'pp', tieStart: true })], [n(['G5', 'A5'], 'w', { tieStart: true })]),
      bar(20, [n(['C6', 'E6'], 'w', { tieEnd: true })], [n(['G5', 'A5'], 'w', { tieEnd: true })], { pedal: 'lift' }),
    ],
  },

  {
    id: 'a1-u3-roman-trumpets',
    unitId: 3,
    source: 'adult-book-1',
    sourcePage: 46,
    kind: 'repertoire',
    title: 'Roman Trumpets',
    subtitle: 'Bass Clef F · Interval of a 5th (F–C)',
    tempoLabel: 'Proudly',
    defaultBpm: 96,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'L.H. 5–1 on F3–C4 (5th) · R.H. 1–4 on C4–F4',
      lhAnchor: { finger: 5, key: 'F3' },
      rhAnchor: { finger: 4, key: 'F4' },
    },
    practiceTip:
      'Play the accented open 5ths (F3 + C4) with firm fingertips like brass fanfares.',
    measures: [
      // A (1-4)
      bar(1, [n('F4', 'h', { f: 4, art: 'accent', dyn: 'f' }), n('F4', 'h', { art: 'accent' })], [n(['F3', 'C4'], 'h', { f: [5, 1], art: 'accent' }), n(['F3', 'C4'], 'h', { art: 'accent' })]),
      bar(2, [n('F4', 'h', { art: 'accent' }), n('F4', 'h', { art: 'accent' })], [n(['F3', 'C4'], 'h', { art: 'accent' }), n(['F3', 'C4'], 'h', { art: 'accent' })]),
      bar(3, [n('F4', 'q'), n('E4', 'q'), n('D4', 'q'), n('E4', 'q')], restBar(4)),
      bar(4, [n('C4', 'w')], restBar(4)),
      // A repeat (5-8)
      bar(5, [n('F4', 'h', { art: 'accent' }), n('F4', 'h', { art: 'accent' })], [n(['F3', 'C4'], 'h', { art: 'accent' }), n(['F3', 'C4'], 'h', { art: 'accent' })]),
      bar(6, [n('F4', 'h', { art: 'accent' }), n('F4', 'h', { art: 'accent' })], [n(['F3', 'C4'], 'h', { art: 'accent' }), n(['F3', 'C4'], 'h', { art: 'accent' })]),
      bar(7, [n('F4', 'q'), n('E4', 'q'), n('D4', 'q'), n('E4', 'q')], restBar(4)),
      bar(8, [n('C4', 'w')], restBar(4)),
      // B (9-12)
      bar(9, [r('q'), n('C4', 'q'), n('D4', 'q'), n('E4', 'q')], [n('A3', 'q', { f: 3, dyn: 'mf' }), r('h.')]),
      bar(10, [n('F4', 'h'), n('E4', 'h')], restBar(4)),
      bar(11, [n('D4', 'q'), n('E4', 'q'), n('F4', 'q'), n('E4', 'q')], restBar(4)),
      bar(12, [n('D4', 'h'), n('E4', 'h')], restBar(4)),
      // A1 Finale (13-16)
      bar(13, [n('F4', 'h', { f: 4, art: 'accent', dyn: 'f' }), n('F4', 'h', { art: 'accent' })], [n(['F3', 'C4'], 'h', { art: 'accent' }), n(['F3', 'C4'], 'h', { art: 'accent' })]),
      bar(14, [n('F4', 'h', { art: 'accent' }), n('F4', 'h', { art: 'accent' })], [n(['F3', 'C4'], 'h', { art: 'accent' }), n(['F3', 'C4'], 'h', { art: 'accent' })]),
      bar(15, [n('F4', 'q'), n('E4', 'q'), n('D4', 'q'), n('E4', 'q')], restBar(4)),
      bar(16, [n('F4', 'w', { f: 4, art: 'accent' })], [n(['F3', 'C4'], 'h', { art: 'accent' }), n(['F2', 'C3'], 'h', { f: [5, 1] })]),
    ],
  },

  // --- Woven Level 1 Extra Repertoire ---
  {
    id: 'l1-u3-legato-skips',
    unitId: 3,
    source: 'level-1',
    sourcePage: 7,
    kind: 'repertoire',
    title: 'Legato Skips',
    subtitle: 'Level 1 Extra Repertoire · Slurs & Ties in 3/4',
    tempoLabel: 'Smoothly',
    defaultBpm: 92,
    timeSignature: [3, 4],
    keySignature: 'C',
    handPosition: {
      label: 'C Position · L.H. 5 on C3 · R.H. 1–5 on C4–G4',
      lhAnchor: { finger: 5, key: 'C3' },
      rhAnchor: { finger: 1, key: 'C4' },
    },
    practiceTip:
      'Spot the difference between slurs (connecting different notes) and the final L.H. tie on C3.',
    measures: [
      bar(1, [n('E4', 'q', { f: 2, lyric: 'Skip', dyn: 'mf', slurStart: true }), n('G4', 'q', { lyric: 'on' }), n('E4', 'q', { lyric: 'the' })], restBar(3)),
      bar(2, [n('C4', 'h.', { lyric: 'keys,', slurEnd: true })], restBar(3)),
      bar(3, [n('F4', 'q', { lyric: 'le-', slurStart: true }), n('D4', 'q', { f: 2, lyric: 'ga-' }), n('F4', 'q', { lyric: 'to,' })], restBar(3)),
      bar(4, [n('E4', 'h.', { lyric: 'please.', slurEnd: true })], restBar(3)),
      bar(5, restBar(3), [n('C3', 'q', { f: 5, lyric: 'Left', slurStart: true }), n('E3', 'q', { lyric: 'Hand' }), n('G3', 'q', { lyric: 'can' })]),
      bar(6, restBar(3), [n('F3', 'h', { lyric: 'play' }), n('D3', 'q', { lyric: 'with' })]),
      bar(7, restBar(3), [n('C3', 'h.', { lyric: 'ease.', tieStart: true })]),
      bar(8, [n(['C4', 'E4'], 'h.', { f: [1, 3], dyn: 'p' })], [n('C3', 'h.', { tieEnd: true, slurEnd: true })]),
    ],
  },

  {
    id: 'l1-u3-ferris-wheel',
    unitId: 3,
    source: 'level-1',
    sourcePage: 9,
    kind: 'repertoire',
    title: 'Ferris Wheel',
    subtitle: 'Level 1 Extra Repertoire · Graceful 3/4 Skips',
    tempoLabel: 'Gracefully',
    defaultBpm: 96,
    timeSignature: [3, 4],
    keySignature: 'C',
    handPosition: {
      label: 'C Position · L.H. 5 on C3 · R.H. 1–5 on C4–G4',
      lhAnchor: { finger: 5, key: 'C3' },
      rhAnchor: { finger: 3, key: 'E4' },
    },
    practiceTip:
      'Let the melody rise and float in gentle 3/4 circles like a Ferris wheel turning smoothly.',
    measures: [
      bar(1, [n('E4', 'h', { f: 3, lyric: 'Rid-', dyn: 'mf', slurStart: true }), n('G4', 'q', { lyric: 'ing' })], restBar(3), {
        duet: { rh: [r('q'), n(['C4', 'E4'], 'q'), n(['C4', 'E4'], 'q')], lh: [n('C3', 'h.')] },
      }),
      bar(2, [n('E4', 'h', { lyric: 'high-' }), n('C4', 'q', { lyric: 'er,' })], restBar(3), {
        duet: { rh: [r('q'), n(['C4', 'E4'], 'q'), n(['C4', 'E4'], 'q')], lh: [n('C3', 'h.')] },
      }),
      bar(3, [n('D4', 'q', { lyric: "'round" }), n('F4', 'q', { lyric: 'and' }), n('D4', 'q', { lyric: 'a-' })], restBar(3), {
        duet: { rh: [r('q'), n(['B3', 'F4'], 'q'), n(['B3', 'F4'], 'q')], lh: [n('G2', 'h.')] },
      }),
      bar(4, [n('E4', 'h.', { lyric: 'round.', slurEnd: true })], restBar(3), {
        duet: { rh: [r('q'), n(['C4', 'E4'], 'q'), n(['C4', 'E4'], 'q')], lh: [n('C3', 'h.')] },
      }),
      bar(5, [n('E4', 'h', { lyric: 'Turn-', slurStart: true }), n('G4', 'q', { lyric: 'ing,' })], restBar(3)),
      bar(6, [n('E4', 'h', { lyric: 'turn-' }), n('C4', 'q', { lyric: 'ing,' })], restBar(3)),
      bar(7, [n('D4', 'q', { lyric: 'down' }), n('F4', 'q', { lyric: 'to' }), n('D4', 'q', { lyric: 'the' })], restBar(3)),
      bar(8, restBar(3), [n('G3', 'h.', { f: 1, lyric: 'ground.', slurEnd: true })]),
      bar(9, [n('C4', 'q', { lyric: 'Oh,', slurStart: true }), n('D4', 'q', { lyric: 'what' }), n('E4', 'q', { lyric: 'a' })], restBar(3)),
      bar(10, [n('F4', 'q', { lyric: 'view' }), n('E4', 'q', { lyric: 'when' }), n('D4', 'q', { lyric: "we're" })], restBar(3)),
      bar(11, [n('E4', 'h', { lyric: 'rid-' }), n('G4', 'q', { lyric: 'ing' })], restBar(3)),
      bar(12, [n('F4', 'h', { lyric: 'so' }), n('D4', 'q', { lyric: 'high.', slurEnd: true })], restBar(3)),
      bar(13, [n('E4', 'h', { lyric: 'I', slurStart: true }), n('C4', 'q', { lyric: 'just' })], restBar(3)),
      bar(14, [n('D4', 'h', { lyric: 'love' }), n('F4', 'q', { lyric: 'the' })], restBar(3)),
      bar(15, [n('E4', 'q', { lyric: 'fer-' }), n('D4', 'q', { lyric: 'ris' }), n('C4', 'q', { lyric: 'wheel' })], restBar(3)),
      bar(16, [n('C4', 'h.', { lyric: 'ride!', slurEnd: true })], restBar(3)),
    ],
  },
];
