import React from 'react';
import { midiToPitch, pitchToMidi, type Piece } from '../data/schema';
import type { BeatSlice } from '../engine/ScoreFollower';
import { Volume2, X } from 'lucide-react';

interface KeyboardHintProps {
  piece: Piece;
  activeSlice: BeatSlice | null;
  detectedMidi: number;
  onPlayReference: (midis: number[]) => void;
  onDismiss: () => void;
}

const WHITE_OFFSETS = new Set([0, 2, 4, 5, 7, 9, 11]);

/**
 * Quiet, on-demand 2-octave piano ribbon (C3..B5) — hidden by default during play,
 * shown only if tapped or when pausing >3s on a tricky note.
 */
export const KeyboardHint: React.FC<KeyboardHintProps> = ({
  piece,
  activeSlice,
  detectedMidi,
  onPlayReference,
  onDismiss,
}) => {
  // Dynamically shift the ~2.3-octave window (snapped to C octaves) so target notes are never off-screen
  let startMidi = 48; // C3..E5 default
  if (activeSlice && activeSlice.expectedMidis.length > 0) {
    const minNote = Math.min(...activeSlice.expectedMidis);
    const maxNote = Math.max(...activeSlice.expectedMidis);
    if (maxNote > 76) {
      startMidi = 60; // C4..E6 (covers Shining Stars Coda)
    } else if (minNote < 48) {
      startMidi = 36; // C2..E4 (covers Roman Trumpets F2)
    }
  }
  const endMidi = startMidi + 28; // e.g. C3..E5, C4..E6, C2..E4

  const targetMidis = new Set(activeSlice?.expectedMidis ?? []);
  const fingerByMidi = new Map<number, { finger: number; hand: 'rh' | 'lh' }>();

  if (activeSlice) {
    activeSlice.rhKeys.forEach((k, i) => {
      const m = pitchToMidi(k);
      if (activeSlice.rhFingerings[i]) {
        fingerByMidi.set(m, { finger: activeSlice.rhFingerings[i], hand: 'rh' });
      }
    });
    activeSlice.lhKeys.forEach((k, i) => {
      const m = pitchToMidi(k);
      if (activeSlice.lhFingerings[i]) {
        fingerByMidi.set(m, { finger: activeSlice.lhFingerings[i], hand: 'lh' });
      }
    });
  }

  // Highlight hand anchor keys gently
  const anchorMidis = new Set<number>();
  if (piece.handPosition.lhAnchor) {
    anchorMidis.add(pitchToMidi(piece.handPosition.lhAnchor.key));
  }
  if (piece.handPosition.rhAnchor) {
    anchorMidis.add(pitchToMidi(piece.handPosition.rhAnchor.key));
  }

  const whiteKeys: number[] = [];
  const blackKeys: Array<{ midi: number; afterWhiteIndex: number }> = [];

  for (let m = startMidi; m <= endMidi; m++) {
    const pc = m % 12;
    if (WHITE_OFFSETS.has(pc)) {
      whiteKeys.push(m);
    } else {
      blackKeys.push({ midi: m, afterWhiteIndex: whiteKeys.length - 1 });
    }
  }

  const whiteW = 36;
  const whiteH = 82;
  const blackW = 22;
  const blackH = 50;
  const totalW = whiteKeys.length * whiteW;

  const targetLabels = activeSlice
    ? activeSlice.expectedMidis.map((m) => midiToPitch(m)).join(' + ')
    : piece.handPosition.label;

  return (
    <div className="keyboard-hint-wrap" role="region" aria-label="Piano keyboard hint">
      <div className="keyboard-hint-header">
        <span>
          <strong>{targetLabels}</strong> · {piece.handPosition.label}
        </span>
        <div style={{ display: 'flex', gap: 6 }}>
          {activeSlice && activeSlice.expectedMidis.length > 0 && (
            <button
              type="button"
              className="chip-btn"
              onClick={() => onPlayReference(activeSlice.expectedMidis)}
              title="Hear target note"
            >
              <Volume2 size={13} />
              Hear
            </button>
          )}
          <button
            type="button"
            className="chip-btn"
            onClick={onDismiss}
            aria-label="Hide keyboard hint"
          >
            <X size={13} />
          </button>
        </div>
      </div>

      <svg
        className="keyboard-svg"
        viewBox={`0 0 ${totalW} ${whiteH}`}
        preserveAspectRatio="xMidYMid meet"
      >
        {/* White keys */}
        {whiteKeys.map((m, idx) => {
          const x = idx * whiteW;
          const isTarget = targetMidis.has(m);
          const isDetected = detectedMidi === m;
          const isAnchor = anchorMidis.has(m);
          const isMiddleC = m === 60;
          const fInfo = fingerByMidi.get(m);

          const fill = isTarget
            ? 'var(--accent-sage)'
            : isDetected
              ? 'var(--accent-amber-soft)'
              : isAnchor
                ? 'var(--key-anchor)'
                : 'var(--key-white)';

          return (
            <g
              key={m}
              onClick={() => onPlayReference([m])}
              style={{ cursor: 'pointer' }}
            >
              <rect
                x={x + 0.5}
                y={0.5}
                width={whiteW - 1}
                height={whiteH - 1}
                rx={3}
                fill={fill}
                stroke="var(--key-white-border)"
                strokeWidth={1}
              />
              {(isMiddleC || isTarget) && (
                <text
                  x={x + whiteW / 2}
                  y={whiteH - 8}
                  textAnchor="middle"
                  fontSize={10}
                  fontFamily="var(--font-mono)"
                  fontWeight={isTarget ? 700 : 500}
                  fill={isTarget ? '#ffffff' : 'var(--ink-muted)'}
                >
                  {isTarget && fInfo ? fInfo.finger : midiToPitch(m)}
                </text>
              )}
            </g>
          );
        })}

        {/* Black keys */}
        {blackKeys.map(({ midi, afterWhiteIndex }) => {
          const x = (afterWhiteIndex + 1) * whiteW - blackW / 2;
          const isTarget = targetMidis.has(midi);
          const isDetected = detectedMidi === midi;
          const fInfo = fingerByMidi.get(midi);

          const fill = isTarget
            ? 'var(--accent-sage)'
            : isDetected
              ? 'var(--accent-amber)'
              : 'var(--key-black)';

          return (
            <g
              key={midi}
              onClick={() => onPlayReference([midi])}
              style={{ cursor: 'pointer' }}
            >
              <rect
                x={x}
                y={0}
                width={blackW}
                height={blackH}
                rx={2.5}
                fill={fill}
              />
              {isTarget && (
                <text
                  x={x + blackW / 2}
                  y={blackH - 7}
                  textAnchor="middle"
                  fontSize={10}
                  fontFamily="var(--font-mono)"
                  fontWeight={700}
                  fill="#ffffff"
                >
                  {fInfo ? fInfo.finger : '•'}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};
