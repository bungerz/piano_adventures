import React, { useCallback, useState } from 'react';
import { CourseRoadmap } from './components/CourseRoadmap';
import { PracticeStage } from './components/PracticeStage';
import type { Piece } from './data/schema';
import { useProgress } from './hooks/useProgress';

export const App: React.FC = () => {
  const { state, toggleTheme, markOpened, recordRun } = useProgress();
  const [activePiece, setActivePiece] = useState<Piece | null>(null);

  const handleSelectPiece = useCallback(
    (piece: Piece) => {
      markOpened(piece.id);
      setActivePiece(piece);
    },
    [markOpened]
  );

  return (
    <div className="app-root">
      {activePiece ? (
        <PracticeStage
          piece={activePiece}
          theme={state.theme}
          onToggleTheme={toggleTheme}
          onBack={() => setActivePiece(null)}
          onRunComplete={recordRun}
        />
      ) : (
        <CourseRoadmap
          progress={state}
          onSelectPiece={handleSelectPiece}
          onToggleTheme={toggleTheme}
        />
      )}
    </div>
  );
};

export default App;
