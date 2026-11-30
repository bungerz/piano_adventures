import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Headphones,
  Keyboard,
  Mic,
  MicOff,
  Moon,
  Pause,
  Play,
  Repeat,
  RotateCcw,
  Sliders,
  SplitSquareVertical,
  Sun,
  TrendingUp,
  Volume2,
} from 'lucide-react';
import { AudioInputManager, type InputSourceMode } from '../audio/AudioInput';
import type { MidiDeviceInfo } from '../audio/MidiInput';
import { PianoSynth, type PlaybackTrack } from '../audio/PianoSynth';
import type { Piece } from '../data/schema';
import {
  buildBeatSlices,
  ScoreFollower,
  type HandFocus,
  type PracticeMode,
  type RunSummary,
} from '../engine/ScoreFollower';
import { pieceHasRepeats } from '../engine/playbackOrder';
import type { ThemeMode } from '../hooks/useProgress';
import { useWakeLock } from '../hooks/useWakeLock';
import { KeyboardHint } from './KeyboardHint';
import { ScoreCanvas } from './ScoreCanvas';

interface PracticeStageProps {
  piece: Piece;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onBack: () => void;
  onRunComplete: (pieceId: string, bpm: number, accuracyPct: number, targetBpm: number) => void;
}

type BreathState = 'idle' | 'listening' | 'hit' | 'rhythm-warn' | 'miss';

