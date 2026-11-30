import { describe, expect, it } from 'vitest';
import { getPieceById } from '../../data/curriculum';
import { buildBeatSlices, ScoreFollower } from '../ScoreFollower';

describe('ScoreFollower & Rhythm Coach', () => {
  it('flattens Ode to Joy into playable slices with hands-together finale', () => {
    const piece = getPieceById('a1-u1-ode-to-joy')!;
    expect(piece).toBeDefined();
    const slices = buildBeatSlices(piece, 'both');
    expect(slices.length).toBeGreaterThan(45);

    // Measure 13 is hands together (E3 + E4 -> MIDI 52 and 64)
    const m13First = slices.find((s) => s.measureNumber === 13);
    expect(m13First?.expectedMidis).toEqual([52, 64]);
  });

  it('prevents a single sustained note from double-advancing repeated identical pitches in Wait mode', () => {
    const firefly = getPieceById('l1-u2-firefly')!; // starts G4, G4, E4
    const follower = new ScoreFollower(firefly, { mode: 'wait' });

    // First G4 (MIDI 67)
    const r1 = follower.processInput({
      activeMidis: [67],
      chordMatched: true,
      onset: true,
      timeMs: 1000,
    });
    expect(r1.advanced).toBe(true);
    expect(follower.getState().currentIndex).toBe(1);

    // Sustained G4 40ms later with NO new onset should NOT trigger second G4
    const rSustained = follower.processInput({
      activeMidis: [67],
      chordMatched: true,
      onset: false,
      timeMs: 1040,
    });
    expect(rSustained.advanced).toBe(false);
    expect(follower.getState().currentIndex).toBe(1);

    // Fresh re-strike G4 320ms later with onset SHOULD advance
    const r2 = follower.processInput({
      activeMidis: [67],
      chordMatched: true,
      onset: true,
      timeMs: 1320,
    });
    expect(r2.advanced).toBe(true);
    expect(follower.getState().currentIndex).toBe(2);
  });

  it('supports human chord roll window when playing hands together', () => {
    const piece = getPieceById('a1-u4-c-chord-warmup')!;
    const follower = new ScoreFollower(piece, { mode: 'wait', loopRange: [3, 3] });
    // m.3 starts with C3-E3-G3 triad (48, 52, 55)
    expect(follower.getCurrentSlice()?.expectedMidis).toEqual([48, 52, 55]);

    const p1 = follower.processInput({
      activeMidis: [48, 52],
      chordMatched: false,
      onset: true,
      timeMs: 1000,
    });
    expect(p1.advanced).toBe(false);

    const p2 = follower.processInput({
      activeMidis: [55],
      chordMatched: false,
      onset: true,
      timeMs: 1045,
    });
    expect(p2.advanced).toBe(true);
  });

  it('expires stale partial chord notes after 180ms so accidental earlier notes cannot falsely match', () => {
    const piece = getPieceById('a1-u4-c-chord-warmup')!;
    const follower = new ScoreFollower(piece, { mode: 'wait', loopRange: [3, 3] });

    // Student accidentally strikes C3 (48) alone at t=1000
    const p1 = follower.processInput({
      activeMidis: [48],
      chordMatched: false,
      onset: true,
      timeMs: 1000,
    });
    expect(p1.advanced).toBe(false);

    // 500ms later, student plays E3+G3 (52, 55) without C3 — must NOT advance because C3 expired!
    const p2 = follower.processInput({
      activeMidis: [52, 55],
      chordMatched: false,
      onset: true,
      timeMs: 1500,
    });
    expect(p2.advanced).toBe(false);
    expect(follower.getState().currentIndex).toBe(0);
  });

  it('judges rhythm accurately in Rhythm Coach mode and identifies rushing measures', () => {
    const piece = getPieceById('a1-u1-c-pentascale')!;
    // Loop measures 1-2 (8 quarter notes at 120 BPM = 500ms per beat)
    const follower = new ScoreFollower(piece, {
      mode: 'rhythm',
      loopRange: [1, 2],
      bpm: 120,
    });
    const slices = follower.getState().slices;
    expect(slices).toHaveLength(8);

    follower.startRhythmClock(1000);

    // Play measure 1 right on time (1000, 1500, 2000, 2500),
    // then rush measure 2 by -210ms each beat
    const offsets = [0, 15, -10, 20, -210, -220, -215, -205];
    let lastCompleted = false;

    slices.forEach((sl, idx) => {
      const targetTime = 1000 + sl.globalBeat * 500 + offsets[idx];
      const res = follower.processInput({
        activeMidis: sl.expectedMidis,
        chordMatched: true,
        onset: true,
        timeMs: targetTime,
      });
      expect(res.advanced).toBe(true);
      lastCompleted = res.completed;
    });

    expect(lastCompleted).toBe(true);
    const summary = follower.getSummary();
    expect(summary.pitchAccuracyPct).toBe(100);
    expect(summary.rhythmAccuracyPct).toBe(50);
    expect(summary.weakMeasure).toBe(2);
    expect(summary.tendency).toBe('rushing');
  });

  it('expands repeats, 1st/2nd endings, and D.C. al Fine accurately while respecting A-B loops', () => {
    const jazzy = getPieceById('l1-u13-jazzy-joe')!;
    expect(jazzy).toBeDefined();

    // With repeats ON (default), Jazzy Joe plays mm. 1-8 twice then mm. 9-16
    const withRepeats = buildBeatSlices(jazzy, 'both', null, true);
    const withoutRepeats = buildBeatSlices(jazzy, 'both', null, false);
    expect(withRepeats.length).toBeGreaterThan(withoutRepeats.length);

    // First bar beat 1 is C3-E3-G3 + C4 (MIDI 48, 52, 55, 60)
    expect(withRepeats[0].measureNumber).toBe(1);
    expect(withRepeats[0].pass).toBe(1);
    expect(withRepeats[0].expectedMidis).toEqual([48, 52, 55, 60]);

    // Pass 2 starts again at measure 1 before proceeding to measure 9
    const pass2First = withRepeats.find((s) => s.pass === 2);
    expect(pass2First?.measureNumber).toBe(1);
    expect(pass2First?.expectedMidis).toEqual([48, 52, 55, 60]);

    // Bar 15 RH starts on D5 (MIDI 74) with LH V7 [F3, G3] (MIDI 53, 55) and resolves to C5 (72)
    const m15Slices = withRepeats.filter((s) => s.measureNumber === 15);
    expect(m15Slices[0].expectedMidis).toEqual([53, 55, 74]);
    expect(m15Slices[m15Slices.length - 1].expectedMidis).toEqual([48, 52, 55, 72]);

    // A-B loop over mm. 5-8 does NOT expand repeats outside loop bounds
    const looped = buildBeatSlices(jazzy, 'both', [5, 8], true);
    expect(looped.every((s) => s.measureNumber >= 5 && s.measureNumber <= 8 && s.pass === 1)).toBe(true);
  });
});
