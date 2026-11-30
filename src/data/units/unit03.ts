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
    subtitle: 'Treble Clef Note - G · Phrasing & Wrist Breath',
    tempoLabel: 'Rather slowly, floating',
    defaultBpm: 80,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'C Pentascale · R.H. 1–5 on C4–G4',
      rhAnchor: { finger: 1, key: 'C4' },
    },
    practiceTip:
      'Lift your wrist lightly at the end of each slur ("lift") so the phrase breathes naturally; play forte (f) first, then piano (p) on repeat.',
    measures: [
      bar(1, [n('C4', 'q', { f: 1, lyric: 'Al-', dyn: 'f', slurStart: true }), n('D4', 'q'), n('E4', 'q', { lyric: 'le-' }), n('F4', 'q')], restBar(4), {
        cue: 'f-p on repeat',
        duet: { rh: [n('E3', 'q'), n('F3', 'q'), n('G3', 'q'), n('A3', 'q')], lh: [n('C3', 'w')] },
      }),
      bar(2, [n('G4', 'q', { f: 5, lyric: 'lu-' }), n('F4', 'q'), n('E4', 'h', { lyric: 'ia,', slurEnd: true })], restBar(4), {
        cue: 'lift',
        duet: { rh: [n('B3', 'q'), n('A3', 'q'), n('G3', 'h')], lh: [n('C3', 'w')] },
      }),
      bar(3, [n('D4', 'q', { f: 2, lyric: 'Al-', slurStart: true }), n('C4', 'q'), n('D4', 'q'), n('E4', 'q')], restBar(4), {
        duet: { rh: [n('F3', 'h'), n('G3', 'h')], lh: [n('G2', 'w')] },
      }),
      bar(4, [n('F4', 'q', { f: 4, lyric: 'le-' }), n('E4', 'q'), n('D4', 'h', { lyric: 'lu-' })], restBar(4), {
        duet: { rh: [n('A3', 'q'), n('G3', 'q'), n('F3', 'h')], lh: [n('G2', 'w')] },
      }),
      bar(5, [n('C4', 'w', { lyric: 'ia.', slurEnd: true })], restBar(4), {
        repeatEnd: true,
        cue: 'lift',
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
      label: 'L.H. 3–2 on G3–A3 · R.H. 1–3 on C4–E4 (Coda shifts 8va & 15ma)',
      lhAnchor: { finger: 2, key: 'A3' },
      rhAnchor: { finger: 3, key: 'E4' },
    },
    practiceTip:
      'Hold the damper pedal down across the whole piece; in mm. 9–12, feel the warm blocked 2nds (L.H. G3+A3) answering R.H. 3rds (C4+E4), then float both hands up 8va (m. 18) and 15ma (mm. 19–20) before lifting the pedal.',
    measures: [
      // Section A (mm. 1-4)
      bar(1, [n('E4', 'q', { f: 3, dyn: 'f', slurStart: true }), n('D4', 'q'), n('C4', 'q'), r('q')], [r('h.'), n('A3', 'q', { f: 2 })], { pedal: 'down' }),
      bar(2, restBar(4), [n('G3', 'h', { f: 3 }), n('A3', 'h', { slurEnd: true })], { pedal: 'hold' }),
      bar(3, [n('E4', 'q', { slurStart: true }), n('D4', 'q'), n('C4', 'q'), r('q')], [r('h.'), n('A3', 'q')], { pedal: 'hold' }),
      bar(4, restBar(4), [n('G3', 'w', { slurEnd: true })], { pedal: 'hold' }),
      // Echo p (mm. 5-8)
      bar(5, [n('E4', 'q', { dyn: 'p', slurStart: true }), n('D4', 'q'), n('C4', 'q'), r('q')], [r('h.'), n('A3', 'q')], { pedal: 'hold' }),
      bar(6, restBar(4), [n('G3', 'h'), n('A3', 'h', { slurEnd: true })], { pedal: 'hold' }),
      bar(7, [n('E4', 'q', { slurStart: true }), n('D4', 'q'), n('C4', 'q'), r('q')], [r('h.'), n('A3', 'q')], { pedal: 'hold' }),
      bar(8, restBar(4), [n('G3', 'w', { slurEnd: true })], { pedal: 'hold' }),
      // Section B (Blocked 2nds & 3rds, mm. 9-12)
      bar(9, restBar(4), [n(['G3', 'A3'], 'h', { f: [3, 2], dyn: 'f' }), n(['G3', 'A3'], 'h')], { pedal: 'hold' }),
      bar(10, [n(['C4', 'E4'], 'h', { f: [1, 3] }), n(['C4', 'E4'], 'h')], restBar(4), { pedal: 'hold' }),
      bar(11, restBar(4), [n(['G3', 'A3'], 'h', { dyn: 'p' }), n(['G3', 'A3'], 'h')], { pedal: 'hold' }),
      bar(12, [n(['C4', 'E4'], 'w')], restBar(4), { pedal: 'hold' }),
      // Section A1 (mm. 13-16)
      bar(13, [n('E4', 'q', { dyn: 'f', slurStart: true }), n('D4', 'q'), n('C4', 'q'), r('q')], [r('h.'), n('A3', 'q')], { pedal: 'hold' }),
      bar(14, restBar(4), [n('G3', 'h'), n('A3', 'h', { slurEnd: true })], { pedal: 'hold' }),
      bar(15, restBar(4), [n('A3', 'h'), n('A3', 'h')], { pedal: 'hold' }),
      bar(16, [n('C4', 'w')], restBar(4), { pedal: 'hold' }),
      // Coda (Both hands shimmer higher: written -> 8va -> 15ma)
      bar(17, [n(['C4', 'E4'], 'w', { f: [1, 3] })], [n(['G3', 'A3'], 'w', { f: [3, 2] })], { cue: 'Coda · lift at end', pedal: 'hold' }),
      bar(18, [n(['C5', 'E5'], 'w', { dyn: 'p' })], [n(['G4', 'A4'], 'w')], { cue: 'BOTH HANDS 8va · lift at end', pedal: 'hold' }),
      bar(19, [n(['C6', 'E6'], 'w', { dyn: 'pp', tieStart: true })], [n(['G5', 'A5'], 'w', { tieStart: true })], { cue: 'BOTH HANDS 15ma (as soft as possible)', pedal: 'hold' }),
      bar(20, [n(['C6', 'E6'], 'w', { tieEnd: true })], [n(['G5', 'A5'], 'w', { tieEnd: true })], { pedal: 'lift-end' }),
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
      label: 'L.H. 5–1 on F3–C4 (5th) · R.H. 1–4 on C4–F4 (L.H. 8vb in m. 16)',
      lhAnchor: { finger: 5, key: 'F3' },
      rhAnchor: { finger: 4, key: 'F4' },
    },
    practiceTip:
      'Play the accented open 5ths (F3 + C4) with firm fingertips like brass fanfares, slow down on m. 15, and drop L.H. one octave lower (F2 + C3) on beat 3 of m. 16.',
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
      bar(9, restBar(4), [n('C4', 'q', { f: 3, dyn: 'mf' }), n('B3', 'q'), n('A3', 'q'), n('B3', 'q')]),
      bar(10, [r('h'), n('C4', 'h')], [n('C4', 'h'), r('h')]),
      bar(11, [n('D4', 'q'), n('E4', 'q'), n('F4', 'q'), n('E4', 'q')], restBar(4)),
      bar(12, [n('D4', 'h'), n('C4', 'h')], restBar(4)),
      // A1 Finale (13-16)
      bar(13, [n('F4', 'h', { f: 4, art: 'accent', dyn: 'f' }), n('F4', 'h', { art: 'accent' })], [n(['F3', 'C4'], 'h', { art: 'accent' }), n(['F3', 'C4'], 'h', { art: 'accent' })]),
      bar(14, [n('F4', 'h', { art: 'accent' }), n('F4', 'h', { art: 'accent' })], [n(['F3', 'C4'], 'h', { art: 'accent' }), n(['F3', 'C4'], 'h', { art: 'accent' })]),
      bar(15, [n('F4', 'q'), n('E4', 'q'), n('D4', 'q'), n('E4', 'q')], restBar(4), { cue: 'slowing down' }),
      bar(16, [n('F4', 'w', { f: 4, art: 'accent' })], [n(['F3', 'C4'], 'h', { art: 'accent' }), n(['F2', 'C3'], 'h', { f: [5, 1], shift: true })], { cue: 'L.H. 8va bassa (beat 3)' }),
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
      label: 'L.H. 5 on C3 · R.H. 2 on C4 (shifts to 2 on D4 in m. 3)',
      lhAnchor: { finger: 5, key: 'C3' },
      rhAnchor: { finger: 2, key: 'C4' },
    },
    practiceTip:
      'Start with R.H. finger 2 on Middle C4, then move finger 2 up a step to D4 in measure 3; notice the final L.H. tie holding C3 across mm. 7–8.',
    measures: [
      bar(1, [n('C4', 'q', { f: 2, lyric: 'Skip', dyn: 'mf', slurStart: true }), n('E4', 'q', { lyric: 'on' }), n('C4', 'q', { lyric: 'the' })], restBar(3)),
      bar(2, [n('D4', 'h', { lyric: 'keys,', slurEnd: true }), r('q')], restBar(3)),
      bar(3, [n('D4', 'q', { f: 2, shift: true, lyric: 'le-', slurStart: true }), n('F4', 'q', { lyric: 'ga-' }), n('D4', 'q', { lyric: 'to,' })], restBar(3), { cue: 'move ② to D' }),
      bar(4, [n('E4', 'h', { lyric: 'please.', slurEnd: true }), r('q')], restBar(3)),
      bar(5, restBar(3), [n('C3', 'q', { f: 5, lyric: 'Left', slurStart: true }), n('E3', 'q', { lyric: 'Hand' }), n('G3', 'q', { lyric: 'can' })]),
      bar(6, restBar(3), [n('F3', 'h', { lyric: 'play' }), n('D3', 'q', { lyric: 'with' })]),
      bar(7, restBar(3), [n('C3', 'h.', { lyric: 'ease.', tieStart: true })]),
      bar(8, [n(['C4', 'E4'], 'h', { f: [1, 3], dyn: 'p' }), r('q')], [n('C3', 'h', { tieEnd: true, slurEnd: true }), r('q')]),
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
      label: 'L.H. 2 on B3 (5–1 on F3–C4) · R.H. 3 on E4',
      lhAnchor: { finger: 2, key: 'B3' },
      rhAnchor: { finger: 3, key: 'E4' },
    },
    practiceTip:
      'Let each short slur flow gracefully, then connect the long 4-measure phrases across both hands (mm. 3–4, 7–8, 9–12, and 15–16).',
    measures: [
      bar(1, [n('E4', 'q', { f: 3, lyric: 'Rid-', dyn: 'mf', slurStart: true }), n('G4', 'h', { lyric: 'ing', slurEnd: true })], restBar(3), {
        duet: { rh: [r('q'), n(['C4', 'E4'], 'q', { art: 'staccato' }), n(['C4', 'E4'], 'q', { art: 'staccato' })], lh: [n('C3', 'h.')] },
      }),
      bar(2, [n('F4', 'q', { lyric: 'high-', slurStart: true }), n('D4', 'h', { lyric: 'er,', slurEnd: true })], restBar(3), {
        duet: { rh: [r('q'), n(['B3', 'D4', 'F4'], 'q', { art: 'staccato' }), n(['B3', 'D4', 'F4'], 'q', { art: 'staccato' })], lh: [n('G2', 'h.')] },
      }),
      bar(3, [n('E4', 'q', { lyric: "'round", slurStart: true }), n('C4', 'q', { lyric: 'and' }), n('C4', 'q', { lyric: 'a-' })], restBar(3), {
        duet: { rh: [r('q'), n(['C4', 'E4'], 'q', { art: 'staccato' }), n(['C4', 'E4'], 'q', { art: 'staccato' })], lh: [n('C3', 'h.')] },
      }),
      bar(4, restBar(3), [n('B3', 'h.', { f: 2, lyric: 'round.', slurEnd: true })], {
        duet: { rh: restBar(3), lh: [n('G2', 'q'), n('A2', 'q'), n('B2', 'q')] },
      }),
      bar(5, [n('C4', 'q', { lyric: 'Turn-', slurStart: true }), n('E4', 'h', { lyric: 'ing,', slurEnd: true })], restBar(3)),
      bar(6, [n('F4', 'q', { lyric: 'turn-', slurStart: true }), n('D4', 'h', { lyric: 'ing,', slurEnd: true })], restBar(3)),
      bar(7, [n('E4', 'q', { lyric: 'down', slurStart: true }), r('h')], [r('q'), n('C4', 'q', { lyric: 'to' }), n('B3', 'q', { lyric: 'the' })]),
      bar(8, restBar(3), [n('A3', 'h.', { lyric: 'ground.', slurEnd: true })]),
      bar(9, [r('h'), n('E4', 'q', { lyric: 'a' })], [n('B3', 'q', { lyric: 'Oh,', slurStart: true }), n('C4', 'q', { lyric: 'what' }), r('q')]),
      bar(10, [n('F4', 'q', { lyric: 'view' }), r('h')], [r('q'), n('C4', 'q', { lyric: 'when' }), n('A3', 'q', { lyric: "we're" })]),
      bar(11, [n('C4', 'q', { lyric: 'rid-' }), n('D4', 'q', { lyric: 'ing' }), n('E4', 'q', { lyric: 'so' })], restBar(3)),
      bar(12, [n('F4', 'h.', { lyric: 'high.', slurEnd: true })], restBar(3)),
      bar(13, [n('E4', 'q', { lyric: 'I', slurStart: true }), n('G4', 'h', { lyric: 'just', slurEnd: true })], restBar(3)),
      bar(14, [n('F4', 'q', { lyric: 'love', slurStart: true }), n('D4', 'h', { lyric: 'the', slurEnd: true })], restBar(3)),
      bar(15, restBar(3), [n('A3', 'q', { lyric: 'fer-', slurStart: true }), n('B3', 'q', { lyric: 'ris' }), n('C4', 'q', { lyric: 'wheel' })]),
      bar(16, [n('C4', 'h.', { lyric: 'ride!', slurEnd: true })], restBar(3)),
    ],
  },
];
