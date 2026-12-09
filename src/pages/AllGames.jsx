import { Link } from 'react-router-dom';
import { Play, Trophy } from 'lucide-react';
import { GAMES, getScoreBadge } from '../utils/constants';
import { useApp } from '../context/AppContext';
import { sound } from '../utils/sound';
import GamePreviewIcon from '../components/GamePreviewIcon';

export default function AllGames() {
  const { appState } = useApp();
  const totalScore = (appState.history || []).reduce((sum, h) => sum + (h.score || 0), 0);
  const badge = getScoreBadge(totalScore);

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Clean Centered Header */}
      <div className="text-center space-y-2">
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
          Cognitive <span className="neon-text">Practice Games</span>
        </h1>
        <p className="text-sm text-slate-400">
          Select a challenge below to train your speed, memory, and logical reasoning.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-cyan-500/30 px-4 py-1.5 text-xs font-semibold text-white">
            <Trophy className="h-3.5 w-3.5 text-amber-400" />
            <span>Total Score:</span>
            <span className="font-mono-num text-cyan-300">{totalScore}</span>
          </div>
          <span
            className={`inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-semibold ${badge.color}`}
          >
            {badge.title}
          </span>
        </div>
      </div>

      {/* Clean Centered Game Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {GAMES.map((game) => {
          const best = appState.bestScores[game.id] || 0;
          return (
            <div
              key={game.id}
              className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col items-center text-center space-y-4"
            >
              <GamePreviewIcon gameId={game.id} />

              <div>
                <h3 className="font-display text-lg font-bold text-white">{game.title}</h3>
                <p className="text-xs text-slate-400 mt-0.5">{game.subtitle}</p>
              </div>

              <div className="text-xs text-slate-400">
                Best Score: <strong className="font-mono-num text-cyan-300">{best}</strong>
              </div>

              <Link
                to={game.route}
                onClick={() => sound.click()}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-500/20 hover:brightness-110 transition"
              >
                <Play className="h-4 w-4 fill-current" />
                Play
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
