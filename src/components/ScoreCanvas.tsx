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
  pitchAccidental,
  pitchToVexKey,
  type Duration,
  type Measure,
  type NoteEvent,
  type Piece,
} from '../data/schema';
import type { BeatSlice, HandFocus } from '../engine/ScoreFollower';

interface ScoreCanvasProps {
  piece: Piece;
  slices: BeatSlice[];
  activeSliceIndex: number;
  completedSlices: Set<number>;
  handFocus: HandFocus;
  loopRange: [number, number] | null;
  theme: 'ivory' | 'night';
  onMeasureClick: (measureNumber: number) => void;
  onNoteClick?: (midis: number[]) => void;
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

function createVexNotes(
  events: NoteEvent[],
  clef: 'treble' | 'bass',
  dimmed: boolean,
  inkColor: string,
  dimColor: string
): StaveNote[] {
  const color = dimmed ? dimColor : inkColor;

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
        const acc = pitchAccidental(k);
        if (acc) {
          note.addModifier(new Accidental(acc), idx);
        }
      });

      // Fingerings
      if (ev.fingerings && ev.fingerings.length > 0) {
        const fingerText = ev.fingerings.join(' ');
        const ann = new Annotation(fingerText)
          .setFont('Plus Jakarta Sans', 11, '600')
          .setVerticalJustification(
            clef === 'treble' ? Annotation.VerticalJustify.TOP : Annotation.VerticalJustify.BOTTOM
          );
        note.addModifier(ann, 0);
      }

      // Articulations
      if (ev.articulation === 'staccato') {
        note.addModifier(new Articulation('a.').setPosition(clef === 'treble' ? 3 : 4), 0);
      } else if (ev.articulation === 'accent') {
        note.addModifier(new Articulation('a>').setPosition(clef === 'treble' ? 3 : 4), 0);
      } else if (ev.articulation === 'tenuto') {
        note.addModifier(new Articulation('a-').setPosition(clef === 'treble' ? 3 : 4), 0);
      }

      // Dynamic mark
      if (ev.dynamic) {
        const dynAnn = new Annotation(ev.dynamic)
          .setFont('Cormorant Garamond', 15, 'italic bold')
          .setVerticalJustification(
            clef === 'treble' ? Annotation.VerticalJustify.BOTTOM : Annotation.VerticalJustify.TOP
          );
        note.addModifier(dynAnn, 0);
      }

      // Lyrics (placed cleanly between staves)
      if (ev.lyric) {
        const lyricAnn = new Annotation(ev.lyric)
          .setFont('Cormorant Garamond', 12.5, 'normal')
          .setVerticalJustification(
            clef === 'treble' ? Annotation.VerticalJustify.BOTTOM : Annotation.VerticalJustify.TOP
          );
        note.addModifier(lyricAnn, 0);
      }
    }

    return note;
  });
}

function attachTiesAndSlurs(
  ctx: ReturnType<Renderer['getContext']>,
  events: NoteEvent[],
  vexNotes: StaveNote[],
  clef: 'treble' | 'bass'
) {
  let slurStartIdx: number | null = null;
  for (let i = 0; i < events.length; i++) {
    const ev = events[i];
    if (ev.tieStart && i + 1 < events.length && events[i + 1].tieEnd) {
      const tie = new StaveTie({
        first_note: vexNotes[i],
        last_note: vexNotes[i + 1],
        first_indices: [0],
        last_indices: [0],
      });
      tie.setContext(ctx).draw();
    }
    if (ev.slurStart) slurStartIdx = i;
    if (ev.slurEnd && slurStartIdx !== null && slurStartIdx < i) {
      const curve = new Curve(vexNotes[slurStartIdx], vexNotes[i], {
        cps: [
          { x: 0, y: clef === 'treble' ? 12 : -12 },
          { x: 0, y: clef === 'treble' ? 12 : -12 },
        ],
        invert: clef === 'bass',
      });
      curve.setContext(ctx).draw();
      slurStartIdx = null;
    }
  }
}

