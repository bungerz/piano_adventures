/**
 * Cadence — Real-Time Piano Pitch & Onset AudioWorkletProcessor
 * Runs off the main UI thread for smooth 120Hz Z Fold8 Ultra rendering.
 *
 * Algorithms:
 *  1. McLeod Pitch Method (MPM) via Normalized Square Difference Function (NSDF)
 *     for clean monophonic piano pitch tracking (A1..C7) with low octave error.
 *  2. Short-time RMS / Energy-Ratio percussive onset detection with refractory
 *     debounce (~65ms) so repeated identical notes trigger separate events.
 *  3. Lightweight downsampled PCM frame forwarding when polyphonic chord
 *     verification is needed on the main audio controller.
 */

class CadencePitchProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.bufferSize = 2048;
    this.hopSize = 512;
    this.ring = new Float32Array(this.bufferSize);
    this.writeIndex = 0;
    this.samplesSinceHop = 0;

    // Adaptive noise gate & onset tracking
    this.noiseFloor = 0.008;
    this.prevRms = 0;
    this.lastOnsetTime = -1;
    this.refractorySec = 0.065;
    this.calibrating = false;
    this.calibMaxRms = 0;
    this.calibFrames = 0;

    this.port.onmessage = (event) => {
      const msg = event.data;
      if (!msg) return;
      if (msg.type === 'setNoiseFloor' && typeof msg.value === 'number') {
        this.noiseFloor = Math.max(0.002, Math.min(0.15, msg.value));
      } else if (msg.type === 'calibrate') {
        this.calibrating = true;
        this.calibMaxRms = 0;
        this.calibFrames = 0;
      }
    };
  }

  /**
   * McLeod Pitch Method (MPM) on a 2048-sample frame.
   * Covers ~52 Hz (G#1) up to ~2200 Hz (C#7).
   */
  detectPitchMPM(frame, sr) {
    const N = frame.length;
    const minLag = Math.max(16, Math.floor(sr / 2200));
    const maxLag = Math.min(Math.floor(N / 2), Math.floor(sr / 52));

    // Remove DC offset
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

    // Wait for NSDF to leave the lag-0 main lobe (cross <= 0) before collecting key maxima
    const peaks = [];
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
    if (inPositive && bestTau > 0) {
      peaks.push({ tau: bestTau, val: bestVal });
    }

    if (peaks.length === 0) return { freq: 0, clarity: 0 };

    let globalMax = 0;
    for (let i = 0; i < peaks.length; i++) {
      if (peaks[i].val > globalMax) globalMax = peaks[i].val;
    }

    if (globalMax < 0.52) return { freq: 0, clarity: globalMax };

    // Choose the FIRST peak above threshold (prevents subharmonic octave drops)
    const threshold = 0.86 * globalMax;
    let chosen = peaks[0];
    for (let i = 0; i < peaks.length; i++) {
      if (peaks[i].val >= threshold) {
        chosen = peaks[i];
        break;
      }
    }

    // Parabolic interpolation around chosen.tau
    const t = chosen.tau;
    let refinedTau = t;
    if (t > minLag && t < maxLag) {
      const y0 = nsdf[t - 1];
      const y1 = nsdf[t];
      const y2 = nsdf[t + 1];
      const denom = 2 * (2 * y1 - y2 - y0);
      if (Math.abs(denom) > 1e-9) {
        refinedTau = t + (y2 - y0) / denom;
      }
    }

    return {
      freq: refinedTau > 0 ? sr / refinedTau : 0,
      clarity: chosen.val,
    };
  }

  process(inputs) {
    const input = inputs[0];
    if (!input || !input[0]) return true;
    const channel = input[0];

    for (let i = 0; i < channel.length; i++) {
      this.ring[this.writeIndex] = channel[i];
      this.writeIndex = (this.writeIndex + 1) % this.bufferSize;
    }

    this.samplesSinceHop += channel.length;
    if (this.samplesSinceHop < this.hopSize) return true;
    this.samplesSinceHop = 0;

    // Linearize ring buffer
    const frame = new Float32Array(this.bufferSize);
    let sumSq = 0;
    for (let i = 0; i < this.bufferSize; i++) {
      const v = this.ring[(this.writeIndex + i) % this.bufferSize];
      frame[i] = v;
      sumSq += v * v;
    }
    const rms = Math.sqrt(sumSq / this.bufferSize);

    // Room calibration mode (~1 second = ~85 hops)
    if (this.calibrating) {
      this.calibFrames++;
      if (rms > this.calibMaxRms) this.calibMaxRms = rms;
      if (this.calibFrames >= 75) {
        this.calibrating = false;
        this.noiseFloor = Math.max(0.005, Math.min(0.08, this.calibMaxRms * 2.2 + 0.004));
        this.port.postMessage({
          type: 'calibrated',
          noiseFloor: this.noiseFloor,
        });
      }
      return true;
    }

    // Percussive onset detection: sharp RMS rise above noise floor
    const now = currentTime;
    const energyRatio = this.prevRms > 1e-6 ? rms / this.prevRms : 10;
    const isRise =
      rms > this.noiseFloor * 1.4 &&
      ((rms - this.prevRms > this.noiseFloor * 0.9 && energyRatio > 1.48) ||
        (this.prevRms < this.noiseFloor && rms > this.noiseFloor * 1.8));

    let onset = false;
    if (isRise && now - this.lastOnsetTime > this.refractorySec) {
      onset = true;
      this.lastOnsetTime = now;
    }
    this.prevRms = this.prevRms * 0.65 + rms * 0.35;

    if (rms < this.noiseFloor) {
      this.port.postMessage({
        type: 'frame',
        rms,
        onset: false,
        freq: 0,
        midi: 0,
        clarity: 0,
        time: now,
      });
      return true;
    }

    const { freq, clarity } = this.detectPitchMPM(frame, sampleRate);
    const midi = freq > 20 ? 69 + 12 * Math.log2(freq / 440) : 0;

    // Transfer raw frame copy for polyphonic Goertzel chord verification when active
    this.port.postMessage({
      type: 'frame',
      rms,
      onset,
      freq,
      midi,
      clarity,
      time: now,
      samples: frame,
    });

    return true;
  }
}

registerProcessor('cadence-pitch-processor', CadencePitchProcessor);
