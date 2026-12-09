import { useEffect, useState } from 'react';
import { ArrowUpDown } from 'lucide-react';
import GameShell from '../components/GameShell';
import { useGameSession } from '../hooks/useGameSession';
import { generateSwitchPuzzle } from './generators/switchGenerator';
import { sound } from '../utils/sound';

function SwitchShape({ shape }) {
  const fill = '#84cc16'; // bright lime-green like the classic Switch Challenge
  return (
    <svg width="34" height="34" viewBox="0 0 24 24">
      {shape === 'circle' && <circle cx="12" cy="12" r="9" fill={fill} />}
      {shape === 'plus' && (
        <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3z" fill={fill} />
      )}
      {shape === 'triangle' && <polygon points="12,3 22,21 2,21" fill={fill} />}
      {shape === 'square' && <rect x="3" y="3" width="18" height="18" rx="2" fill={fill} />}
      {shape === 'diamond' && <polygon points="12,2 22,12 12,22 2,12" fill={fill} />}
      {shape === 'star' && (
        <polygon
          points="12,2 14.9,8.6 22,9.3 16.6,14 18.2,21 12,17.3 5.8,21 7.4,14 2,9.3 9.1,8.6"
          fill={fill}
        />
      )}
    </svg>
  );
}

export default function SwitchChallenge() {
  const session = useGameSession({
    gameId: 'switch',
    gameTitle: 'Switch Challenge',
    totalQuestions: 10,
  });

  const [puzzle, setPuzzle] = useState(() => generateSwitchPuzzle(session.difficulty));
  const [selectedCode, setSelectedCode] = useState(null);

  useEffect(() => {
    setPuzzle(generateSwitchPuzzle(session.difficulty));
    setSelectedCode(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session.questionIndex]);

  const handleSelect = (code) => {
    if (session.feedback !== null) return;
    sound.click();
    setSelectedCode(code);
    session.submitAnswer({
      isCorrect: code === puzzle.answerCode,
      explanation: puzzle.explanation,
    });
  };

  const handleRestart = () => {
    session.restart();
    setPuzzle(generateSwitchPuzzle('Easy'));
    setSelectedCode(null);
  };

  return (
    <GameShell
      title="Switch Challenge – Permutation Logic"
      subtitle="Identify the numeric code that transforms the top shapes into the bottom order."
      session={session}
      onRestart={handleRestart}
    >
      <div className="flex flex-col items-center justify-center py-4 space-y-6">
        {/* Top Row */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {puzzle.topShapes.map((shape, i) => (
            <div
              key={i}
              className="flex flex-col items-center justify-center h-16 w-16 sm:h-18 sm:w-18 rounded-xl bg-white/95 border border-white/20 shadow-md"
            >
              <SwitchShape shape={shape} />
            </div>
          ))}
        </div>

        {/* Middle Switch Options */}
        <div className="flex flex-col items-center space-y-3 w-full">
          <ArrowUpDown className="h-6 w-6 text-lime-400" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-xl">
            {puzzle.options.map((code) => {
              const isAnswer = code === puzzle.answerCode;
              const isSelected = selectedCode === code;
              let cls =
                'bg-white/95 text-slate-900 border-white/20 hover:border-cyan-400 hover:scale-[1.03]';
              if (session.feedback !== null) {
                if (isAnswer) cls = 'bg-emerald-500 text-white border-emerald-300';
                else if (isSelected) cls = 'bg-rose-500 text-white border-rose-300';
                else cls = 'bg-white/50 text-slate-800 border-white/10 opacity-60';
              }

              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => handleSelect(code)}
                  disabled={session.feedback !== null}
                  className={`rounded-xl border-2 py-3.5 px-3 font-mono-num text-lg sm:text-xl font-bold tracking-widest transition ${cls}`}
                >
                  {code}
                </button>
              );
            })}
          </div>
          <ArrowUpDown className="h-6 w-6 text-lime-400" />
        </div>

        {/* Bottom Row */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {puzzle.bottomShapes.map((shape, i) => (
            <div
              key={i}
              className="flex flex-col items-center justify-center h-16 w-16 sm:h-18 sm:w-18 rounded-xl bg-white/95 border border-white/20 shadow-md"
            >
              <SwitchShape shape={shape} />
            </div>
          ))}
        </div>
      </div>
    </GameShell>
  );
}
