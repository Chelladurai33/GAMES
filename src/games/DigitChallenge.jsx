import { useEffect, useRef, useState } from 'react';
import GameShell from '../components/GameShell';
import { useGameSession } from '../hooks/useGameSession';
import { generateDigitQuestion } from './generators/digitGenerator';
import { sound } from '../utils/sound';

export default function DigitChallenge() {
  const usedRef = useRef(new Set());
  const session = useGameSession({
    gameId: 'digit',
    gameTitle: 'Digit Challenge',
    totalQuestions: 10,
  });

  const [question, setQuestion] = useState(() =>
    generateDigitQuestion(session.difficulty, usedRef.current)
  );
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    setQuestion(generateDigitQuestion(session.difficulty, usedRef.current));
    setSelected(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session.questionIndex]);

  const handleSelect = (opt) => {
    if (session.feedback !== null || session.isPaused) return;
    sound.click();
    setSelected(opt);
    session.submitAnswer({
      isCorrect: opt === question.answer,
      explanation: question.explanation,
    });
  };

  // Keyboard support: 1-4 keys
  useEffect(() => {
    const onKeyDown = (e) => {
      if (session.feedback !== null || session.isPaused) return;
      const idx = ['1', '2', '3', '4'].indexOf(e.key);
      if (idx !== -1 && question.options[idx] !== undefined) {
        handleSelect(question.options[idx]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleRestart = () => {
    usedRef.current.clear();
    session.restart();
    setQuestion(generateDigitQuestion('Easy', usedRef.current));
    setSelected(null);
  };

  return (
    <GameShell
      title="Digit Challenge – Numerical Reasoning"
      subtitle="Calculate quickly and select the correct value (keys 1–4 supported)."
      session={session}
      onRestart={handleRestart}
    >
      <div className="flex flex-col items-center justify-center py-6 space-y-8">
        <div className="rounded-2xl bg-white/5 border border-cyan-500/25 px-6 py-5 text-center max-w-xl w-full">
          <p className="font-display text-xl sm:text-2xl font-bold text-white">
            {question.prompt}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 w-full max-w-md">
          {question.options.map((opt, idx) => {
            const isAnswer = opt === question.answer;
            const isSelected = selected === opt;
            let cls = 'bg-white/5 border-white/10 hover:border-cyan-400/50 hover:bg-white/10';
            if (session.feedback !== null) {
              if (isAnswer) cls = 'bg-emerald-500/20 border-emerald-400 text-emerald-300';
              else if (isSelected) cls = 'bg-rose-500/20 border-rose-400 text-rose-300';
            }

            return (
              <button
                key={idx}
                onClick={() => handleSelect(opt)}
                disabled={session.feedback !== null}
                className={`relative rounded-2xl border py-4 font-mono-num text-xl font-bold text-white transition ${cls}`}
              >
                <span className="absolute top-2 left-3 text-[10px] text-slate-500">
                  {idx + 1}
                </span>
                {opt}
              </button>
            );
          })}
        </div>
      </div>
    </GameShell>
  );
}
