import { midiToFreq } from '../data/schema';

/**
 * Compute Goertzel spectral magnitude at a specific target frequency.
 * Using Hann windowing prevents spectral leakage between adjacent semitones
 * even in the low bass register (C2..C4).
 */
export function goertzelMagnitude(
  samples: Float32Array,
  sampleRate: number,
  targetFreq: number
): number {
  const N = samples.length;
  if (targetFreq <= 20 || targetFreq >= sampleRate * 0.45 || N === 0) return 0;

  const omega = (2 * Math.PI * targetFreq) / sampleRate;
  const coeff = 2 * Math.cos(omega);
  let sPrev = 0;
  let sPrev2 = 0;

  const invNm1 = 1 / (N - 1);
  for (let i = 0; i < N; i++) {
    // Hann window
    const w = 0.5 * (1 - Math.cos(2 * Math.PI * i * invNm1));
    const s = samples[i] * w + coeff * sPrev - sPrev2;
    sPrev2 = sPrev;
    sPrev = s;
  }

  const power = sPrev2 * sPrev2 + sPrev * sPrev - coeff * sPrev * sPrev2;
  return Math.sqrt(Math.max(0, power)) / (N * 0.5);
}

/**
 * Harmonic comb score for a MIDI pitch: sums fundamental + 2nd + 3rd harmonic
 * with piano-like weighting (bass notes have strong 2nd/3rd harmonics).
 */
export function harmonicCombScore(
  samples: Float32Array,
  sampleRate: number,
  midi: number
): number {
  const f0 = midiToFreq(midi);
  const h1 = goertzelMagnitude(samples, sampleRate, f0);
  const h2 = goertzelMagnitude(samples, sampleRate, f0 * 2);
  const h3 = goertzelMagnitude(samples, sampleRate, f0 * 3);
  // Lower piano strings radiate proportionally more energy in h2/h3
  if (midi < 48) {
    return h1 * 0.7 + h2 * 1.15 + h3 * 0.65;
  }
  return h1 * 1.2 + h2 * 0.7 + h3 * 0.35;
}

export interface ChordMatchResult {
  matched: boolean;
  matchedMidis: number[];
  confidence: number;
}

/**
 * Targeted Polyphonic Chord Verifier:
 * Checks whether ALL expected MIDI notes are genuinely sounding in the PCM frame
 * by comparing each target pitch's harmonic comb energy against its immediate
 * semitone neighbors (midi - 1, midi + 1) and the frame's overall RMS.
 *
 * Far more accurate for acoustic piano chords (e.g. C-E-G or LH+RH intervals)
 * than blind unconstrained polyphonic pitch transcription.
 */
export function verifyExpectedChord(
  samples: Float32Array,
  sampleRate: number,
  expectedMidis: number[],
  rms: number,
  minEnergyRatio = 0.22
): ChordMatchResult {
  if (expectedMidis.length === 0 || rms < 0.004) {
    return { matched: false, matchedMidis: [], confidence: 0 };
  }

  const uniqueExpected = Array.from(new Set(expectedMidis));
  const expectedSet = new Set(uniqueExpected);
  const matchedMidis: number[] = [];
  let sumConfidence = 0;

  for (const midi of uniqueExpected) {
    const score = harmonicCombScore(samples, sampleRate, midi);
    // Compare against non-expected adjacent semitones to reject wrong-note bleed
    const leftNeighbor = expectedSet.has(midi - 1)
      ? 0
      : harmonicCombScore(samples, sampleRate, midi - 1);
    const rightNeighbor = expectedSet.has(midi + 1)
      ? 0
      : harmonicCombScore(samples, sampleRate, midi + 1);
    const maxWrongNeighbor = Math.max(leftNeighbor, rightNeighbor);

    const relEnergy = score / (rms + 1e-6);
    const contrast = score / (maxWrongNeighbor + 1e-6);

    if (relEnergy >= minEnergyRatio && contrast >= 1.35) {
      matchedMidis.push(midi);
      sumConfidence += Math.min(1, relEnergy / 0.8);
    }
  }

  const ratio = matchedMidis.length / uniqueExpected.length;
  return {
    matched: matchedMidis.length === uniqueExpected.length,
    matchedMidis,
    confidence: ratio * (sumConfidence / Math.max(1, uniqueExpected.length)),
  };
}

/**
 * Pure TypeScript McLeod Pitch Method (mirrors public/worklets/pitch-processor.js)
 * Used both as a fallback if AudioWorklet is unavailable and in Vitest DSP tests.
 */
export function detectPitchMPM(
  frame: Float32Array,
  sampleRate: number
): { freq: number; midi: number; clarity: number } {
  const N = frame.length;
  const minLag = Math.max(16, Math.floor(sampleRate / 2200));
  const maxLag = Math.min(Math.floor(N / 2), Math.floor(sampleRate / 52));

  let mean = 0;
  for (let i = 0; i < N; i++) mean += frame[i];
  mean /= N;

  const x = new Float32Array(N);
  for (let i = 0; i < N; i++) x[i] = frame[i] - mean;

  const nsdf = new Float32Array(maxLag + 1);
  for (let tau = 1; tau <= maxLag; tau++) {
    let acf = 0;
    let m = 0;
    const limit = N - tau;
    for (let i = 0; i < limit; i++) {
      const a = x[i];
      const b = x[i + tau];
      acf += a * b;
      m += a * a + b * b;
    }
    nsdf[tau] = m > 1e-9 ? (2 * acf) / m : 0;
  }

  const peaks: Array<{ tau: number; val: number }> = [];
  let passedZeroCrossing = false;
  let inPositive = false;
  let bestTau = -1;
  let bestVal = -1;

  for (let tau = 1; tau <= maxLag; tau++) {
    const v = nsdf[tau];
    if (!passedZeroCrossing) {
      if (v <= 0) passedZeroCrossing = true;
      continue;
    }
    if (tau < minLag) continue;
    if (v > 0) {
      if (!inPositive) {
        inPositive = true;
        bestTau = tau;
        bestVal = v;
      } else if (v > bestVal) {
        bestVal = v;
        bestTau = tau;
      }
    } else if (inPositive) {
      if (bestTau > 0) peaks.push({ tau: bestTau, val: bestVal });
      inPositive = false;
    }
  }
  if (inPositive && bestTau > 0) peaks.push({ tau: bestTau, val: bestVal });

  if (peaks.length === 0) return { freq: 0, midi: 0, clarity: 0 };

  let globalMax = 0;
  for (const p of peaks) if (p.val > globalMax) globalMax = p.val;
  if (globalMax < 0.52) return { freq: 0, midi: 0, clarity: globalMax };

  const threshold = 0.86 * globalMax;
  const chosen = peaks.find((p) => p.val >= threshold) ?? peaks[0];

  let refinedTau = chosen.tau;
  if (chosen.tau > minLag && chosen.tau < maxLag) {
    const y0 = nsdf[chosen.tau - 1];
    const y1 = nsdf[chosen.tau];
    const y2 = nsdf[chosen.tau + 1];
    const denom = 2 * (2 * y1 - y2 - y0);
    if (Math.abs(denom) > 1e-9) {
      refinedTau = chosen.tau + (y2 - y0) / denom;
    }
  }

  const freq = refinedTau > 0 ? sampleRate / refinedTau : 0;
  const midi = freq > 20 ? 69 + 12 * Math.log2(freq / 440) : 0;
  return { freq, midi, clarity: chosen.val };
}
