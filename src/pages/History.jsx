import { useState } from 'react';
import { History as HistoryIcon } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { GAMES, DIFFICULTY_CONFIG } from '../utils/constants';

export default function History() {
  const { appState } = useApp();
  const [filter, setFilter] = useState('all');

  const filtered =
    filter === 'all'
      ? appState.history
      : appState.history.filter((h) => h.gameId === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">Practice History</h1>
          <p className="text-sm text-slate-400 mt-1">
            Review your completed sessions, scores, and response speeds.
          </p>
        </div>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-xl bg-slate-900 border border-white/15 px-3.5 py-2 text-sm text-slate-200 focus:outline-none focus:border-cyan-400"
        >
          <option value="all">All Games</option>
          {GAMES.map((g) => (
            <option key={g.id} value={g.id}>
              {g.title}
            </option>
          ))}
          <option value="mixed">Mixed Challenge</option>
          <option value="daily">Daily Challenge</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="glass-card rounded-2xl p-10 text-center">
          <HistoryIcon className="h-10 w-10 text-slate-500 mx-auto mb-3" />
          <h3 className="font-display text-lg font-semibold text-white">No Practice History Yet</h3>
          <p className="text-sm text-slate-400 mt-1">
            Complete a game session to see your results logged here.
          </p>
        </div>
      ) : (
        <div className="glass-card rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/10 bg-white/5 text-xs uppercase text-slate-400">
                <tr>
                  <th className="px-4 py-3">Game</th>
                  <th className="px-4 py-3">Score</th>
                  <th className="px-4 py-3">Accuracy</th>
                  <th className="px-4 py-3">Avg Time</th>
                  <th className="px-4 py-3">Difficulty</th>
                  <th className="px-4 py-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-4 py-3 font-medium text-white">{item.gameTitle}</td>
                    <td className="px-4 py-3 font-mono-num font-bold text-cyan-300">{item.score}</td>
                    <td className="px-4 py-3 font-mono-num text-emerald-400">{item.accuracy}%</td>
                    <td className="px-4 py-3 font-mono-num text-slate-300">{item.avgResponseTime}s</td>
                    <td className="px-4 py-3">
                      <span
                        className={`text-xs font-semibold ${
                          DIFFICULTY_CONFIG[item.difficultyReached]?.color || 'text-slate-300'
                        }`}
                      >
                        {item.difficultyReached}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-400">
                      {new Date(item.date).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
