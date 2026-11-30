import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Accidental,
  Annotation,
  Articulation,
  Beam,
  Curve,
  Dot,
  Formatter,
  Renderer,
  Stave,
  StaveConnector,
  StaveNote,
  StaveTie,
  Voice,
} from 'vexflow';
import {
  DURATION_BEATS,
  pitchToVexKey,
  type Duration,
  type Measure,
  type NoteEvent,
  type Piece,
} from '../data/schema';
import { buildBeatSlices, type BeatSlice, type HandFocus } from '../engine/ScoreFollower';

interface ScoreCanvasProps {
  piece: Piece;
  slices: BeatSlice[];
  activeSliceIndex: number;
  completedSlices: Set<number>;
  handFocus: HandFocus;
  loopRange: [number, number] | null;
  loopAnchor?: number | null;
  showCursor?: boolean;
  theme: 'ivory' | 'night';
  onMeasureClick: (measureNumber: number) => void;
}

function durationToVex(dur: Duration): { base: string; dots: number } {
  switch (dur) {
    case 'w':
      return { base: 'w', dots: 0 };
    case 'h.':
      return { base: 'h', dots: 1 };
    case 'h':
      return { base: 'h', dots: 0 };
    case 'q.':
      return { base: 'q', dots: 1 };
    case 'q':
      return { base: 'q', dots: 0 };
    case '8':
      return { base: '8', dots: 0 };
    case '16':
      return { base: '16', dots: 0 };
  }
}

const KEY_SIG_ACCIDENTALS: Record<string, Record<string, '#' | 'b'>> = {
  C: {},
  G: { F: '#' },
  D: { F: '#', C: '#' },
  A: { F: '#', C: '#', G: '#' },
  F: { B: 'b' },
  Bb: { B: 'b', E: 'b' },
  Eb: { B: 'b', E: 'b', A: 'b' },
};

const CIRCLED_FINGERS: Record<number, string> = {
  1: '①',
  2: '②',
  3: '③',
  4: '④',
  5: '⑤',
};