interface SystemBlockProps {
  measures: Measure[];
  piece: Piece;
  width: number;
  isFirstSystem: boolean;
  handFocus: HandFocus;
  loopRange: [number, number] | null;
  activeSlice: BeatSlice | null;
  completedSliceMap: Map<string, boolean>;
  theme: 'ivory' | 'night';
  onMeasureClick: (measureNumber: number) => void;
}

const VexSystemBlock: React.FC<SystemBlockProps> = ({
  measures,
  piece,
  width,
  isFirstSystem,
  handFocus,
  loopRange,
  activeSlice,
  completedSliceMap,
  theme,
  onMeasureClick,
}) => {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const systemHeight = 268;

  useEffect(() => {
    const host = hostRef.current;
    if (!host || width < 220) return;

    host.innerHTML = '';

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

    const trebleY = 34;
    const bassY = 136;

    const svgEl = host.querySelector('svg');
    const measureRects: Array<{ num: number; x: number; w: number }> = [];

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
        const brace = new StaveConnector(trebleStave, bassStave).setType(StaveConnector.type.BRACE);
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

      // Measure number in quiet mono font
      if (idx === 0 && m.number > 1) {
        ctx.save();
        ctx.setFont('JetBrains Mono', 10, 'normal');
        ctx.setFillStyle(dimColor);
        ctx.fillText(String(m.number), xCursor + 2, trebleY + 10);
        ctx.restore();
      }

      const rhNotes = createVexNotes(
        m.rh,
        'treble',
        handFocus === 'lh',
        inkColor,
        dimColor
      );
      const lhNotes = createVexNotes(
        m.lh,
        'bass',
        handFocus === 'rh',
        inkColor,
        dimColor
      );

      // Highlight completed & active notes directly
      rhNotes.forEach((vn, evIdx) => {
        const key = `${m.number}:rh:${evIdx}`;
        if (
          activeSlice &&
          activeSlice.measureNumber === m.number &&
          activeSlice.rhEventIndex === evIdx
        ) {
          vn.setStyle({ fillStyle: sageColor, strokeStyle: sageColor });
        } else if (completedSliceMap.get(key)) {
          vn.setStyle({ fillStyle: dimColor, strokeStyle: dimColor });
        }
      });

      lhNotes.forEach((vn, evIdx) => {
        const key = `${m.number}:lh:${evIdx}`;
        if (
          activeSlice &&
          activeSlice.measureNumber === m.number &&
          activeSlice.lhEventIndex === evIdx
        ) {
          vn.setStyle({ fillStyle: sageColor, strokeStyle: sageColor });
        } else if (completedSliceMap.get(key)) {
          vn.setStyle({ fillStyle: dimColor, strokeStyle: dimColor });
        }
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
      new Formatter().joinVoices([rhVoice]).joinVoices([lhVoice]).format([rhVoice, lhVoice], formatW);

      rhVoice.draw(ctx, trebleStave);
      lhVoice.draw(ctx, bassStave);
      rhBeams.forEach((b) => b.setContext(ctx).draw());
      lhBeams.forEach((b) => b.setContext(ctx).draw());

      attachTiesAndSlurs(ctx, m.rh, rhNotes, 'treble');
      attachTiesAndSlurs(ctx, m.lh, lhNotes, 'bass');

      // Draw gentle halo behind active notehead(s)
      if (svgEl && activeSlice && activeSlice.measureNumber === m.number) {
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
        if (activeSlice.rhEventIndex !== null) drawHalo(rhNotes[activeSlice.rhEventIndex]);
        if (activeSlice.lhEventIndex !== null) drawHalo(lhNotes[activeSlice.lhEventIndex]);
      }

      xCursor += mWidth;
    });

    // Inject interactive measure hit-zones behind notation for 1-tap A-B loop selection
    if (svgEl) {
      measureRects.forEach(({ num, x, w }) => {
        const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        const inLoop =
          loopRange !== null && num >= loopRange[0] && num <= loopRange[1];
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
        svgEl.insertBefore(rect, svgEl.firstChild);
      });
    }
  }, [
    measures,
    piece,
    width,
    isFirstSystem,
    handFocus,
    loopRange,
    activeSlice,
    completedSliceMap,
    theme,
    onMeasureClick,
  ]);

  return <div ref={hostRef} className="score-system-card" />;
};

