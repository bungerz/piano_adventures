import { useCallback, useEffect, useState } from 'react';

export type ThemeMode = 'ivory' | 'night';

export interface PieceProgress {
  lastPracticedAt: number;
  bestBpm: number;
  bestAccuracyPct: number;
  completedRuns: number;
  mastered: boolean;
}

export interface StoredState {
  theme: ThemeMode;
  lastPieceId: string | null;
  pieces: Record<string, PieceProgress>;
}

const STORAGE_KEY = 'cadence.folio.v1';

const DEFAULT_STATE: StoredState = {
  theme: 'ivory',
  lastPieceId: null,
  pieces: {},
};

function loadState(): StoredState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StoredState>;
    return {
      theme: parsed.theme === 'night' ? 'night' : 'ivory',
      lastPieceId: typeof parsed.lastPieceId === 'string' ? parsed.lastPieceId : null,
      pieces: parsed.pieces && typeof parsed.pieces === 'object' ? parsed.pieces : {},
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useProgress() {
  const [state, setState] = useState<StoredState>(() => loadState());

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
    const meta = document.getElementById('theme-color-meta');
    if (meta) {
      meta.setAttribute('content', state.theme === 'night' ? '#0D0D0C' : '#FBF8F1');
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'ivory' ? 'night' : 'ivory',
    }));
  }, []);

  const markOpened = useCallback((pieceId: string) => {
    setState((prev) => ({
      ...prev,
      lastPieceId: pieceId,
    }));
  }, []);

  const recordRun = useCallback(
    (pieceId: string, bpm: number, accuracyPct: number, targetBpm: number) => {
      setState((prev) => {
        const existing = prev.pieces[pieceId];
        const bestBpm = Math.max(existing?.bestBpm ?? 0, bpm);
        const bestAccuracyPct = Math.max(existing?.bestAccuracyPct ?? 0, accuracyPct);
        const completedRuns = (existing?.completedRuns ?? 0) + 1;
        const mastered =
          Boolean(existing?.mastered) || (accuracyPct >= 90 && bpm >= targetBpm * 0.88);
        return {
          ...prev,
          lastPieceId: pieceId,
          pieces: {
            ...prev.pieces,
            [pieceId]: {
              lastPracticedAt: Date.now(),
              bestBpm,
              bestAccuracyPct,
              completedRuns,
              mastered,
            },
          },
        };
      });
    },
    []
  );

  return {
    state,
    toggleTheme,
    markOpened,
    recordRun,
  };
}
