import { useEffect, useState } from 'react';
import GameShell from '../components/GameShell';
import { useGameSession } from '../hooks/useGameSession';
import { GEO_SYMBOLS, generateGeoSudoPuzzle } from './generators/geosudoGenerator';
import { sound } from '../utils/sound';

function GeoSymbol({ id, size = 28 }) {
  const sym = GEO_SYMBOLS.find((s) => s.id === id);
  if (!sym) return null;
  const c = sym.color;
  return (
    <svg width={size} height={size} viewBox="0 0 32 32">
      {id === 'circle' && <circle cx="16" cy="16" r="11" fill={c} />}
      {id === 'triangle' && <polygon points="16,4 28,27 4,27" fill={c} />}
      {id === 'square' && <rect x="6" y="6" width="20" height="20" rx="3" fill={c} />}
      {id === 'diamond' && <polygon points="16,3 29,16 16,29 3,16" fill={c} />}
      {id === 'star' && (
        <polygon
          points="16,3 19.5,11.5 29,12.5 21.5,18.5 24,28 16,23 8,28 10.5,18.5 3,12.5 12.5,11.5"
          fill={c}
        />
      )}
      {id === 'hex' && (
        <polygon points="16,3 27,9.5 27,22.5 16,29 5,22.5 5,9.5" fill={c} />
      )}
    </svg>
  );
}

export default function GeoSudo() {
  const session = useGameSession({
    gameId: 'geosudo',
    gameTitle: 'Deductive Challenge',
    totalQuestions: 8,
  });

  const [data, setData] = useState(() => generateGeoSudoPuzzle(session.difficulty));
  const [selectedSym, setSelectedSym] = useState(null);

  useEffect(() => {
    setData(generateGeoSudoPuzzle(session.difficulty));
    setSelectedSym(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session.questionIndex]);

  const handleSelect = (symId) => {
    if (session.feedback !== null) return;
    sound.click();
    setSelectedSym(symId);
    session.submitAnswer({
      isCorrect: symId === data.answer,
      explanation: data.explanation,
    });
  };

  const handleRestart = () => {
    session.restart();
    setData(generateGeoSudoPuzzle('Easy'));
    setSelectedSym(null);
  };

  return (
    <GameShell
      title="Deductive Challenge"
      subtitle="Please choose the correct symbol for the '?' cell."
      session={session}
      onRestart={handleRestart}
    >
      <div className="flex flex-col items-center space-y-6 py-2">
        <p className="text-sm sm:text-base font-semibold text-slate-200">
          Please choose the correct answer
        </p>

        {/* Grid */}
        <div
          className="grid gap-1.5 sm:gap-2"
          style={{ gridTemplateColumns: `repeat(${data.size}, minmax(0, 1fr))` }}
        >
          {data.grid.map((row, r) =>
            row.map((cell, c) => {
              const isTarget = r === data.targetRow && c === data.targetCol;
              return (
                <div
                  key={`${r}-${c}`}
                  className={`flex h-13 w-13 sm:h-15 sm:w-15 items-center justify-center rounded-xl border ${
                    isTarget
                      ? 'bg-cyan-500/15 border-2 border-cyan-400 text-2xl font-bold text-cyan-300'
                      : 'bg-white/95 border-white/20'
                  }`}
                >
                  {isTarget ? (
                    session.feedback !== null ? (
                      <GeoSymbol id={data.answer} size={data.size >= 5 ? 24 : 30} />
                    ) : (
                      '?'
                    )
                  ) : cell ? (
                    <GeoSymbol id={cell} size={data.size >= 5 ? 24 : 30} />
                  ) : null}
                </div>
              );
            })
          )}
        </div>

        {/* Symbol Options */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          {data.symbols.map((sym) => {
            const isAnswer = sym.id === data.answer;
            const isSelected = selectedSym === sym.id;
            let cls =
              'bg-white/95 border-white/20 hover:border-cyan-400 hover:scale-105';
            if (session.feedback !== null) {
              if (isAnswer) cls = 'bg-emerald-500/25 border-emerald-400 ring-2 ring-emerald-400/50';
              else if (isSelected) cls = 'bg-rose-500/25 border-rose-400 ring-2 ring-rose-400/50';
              else cls = 'bg-white/40 border-white/10 opacity-50';
            }

            return (
              <button
                key={sym.id}
                type="button"
                onClick={() => handleSelect(sym.id)}
                disabled={session.feedback !== null}
                className={`flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-xl border-2 transition ${cls}`}
              >
                <GeoSymbol id={sym.id} size={30} />
              </button>
            );
          })}
        </div>
      </div>
    </GameShell>
  );
}
