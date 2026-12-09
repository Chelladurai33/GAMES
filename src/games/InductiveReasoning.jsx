import { useEffect, useRef, useState } from 'react';
import GameShell from '../components/GameShell';
import { useGameSession } from '../hooks/useGameSession';
import { generateInductiveQuestion } from './generators/inductiveGenerator';
import { sound } from '../utils/sound';

function CellSymbol({ id }) {
  if (id === 'plus') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24">
        <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3z" fill="#ea580c" />
      </svg>
    );
  }
  if (id === 'square') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24">
        <rect x="3" y="3" width="18" height="18" rx="2" fill="#16a34a" />
      </svg>
    );
  }
  if (id === 'triangle') {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24">
        <polygon points="12,3 22,21 2,21" fill="#2563eb" />
      </svg>
    );
  }
  return (
    <svg width="22" height="22" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="9" fill="#9333ea" />
    </svg>
  );
}

function MiniGrid({ cells }) {
  return (
    <div className="grid grid-cols-3 gap-1.5 bg-slate-900/90 p-2 rounded-xl border border-white/15">
      {cells.map((sym, idx) => (
        <div
          key={idx}
          className="flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center rounded-lg bg-white/95"
        >
          <CellSymbol id={sym} />
        </div>
      ))}
    </div>
  );
}

export default function InductiveReasoning() {
  const usedRef = useRef(new Set());
  const session = useGameSession({
    gameId: 'inductive',
    gameTitle: 'Inductive Reasoning',
    totalQuestions: 10,
  });

  const [question, setQuestion] = useState(() =>
    generateInductiveQuestion(session.difficulty, usedRef.current)
  );
  const [selected, setSelected] = useState([]);

  useEffect(() => {
    setQuestion(generateInductiveQuestion(session.difficulty, usedRef.current));
    setSelected([]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session.questionIndex]);

  const toggleOption = (idx) => {
    if (session.feedback !== null) return;
    sound.click();
    setSelected((prev) => {
      if (prev.includes(idx)) return prev.filter((i) => i !== idx);
      if (prev.length >= 2) return [prev[1], idx];
      return [...prev, idx];
    });
  };

  const handleSubmit = () => {
    if (selected.length !== 2 || session.feedback !== null) return;
    const isCorrect =
      question.options[selected[0]].isCorrect &&
      question.options[selected[1]].isCorrect;

    session.submitAnswer({
      isCorrect,
      explanation: `Rule: ${question.explanation}`,
    });
  };

  const handleRestart = () => {
    usedRef.current.clear();
    session.restart();
    setQuestion(generateInductiveQuestion('Easy', usedRef.current));
    setSelected([]);
  };

  return (
    <GameShell
      title="Inductive Challenge – Pattern Rules"
      subtitle="Study the two reference grids, then select the two matching grids."
      session={session}
      onRestart={handleRestart}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Reference Grids */}
        <div className="lg:col-span-4 rounded-2xl bg-white/5 border border-white/10 p-4 flex flex-col items-center space-y-4">
          <p className="text-sm font-semibold text-cyan-300 text-center">
            These two grids follow a rule.
          </p>
          {question.references.map((refGrid, i) => (
            <MiniGrid key={i} cells={refGrid} />
          ))}
        </div>

        {/* Right: 4 Option Grids */}
        <div className="lg:col-span-8 rounded-2xl bg-white/5 border border-white/10 p-4 flex flex-col items-center space-y-4">
          <p className="text-sm font-semibold text-purple-300 text-center">
            Which two of these grids follow the same rule? ({selected.length}/2 selected)
          </p>
          <div className="grid grid-cols-2 gap-4">
            {question.options.map((opt, idx) => {
              const isSelected = selected.includes(idx);
              let borderCls = 'border-transparent hover:border-cyan-400/50';
              if (session.feedback !== null) {
                if (opt.isCorrect) borderCls = 'border-emerald-400 ring-2 ring-emerald-400/40';
                else if (isSelected) borderCls = 'border-rose-400 ring-2 ring-rose-400/40';
              } else if (isSelected) {
                borderCls = 'border-cyan-400 ring-2 ring-cyan-400/50';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => toggleOption(idx)}
                  disabled={session.feedback !== null}
                  className={`rounded-2xl border-2 p-1.5 transition ${borderCls}`}
                >
                  <MiniGrid cells={opt.grid} />
                </button>
              );
            })}
          </div>

          {session.feedback === null && (
            <button
              onClick={handleSubmit}
              disabled={selected.length !== 2}
              className="mt-2 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 px-8 py-2.5 text-sm font-semibold text-white shadow-lg shadow-purple-500/25 hover:brightness-110 disabled:opacity-40 transition"
            >
              Submit 2 Grids
            </button>
          )}
        </div>
      </div>
    </GameShell>
  );
}
