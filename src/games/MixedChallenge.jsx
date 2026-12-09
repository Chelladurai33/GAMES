import { useEffect, useRef, useState } from 'react';
import GameShell from '../components/GameShell';
import { useGameSession } from '../hooks/useGameSession';
import { generateDigitQuestion } from './generators/digitGenerator';
import { generateInductiveQuestion } from './generators/inductiveGenerator';
import { sound } from '../utils/sound';

export default function MixedChallenge({ mode = 'mixed' }) {
  const usedDigitRef = useRef(new Set());
  const usedInductiveRef = useRef(new Set());

  const session = useGameSession({
    gameId: mode,
    gameTitle: mode === 'daily' ? 'Daily Challenge' : 'Mixed Challenge',
    totalQuestions: 10,
  });

  const buildNext = (idx, diff) => {
    if (idx % 2 === 0) {
      return {
        kind: 'digit',
        data: generateDigitQuestion(diff, usedDigitRef.current),
      };
    }
    return {
      kind: 'inductive',
      data: generateInductiveQuestion(diff, usedInductiveRef.current),
    };
  };

  const [item, setItem] = useState(() => buildNext(0, session.difficulty));
  const [selectedIdx, setSelectedIdx] = useState(null);

  useEffect(() => {
    setItem(buildNext(session.questionIndex, session.difficulty));
    setSelectedIdx(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session.questionIndex]);

  const handleSelect = (opt, idx) => {
    if (session.feedback !== null) return;
    sound.click();
    setSelectedIdx(idx);
    const isCorrect =
      item.kind === 'digit'
        ? opt === item.data.answer
        : JSON.stringify(opt) === JSON.stringify(item.data.answer);

    session.submitAnswer({
      isCorrect,
      explanation: item.data.explanation,
    });
  };

  const handleRestart = () => {
    usedDigitRef.current.clear();
    usedInductiveRef.current.clear();
    session.restart();
    setItem(buildNext(0, 'Easy'));
    setSelectedIdx(null);
  };

  return (
    <GameShell
      title={mode === 'daily' ? 'Daily Cognitive Challenge' : 'Mixed Cognitive Challenge'}
      subtitle="Rotating numerical and inductive reasoning questions."
      session={session}
      onRestart={handleRestart}
    >
      <div className="space-y-6 py-4">
        <div className="text-center">
          <span className="inline-block rounded-full bg-cyan-500/15 border border-cyan-500/30 px-3 py-0.5 text-xs text-cyan-300 mb-3">
            {item.kind === 'digit' ? 'Numerical Reasoning' : 'Inductive Pattern'}
          </span>
          <p className="font-display text-lg sm:text-xl font-bold text-white">
            {item.data.prompt}
          </p>
        </div>

        {item.kind === 'inductive' && (
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {item.data.sequence.map((el, i) => (
              <div
                key={i}
                className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/5 border border-white/10 font-mono-num text-lg font-bold text-cyan-300"
              >
                {el.kind === 'number' ? el.value : el.shape.slice(0, 3).toUpperCase()}
              </div>
            ))}
            <div className="flex h-14 w-14 items-center justify-center rounded-xl border-2 border-dashed border-cyan-400/50 text-cyan-300 font-bold">
              ?
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
          {item.data.options.map((opt, idx) => {
            const isAnswer =
              item.kind === 'digit'
                ? opt === item.data.answer
                : JSON.stringify(opt) === JSON.stringify(item.data.answer);
            const isSelected = selectedIdx === idx;
            let cls = 'bg-white/5 border-white/10 hover:border-cyan-400/50';
            if (session.feedback !== null) {
              if (isAnswer) cls = 'bg-emerald-500/20 border-emerald-400';
              else if (isSelected) cls = 'bg-rose-500/20 border-rose-400';
            }

            const label =
              item.kind === 'digit'
                ? opt
                : opt.kind === 'number'
                ? opt.value
                : `${opt.shape} (${opt.rotation || 0}°)`;

            return (
              <button
                key={idx}
                onClick={() => handleSelect(opt, idx)}
                disabled={session.feedback !== null}
                className={`rounded-xl border py-3.5 px-3 text-sm font-bold text-white transition ${cls}`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>
    </GameShell>
  );
}
