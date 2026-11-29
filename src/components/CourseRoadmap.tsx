import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, ChevronRight, Moon, Play, Sun, Volume2 } from 'lucide-react';
import { PianoSynth } from '../audio/PianoSynth';
import {
  ACTIVE_UNITS,
  ALL_PIECES,
  getPieceById,
  getPiecesForUnit,
  UPCOMING_UNITS,
} from '../data/curriculum';
import type { Piece } from '../data/schema';
import type { StoredState } from '../hooks/useProgress';

type BookFilter = 'all' | 'adult-book-1' | 'level-1';

interface CourseRoadmapProps {
  progress: StoredState;
  onSelectPiece: (piece: Piece) => void;
  onToggleTheme: () => void;
}

export const CourseRoadmap: React.FC<CourseRoadmapProps> = ({
  progress,
  onSelectPiece,
  onToggleTheme,
}) => {
  const [filter, setFilter] = useState<BookFilter>('all');
  const [openPrimerUnit, setOpenPrimerUnit] = useState<number | null>(null);
  const synthRef = useRef<PianoSynth | null>(null);
  const previewTimersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      for (const id of previewTimersRef.current) window.clearTimeout(id);
      previewTimersRef.current = [];
      synthRef.current?.dispose();
    };
  }, []);

  const continuePiece = useMemo(() => {
    if (progress.lastPieceId) {
      const found = getPieceById(progress.lastPieceId);
      if (found) return found;
    }
    return ALL_PIECES[0];
  }, [progress.lastPieceId]);

  const masteredCount = useMemo(
    () => ALL_PIECES.filter((p) => progress.pieces[p.id]?.mastered).length,
    [progress.pieces]
  );

  const playConceptSample = (keys: string[]) => {
    for (const id of previewTimersRef.current) window.clearTimeout(id);
    previewTimersRef.current = [];
    if (!synthRef.current) synthRef.current = new PianoSynth();
    keys.forEach((k, idx) => {
      const id = window.setTimeout(() => {
        synthRef.current?.playNote(k, 0.55, 0.65);
      }, idx * 240);
      previewTimersRef.current.push(id);
    });
  };

  return (
    <div className="roadmap-shell">
      <header className="roadmap-header">
        <div className="brand-mark">
          <h1 className="brand-title">Cadence</h1>
          <p className="brand-subtitle">
            Unified Piano Folio · Adult Book 1 &amp; Level 1 Repertoire
          </p>
        </div>
        <div className="header-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label="Toggle Ivory or OLED Night theme"
            title={
              progress.theme === 'ivory'
                ? 'Switch to OLED Low-Glare Night Ink'
                : 'Switch to Warm Ivory Paper'
            }
          >
            {progress.theme === 'ivory' ? <Moon size={16} /> : <Sun size={16} />}
            <span>{progress.theme === 'ivory' ? 'Night' : 'Ivory'}</span>
          </button>
        </div>
      </header>

      {/* Quiet Continue Hero */}
      {continuePiece && (
        <button
          type="button"
          className="continue-card"
          onClick={() => onSelectPiece(continuePiece)}
        >
          <div>
            <div className="continue-eyebrow">
              {progress.lastPieceId ? 'Continue Practicing' : 'Begin Unit 1'}
            </div>
            <h2 className="continue-title">{continuePiece.title}</h2>
            <div className="continue-meta">
              Unit {continuePiece.unitId} · {continuePiece.handPosition.label.split('·')[0].trim()} · ♩=
              {continuePiece.defaultBpm}
            </div>
          </div>
          <span className="continue-cta">
            <Play size={14} />
            Open Score
          </span>
        </button>
      )}

      {/* Filter & Calm Progress Telemetry */}
      <div className="roadmap-toolbar">
        <div className="segmented-control" role="tablist" aria-label="Course filter">
          {(
            [
              ['all', 'Unified Course'],
              ['adult-book-1', 'Adult Book 1'],
              ['level-1', 'Level 1 Extra'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={filter === key}
              className={`segmented-btn ${filter === key ? 'active' : ''}`}
              onClick={() => setFilter(key)}
            >
              {label}
            </button>
          ))}
        </div>

        <span className="progress-whisper">
          {masteredCount} / {ALL_PIECES.length} fluent ·{' '}
          {UPCOMING_UNITS.length === 0
            ? `All ${ACTIVE_UNITS.length} units complete`
            : `Units 1–${ACTIVE_UNITS.length} active`}
        </span>
      </div>

      {/* Quick Unit Jump Strip (only units matching active filter) */}
      <nav className="unit-jump-strip" aria-label="Jump to unit">
        {ACTIVE_UNITS.filter((u) =>
          getPiecesForUnit(u.id).some((p) => filter === 'all' || p.source === filter)
        ).map((u) => (
          <a key={u.id} href={`#unit-${u.id}`} className="unit-jump-pill">
            {String(u.id).padStart(2, '0')}
          </a>
        ))}
      </nav>

      {/* Playable Units */}
      {ACTIVE_UNITS.map((unit) => {
        const unitPieces = getPiecesForUnit(unit.id).filter(
          (p) => filter === 'all' || p.source === filter
        );
        if (unitPieces.length === 0) return null;
        const primerOpen = openPrimerUnit === unit.id;

        return (
          <section key={unit.id} id={`unit-${unit.id}`} className="unit-section">
            <div className="unit-header-row">
              <div className="unit-heading">
                <span className="unit-number">UNIT {String(unit.id).padStart(2, '0')}</span>
                <h2 className="unit-title">{unit.title}</h2>
              </div>
              <button
                type="button"
                className="unit-primer-toggle"
                onClick={() => setOpenPrimerUnit(primerOpen ? null : unit.id)}
              >
                <BookOpen size={13} />
                <span>{primerOpen ? 'Hide Primer' : 'Unit Primer'}</span>
              </button>
            </div>

            <p className="unit-subtitle">{unit.subtitle}</p>

            {/* Expandable Concise Unit Primer */}
            {primerOpen && (
              <div className="primer-panel">
                <div className="primer-grid">
                  {unit.concepts.map((c) => (
                    <div key={c.title} className="primer-card">
                      <h4>{c.title}</h4>
                      <p>{c.summary}</p>
                      {c.tryKeys && c.tryKeys.length > 0 && (
                        <div className="primer-drill">
                          <span>{c.tryLabel}</span>
                          <button
                            type="button"
                            className="chip-btn"
                            onClick={() => playConceptSample(c.tryKeys!)}
                          >
                            <Volume2 size={12} /> Hear
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="roadmap-grid">
              {unitPieces.map((piece) => {
                const stats = progress.pieces[piece.id];
                const isMastered = Boolean(stats?.mastered);
                const inProgress = !isMastered && (stats?.completedRuns ?? 0) > 0;
                const hasDuet = piece.measures.some((m) => Boolean(m.duet));

                return (
                  <button
                    key={piece.id}
                    type="button"
                    className={`piece-card ${isMastered ? 'mastered' : ''}`}
                    onClick={() => onSelectPiece(piece)}
                  >
                    <div>
                      <div className="piece-card-title">{piece.title}</div>
                      <div className="piece-card-meta">
                        <span
                          className={`source-tag ${piece.source === 'level-1' ? 'level1' : ''}`}
                        >
                          {piece.source === 'adult-book-1'
                            ? `Adult Bk 1 · p.${piece.sourcePage}`
                            : `Level 1 Extra · p.${piece.sourcePage}`}
                        </span>
                        <span>
                          {piece.timeSignature[0]}/{piece.timeSignature[1]}
                        </span>
                        {hasDuet && <span>Duet</span>}
                      </div>
                    </div>

                    <div className="piece-card-right">
                      <span className="piece-bpm">
                        {stats?.bestBpm ? `${stats.bestBpm} BPM` : `♩=${piece.defaultBpm}`}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span
                          className={`piece-status-dot ${
                            isMastered ? 'done' : inProgress ? 'in-progress' : ''
                          }`}
                          title={
                            isMastered
                              ? 'Fluent'
                              : inProgress
                                ? 'Practiced'
                                : 'Not yet practiced'
                          }
                        />
                        <ChevronRight size={15} color="var(--ink-muted)" />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}

      {/* Full 16-Unit Horizon Preview */}
      {UPCOMING_UNITS.length > 0 && (
        <section className="upcoming-units">
          <h3 className="upcoming-title">Upcoming Course Horizon</h3>
          <div className="upcoming-list">
            {UPCOMING_UNITS.map((u) => (
              <div key={u.id} className="upcoming-item">
                <span className="unit-number">UNIT {String(u.id).padStart(2, '0')}</span>
                <strong>{u.title}</strong>
                {u.subtitle}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
