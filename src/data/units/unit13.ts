import { bar, n, r, restBar } from '../helpers';
import type { CourseUnit, Piece } from '../schema';

export const UNIT_13: CourseUnit = {
  id: 13,
  title: 'The G7 Chord',
  subtitle:
    'The dominant V7 (G7) chord in C Major (B–F–G and G–F–G), finger substitutions, waltz accompaniment patterns, Trumpet Voluntary, Can-Can, Ice Skaters, plus Level 1 V7 pieces.',
  ready: true,
  concepts: [
    {
      title: 'The G7 (V7) Chord in Root/Reduced Voicing',
      summary:
        'A full G7 chord stacks G–B–D–F, but in C Position we voice a smooth 3-note G7 (B–F–G, fingers 5–2–1 in L.H.) or simplified 2-note V7 (F–G). Notice how B–F–G sits just a half-step away from C–E–G!',
      tryKeys: ['B2', 'F3', 'G3', 'C3', 'E3'],
      tryLabel: 'Alternate I (C–E–G) and V7 (B–F–G)',
    },
    {
      title: 'Finger Substitution on Repeated Notes',
      summary:
        'Changing to a new finger on a repeated note (like 5 → 4 on G4 in Can-Can) shifts your whole hand cleanly into a new position without breaking the musical flow.',
      tryKeys: ['G4', 'F4', 'E4', 'D4', 'C4'],
      tryLabel: 'Practice 5 → 4 substitution on G4 and step down',
    },
    {
      title: 'The 3/4 Waltz Chord Pattern',
      summary:
        'In 3/4 waltz time, play beat 1 (bass root) gently anchored and bounce lightly ("light, light") on beats 2 and 3 with the upper 2-note C (E–G) or G7 (F–G) harmony.',
      tryKeys: ['C3', 'E3', 'G3', 'D3', 'F3'],
      tryLabel: 'Try bass C3 + (E3–G3) and D3 + (F3–G3) waltz patterns',
    },
  ],
};