export const ScoreCanvas: React.FC<ScoreCanvasProps> = ({
  piece,
  slices,
  activeSliceIndex,
  completedSlices,
  handFocus,
  loopRange,
  theme,
  onMeasureClick,
  onNoteClick,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const systemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [width, setWidth] = useState(760);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      const nextW = Math.floor(el.getBoundingClientRect().width);
      if (nextW > 180) setWidth(nextW);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const activeSlice = slices[activeSliceIndex] ?? null;

  // Map completed event coordinates for O(1) styling during render
  const completedSliceMap = useMemo(() => {
    const map = new Map<string, boolean>();
    completedSlices.forEach((sIdx) => {
      const sl = slices[sIdx];
      if (!sl) return;
      if (sl.rhEventIndex !== null) map.set(`${sl.measureNumber}:rh:${sl.rhEventIndex}`, true);
      if (sl.lhEventIndex !== null) map.set(`${sl.measureNumber}:lh:${sl.lhEventIndex}`, true);
    });
    return map;
  }, [completedSlices, slices]);

  // Dynamically choose measures per system for optimal Z Fold8 Ultra legibility
  const measuresPerSystem = width >= 720 ? 4 : width >= 480 ? 3 : 2;

  const systems = useMemo(() => {
    const groups: Measure[][] = [];
    for (let i = 0; i < piece.measures.length; i += measuresPerSystem) {
      groups.push(piece.measures.slice(i, i + measuresPerSystem));
    }
    return groups;
  }, [piece.measures, measuresPerSystem]);

  // Smooth look-ahead auto-scroll to keep the active system centered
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

  // Pre-Staff Unit 1 Visual Renderer (faithful to Adult Book 1 pp. 12–21)
  if (piece.kind === 'pre-staff') {
    const durLabel = (d: Duration) =>
      d === 'w' ? '4 beats' : d === 'h.' ? '3 beats' : d === 'h' ? '2 beats' : d === '8' ? '½' : '1';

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
                  loopRange !== null &&
                  m.number >= loopRange[0] &&
                  m.number <= loopRange[1];
                const measureSlices = slices.filter((s) => s.measureNumber === m.number);
                return (
                  <div
                    key={m.number}
                    className={`prestaff-measure ${inLoop ? 'in-loop' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onMeasureClick(m.number);
                    }}
                  >
                    <div className="prestaff-measure-num">m. {m.number}</div>
                    <div className="prestaff-beats">
                      {measureSlices.map((sl) => {
                        const isActive = activeSlice?.index === sl.index;
                        const isHit = completedSlices.has(sl.index);
                        const isLhOnly = sl.rhKeys.length === 0 && sl.lhKeys.length > 0;
                        const fingers =
                          sl.rhFingerings.length > 0
                            ? sl.rhFingerings.join('+')
                            : sl.lhFingerings.length > 0
                              ? sl.lhFingerings.join('+')
                              : '•';
                        const ev =
                          sl.rhEventIndex !== null
                            ? m.rh[sl.rhEventIndex]
                            : sl.lhEventIndex !== null
                              ? m.lh[sl.lhEventIndex]
                              : null;

                        return (
                          <button
                            type="button"
                            key={sl.index}
                            className={`prestaff-note ${isLhOnly ? 'hand-lh' : 'hand-rh'} ${
                              isActive ? 'active' : ''
                            } ${isHit ? 'hit' : ''}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              onNoteClick?.(sl.expectedMidis);
                            }}
                          >
                            <span className="prestaff-finger">{fingers}</span>
                            <span className="prestaff-key-label">
                              {sl.expectedKeys.map((k) => k.replace(/\d+$/, '')).join('+')}
                            </span>
                            {ev?.lyric && <span className="prestaff-lyric">{ev.lyric}</span>}
                            {ev && <span className="prestaff-dur">{durLabel(ev.duration)}</span>}
                          </button>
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
      {systems.map((sys, sysIdx) => (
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
            loopRange={loopRange}
            activeSlice={activeSlice}
            completedSliceMap={completedSliceMap}
            theme={theme}
            onMeasureClick={onMeasureClick}
          />
        </div>
      ))}
    </div>
  );
};