function createVexNotes(
  events: NoteEvent[],
  clef: 'treble' | 'bass',
  dimmed: boolean,
  inkColor: string,
  dimColor: string,
  keySignature: string
): StaveNote[] {
  const color = dimmed ? dimColor : inkColor;
  const keyAcc = KEY_SIG_ACCIDENTALS[keySignature] ?? {};
  // Track active accidental per pitch letter+octave within the measure
  const barAccState = new Map<string, '#' | 'b' | ''>();

  return events.map((ev) => {
    const { base, dots } = durationToVex(ev.duration);
    const isRest = ev.keys.length === 0;
    const keys = isRest
      ? [clef === 'treble' ? 'b/4' : 'd/3']
      : ev.keys.map((k) => pitchToVexKey(k));

    const note = new StaveNote({
      clef,
      keys,
      duration: isRest ? `${base}r` : base,
      auto_stem: !isRest,
    });

    note.setStyle({ fillStyle: color, strokeStyle: color });

    if (dots > 0) {
      for (let d = 0; d < dots; d++) {
        Dot.buildAndAttach([note], { all: true });
      }
    }

    if (!isRest) {
      ev.keys.forEach((k, idx) => {
        const m = /^([A-Ga-g])([#b]?)(-?\d)$/.exec(k.trim());
        if (!m) return;
        const letter = m[1].toUpperCase();
        const desired = (m[2] || '') as '#' | 'b' | '';
        const octave = m[3];
        const pitchSlot = `${letter}${octave}`;
        const active = barAccState.has(pitchSlot)
          ? barAccState.get(pitchSlot)!
          : (keyAcc[letter] ?? '');

        if (desired !== active) {
          note.addModifier(new Accidental(desired === '' ? 'n' : desired), idx);
          barAccState.set(pitchSlot, desired);
        }
      });

      if (ev.fingerings && ev.fingerings.length > 0) {
        const fingerText = ev.shiftFinger
          ? ev.fingerings.map((f) => CIRCLED_FINGERS[f] ?? String(f)).join(' ')
          : ev.fingerings.join(' ');
        const ann = new Annotation(fingerText)
          .setFont('Plus Jakarta Sans', ev.shiftFinger ? 13 : 11, '600')
          .setVerticalJustification(
            clef === 'treble' ? Annotation.VerticalJustify.TOP : Annotation.VerticalJustify.BOTTOM
          );
        note.addModifier(ann, 0);
      }

      const arts = [
        ...(ev.articulation ? [ev.articulation] : []),
        ...(ev.articulations ?? []),
      ];
      for (const art of arts) {
        if (art === 'staccato') {
          note.addModifier(new Articulation('a.').setPosition(clef === 'treble' ? 3 : 4), 0);
        } else if (art === 'accent') {
          note.addModifier(new Articulation('a>').setPosition(clef === 'treble' ? 3 : 4), 0);
        } else if (art === 'tenuto') {
          note.addModifier(new Articulation('a-').setPosition(clef === 'treble' ? 3 : 4), 0);
        } else if (art === 'fermata') {
          note.addModifier(
            new Articulation(clef === 'treble' ? 'a@a' : 'a@u').setPosition(clef === 'treble' ? 3 : 4),
            0
          );
        }
      }

      if (ev.dynamic) {
        const dynAnn = new Annotation(ev.dynamic)
          .setFont('Cormorant Garamond', 15, 'italic bold')
          .setVerticalJustification(
            clef === 'treble' ? Annotation.VerticalJustify.BOTTOM : Annotation.VerticalJustify.TOP
          );
        note.addModifier(dynAnn, 0);
      }

      if (ev.lyric) {
        const lyricAnn = new Annotation(ev.lyric)
          .setFont('Cormorant Garamond', 12.5, 'normal')
          .setVerticalJustification(
            clef === 'treble' ? Annotation.VerticalJustify.BOTTOM : Annotation.VerticalJustify.TOP
          );
        note.addModifier(lyricAnn, 0);
      }

      if (ev.lyric2) {
        const lyric2Ann = new Annotation(ev.lyric2)
          .setFont('Cormorant Garamond', 11.5, 'italic')
          .setVerticalJustification(
            clef === 'treble' ? Annotation.VerticalJustify.BOTTOM : Annotation.VerticalJustify.TOP
          );
        note.addModifier(lyric2Ann, 0);
      }
    }

    return note;
  });
}

/**
 * Draws both intra-measure AND cross-measure ties and slurs across an entire system.
 */
function attachSystemTiesAndSlurs(
  ctx: ReturnType<Renderer['getContext']>,
  entries: Array<{ ev: NoteEvent; note: StaveNote }>,
  clef: 'treble' | 'bass'
) {
  let slurStartNote: StaveNote | null = null;

  for (let i = 0; i < entries.length; i++) {
    const { ev, note } = entries[i];

    // Ties (including chords & cross-measure ties within the system)
    if (ev.tieStart && ev.keys.length > 0) {
      let nextMatch: { ev: NoteEvent; note: StaveNote } | null = null;
      for (let j = i + 1; j < entries.length; j++) {
        if (entries[j].ev.keys.length > 0) {
          if (entries[j].ev.tieEnd) nextMatch = entries[j];
          break;
        }
      }
      if (nextMatch) {
        // Pair exact matching pitch indices so single-to-chord or differing-size chord ties never throw
        const firstIndices: number[] = [];
        const lastIndices: number[] = [];
        ev.keys.forEach((k, fi) => {
          const li = nextMatch!.ev.keys.indexOf(k);
          if (li !== -1) {
            firstIndices.push(fi);
            lastIndices.push(li);
          }
        });
        // Fallback if enharmonic spelling differs but lengths match
        if (firstIndices.length === 0 && ev.keys.length === nextMatch.ev.keys.length) {
          ev.keys.forEach((_, idx) => {
            firstIndices.push(idx);
            lastIndices.push(idx);
          });
        }
        if (firstIndices.length > 0) {
          const tie = new StaveTie({
            first_note: note,
            last_note: nextMatch.note,
            first_indices: firstIndices,
            last_indices: lastIndices,
          });
          tie.setContext(ctx).draw();
        }
      } else {
        // Cross-system tie stub at end of line (must pass matching last_indices length for chords in VexFlow 4)
        const indices = ev.keys.map((_, idx) => idx);
        const tie = new StaveTie({
          first_note: note,
          last_note: null,
          first_indices: indices,
          last_indices: indices,
        });
        tie.setContext(ctx).draw();
      }
    }

    // Slurs spanning 1 or more measures in the system
    if (ev.slurStart && ev.keys.length > 0) {
      slurStartNote = note;
    }
    if (ev.slurEnd && ev.keys.length > 0 && slurStartNote && slurStartNote !== note) {
      const curve = new Curve(slurStartNote, note, {
        cps: [
          { x: 0, y: clef === 'treble' ? 14 : -14 },
          { x: 0, y: clef === 'treble' ? 14 : -14 },
        ],
        invert: clef === 'bass',
      });
      curve.setContext(ctx).draw();
      slurStartNote = null;
    }
  }
}

interface SystemBlockProps {
  measures: Measure[];
  piece: Piece;
  width: number;
  isFirstSystem: boolean;
  handFocus: HandFocus;
  loopStart: number | null;
  loopEnd: number | null;
  loopAnchor: number | null;
  activeMeasureNumber: number | null;
  activeRhEventIndex: number | null;
  activeLhEventIndex: number | null;
  completedSig: string;
  theme: 'ivory' | 'night';
  onMeasureClick: (measureNumber: number) => void;
}

const VexSystemBlock: React.FC<SystemBlockProps> = React.memo(
  ({
    measures,
    piece,
    width,
    isFirstSystem,
    handFocus,
    loopStart,
    loopEnd,
    loopAnchor,
    activeMeasureNumber,
    activeRhEventIndex,
    activeLhEventIndex,
    completedSig,
    theme,
    onMeasureClick,
  }) => {
    const hostRef = useRef<HTMLDivElement | null>(null);
    const hasLyrics2 = measures.some((m) => m.rh.some((e) => Boolean(e.lyric2)));
    const hasPedal = measures.some((m) => Boolean(m.pedal));
    const systemHeight = hasLyrics2 ? 304 : hasPedal ? 284 : 268;

    useEffect(() => {
      const host = hostRef.current;
      if (!host || width < 220) return;

      host.innerHTML = '';

      const completedSet = new Set(completedSig ? completedSig.split(',') : []);

      const isNight = theme === 'night';
      const inkColor = isNight ? '#e7e0d2' : '#1b1917';
      const dimColor = isNight ? 'rgba(231,224,210,0.34)' : 'rgba(27,25,23,0.34)';
      const staffColor = isNight ? 'rgba(231,224,210,0.52)' : 'rgba(27,25,23,0.62)';
      const sageColor = isNight ? '#6ab08c' : '#2f6b4f';

      const renderer = new Renderer(host, Renderer.Backends.SVG);
      renderer.resize(width, systemHeight);
      const ctx = renderer.getContext();
      ctx.setFillStyle(inkColor);
      ctx.setStrokeStyle(staffColor);

      const padX = 12;
      const usableW = Math.max(200, width - 28);
      const firstBarExtra = isFirstSystem ? 54 : 34;
      const baseBarW = (usableW - firstBarExtra) / measures.length;

      const trebleY = 38;
      const bassY = hasLyrics2 ? 168 : 138;

      const svgEl = host.querySelector('svg');
      const measureRects: Array<{ num: number; x: number; w: number }> = [];
      const systemRhEntries: Array<{ ev: NoteEvent; note: StaveNote }> = [];
      const systemLhEntries: Array<{ ev: NoteEvent; note: StaveNote }> = [];

      let xCursor = padX;

      measures.forEach((m, idx) => {
        const mWidth = idx === 0 ? baseBarW + firstBarExtra : baseBarW;
        measureRects.push({ num: m.number, x: xCursor, w: mWidth });

        const trebleStave = new Stave(xCursor, trebleY, mWidth);
        const bassStave = new Stave(xCursor, bassY, mWidth);

        trebleStave.setStyle({ fillStyle: staffColor, strokeStyle: staffColor });
        bassStave.setStyle({ fillStyle: staffColor, strokeStyle: staffColor });

        if (idx === 0) {
          trebleStave.addClef('treble');
          bassStave.addClef('bass');
          if (piece.keySignature !== 'C') {
            trebleStave.addKeySignature(piece.keySignature);
            bassStave.addKeySignature(piece.keySignature);
          }
          if (isFirstSystem) {
            const ts = `${piece.timeSignature[0]}/${piece.timeSignature[1]}`;
            trebleStave.addTimeSignature(ts);
            bassStave.addTimeSignature(ts);
          }
        }

        if (m.repeatStart) {
          trebleStave.setBegBarType(4);
          bassStave.setBegBarType(4);
        }

        if (m.number === piece.measures.length) {
          trebleStave.setEndBarType(m.repeatEnd ? 5 : 3);
          bassStave.setEndBarType(m.repeatEnd ? 5 : 3);
        } else if (m.repeatEnd) {
          trebleStave.setEndBarType(5);
          bassStave.setEndBarType(5);
        }

        trebleStave.setContext(ctx).draw();
        bassStave.setContext(ctx).draw();

        if (idx === 0) {
          const brace = new StaveConnector(trebleStave, bassStave).setType(
            StaveConnector.type.BRACE
          );
          const lineLeft = new StaveConnector(trebleStave, bassStave).setType(
            StaveConnector.type.SINGLE_LEFT
          );
          brace.setContext(ctx).draw();
          lineLeft.setContext(ctx).draw();
        }
        if (idx === measures.length - 1) {
          const lineRight = new StaveConnector(trebleStave, bassStave).setType(
            StaveConnector.type.SINGLE_RIGHT
          );
          lineRight.setContext(ctx).draw();
        }

        if (idx === 0 && m.number > 1) {
          ctx.save();
          ctx.setFont('JetBrains Mono', 10, 'normal');
          ctx.setFillStyle(dimColor);
          ctx.fillText(String(m.number), xCursor + 2, trebleY + 10);
          ctx.restore();
        }

        // Measure-level performance cues, 1st/2nd ending brackets, Fine / D.C. al Fine
        if (m.cue) {
          ctx.save();
          ctx.setFont('Cormorant Garamond', 12, 'italic');
          ctx.setFillStyle(inkColor);
          ctx.fillText(m.cue, xCursor + (idx === 0 ? 44 : 10), trebleY + 10);
          ctx.restore();
        }

        if (m.ending) {
          ctx.save();
          ctx.setStrokeStyle(inkColor);
          ctx.setFillStyle(inkColor);
          ctx.setLineWidth(1.1);
          const bx1 = xCursor + (idx === 0 ? 38 : 4);
          const bx2 = xCursor + mWidth - 4;
          const by = trebleY - 8;
          ctx.beginPath();
          ctx.moveTo(bx1, by + 10);
          ctx.lineTo(bx1, by);
          ctx.lineTo(bx2, by);
          if (m.ending === 1) {
            ctx.lineTo(bx2, by + 10);
          }
          ctx.stroke();
          ctx.setFont('Plus Jakarta Sans', 10, '600');
          ctx.fillText(`${m.ending}.`, bx1 + 5, by + 11);
          ctx.restore();
        }

        if (m.fine || m.dcAlFine) {
          ctx.save();
          ctx.setFont('Cormorant Garamond', 12.5, 'italic bold');
          ctx.setFillStyle(inkColor);
          const label = m.fine ? 'Fine' : 'D.C. al Fine';
          ctx.fillText(label, xCursor + mWidth - (m.fine ? 30 : 64), trebleY - 2);
          ctx.restore();
        }

        // Damper pedal markings beneath bass staff
        if (m.pedal) {
          const pedY = bassY + 108;
          const startX = xCursor + (idx === 0 ? 44 : 10);
          const endX = xCursor + mWidth;
          ctx.save();
          ctx.setStrokeStyle(inkColor);
          ctx.setFillStyle(inkColor);
          ctx.setLineWidth(1.15);

          if (m.pedal === 'down') {
            ctx.setFont('Cormorant Garamond', 13, 'italic bold');
            ctx.fillText('Ped.', startX, pedY + 4);
            ctx.beginPath();
            ctx.moveTo(startX + 28, pedY + 2);
            ctx.lineTo(endX, pedY + 2);
            ctx.stroke();
          } else if (m.pedal === 'hold') {
            ctx.beginPath();
            ctx.moveTo(idx === 0 ? startX : xCursor, pedY + 2);
            ctx.lineTo(endX, pedY + 2);
            ctx.stroke();
          } else if (m.pedal === 'lift') {
            if (idx > 0) {
              ctx.beginPath();
              ctx.moveTo(xCursor, pedY + 2);
              ctx.lineTo(startX, pedY + 2);
              ctx.lineTo(startX, pedY - 6);
              ctx.stroke();
            }
            ctx.setFont('Cormorant Garamond', 14, 'bold');
            ctx.fillText('*', startX + 3, pedY + 5);
          } else if (m.pedal === 'lift-end') {
            ctx.beginPath();
            ctx.moveTo(idx === 0 ? startX : xCursor, pedY + 2);
            ctx.lineTo(endX - 10, pedY + 2);
            ctx.lineTo(endX - 10, pedY - 6);
            ctx.stroke();
            ctx.setFont('Cormorant Garamond', 14, 'bold');
            ctx.fillText('*', endX - 6, pedY + 5);
          }
          ctx.restore();
        }

        const rhNotes = createVexNotes(
          m.rh,
          'treble',
          handFocus === 'lh',
          inkColor,
          dimColor,
          piece.keySignature
        );
        const lhNotes = createVexNotes(
          m.lh,
          'bass',
          handFocus === 'rh',
          inkColor,
          dimColor,
          piece.keySignature
        );

        rhNotes.forEach((vn, evIdx) => {
          const key = `${m.number}:rh:${evIdx}`;
          if (activeMeasureNumber === m.number && activeRhEventIndex === evIdx) {
            vn.setStyle({ fillStyle: sageColor, strokeStyle: sageColor });
          } else if (completedSet.has(key)) {
            vn.setStyle({ fillStyle: dimColor, strokeStyle: dimColor });
          }
          systemRhEntries.push({ ev: m.rh[evIdx], note: vn });
        });

        lhNotes.forEach((vn, evIdx) => {
          const key = `${m.number}:lh:${evIdx}`;
          if (activeMeasureNumber === m.number && activeLhEventIndex === evIdx) {
            vn.setStyle({ fillStyle: sageColor, strokeStyle: sageColor });
          } else if (completedSet.has(key)) {
            vn.setStyle({ fillStyle: dimColor, strokeStyle: dimColor });
          }
          systemLhEntries.push({ ev: m.lh[evIdx], note: vn });
        });

        const rhBeats = m.rh.reduce((s, e) => s + DURATION_BEATS[e.duration], 0);
        const lhBeats = m.lh.reduce((s, e) => s + DURATION_BEATS[e.duration], 0);

        const rhVoice = new Voice({ num_beats: rhBeats, beat_value: 4 }).setStrict(false);
        const lhVoice = new Voice({ num_beats: lhBeats, beat_value: 4 }).setStrict(false);
        rhVoice.addTickables(rhNotes);
        lhVoice.addTickables(lhNotes);

        const rhBeams = Beam.generateBeams(rhNotes);
        const lhBeams = Beam.generateBeams(lhNotes);

        const noteStartX = Math.max(trebleStave.getNoteStartX(), bassStave.getNoteStartX());
        trebleStave.setNoteStartX(noteStartX);
        bassStave.setNoteStartX(noteStartX);

        const formatW = Math.max(60, mWidth - (noteStartX - xCursor) - 18);
        new Formatter()
          .joinVoices([rhVoice])
          .joinVoices([lhVoice])
          .format([rhVoice, lhVoice], formatW);

        rhVoice.draw(ctx, trebleStave);
        lhVoice.draw(ctx, bassStave);
        rhBeams.forEach((b) => b.setContext(ctx).draw());
        lhBeams.forEach((b) => b.setContext(ctx).draw());

        if (svgEl && activeMeasureNumber === m.number) {
          const drawHalo = (vn: StaveNote | undefined) => {
            if (!vn) return;
            const bb = vn.getBoundingBox();
            if (!bb) return;
            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
            circle.setAttribute('cx', String(bb.getX() + bb.getW() / 2));
            circle.setAttribute('cy', String(bb.getY() + bb.getH() / 2));
            circle.setAttribute('rx', String(Math.max(15, bb.getW() * 0.72)));
            circle.setAttribute('ry', String(Math.max(15, Math.min(26, bb.getH() * 0.55))));
            circle.setAttribute('class', 'active-note-halo');
            svgEl.insertBefore(circle, svgEl.firstChild);
          };
          if (activeRhEventIndex !== null) drawHalo(rhNotes[activeRhEventIndex]);
          if (activeLhEventIndex !== null) drawHalo(lhNotes[activeLhEventIndex]);
        }

        xCursor += mWidth;
      });

      // Draw system-wide ties & slurs across barlines
      attachSystemTiesAndSlurs(ctx, systemRhEntries, 'treble');
      attachSystemTiesAndSlurs(ctx, systemLhEntries, 'bass');

      if (svgEl) {
        const firstNotationChild = svgEl.firstChild;
        measureRects.forEach(({ num, x, w }) => {
          const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
          const inLoop =
            (loopStart !== null && loopEnd !== null && num >= loopStart && num <= loopEnd) ||
            loopAnchor === num;
          rect.setAttribute('data-measure', String(num));
          rect.setAttribute('x', String(x));
          rect.setAttribute('y', '16');
          rect.setAttribute('width', String(w));
          rect.setAttribute('height', String(systemHeight - 28));
          rect.setAttribute('rx', '6');
          rect.setAttribute('fill', 'transparent');
          if (!inLoop) rect.setAttribute('stroke', 'none');
          rect.setAttribute(
            'class',
            inLoop ? 'score-measure-hit-zone in-loop' : 'score-measure-hit-zone'
          );
          rect.addEventListener('click', (e) => {
            e.stopPropagation();
            onMeasureClick(num);
          });
          svgEl.insertBefore(rect, firstNotationChild);
        });
      }
    }, [
      measures,
      piece,
      width,
      isFirstSystem,
      handFocus,
      loopStart,
      loopEnd,
      loopAnchor,
      activeMeasureNumber,
      activeRhEventIndex,
      activeLhEventIndex,
      completedSig,
      theme,
      onMeasureClick,
    ]);

    return <div ref={hostRef} className="score-system-card" />;
  }
);

VexSystemBlock.displayName = 'VexSystemBlock';

export const ScoreCanvas: React.FC<ScoreCanvasProps> = ({
  piece,
  slices,
  activeSliceIndex,
  completedSlices,
  handFocus,
  loopRange,
  loopAnchor = null,
  showCursor = true,
  theme,
  onMeasureClick,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const systemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [width, setWidth] = useState(720);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      const cs = getComputedStyle(el);
      const padX = parseFloat(cs.paddingLeft || '0') + parseFloat(cs.paddingRight || '0');
      const nextW = Math.floor(el.clientWidth - padX);
      if (nextW > 180) setWidth(nextW);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const activeSlice = showCursor ? (slices[activeSliceIndex] ?? null) : null;
  const measuresPerSystem = width >= 660 ? 4 : width >= 460 ? 3 : 2;

  const systems = useMemo(() => {
    const groups: Measure[][] = [];
    for (let i = 0; i < piece.measures.length; i += measuresPerSystem) {
      groups.push(piece.measures.slice(i, i + measuresPerSystem));
    }
    return groups;
  }, [piece.measures, measuresPerSystem]);

  // Compute compact per-system completed signatures so non-active systems never re-engrave
  const completedBySystem = useMemo(() => {
    const perSys = systems.map(() => [] as string[]);
    if (!showCursor) return perSys.map(() => '');
    const measureToSys = new Map<number, number>();
    systems.forEach((sys, sIdx) => {
      sys.forEach((m) => measureToSys.set(m.number, sIdx));
    });

    const activePass = activeSlice?.pass ?? 1;
    completedSlices.forEach((sliceIdx) => {
      const sl = slices[sliceIdx];
      if (!sl) return;
      // During pass 2 of a repeated section, only dim notes completed on pass 2
      if (activePass === 2 && sl.pass === 1) return;
      const sysIdx = measureToSys.get(sl.measureNumber);
      if (sysIdx === undefined) return;
      if (sl.rhEventIndex !== null) perSys[sysIdx].push(`${sl.measureNumber}:rh:${sl.rhEventIndex}`);
      if (sl.lhEventIndex !== null) perSys[sysIdx].push(`${sl.measureNumber}:lh:${sl.lhEventIndex}`);
    });
    return perSys.map((arr) => arr.join(','));
  }, [completedSlices, slices, systems, showCursor, activeSlice?.pass]);

  const activeSystemIdx = useMemo(() => {
    if (!activeSlice) return 0;
    return systems.findIndex((sys) =>
      sys.some((m) => m.number === activeSlice.measureNumber)
    );
  }, [activeSlice, systems]);

  useEffect(() => {
    const el = systemRefs.current[activeSystemIdx];
    if (el && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [activeSystemIdx]);

  const allPrestaffSlices = useMemo(
    () => (piece.kind === 'pre-staff' ? buildBeatSlices(piece, 'both', null) : []),
    [piece]
  );

  const practiceSliceByPos = useMemo(() => {
    const map = new Map<string, BeatSlice>();
    if (piece.kind !== 'pre-staff') return map;
    for (const s of slices) {
      map.set(`${s.measureNumber}:${s.beatInMeasure}`, s);
    }
    return map;
  }, [piece.kind, slices]);

  if (piece.kind === 'pre-staff') {
    const durLabel = (d: Duration) =>
      d === 'w'
        ? '4 beats'
        : d === 'h.'
          ? '3 beats'
          : d === 'h'
            ? '2 beats'
            : d === 'q.'
              ? '1½'
              : d === '8'
                ? '½'
                : '1';

    return (
      <div ref={containerRef} className="practice-score-viewport">
        <div className="prestaff-container">
          {systems.map((sys, sysIdx) => (
            <div
              key={sysIdx}
              ref={(node) => {
                systemRefs.current[sysIdx] = node;
              }}
              className="prestaff-system"
            >
              {sys.map((m) => {
                const inLoop =
                  (loopRange !== null &&
                    m.number >= loopRange[0] &&
                    m.number <= loopRange[1]) ||
                  loopAnchor === m.number;
                const outsideLoop = loopRange !== null && !inLoop;
                const measureDisplaySlices = allPrestaffSlices.filter(
                  (s) => s.measureNumber === m.number
                );
                const hasRhInBar = measureDisplaySlices.some((s) => s.rhKeys.length > 0);
                const hasLhInBar = measureDisplaySlices.some((s) => s.lhKeys.length > 0);
                const barHandTag =
                  hasRhInBar && hasLhInBar
                    ? 'L+R'
                    : hasRhInBar
                      ? 'R.H.'
                      : hasLhInBar
                        ? 'L.H.'
                        : '';

                return (
                  <div
                    key={m.number}
                    data-measure={m.number}
                    className={`prestaff-measure ${inLoop ? 'in-loop' : ''} ${
                      outsideLoop ? 'outside-loop' : ''
                    }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onMeasureClick(m.number);
                    }}
                  >
                    <div className="prestaff-measure-num">
                      <span>m. {m.number}</span>
                      {barHandTag && <span className="prestaff-hand-tag">{barHandTag}</span>}
                    </div>
                    <div className="prestaff-beats">
                      {measureDisplaySlices.map((disp) => {
                        const practiceSlice = practiceSliceByPos.get(
                          `${disp.measureNumber}:${disp.beatInMeasure}`
                        );
                        const isActive =
                          practiceSlice !== undefined && activeSlice?.index === practiceSlice.index;
                        const isHit =
                          showCursor &&
                          practiceSlice !== undefined &&
                          completedSlices.has(practiceSlice.index);
                        const isDimmedHand = !outsideLoop && practiceSlice === undefined;
                        const isLhOnly = disp.rhKeys.length === 0 && disp.lhKeys.length > 0;

                        const rhF = disp.rhFingerings.join('+');
                        const lhF = disp.lhFingerings.join('+');
                        const fingers =
                          rhF && lhF ? `${lhF}/${rhF}` : rhF || lhF || '•';

                        const ev =
                          disp.rhEventIndex !== null
                            ? m.rh[disp.rhEventIndex]
                            : disp.lhEventIndex !== null
                              ? m.lh[disp.lhEventIndex]
                              : null;

                        return (
                          <div
                            key={disp.index}
                            className={`prestaff-note ${isLhOnly ? 'hand-lh' : 'hand-rh'} ${
                              isActive ? 'active' : ''
                            } ${isHit ? 'hit' : ''} ${isDimmedHand ? 'dimmed-hand' : ''}`}
                          >
                            <span className="prestaff-finger">{fingers}</span>
                            <span className="prestaff-key-label">
                              {disp.expectedKeys.map((k) => k.replace(/\d+$/, '')).join('+')}
                            </span>
                            {ev?.lyric && <span className="prestaff-lyric">{ev.lyric}</span>}
                            {ev && <span className="prestaff-dur">{durLabel(ev.duration)}</span>}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="practice-score-viewport">
      {systems.map((sys, sysIdx) => {
        const isSysActive =
          activeSlice !== null && sys.some((m) => m.number === activeSlice.measureNumber);
        return (
          <div
            key={`${piece.id}-${sysIdx}-${measuresPerSystem}`}
            ref={(node) => {
              systemRefs.current[sysIdx] = node;
            }}
          >
            <VexSystemBlock
              measures={sys}
              piece={piece}
              width={width}
              isFirstSystem={sysIdx === 0}
              handFocus={handFocus}
              loopStart={loopRange ? loopRange[0] : null}
              loopEnd={loopRange ? loopRange[1] : null}
              loopAnchor={loopAnchor}
              activeMeasureNumber={isSysActive ? activeSlice!.measureNumber : null}
              activeRhEventIndex={isSysActive ? activeSlice!.rhEventIndex : null}
              activeLhEventIndex={isSysActive ? activeSlice!.lhEventIndex : null}
              completedSig={completedBySystem[sysIdx]}
              theme={theme}
              onMeasureClick={onMeasureClick}
            />
          </div>
        );
      })}
    </div>
  );
};
