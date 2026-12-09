import { useEffect, useState } from 'react';
import GameShell from '../components/GameShell';
import { useGameSession } from '../hooks/useGameSession';
import { generateGridPuzzle } from './generators/gridGenerator';
import { sound } from '../utils/sound';

export default function GridChallenge() {
  const session = useGameSession({
    gameId: 'grid',
    gameTitle: 'Grid Challenge',
    totalQuestions: 10,
  });

  const [puzzle, setPuzzle] = useState(() => generateGridPuzzle(session.difficulty));
  const [phase, setPhase] = useState('memorize'); // 'memorize' | 'recall' | 'result'
  const [selected, setSelected] = useState([]);

  // Regenerate puzzle when questionIndex changes
  useEffect(() => {
    const next = generateGridPuzzle(session.difficulty);
    setPuzzle(next);
    setSelected([]);
    setPhase('memorize');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session.questionIndex]);

  // Memorize timer
  useEffect(() => {
    if (phase !== 'memorize' || session.isPaused || session.isFinished) return;
    const t = setTimeout(() => {
      setPhase('recall');
    }, puzzle.memorizeMs);
    return () => clearTimeout(t);
  }, [phase, puzzle, session.isPaused, session.isFinished]);

  const handleCellClick = (idx) => {
    if (phase !== 'recall' || session.feedback !== null) return;
    sound.click();
    setSelected((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const handleSubmit = () => {
    if (phase !== 'recall' || session.feedback !== null) return;
    setPhase('result');
    const targetSet = new Set(puzzle.targets);
    const isExact =
      selected.length === puzzle.targets.length &&
      selected.every((idx) => targetSet.has(idx));

    const correctHits = selected.filter((idx) => targetSet.has(idx)).length;
    session.submitAnswer({
      isCorrect: isExact,
      explanation: isExact
        ? `Perfect! You recalled all ${puzzle.targets.length} highlighted cells.`
        : `You matched ${correctHits} of ${puzzle.targets.length} cells. Green = correct, Rose = wrong, Amber = missed.`,
    });
  };

  const handleRestart = () => {
    session.restart();
    const next = generateGridPuzzle('Easy');
    setPuzzle(next);
    setSelected([]);
    setPhase('memorize');
  };

  const targetSet = new Set(puzzle.targets);
  const selectedSet = new Set(selected);

  return (
    <GameShell
      title="Grid Challenge – Memory Test"
      subtitle="Memorize the glowing cells, then click their exact positions."
      session={session}
      onRestart={handleRestart}
    >
      <div className="flex flex-col items-center">
        <div className="mb-4 text-center">
          {phase === 'memorize' && (
            <span className="inline-block rounded-full bg-cyan-500/20 border border-cyan-500/40 px-4 py-1 text-xs font-semibold text-cyan-300 animate-pulse">
              Memorize {puzzle.targets.length} highlighted cells...
            </span>
          )}
          {phase === 'recall' && (
            <span className="inline-block rounded-full bg-purple-500/20 border border-purple-500/40 px-4 py-1 text-xs font-semibold text-purple-300">
              Select {puzzle.targets.length} cells ({selected.length}/{puzzle.targets.length} selected)
            </span>
          )}
          {phase === 'result' && (
            <span className="inline-block rounded-full bg-white/10 px-4 py-1 text-xs font-semibold text-slate-300">
              Evaluation Complete
            </span>
          )}
        </div>

        <div
          className="grid gap-2.5 sm:gap-3 w-full max-w-lg mx-auto"
          style={{ gridTemplateColumns: `repeat(${puzzle.size}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: puzzle.size * puzzle.size }, (_, idx) => {
            const isTarget = targetSet.has(idx);
            const isSelected = selectedSet.has(idx);

            let cellClass = 'bg-white/5 border-white/10 hover:border-cyan-400/50';
            if (phase === 'memorize' && isTarget) {
              cellClass =
                'bg-gradient-to-br from-cyan-400 to-blue-500 border-cyan-300 shadow-lg shadow-cyan-500/35 scale-[1.03]';
            } else if (phase === 'recall' && isSelected) {
              cellClass = 'bg-purple-500/40 border-purple-400 shadow-md shadow-purple-500/25';
            } else if (phase === 'result') {
              if (isTarget && isSelected) {
                cellClass = 'bg-emerald-500/50 border-emerald-400';
              } else if (!isTarget && isSelected) {
                cellClass = 'bg-rose-500/50 border-rose-400';
              } else if (isTarget && !isSelected) {
                cellClass = 'bg-amber-500/40 border-amber-400';
              }
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleCellClick(idx)}
                disabled={phase !== 'recall'}
                className={`aspect-square rounded-xl border transition-all duration-200 ${cellClass}`}
              />
            );
          })}
        </div>

        {phase === 'recall' && (
          <button
            onClick={handleSubmit}
            disabled={selected.length === 0}
            className="mt-6 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 hover:brightness-110 disabled:opacity-40 transition"
          >
            Submit Selection
          </button>
        )}
      </div>
    </GameShell>
  );
}