export const UNIT_13_PIECES: Piece[] = [
  // 1. Trumpet Voluntary — p. 135
  {
    id: 'a1-u13-trumpet-voluntary',
    unitId: 13,
    source: 'adult-book-1',
    sourcePage: 135,
    kind: 'repertoire',
    title: 'Trumpet Voluntary',
    subtitle: 'Jeremiah Clarke · I (C) & V7 (G7) Chords in C Major',
    tempoLabel: 'Dignified march',
    defaultBpm: 96,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'C Position · L.H. 5–3–1 on C3–E3–G3 (and 5–2–1 on B2–F3–G3) · R.H. 1–5 on C4–G4',
      lhAnchor: { finger: 5, key: 'C3' },
      rhAnchor: { finger: 5, key: 'G4' },
    },
    practiceTip:
      'Give the opening accented half notes brassy dignity, and listen for the L.H. smooth half-step pivot from C (C–E–G) to G7 (B–F–G).',
    measures: [
      bar(1, [n('G4', 'h', { f: 5, art: 'accent', dyn: 'f' }), n('G4', 'h', { art: 'accent' })], [n(['C3', 'E3', 'G3'], 'w', { f: [5, 3, 1] })], {
        duet: { rh: [n(['E3', 'G3'], 'h', { f: [3, 5], art: 'accent' }), n(['E3', 'G3'], 'h', { art: 'accent' })], lh: [n('C2', 'h', { f: 5, art: 'accent' }), n('E2', 'h', { f: 4 })] },
      }),
      bar(2, [n('G4', 'h.', { art: 'accent' }), n('F4', 'q', { slurStart: true })], [n(['B2', 'F3', 'G3'], 'w', { f: [5, 2, 1] })], {
        duet: { rh: [n(['D3', 'G3'], 'w', { art: 'accent' })], lh: [n('B1', 'h', { f: 2 }), n('G2', 'h')] },
      }),
      bar(3, [n('E4', 'q'), n('E4', 'q'), n('C4', 'q'), n('E4', 'q')], [n(['C3', 'E3', 'G3'], 'w')], {
        duet: { rh: [n(['E3', 'G3'], 'h'), n('E3', 'q', { f: 3 }), n('G3', 'q')], lh: [n('C3', 'h'), r('h')] },
      }),
      bar(4, [n('D4', 'h', { slurEnd: true }), r('h')], [r('h'), n('G3', 'h')], {
        duet: { rh: [n(['D3', 'G3'], 'w')], lh: [n('B2', 'h', { f: 2 }), n('G2', 'h')] },
      }),
      bar(5, restBar(4), [n('E3', 'h', { f: 3 }), n('G3', 'h')], {
        duet: { rh: [n(['C3', 'E3'], 'h'), n(['D3', 'G3'], 'h')], lh: [n('C3', 'h'), n('B2', 'h')] },
      }),
      bar(6, [n('C4', 'h'), r('h')], [r('h'), n('G3', 'h')], {
        duet: { rh: [n(['E3', 'G3'], 'h'), n(['D3', 'G3'], 'h')], lh: [n('A2', 'h'), n('B2', 'h')] },
      }),
      bar(7, [n('C4', 'q', { slurStart: true }), n('D4', 'q'), n('E4', 'q'), n('F4', 'q')], restBar(4), {
        duet: { rh: [n(['C3', 'E3'], 'q', { f: [1, 2] }), n('F3', 'q'), n('G3', 'q'), n('A3', 'q')], lh: [n('C3', 'h'), n('F3', 'h')] },
      }),
      bar(8, [n('D4', 'w', { f: 2, slurEnd: true })], [n('G3', 'w')], {
        duet: { rh: [n('G3', 'w')], lh: [n('B2', '8', { f: 2 }), n('D3', '8'), n('G3', '8', { f: 5 }), n('B3', '8'), n('G2', 'h')] },
      }),
      bar(9, [n('G4', 'h', { art: 'accent' }), n('G4', 'h', { art: 'accent' })], [n(['C3', 'E3', 'G3'], 'w')], {
        duet: { rh: [n(['E3', 'G3'], 'h', { art: 'accent' }), n(['E3', 'G3'], 'h', { art: 'accent' })], lh: [n('C2', 'h'), n('E2', 'h')] },
      }),
      bar(10, [n('G4', 'h.', { art: 'accent' }), n('F4', 'q', { slurStart: true })], [n(['B2', 'F3', 'G3'], 'w')], {
        duet: { rh: [n(['D3', 'G3'], 'w', { art: 'accent' })], lh: [n('B1', 'h'), n('G2', 'h')] },
      }),
      bar(11, [n('E4', 'q'), n('E4', 'q'), n('C4', 'q'), n('E4', 'q')], [n(['C3', 'E3', 'G3'], 'w')], {
        duet: { rh: [n(['E3', 'G3'], 'h'), n('E3', 'q'), n('G3', 'q')], lh: [n('C3', 'h'), r('h')] },
      }),
      bar(12, [n('D4', 'h', { slurEnd: true }), r('h')], [r('h'), n('G3', 'h')], {
        duet: { rh: [n(['D3', 'G3'], 'w')], lh: [n('B2', 'h'), n('G2', 'h')] },
      }),
      bar(13, [n('C4', 'q', { f: 1, slurStart: true }), n('E4', 'q'), n('D4', 'q', { f: 2 }), n('F4', 'q')], [n('E3', 'h', { f: 3 }), n('G3', 'h')], {
        duet: { rh: [n('G3', 'h'), n('G3', 'q', { f: 4 }), n('B3', 'q')], lh: [n('C3', 'h'), n('E3', 'h')] },
      }),
      bar(14, [n('E4', 'q', { f: 3 }), n('G4', 'q'), n('F4', 'q'), n('E4', 'q')], [n('A3', 'h'), r('h')], {
        duet: { rh: [n('A3', 'q'), n('C4', 'q'), n('G3', 'q'), n('A3', 'q')], lh: [n('F2', 'h'), n('D3', 'h')] },
      }),
      bar(15, [n('D4', 'h.'), n('C4', 'q')], [n(['B2', 'F3', 'G3'], 'w')], {
        duet: { rh: [n('G3', 'w')], lh: [n('G2', 'h', { f: 1 }), n('G1', 'h')] },
      }),
      bar(16, [n('C4', 'w', { slurEnd: true })], [n(['C3', 'E3', 'G3'], 'w')], {
        duet: { rh: [n(['E3', 'G3'], 'w')], lh: [n('C2', 'w')] },
      }),
    ],
  },

  // 2. Can-Can — pp. 136–137
  {
    id: 'a1-u13-can-can',
    unitId: 13,
    source: 'adult-book-1',
    sourcePage: 136,
    kind: 'repertoire',
    title: 'Can-Can',
    subtitle: 'Jacques Offenbach · G7 Chord & Finger Substitutions',
    tempoLabel: 'Allegro moderato',
    defaultBpm: 120,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'C Position (finger substitutions in mm. 3, 5, 11, 13; octave shift at m. 7) · L.H. 5–1 on B2/C3–G3',
      lhAnchor: { finger: 5, key: 'C3' },
      rhAnchor: { finger: 1, key: 'C4' },
    },
    practiceTip:
      'Keep the L.H. oom-pah accompaniment crisp and light, and nail each R.H. finger substitution (5→4 on G4 in m. 3, 1→2 on D4 in m. 5, 5 on C5 with 3 on E4 in mm. 7–8, 5→4 on G4 in m. 11, 1→2 on D4 in m. 13) so your hand glides effortlessly!',
    measures: [
      bar(1, [n('C4', 'w', { f: 1, dyn: 'mf' })], [n('C3', 'q', { f: 5, slurStart: true }), n(['E3', 'G3'], 'q', { f: [3, 1], art: 'staccato', slurEnd: true }), n(['E3', 'G3'], 'q', { art: 'staccato' }), n(['E3', 'G3'], 'q', { art: 'staccato' })]),
      bar(2, [n('D4', 'q', { slurStart: true }), n('F4', 'q'), n('E4', 'q'), n('D4', 'q')], [n(['B2', 'F3', 'G3'], 'w')]),
      bar(3, [n('G4', 'h', { f: 5, slurEnd: true }), n('G4', 'h', { f: 4, shift: true })], [n(['C3', 'E3', 'G3'], 'w')]),
      bar(4, [n('G4', 'q', { slurStart: true }), n('A4', 'q'), n('E4', 'q', { f: 2 }), n('F4', 'q')], restBar(4)),
      bar(5, [n('D4', 'h', { f: 1, slurEnd: true }), n('D4', 'h', { f: 2, shift: true })], [n(['B2', 'F3', 'G3'], 'w', { f: [5, 2, 1] })]),
      bar(6, [n('D4', 'q', { slurStart: true }), n('F4', 'q'), n('E4', 'q'), n('D4', 'q')], restBar(4)),
      bar(7, [n('C4', 'q', { f: 1, art: 'staccato', slurEnd: true }), n('C5', 'q', { f: 5, shift: true, slurStart: true }), n('B4', 'q'), n('A4', 'q')], [n(['C3', 'E3', 'G3'], 'q', { art: 'staccato' }), r('q'), r('h')]),
      bar(8, [n('G4', 'q'), n('F4', 'q'), n('E4', 'q', { f: 3, shift: true }), n('D4', 'q')], restBar(4)),
      bar(9, [n('C4', 'w', { f: 1, dyn: 'f', slurEnd: true })], [n('C3', 'q', { slurStart: true }), n(['E3', 'G3'], 'q', { f: [3, 1], art: 'staccato', slurEnd: true }), n(['E3', 'G3'], 'q', { art: 'staccato' }), n(['E3', 'G3'], 'q', { art: 'staccato' })]),
      bar(10, [n('D4', 'q', { slurStart: true }), n('F4', 'q'), n('E4', 'q'), n('D4', 'q')], [n(['B2', 'F3', 'G3'], 'w')]),
      bar(11, [n('G4', 'h', { f: 5, slurEnd: true }), n('G4', 'h', { f: 4 })], [n(['C3', 'E3', 'G3'], 'w')]),
      bar(12, [n('G4', 'q', { slurStart: true }), n('A4', 'q'), n('E4', 'q'), n('F4', 'q')], restBar(4)),
      bar(13, [n('D4', 'h', { f: 1, slurEnd: true }), n('D4', 'h', { f: 2 })], [n(['B2', 'F3', 'G3'], 'w')]),
      bar(14, [n('D4', 'q', { slurStart: true }), n('F4', 'q'), n('E4', 'q'), n('D4', 'q')], restBar(4)),
      bar(15, [n('C4', 'q', { slurEnd: true }), n('G4', 'q', { slurStart: true }), n('D4', 'q', { f: 2 }), n('E4', 'q')], [n(['C3', 'E3', 'G3'], 'q'), r('q'), n(['B2', 'F3', 'G3'], 'q'), r('q')]),
      bar(16, [n('C4', 'q', { slurEnd: true }), n('G4', 'q', { slurStart: true }), n('D4', 'q'), n('E4', 'q')], [n(['C3', 'E3', 'G3'], 'q'), r('q'), n(['B2', 'F3', 'G3'], 'q'), r('q')]),
      bar(17, [n('C4', 'q', { arts: ['staccato', 'accent'], slurEnd: true }), r('q'), n('C5', 'q', { f: 5, arts: ['staccato', 'accent'] }), r('q')], [n(['C3', 'E3', 'G3'], 'q', { arts: ['staccato', 'accent'] }), r('q'), n(['C3', 'E3', 'G3'], 'q', { arts: ['staccato', 'accent'] }), r('q')]),
      bar(18, [n('C4', 'w', { f: 1, art: 'accent' })], [n('C3', 'w', { art: 'accent' })]),
    ],
  },

  // 3. Ice Skaters (Les Patineurs) — pp. 138–139
  {
    id: 'a1-u13-ice-skaters',
    unitId: 13,
    source: 'adult-book-1',
    sourcePage: 138,
    kind: 'repertoire',
    title: 'Ice Skaters',
    subtitle: 'Emile Waldteufel · 3/4 Waltz Chord Pattern (I & V7)',
    tempoLabel: 'Gliding along',
    defaultBpm: 112,
    timeSignature: [3, 4],
    keySignature: 'C',
    handPosition: {
      label: 'C Position · L.H. 5–1 on C3–G3 (4 on D3 for V7; 4–2 on D#3–F#3 in m. 30) · R.H. 1–5 on C4–G4 (up to C5/D5 in Section B)',
      lhAnchor: { finger: 5, key: 'C3' },
      rhAnchor: { finger: 1, key: 'C4' },
    },
    practiceTip:
      'Keep beat 1 anchored while beats 2 and 3 float lightly ("light, light"). Notice R.H. shifts to 5 on C5 at m. 9 and back down via 4 on F4 in m. 11; repeat mm. 17–32 (play R.H. 8va higher on the repeat), then D.C. al Fine to m. 16!',
    measures: [
      // Section A (mm. 1-16, Fine at m. 16)
      bar(1, [n('C4', 'h.', { f: 1, dyn: 'mp', slurStart: true })], [n('C3', 'q', { f: 5, slurStart: true }), n(['E3', 'G3'], 'q', { f: [3, 1], art: 'staccato', slurEnd: true }), n(['E3', 'G3'], 'q', { art: 'staccato' })]),
      bar(2, [n('E4', 'h', { f: 3 }), n('F4', 'q')], restBar(3)),
      bar(3, [n('G4', 'h.', { tieStart: true })], [n('D3', 'q', { f: 4, slurStart: true }), n(['F3', 'G3'], 'q', { f: [2, 1], art: 'staccato', slurEnd: true }), n(['F3', 'G3'], 'q', { art: 'staccato' })]),
      bar(4, [n('G4', 'h.', { tieEnd: true, slurEnd: true })], [n('D3', 'q', { slurStart: true }), n(['F3', 'G3'], 'q', { art: 'staccato', slurEnd: true }), n(['F3', 'G3'], 'q', { art: 'staccato' })]),
      bar(5, [n('D4', 'h.', { f: 2, slurStart: true })], [n('D3', 'q', { slurStart: true }), n(['F3', 'G3'], 'q', { art: 'staccato', slurEnd: true }), n(['F3', 'G3'], 'q', { art: 'staccato' })]),
      bar(6, [n('F4', 'h'), n('G4', 'q')], restBar(3)),
      bar(7, [n('A4', 'h.', { f: 5, tieStart: true })], [n('C3', 'q', { f: 5, slurStart: true }), n(['E3', 'G3'], 'q', { art: 'staccato', slurEnd: true }), n(['E3', 'G3'], 'q', { art: 'staccato' })]),
      bar(8, [n('A4', 'h', { tieEnd: true, slurEnd: true }), r('q')], [n('C3', 'q', { slurStart: true }), n(['E3', 'G3'], 'q', { art: 'staccato', slurEnd: true }), n(['E3', 'G3'], 'q', { art: 'staccato' })], { cue: '(prepare)' }),
      bar(9, [n('D5', 'q', { f: 5, shift: true, dyn: 'mf', slurStart: true }), n('C5', 'q'), n('B4', 'q')], restBar(3)),
      bar(10, [n('C5', 'q', { f: 4 }), n('B4', 'q'), n('A4', 'q')], restBar(3)),
      bar(11, [n('G4', 'q', { f: 1 }), n('F4', 'q', { f: 4, shift: true }), n('E4', 'q', { f: 3 })], [n('G3', 'q', { f: 1, slurStart: true }), n('F3', 'q', { f: 2 }), n('E3', 'q', { f: 3 })]),
      bar(12, [n('D4', 'q', { f: 2 }), n('E4', 'q'), n('F4', 'q', { slurEnd: true })], [n('D3', 'q', { f: 4 }), n('E3', 'q'), n('F3', 'q', { slurEnd: true })]),
      bar(13, [n('E4', 'h.', { f: 3, slurStart: true })], [n('C3', 'q', { slurStart: true }), n(['E3', 'G3'], 'q', { art: 'staccato', slurEnd: true }), n(['E3', 'G3'], 'q', { art: 'staccato' })]),
      bar(14, [n('D4', 'h.')], [n('B2', 'q', { f: 5, slurStart: true }), n(['F3', 'G3'], 'q', { f: [2, 1], art: 'staccato', slurEnd: true }), n(['F3', 'G3'], 'q', { art: 'staccato' })]),
      bar(15, [n('C4', 'h.', { slurEnd: true })], [n('C3', 'q', { slurStart: true }), n(['E3', 'G3'], 'q', { art: 'staccato', slurEnd: true }), n(['E3', 'G3'], 'q', { art: 'staccato' })]),
      bar(16, [n(['C4', 'C5'], 'q', { f: [1, 5], shift: true, dyn: 'p', art: 'fermata' }), n('G4', 'q', { f: 2, art: 'fermata' }), n('G4', 'q', { f: 1, shift: true, art: 'fermata' })], [n('C3', 'q', { art: 'fermata' }), r('q'), r('q')], { fine: true }),
      // Section B (mm. 17-32, repeat, then D.C. al Fine)
      bar(17, [n('G4', '8', { f: 1 }), n('C5', '8', { f: 4 }), n('A4', '8', { f: 2 }), n('C5', '8', { f: 4 }), n('G4', '8', { f: 1 }), n('C5', '8', { f: 4 })], [n(['C3', 'E3', 'G3'], 'h.', { dyn: 'p', tieStart: true })], { repeatStart: true, pedal: 'down', cue: 'On repeat, play R.H. 8va higher' }),
      bar(18, [n('A4', '8', { f: 2 }), n('C5', '8'), n('G4', '8', { f: 1 }), n('C5', '8'), n('A4', '8', { f: 2 }), n('C5', '8')], [n(['C3', 'E3', 'G3'], 'h.', { tieEnd: true })], { pedal: 'hold' }),
      bar(19, [n('G4', 'q', { f: 1, slurStart: true }), n('B4', 'q', { f: 3, art: 'staccato', slurEnd: true }), n('B4', 'q', { art: 'staccato' })], [r('q'), n(['F3', 'G3'], 'q', { art: 'staccato' }), n(['F3', 'G3'], 'q', { art: 'staccato' })], { pedal: 'lift' }),
      bar(20, [n('G4', 'q', { slurStart: true }), n('B4', 'q', { art: 'staccato', slurEnd: true }), n('B4', 'q', { art: 'staccato' })], [r('q'), n(['F3', 'G3'], 'q', { art: 'staccato' }), n(['F3', 'G3'], 'q', { art: 'staccato' })]),
      bar(21, [n('G4', '8', { f: 1 }), n('D5', '8', { f: 5 }), n('A4', '8', { f: 2 }), n('D5', '8', { f: 5 }), n('G4', '8', { f: 1 }), n('D5', '8', { f: 5 })], [n(['F3', 'G3'], 'h.', { dyn: 'mp', tieStart: true })], { pedal: 'down' }),
      bar(22, [n('A4', '8', { f: 2 }), n('D5', '8'), n('G4', '8', { f: 1 }), n('D5', '8'), n('A4', '8', { f: 2 }), n('D5', '8')], [n(['F3', 'G3'], 'h.', { tieEnd: true })], { pedal: 'hold' }),
      bar(23, [n('G4', 'q', { f: 1, slurStart: true }), n('C5', 'q', { f: 4, art: 'staccato', slurEnd: true }), n('C5', 'q', { art: 'staccato' })], [r('q'), n(['E3', 'G3'], 'q', { art: 'staccato' }), n(['E3', 'G3'], 'q', { art: 'staccato' })], { pedal: 'lift' }),
      bar(24, [n('G4', 'q', { slurStart: true }), n('C5', 'q', { art: 'staccato', slurEnd: true }), n('C5', 'q', { art: 'staccato' })], [r('q'), n(['E3', 'G3'], 'q', { art: 'staccato' }), n(['E3', 'G3'], 'q', { art: 'staccato' })]),
      bar(25, [n('G4', '8', { f: 1 }), n('C5', '8', { f: 4 }), n('A4', '8', { f: 2 }), n('C5', '8'), n('G4', '8', { f: 1 }), n('C5', '8')], [n(['C3', 'E3', 'G3'], 'h.', { tieStart: true })], { pedal: 'down' }),
      bar(26, [n('A4', '8', { f: 2 }), n('C5', '8'), n('G4', '8', { f: 1 }), n('C5', '8'), n('A4', '8', { f: 2 }), n('C5', '8')], [n(['C3', 'E3', 'G3'], 'h.', { tieEnd: true })], { pedal: 'hold' }),
      bar(27, [n('G4', 'q', { slurStart: true }), n('B4', 'q', { f: 3, art: 'staccato', slurEnd: true }), n('B4', 'q', { art: 'staccato' })], [r('q'), n(['F3', 'G3'], 'q', { art: 'staccato' }), n(['F3', 'G3'], 'q', { art: 'staccato' })], { pedal: 'lift' }),
      bar(28, [n('G4', 'q', { slurStart: true }), n('B4', 'q', { art: 'staccato', slurEnd: true }), n('B4', 'q', { art: 'staccato' })], [r('q'), n(['F3', 'G3'], 'q', { art: 'staccato' }), n(['F3', 'G3'], 'q', { art: 'staccato' })]),
      bar(29, [n('B4', '8', { f: 3, dyn: 'mf', slurStart: true }), n('C5', '8', { f: 4 }), n('B4', '8'), n('C5', '8'), n('B4', '8'), n('C5', '8')], restBar(3)),
      bar(30, [n('B4', 'h.', { slurEnd: true })], [r('q'), n(['D#3', 'F#3'], 'q', { f: [4, 2], shift: true, art: 'staccato' }), n(['D#3', 'F#3'], 'q', { art: 'staccato' })]),
      bar(31, [n('B4', '8', { slurStart: true }), n('C5', '8'), n('B4', '8'), n('C5', '8'), n('B4', '8'), n('C5', '8')], restBar(3), { cue: 'rit.' }),
      bar(32, [n('B4', 'q'), n('A4', 'q'), n('G4', 'q', { slurEnd: true })], [n(['F3', 'G3'], 'h.', { f: [2, 1], shift: true })], { repeatEnd: true, dcAlFine: true }),
    ],
  },

  // --- Woven Level 1 Extra Repertoire ---
  // 4. Level 1 Extra: Tap Dancing (l1_idx_6.png p. 44)
  {
    id: 'l1-u13-tap-dancing',
    unitId: 13,
    source: 'level-1',
    sourcePage: 44,
    kind: 'warmup',
    title: 'Tap Dancing',
    subtitle: 'Level 1 Extra Repertoire · C (I) & G7 (V7) Chords',
    tempoLabel: 'Very steady',
    defaultBpm: 96,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'C Position · L.H. 5–3–1 on C3–E3–G3 (F3–G3 for V7) · R.H. 1–3–5 on C4–E4–G4 (F4–G4 for V7)',
      lhAnchor: { finger: 5, key: 'C3' },
      rhAnchor: { finger: 1, key: 'C4' },
    },
    practiceTip:
      'Play lightly and close to the keys as L.H. and R.H. tap back and forth between the I (C–E–G) and V7 (F–G) chords!',
    measures: [
      bar(1, restBar(4), [n(['C3', 'E3', 'G3'], 'q', { f: [5, 3, 1], art: 'staccato', dyn: 'mp' }), n(['C3', 'E3', 'G3'], 'q', { art: 'staccato' }), n(['F3', 'G3'], 'q', { f: [2, 1], art: 'staccato' }), n(['F3', 'G3'], 'q', { art: 'staccato' })]),
      bar(2, restBar(4), [n(['C3', 'E3', 'G3'], 'q', { art: 'staccato' }), n(['C3', 'E3', 'G3'], 'q', { art: 'staccato' }), n(['F3', 'G3'], 'h')]),
      bar(3, [n(['C4', 'E4', 'G4'], 'q', { f: [1, 3, 5], art: 'staccato' }), n(['C4', 'E4', 'G4'], 'q', { art: 'staccato' }), n(['F4', 'G4'], 'q', { f: [4, 5], art: 'staccato' }), n(['F4', 'G4'], 'q', { art: 'staccato' })], restBar(4)),
      bar(4, [n(['C4', 'E4', 'G4'], 'h'), r('h')], [r('q'), n('G3', 'q', { art: 'staccato' }), n('C3', 'q', { art: 'staccato' }), r('q')]),
    ],
  },

  // 5. Level 1 Extra: Jazzy Joe (Faber Level 1 p. 45 / 2nd ed. p. 53)
  {
    id: 'l1-u13-jazzy-joe',
    unitId: 13,
    source: 'level-1',
    sourcePage: 45,
    kind: 'repertoire',
    title: 'Jazzy Joe',
    subtitle: 'Level 1 Extra Repertoire · I & V7 Chords & Syncopated Ties',
    tempoLabel: 'Lively',
    defaultBpm: 112,
    timeSignature: [4, 4],
    keySignature: 'C',
    handPosition: {
      label: 'C Position (R.H. shifts to Treble C5 at m. 13) · L.H. 5–3–1 on C3–E3–G3 (2–1 on F3–G3)',
      lhAnchor: { finger: 5, key: 'C3' },
      rhAnchor: { finger: 1, key: 'C4' },
    },
    practiceTip:
      'Feel the tied syncopation on beat 4 ("Jaz–zy Joe"), repeat mm. 1–8 for verse 2, hold the damper pedal through mm. 9–14 as your R.H. leaps up to Treble C5, and lift pedal cleanly on m. 15!',
    measures: [
      // System 1 (Bars 1-4)
      bar(
        1,
        [
          n('C4', 'q', { f: 1, lyric: 'There', lyric2: 'He', dyn: 'mf' }),
          n('C4', 'q', { lyric: 'goes', lyric2: 'can' }),
          n('C4', 'q', { lyric: 'that', lyric2: 'play' }),
          n('E4', 'q', { lyric: 'Jaz-', lyric2: 'an-', tieStart: true }),
        ],
        [n(['C3', 'E3', 'G3'], 'w', { f: [5, 3, 1], tieStart: true })]
      ),
      bar(
        2,
        [
          n('E4', 'q', { tieEnd: true }),
          n('D4', 'q', { lyric: 'zy', lyric2: 'y-' }),
          n('C4', 'h', { lyric: 'Joe', lyric2: 'thing,' }),
        ],
        [n(['C3', 'E3', 'G3'], 'h', { tieEnd: true }), r('h')]
      ),
      bar(
        3,
        [
          n('C4', 'q', { lyric: 'in', lyric2: 'rock' }),
          n('C4', 'q', { lyric: 'his', lyric2: "'n'" }),
          n('C4', 'q', { lyric: 'new', lyric2: 'roll,' }),
          n('E4', 'q', { lyric: 'fan-', lyric2: 'pop,', tieStart: true }),
        ],
        [n(['C3', 'E3', 'G3'], 'w', { tieStart: true })]
      ),
      bar(
        4,
        [
          n('E4', 'q', { tieEnd: true }),
          n('D4', 'q', { lyric: 'cy', lyric2: 'or' }),
          n('C4', 'h', { lyric: 'clothes.', lyric2: 'swing.' }),
        ],
        [n(['C3', 'E3', 'G3'], 'h', { tieEnd: true }), r('h')]
      ),
      // System 2 (Bars 5-8, repeat to Bar 1)
      bar(
        5,
        [
          n('D4', 'q', { lyric: 'Ev-', lyric2: 'Ev-' }),
          n('D4', 'q', { lyric: "'ry-", lyric2: "'ry-" }),
          n('D4', 'q', { lyric: 'one', lyric2: 'one' }),
          n('F4', 'q', { lyric: 'seems', lyric2: 'loves', tieStart: true }),
        ],
        [n(['F3', 'G3'], 'w', { f: [2, 1], tieStart: true })]
      ),
      bar(
        6,
        [
          n('F4', 'q', { tieEnd: true }),
          n('E4', 'q', { lyric: 'to', lyric2: 'to' }),
          n('D4', 'h', { lyric: 'know', lyric2: 'sing' }),
        ],
        [n(['F3', 'G3'], 'h', { tieEnd: true }), r('h')]
      ),
      bar(
        7,
        [
          n('D4', 'q', { lyric: 'that', lyric2: 'with' }),
          n('E4', 'q', { lyric: 'Jaz-', lyric2: 'Jaz-' }),
          n('D4', 'q', { lyric: 'zy', lyric2: 'zy' }),
          n('C4', 'q', { lyric: 'Joe.', lyric2: 'Joe.', tieStart: true }),
        ],
        [n(['F3', 'G3'], 'h.'), n(['C3', 'E3', 'G3'], 'q', { tieStart: true })]
      ),
      bar(
        8,
        [n('C4', 'w', { tieEnd: true })],
        [n(['C3', 'E3', 'G3'], 'w', { tieEnd: true })],
        { repeatEnd: true }
      ),
      // System 3 (Bars 9-12, Pedal down)
      bar(
        9,
        [
          n('C4', 'q', { dyn: 'f', slurStart: true }),
          n('E4', 'q'),
          n('G4', 'q'),
          n('C4', 'q', { tieStart: true }),
        ],
        restBar(4),
        { pedal: 'down' }
      ),
      bar(
        10,
        [n('C4', 'q', { tieEnd: true }), n('E4', 'q'), n('G4', 'h', { slurEnd: true })],
        restBar(4),
        { pedal: 'hold' }
      ),
      bar(
        11,
        restBar(4),
        [
          n('C3', 'q', { slurStart: true }),
          n('E3', 'q'),
          n('G3', 'q'),
          n('C3', 'q', { tieStart: true }),
        ],
        { pedal: 'hold', cue: '(move R.H. quickly)' }
      ),
      bar(
        12,
        restBar(4),
        [n('C3', 'q', { tieEnd: true }), n('E3', 'q'), n('G3', 'h', { slurEnd: true })],
        { pedal: 'hold' }
      ),
      // System 4 (Bars 13-16, R.H. moves up to Treble C5, lift pedal at m. 15)
      bar(
        13,
        [
          n('C5', 'q', { f: 1, shift: true, slurStart: true }),
          n('E5', 'q'),
          n('G5', 'q'),
          n('C5', 'q', { tieStart: true }),
        ],
        restBar(4),
        { pedal: 'hold' }
      ),
      bar(
        14,
        [n('C5', 'q', { tieEnd: true }), n('E5', 'q'), n('G5', 'h', { slurEnd: true })],
        restBar(4),
        { pedal: 'hold' }
      ),
      bar(
        15,
        [
          n('D5', 'q', { f: 2, slurStart: true }),
          n('E5', 'q'),
          n('D5', 'q'),
          n('C5', 'q', { tieStart: true }),
        ],
        [n(['F3', 'G3'], 'h.'), n(['C3', 'E3', 'G3'], 'q', { tieStart: true })],
        { pedal: 'lift' }
      ),
      bar(
        16,
        [n('C5', 'h', { tieEnd: true, slurEnd: true }), r('h')],
        [
          n(['C3', 'E3', 'G3'], 'h', { tieEnd: true }),
          n(['C3', 'E3', 'G3'], 'q', { art: 'staccato' }),
          r('q'),
        ]
      ),
    ],
  },
];
