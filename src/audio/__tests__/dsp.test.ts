import { describe, expect, it } from 'vitest';
import { midiToFreq } from '../../data/schema';
import { detectPitchMPM, verifyExpectedChord } from '../ChordVerifier';

function synthesizePianoFrame(
  midis: number[],
  sampleRate = 44100,
  length = 2048
): Float32Array {
  const buf = new Float32Array(length);
  const amp = 0.35 / Math.max(1, midis.length);

  for (const m of midis) {
    const f0 = midiToFreq(m);
    for (let i = 0; i < length; i++) {
      const t = i / sampleRate;
      // Realistic piano-like harmonic spectrum (fundamental + 2nd + 3rd harmonic)
      buf[i] +=
        amp *
        (Math.sin(2 * Math.PI * f0 * t) +
          0.45 * Math.sin(2 * Math.PI * 2 * f0 * t) +
          0.2 * Math.sin(2 * Math.PI * 3 * f0 * t));
    }
  }
  return buf;
}

function computeRms(buf: Float32Array): number {
  let s = 0;
  for (let i = 0; i < buf.length; i++) s += buf[i] * buf[i];
  return Math.sqrt(s / buf.length);
}

describe('Acoustic Piano DSP (MPM Pitch + Goertzel Chord Verifier)', () => {
  it('detects single piano notes accurately from C2 (MIDI 36) to C6 (MIDI 84)', () => {
    const testMidis = [36, 43, 48, 55, 60, 64, 67, 72, 79, 84];
    for (const target of testMidis) {
      const frame = synthesizePianoFrame([target]);
      const res = detectPitchMPM(frame, 44100);
      expect(Math.round(res.midi)).toBe(target);
      expect(res.clarity).toBeGreaterThan(0.85);
    }
  });

  it('verifies a Bass C Major triad (C3-E3-G3) and rejects wrong chords', () => {
    const cTriad = [48, 52, 55];
    const frame = synthesizePianoFrame(cTriad, 44100, 4096);
    const rms = computeRms(frame);

    const hit = verifyExpectedChord(frame, 44100, cTriad, rms);
    expect(hit.matched).toBe(true);
    expect(hit.matchedMidis).toEqual(cTriad);

    // Wrong chord (C minor: C3-Eb3-G3 -> MIDI 51 instead of 52) must be rejected
    const wrong = verifyExpectedChord(frame, 44100, [48, 51, 55], rms);
    expect(wrong.matched).toBe(false);
  });

  it('verifies two-handed octaves (E3 + E4 from Ode to Joy finale)', () => {
    const octave = [52, 64];
    const frame = synthesizePianoFrame(octave, 44100, 4096);
    const rms = computeRms(frame);

    const res = verifyExpectedChord(frame, 44100, octave, rms);
    expect(res.matched).toBe(true);
  });
});