export const PracticeStage: React.FC<PracticeStageProps> = ({
  piece,
  theme,
  onToggleTheme,
  onBack,
  onRunComplete,
}) => {
  const [mode, setMode] = useState<PracticeMode>('wait');
  const [handFocus, setHandFocus] = useState<HandFocus>('both');
  const [bpm, setBpm] = useState<number>(piece.defaultBpm);
  const [metronomeOn, setMetronomeOn] = useState<boolean>(false);
  const [honorRepeats, setHonorRepeats] = useState<boolean>(true);
  const [loopRange, setLoopRange] = useState<[number, number] | null>(null);
  const [loopAnchor, setLoopAnchor] = useState<number | null>(null);
  const [autoRamp, setAutoRamp] = useState<boolean>(false);

  const [listening, setListening] = useState<boolean>(false);
  const [demoPlaying, setDemoPlaying] = useState<boolean>(false);
  const [demoTrack, setDemoTrack] = useState<PlaybackTrack>('both');
  const [countInBeat, setCountInBeat] = useState<number>(0);

  const [activeSliceIndex, setActiveSliceIndex] = useState<number>(0);
  const [completedSlices, setCompletedSlices] = useState<Set<number>>(new Set());
  const [breathState, setBreathState] = useState<BreathState>('idle');
  const [summary, setSummary] = useState<RunSummary | null>(null);

  // Transparent UI state
  const [chromeHidden, setChromeHidden] = useState<boolean>(false);
  const [flexForced, setFlexForced] = useState<boolean>(false);
  const [hintVisible, setHintVisible] = useState<boolean>(false);
  const [detectedMidi, setDetectedMidi] = useState<number>(0);

  // Audio / Casio CT-S1 MIDI calibration sheet
  const [audioSheetOpen, setAudioSheetOpen] = useState<boolean>(false);
  const [sourceMode, setSourceMode] = useState<InputSourceMode>('mic');
  const [midiDevices, setMidiDevices] = useState<MidiDeviceInfo[]>([]);
  const [noiseFloor, setNoiseFloor] = useState<number>(0.01);
  const [calibrating, setCalibrating] = useState<boolean>(false);
  const [micError, setMicError] = useState<string | null>(null);

  const synthRef = useRef<PianoSynth | null>(null);
  const audioInputRef = useRef<AudioInputManager | null>(null);
  const followerRef = useRef<ScoreFollower | null>(null);
  const chromeTimerRef = useRef<number | null>(null);
  const stuckTimerRef = useRef<number | null>(null);
  const metronomeTimerRef = useRef<number | null>(null);
  const transientTimersRef = useRef<number[]>([]);
  const levelBarRef = useRef<HTMLDivElement | null>(null);
  const audioSheetOpenRef = useRef<boolean>(false);
  const hintVisibleRef = useRef<boolean>(false);
  const chromeHiddenRef = useRef<boolean>(false);
  const lastDetectedMidiRef = useRef<number>(0);

  audioSheetOpenRef.current = audioSheetOpen;
  hintVisibleRef.current = hintVisible;
  chromeHiddenRef.current = chromeHidden;

  const clearTransientTimers = useCallback(() => {
    for (const id of transientTimersRef.current) {
      window.clearTimeout(id);
    }
    transientTimersRef.current = [];
  }, []);

  const hasDuet = useMemo(() => piece.measures.some((m) => Boolean(m.duet)), [piece]);
  const hasRepeats = useMemo(() => pieceHasRepeats(piece), [piece]);
  const hasRhNotes = useMemo(
    () => piece.measures.some((m) => m.rh.some((ev) => ev.keys.length > 0)),
    [piece]
  );
  const hasLhNotes = useMemo(
    () => piece.measures.some((m) => m.lh.some((ev) => ev.keys.length > 0)),
    [piece]
  );

  // Keep Z Fold8 Ultra screen softly awake while practicing
  useWakeLock(listening || demoPlaying);

  // Initialize Synth & AudioInput lazily, dispose cleanly on unmount
  useEffect(() => {
    synthRef.current = new PianoSynth();
    audioInputRef.current = new AudioInputManager();
    return () => {
      clearTransientTimers();
      synthRef.current?.dispose();
      audioInputRef.current?.stop();
      if (chromeTimerRef.current) window.clearTimeout(chromeTimerRef.current);
      if (stuckTimerRef.current) window.clearTimeout(stuckTimerRef.current);
      if (metronomeTimerRef.current) window.clearInterval(metronomeTimerRef.current);
    };
  }, [clearTransientTimers]);

  // Reset tempo & hand focus cleanly if piece changes
  useEffect(() => {
    setBpm(piece.defaultBpm);
    setHandFocus('both');
    setHonorRepeats(true);
    setLoopRange(null);
    setLoopAnchor(null);
  }, [piece.id, piece.defaultBpm]);

  // Rebuild ScoreFollower whenever piece, handFocus, honorRepeats, or loopRange changes
  const rebuildFollower = useCallback(() => {
    const f = new ScoreFollower(piece, {
      mode,
      handFocus,
      loopRange,
      honorRepeats,
      bpm,
    });
    followerRef.current = f;
    setActiveSliceIndex(0);
    setCompletedSlices(new Set());
    setSummary(null);
  }, [piece, mode, handFocus, loopRange, honorRepeats, bpm]);

  useEffect(() => {
    rebuildFollower();
  }, [piece.id, handFocus, loopRange, honorRepeats]);

  useEffect(() => {
    followerRef.current?.setMode(mode);
  }, [mode]);

  useEffect(() => {
    followerRef.current?.setBpm(bpm);
  }, [bpm]);

  const slices = useMemo(
    () => buildBeatSlices(piece, handFocus, loopRange, honorRepeats),
    [piece, handFocus, loopRange, honorRepeats]
  );

  const activeSlice = slices[activeSliceIndex] ?? null;

  // Schedule auto-fade of chrome after 1.8s of listening (not in Flex mode or while summary is shown)
  const scheduleChromeFade = useCallback(() => {
    if (chromeTimerRef.current) window.clearTimeout(chromeTimerRef.current);
    if (!listening || flexForced || audioSheetOpen || summary !== null) {
      setChromeHidden(false);
      return;
    }
    chromeTimerRef.current = window.setTimeout(() => {
      setChromeHidden(true);
    }, 1800);
  }, [listening, flexForced, audioSheetOpen, summary]);

  useEffect(() => {
    scheduleChromeFade();
  }, [scheduleChromeFade]);

  // 3-second quiet stuck helper in Wait mode
  const resetStuckTimer = useCallback(() => {
    if (stuckTimerRef.current) window.clearTimeout(stuckTimerRef.current);
    if (!listening || mode !== 'wait') return;
    stuckTimerRef.current = window.setTimeout(() => {
      setHintVisible(true);
    }, 3200);
  }, [listening, mode]);

  useEffect(() => {
    if (listening && mode === 'wait') {
      resetStuckTimer();
    } else if (stuckTimerRef.current) {
      window.clearTimeout(stuckTimerRef.current);
    }
  }, [listening, mode, activeSliceIndex, resetStuckTimer]);

  // Background metronome clicker for Rhythm / Free modes
  useEffect(() => {
    if (metronomeTimerRef.current) {
      window.clearInterval(metronomeTimerRef.current);
      metronomeTimerRef.current = null;
    }
    if (!listening || !metronomeOn || countInBeat > 0) return;

    const msPerBeat = 60000 / Math.max(30, bpm);
    let beatIdx = 0;
    const beatsPerBar = piece.timeSignature[0];
    metronomeTimerRef.current = window.setInterval(() => {
      synthRef.current?.playMetronomeClick(beatIdx % beatsPerBar === 0);
      beatIdx++;
    }, msPerBeat);

    return () => {
      if (metronomeTimerRef.current) {
        window.clearInterval(metronomeTimerRef.current);
        metronomeTimerRef.current = null;
      }
    };
  }, [listening, metronomeOn, bpm, piece.timeSignature, countInBeat]);

  const stopDemo = useCallback(() => {
    synthRef.current?.stop();
    setDemoPlaying(false);
    setCountInBeat(0);
  }, []);

  const stopListening = useCallback(() => {
    clearTransientTimers();
    audioInputRef.current?.stop();
    if (metronomeTimerRef.current) {
      window.clearInterval(metronomeTimerRef.current);
      metronomeTimerRef.current = null;
    }
    if (levelBarRef.current) {
      levelBarRef.current.style.width = '0%';
    }
    setListening(false);
    setChromeHidden(false);
    setBreathState('idle');
    setCountInBeat(0);
  }, [clearTransientTimers]);

  // Subscribe to live mic / Casio CT-S1 MIDI frames (zero React re-renders per idle hop!)
  useEffect(() => {
    const mgr = audioInputRef.current;
    if (!mgr) return;

    return mgr.onFrame((frame) => {
      if (audioSheetOpenRef.current && levelBarRef.current) {
        const pct = Math.round(Math.min(1, frame.rms * 6.5) * 100);
        levelBarRef.current.style.width = `${pct}%`;
      }
      if (hintVisibleRef.current && frame.midi > 0 && frame.midi !== lastDetectedMidiRef.current) {
        lastDetectedMidiRef.current = frame.midi;
        setDetectedMidi(frame.midi);
      }

      const follower = followerRef.current;
      if (!follower || !listening || countInBeat > 0) return;

      const current = follower.getCurrentSlice();
      if (!current) return;

      const chordMatched = AudioInputManager.matchesExpectedMidis(
        frame,
        current.expectedMidis
      );

      const res = follower.processInput({
        activeMidis: frame.activeMidis,
        chordMatched,
        onset: frame.onset,
        timeMs: frame.timeMs,
      });

      if (!res.advanced && mode !== 'free' && frame.onset && frame.activeMidis.length > 0) {
        const anyExpected = frame.activeMidis.some((m) => current.expectedMidis.includes(m));
        if (!anyExpected) {
          setBreathState('miss');
          const missId = window.setTimeout(() => {
            setBreathState((curr) => (curr === 'idle' ? 'idle' : 'listening'));
          }, 320);
          transientTimersRef.current.push(missId);
        }
      }

      if (res.advanced && res.verdict) {
        setHintVisible(false);
        setCompletedSlices((prev) => {
          const next = new Set(prev);
          next.add(res.verdict!.sliceIndex);
          return next;
        });

        if (res.verdict.rhythmVerdict === 'on-time') {
          setBreathState('hit');
        } else {
          setBreathState('rhythm-warn');
        }
        const breathId = window.setTimeout(() => {
          setBreathState((curr) => (curr === 'idle' ? 'idle' : 'listening'));
        }, 280);
        transientTimersRef.current.push(breathId);

        if (res.completed) {
          const runSummary = follower.getSummary();
          const scorePct =
            mode === 'rhythm'
              ? Math.round((runSummary.pitchAccuracyPct + runSummary.rhythmAccuracyPct) / 2)
              : runSummary.pitchAccuracyPct;
          onRunComplete(piece.id, bpm, scorePct, piece.defaultBpm);

          if (loopRange) {
            const cleanPasses = follower.getState().cleanLoopPasses;
            if (autoRamp && cleanPasses > 0 && cleanPasses % 2 === 0 && bpm < piece.defaultBpm) {
              const nextBpm = Math.min(piece.defaultBpm, Math.round(bpm * 1.05));
              setBpm(nextBpm);
              follower.setBpm(nextBpm);
            }
            follower.reset(true);
            setActiveSliceIndex(0);
            setCompletedSlices(new Set());
            if (mode === 'rhythm') {
              follower.startRhythmClock(performance.now() + 600);
            }
          } else {
            setSummary(runSummary);
            setChromeHidden(false);
            setActiveSliceIndex(follower.getState().slices.length);
          }
        } else {
          setActiveSliceIndex(follower.getState().currentIndex);
        }
      }
    });
  }, [listening, countInBeat, mode, loopRange, autoRamp, bpm, piece.id, piece.defaultBpm, onRunComplete]);

  const startListening = async () => {
    stopDemo();
    clearTransientTimers();
    setMicError(null);
    setSummary(null);

    const mgr = audioInputRef.current;
    if (!mgr) return;

    try {
      mgr.setSourceMode(sourceMode);
      if (sourceMode !== 'midi') {
        await mgr.startMic();
      }
      if (sourceMode !== 'mic') {
        const devices = await mgr.connectMidi(setMidiDevices);
        setMidiDevices(devices);
        if (sourceMode === 'midi' && devices.length === 0) {
          setMicError(
            'No MIDI keyboard detected. Connect your Casio CT-S1 via Bluetooth/USB-C or switch back to Mic in Audio settings.'
          );
          return;
        }
      }
    } catch (err) {
      setMicError(
        err instanceof Error
          ? err.message
          : 'Microphone access was denied. Enable mic permission or connect MIDI.'
      );
      return;
    }

    followerRef.current?.reset();
    setActiveSliceIndex(0);
    setCompletedSlices(new Set());
    setListening(true);
    setBreathState('listening');

    if (mode === 'rhythm') {
      const beats = piece.timeSignature[0];
      const msPerBeat = 60000 / Math.max(30, bpm);
      for (let b = 0; b < beats; b++) {
        const id = window.setTimeout(() => {
          setCountInBeat(b + 1);
          synthRef.current?.playMetronomeClick(b === 0);
        }, b * msPerBeat);
        transientTimersRef.current.push(id);
      }
      const doneId = window.setTimeout(() => {
        setCountInBeat(0);
        followerRef.current?.startRhythmClock(performance.now());
      }, beats * msPerBeat);
      transientTimersRef.current.push(doneId);
    }
  };

  const toggleDemoPlayback = (trackOverride?: PlaybackTrack) => {
    const targetTrack: PlaybackTrack = trackOverride ?? handFocus;

    // Clicking the active playback button (Play or Duet) stops playback cleanly
    if (demoPlaying && (!trackOverride || demoTrack === trackOverride)) {
      stopDemo();
      return;
    }

    setDemoTrack(targetTrack);
    stopListening();
    setSummary(null);
    setDemoPlaying(true);

    synthRef.current?.playPiece(piece, {
      bpm,
      track: targetTrack,
      metronome: metronomeOn,
      countIn: targetTrack === 'duet',
      loopRange,
      honorRepeats,
      onCountIn: (b) => setCountInBeat(b),
      onStep: (measureNum, beatInMeasure, _pass, sequenceIndex) => {
        const matchIdx = slices.findIndex(
          (s) =>
            s.sequenceIndex === sequenceIndex &&
            s.measureNumber === measureNum &&
            Math.abs(s.beatInMeasure - beatInMeasure) < 0.05
        );
        if (matchIdx >= 0) setActiveSliceIndex(matchIdx);
      },
      onFinish: () => {
        setDemoPlaying(false);
        setCountInBeat(0);
        setActiveSliceIndex(0);
      },
    });
  };

  const handleMeasureClick = useCallback(
    (measureNumber: number) => {
      // If chrome is auto-hidden during practice, first tap wakes controls without anchoring a loop
      if (chromeHiddenRef.current) {
        setChromeHidden(false);
        scheduleChromeFade();
        return;
      }
      if (demoPlaying) stopDemo();
      if (loopRange) {
        setLoopRange(null);
        setLoopAnchor(null);
        return;
      }
      if (loopAnchor === null) {
        setLoopAnchor(measureNumber);
      } else {
        const a = Math.min(loopAnchor, measureNumber);
        const b = Math.max(loopAnchor, measureNumber);
        setLoopRange([a, b]);
        setLoopAnchor(null);
      }
    },
    [loopAnchor, loopRange, demoPlaying, stopDemo, scheduleChromeFade]
  );

  const handlePlayReference = useCallback(
    (midis: number[]) => {
      if (chromeHiddenRef.current) {
        setChromeHidden(false);
        scheduleChromeFade();
        return;
      }
      midis.forEach((m) => synthRef.current?.playNote(m, 0.75, 0.72));
    },
    [scheduleChromeFade]
  );

  const handleRestart = () => {
    if (demoPlaying) stopDemo();
    followerRef.current?.reset();
    setActiveSliceIndex(0);
    setCompletedSlices(new Set());
    setSummary(null);
    setHintVisible(false);
  };

  const handleSurfaceTap = () => {
    if (chromeHidden) {
      setChromeHidden(false);
      scheduleChromeFade();
    }
  };

  return (
    <div
      className={`practice-stage ${chromeHidden ? 'chrome-hidden' : ''} ${
        flexForced ? 'flex-forced' : ''
      }`}
      onClick={handleSurfaceTap}
    >
      {/* 3px Peripheral Breath Bar */}
      <div className={`peripheral-bar state-${breathState}`} aria-hidden="true" />

      {/* Whisper-quiet live-mic indicator when chrome is auto-hidden */}
      {chromeHidden && listening && !flexForced && (
        <button
          type="button"
          className="chrome-wake-pill"
          onClick={(e) => {
            e.stopPropagation();
            setChromeHidden(false);
            scheduleChromeFade();
          }}
          aria-label="Show practice controls"
        >
          <span className="chrome-wake-dot" />
          <span>Controls</span>
        </button>
      )}

      {/* Centered Translucent Count-In */}
      {countInBeat > 0 && (
        <div className="count-in-overlay" aria-live="polite">
          {countInBeat}
        </div>
      )}

      {/* Minimal Auto-Fading Top Bar */}
      <header className="practice-topbar" onClick={(e) => e.stopPropagation()}>
        <div className="topbar-left">
          <button
            type="button"
            className="icon-btn"
            onClick={() => {
              stopListening();
              stopDemo();
              onBack();
            }}
            aria-label="Back to Course Roadmap"
          >
            <ArrowLeft size={16} />
          </button>

          <button
            type="button"
            className="hand-badge"
            onClick={() => setHintVisible((v) => !v)}
            title="Toggle hand position & keyboard hint"
          >
            <Keyboard size={14} />
            <span>{piece.handPosition.label.split('·')[0].trim()}</span>
          </button>
        </div>

        <div className="topbar-right">
          <button
            type="button"
            className={`icon-btn ${flexForced ? 'active' : ''}`}
            onClick={() => setFlexForced((v) => !v)}
            title="Toggle Z Fold Flex / Tabletop Mode"
            aria-label="Toggle Flex Tabletop Mode"
          >
            <SplitSquareVertical size={16} />
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={() => setAudioSheetOpen(true)}
            title="Microphone & Casio CT-S1 MIDI Settings"
            aria-label="Audio & MIDI settings"
          >
            <Sliders size={16} />
          </button>

          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            title={theme === 'ivory' ? 'Switch to OLED Night Ink' : 'Switch to Warm Ivory Paper'}
            aria-label="Toggle paper theme"
          >
            {theme === 'ivory' ? <Moon size={16} /> : <Sun size={16} />}
          </button>
        </div>
      </header>

      {/* Main Sheet Music Viewport (Upper Pane in Flex Mode) */}
      <main className="practice-score-pane">
        <div className="piece-header-inline">
          <div>
            <h1 className="piece-title-serif">{piece.title}</h1>
            {piece.subtitle && <p className="piece-subtitle-serif">{piece.subtitle}</p>}
          </div>
          <div className="piece-tempo-mark">
            {activeSlice?.pass === 2 && (
              <span
                style={{
                  color: 'var(--accent-sage)',
                  fontWeight: 600,
                  marginRight: 8,
                }}
              >
                Repeat 2/2 ·
              </span>
            )}
            {piece.tempoLabel} · ♩= {bpm}
          </div>
        </div>

        <div className="piece-tip-whisper">
          <span>{piece.practiceTip}</span>
          {loopAnchor !== null && (
            <span style={{ color: 'var(--accent-sage)', fontWeight: 600 }}>
              Tap ending measure to loop from m.{loopAnchor}
            </span>
          )}
          {loopRange && (
            <button
              type="button"
              className="chip-btn active"
              onClick={(e) => {
                e.stopPropagation();
                setLoopRange(null);
              }}
            >
              <Repeat size={12} /> Loop mm.{loopRange[0]}–{loopRange[1]} ×
            </button>
          )}
        </div>

        {micError && (
          <div className="whisper-summary" style={{ borderColor: 'var(--accent-terracotta)' }}>
            <div className="whisper-summary-stats">{micError}</div>
            <button type="button" className="chip-btn" onClick={() => setMicError(null)}>
              Dismiss
            </button>
          </div>
        )}

        <ScoreCanvas
          piece={piece}
          slices={slices}
          activeSliceIndex={activeSliceIndex}
          completedSlices={completedSlices}
          handFocus={handFocus}
          loopRange={loopRange}
          loopAnchor={loopAnchor}
          showCursor={mode !== 'free' || demoPlaying}
          theme={theme}
          onMeasureClick={handleMeasureClick}
        />
      </main>

      {/* Bottom Dock (Transforms seamlessly into Lower Tabletop Deck in Flex Mode) */}
      <section className="practice-flex-deck" onClick={(e) => e.stopPropagation()}>
        {/* Post-run Quiet Whisper Summary */}
        {summary && (
          <div className="whisper-summary" role="status">
            <div>
              <div className="whisper-summary-stats">
                <strong>{summary.pitchAccuracyPct}%</strong> pitch
                {mode === 'rhythm' && (
                  <>
                    {' '}
                    · <strong>{summary.rhythmAccuracyPct}%</strong> rhythm
                  </>
                )}
              </div>
              <div className="whisper-summary-note">{summary.suggestion}</div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {summary.weakMeasure !== null && (
                <button
                  type="button"
                  className="chip-btn active"
                  onClick={() => {
                    const start = Math.max(1, summary.weakMeasure! - 1);
                    const end = Math.min(piece.measures.length, summary.weakMeasure! + 1);
                    setLoopRange([start, end]);
                    setBpm(Math.max(48, Math.round(bpm * 0.85)));
                    setAutoRamp(true);
                    setSummary(null);
                  }}
                >
                  <Repeat size={13} /> Loop m.{summary.weakMeasure} slower
                </button>
              )}
              <button type="button" className="chip-btn" onClick={handleRestart}>
                <RotateCcw size={13} /> Again
              </button>
            </div>
          </div>
        )}

        {/* On-Demand Keyboard Hint (Hidden by default) */}
        {hintVisible && (
          <KeyboardHint
            piece={piece}
            activeSlice={activeSlice}
            detectedMidi={detectedMidi}
            onPlayReference={handlePlayReference}
            onDismiss={() => setHintVisible(false)}
          />
        )}

        {/* Tactile Practice Control Strip */}
        <div className="practice-controls-bar">
          <div className="controls-primary-row">
            {/* Start / Stop Listening */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <button
                type="button"
                className={`primary-action-btn ${listening ? 'listening' : ''}`}
                onClick={() => (listening ? stopListening() : void startListening())}
              >
                {listening ? <MicOff size={16} /> : <Mic size={16} />}
                <span>{listening ? 'Listening…' : 'Practice'}</span>
              </button>

              <button
                type="button"
                className={`icon-btn ${demoPlaying ? 'active' : ''}`}
                onClick={() => toggleDemoPlayback()}
                title="Listen First (synthesized demo)"
                aria-label={demoPlaying ? 'Stop demo playback' : 'Listen to piece'}
              >
                {demoPlaying ? <Pause size={16} /> : <Play size={16} />}
              </button>

              <button
                type="button"
                className="icon-btn"
                onClick={handleRestart}
                title="Restart from beginning"
                aria-label="Restart piece"
              >
                <RotateCcw size={15} />
              </button>
            </div>

            {/* Practice Mode Switcher: Wait / Rhythm / Free */}
            <div className="segmented-control" role="tablist" aria-label="Practice mode">
              {(
                [
                  ['wait', 'Wait'],
                  ['rhythm', 'Rhythm'],
                  ['free', 'Free'],
                ] as const
              ).map(([mKey, label]) => (
                <button
                  key={mKey}
                  type="button"
                  role="tab"
                  aria-selected={mode === mKey}
                  className={`segmented-btn mode-pill-label ${mode === mKey ? 'active' : ''}`}
                  onClick={() => setMode(mKey)}
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Tempo Dial */}
            <div className="tempo-control">
              <input
                type="range"
                min={Math.max(40, Math.round(piece.defaultBpm * 0.45))}
                max={Math.round(piece.defaultBpm * 1.25)}
                value={bpm}
                onChange={(e) => {
                  if (demoPlaying) stopDemo();
                  setBpm(Number(e.target.value));
                }}
                aria-label="Practice tempo BPM"
              />
              <span className="tempo-readout">{bpm} BPM</span>
            </div>
          </div>

          <div className="controls-secondary-row">
            {/* Hand Isolation & Listen Track Options */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
              {(
                [
                  ['both', 'Both', true],
                  ['rh', 'R.H.', hasRhNotes],
                  ['lh', 'L.H.', hasLhNotes],
                ] as const
              ).map(([hKey, label, available]) => (
                <button
                  key={hKey}
                  type="button"
                  disabled={!available}
                  title={available ? `Practice ${label}` : `No ${label} notes in this piece`}
                  className={`chip-btn ${handFocus === hKey ? 'active' : ''}`}
                  onClick={() => {
                    if (demoPlaying) stopDemo();
                    setHandFocus(hKey);
                  }}
                >
                  {label}
                </button>
              ))}

              {hasDuet && (
                <button
                  type="button"
                  className={`chip-btn ${demoPlaying && demoTrack === 'duet' ? 'active' : ''}`}
                  onClick={() => toggleDemoPlayback('duet')}
                  title="Play Teacher Duet backing track from the book"
                >
                  <Headphones size={13} />
                  Duet
                </button>
              )}

              <button
                type="button"
                className={`chip-btn ${metronomeOn ? 'active' : ''}`}
                onClick={() => setMetronomeOn((v) => !v)}
              >
                <Volume2 size={13} />
                Pulse
              </button>

              {hasRepeats && !loopRange && (
                <button
                  type="button"
                  className={`chip-btn ${honorRepeats ? 'active' : ''}`}
                  onClick={() => {
                    if (demoPlaying) stopDemo();
                    setHonorRepeats((v) => !v);
                  }}
                  title={
                    honorRepeats
                      ? 'Playing repeats as written in the book (click to skip repeats)'
                      : 'Skipping repeats (click to honor repeats as written)'
                  }
                >
                  <Repeat size={13} />
                  Repeats
                </button>
              )}

              {loopRange && (
                <button
                  type="button"
                  className={`chip-btn ${autoRamp ? 'active' : ''}`}
                  onClick={() => setAutoRamp((v) => !v)}
                  title="Automatically increase tempo +5% after 2 clean passes"
                >
                  <TrendingUp size={13} />
                  Auto-Ramp
                </button>
              )}
            </div>

            <span style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>
              {loopRange
                ? 'Tap any bar to clear loop'
                : 'Tap two bars on the score to A–B loop'}
            </span>
          </div>
        </div>
      </section>

      {/* Audio & Casio CT-S1 MIDI Settings Sheet */}
      {audioSheetOpen && (
        <div
          className="audio-sheet-backdrop"
          onClick={() => setAudioSheetOpen(false)}
        >
          <div className="audio-sheet" onClick={(e) => e.stopPropagation()}>
            <h3>Listening & Casio CT-S1 Input</h3>
            <p>
              Microphone listening works immediately with zero setup. If you connect your
              Casio CT-S1 via USB-C or Android Bluetooth MIDI, switch to MIDI for silent-room
              polyphonic accuracy.
            </p>

            <div className="setting-row">
              <span>Input Source</span>
              <div className="segmented-control">
                {(
                  [
                    ['mic', 'Mic'],
                    ['both', 'Mic + MIDI'],
                    ['midi', 'MIDI'],
                  ] as const
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    className={`segmented-btn ${sourceMode === key ? 'active' : ''}`}
                    onClick={async () => {
                      setSourceMode(key);
                      audioInputRef.current?.setSourceMode(key);
                      if (key !== 'mic') {
                        const devs =
                          (await audioInputRef.current?.connectMidi(setMidiDevices)) ?? [];
                        setMidiDevices(devs);
                      }
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="setting-row">
              <span>Connected MIDI</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                {midiDevices.length > 0
                  ? midiDevices.map((d) => d.name).join(', ')
                  : 'None detected'}
              </span>
            </div>

            <div className="setting-row">
              <span>Room Noise Gate</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <input
                  type="range"
                  min={0.004}
                  max={0.06}
                  step={0.002}
                  value={noiseFloor}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setNoiseFloor(v);
                    audioInputRef.current?.setNoiseFloor(v);
                  }}
                />
                <button
                  type="button"
                  className="chip-btn"
                  disabled={!listening || calibrating}
                  onClick={() => {
                    setCalibrating(true);
                    audioInputRef.current?.calibrateRoom((nf) => {
                      setNoiseFloor(nf);
                      setCalibrating(false);
                    });
                  }}
                >
                  {calibrating ? 'Listening…' : 'Calibrate 1s'}
                </button>
              </div>
            </div>

            <div className="level-meter-track" aria-label="Live input level">
              <div
                ref={levelBarRef}
                className="level-meter-fill"
                style={{ width: '0%' }}
              />
            </div>

            <div style={{ marginTop: 18, display: 'flex', justifyContent: 'flex-end' }}>
              <button
                type="button"
                className="primary-action-btn"
                onClick={() => setAudioSheetOpen(false)}
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
