import { Link, useNavigate } from 'react-router-dom';
import {
  Trophy,
  Target,
  Timer,
  Zap,
  Flame,
  Gamepad2,
  Play,
  Shuffle,
  Calendar,
  Layers,
  Grid3X3,
  Shapes,
  Box,
  Move,
  ToggleRight,
  Hash,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useApp } from '../context/AppContext';
import { GAMES, getPerformanceLevel } from '../utils/constants';
import { sound } from '../utils/sound';

const GAME_ICONS = {
  grid: Grid3X3,
  inductive: Shapes,
  geosudo: Box,
  motion: Move,
  switch: ToggleRight,
  digit: Hash,
};

export default function Dashboard() {
  const { appState } = useApp();
  const navigate = useNavigate();
  const { history, bestScores, dailyStreak } = appState;

  const totalGames = history.length;
  const overallAccuracy =
    totalGames > 0
      ? Math.round(history.reduce((s, h) => s + h.accuracy, 0) / totalGames)
      : 0;
  const avgResponse =
    totalGames > 0
      ? Math.round((history.reduce((s, h) => s + h.avgResponseTime, 0) / totalGames) * 10) / 10
      : 0;
  const bestOverallScore =
    Object.values(bestScores).length > 0 ? Math.max(...Object.values(bestScores)) : 0;
  const perfLevel = getPerformanceLevel(overallAccuracy, totalGames);

  const chartData = [...history]
    .slice(0, 10)
    .reverse()
    .map((item, idx) => ({
      name: `#${idx + 1}`,
      accuracy: item.accuracy,
      score: item.score,
    }));

  const handleRandomGame = () => {
    sound.click();
    const random = GAMES[Math.floor(Math.random() * GAMES.length)];
    navigate(random.route);
  };

  return (
    <div className="space-y-6">
      {/* Hero Header */}
      <div className="glass-card rounded-2xl p-6 sm:p-8 border border-cyan-500/20 relative overflow-hidden">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 px-3 py-1 text-xs font-medium text-cyan-300 mb-3">
              Cognitive Assessment Arena
            </span>
            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
              Welcome to <span className="neon-text">Placement Gaming Arena</span>
            </h1>
            <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-2xl">
              Train your brain. Improve your speed. Crack your placement gaming round.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              to="/games/mixed"
              onClick={() => sound.click()}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 hover:brightness-110 transition"
            >
              <Layers className="h-4 w-4" />
              Mixed Challenge
            </Link>
          </div>
        </div>
      </div>

      {/* 6 Key Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="glass-card rounded-xl p-4">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
            <span>Games Done</span>
            <Gamepad2 className="h-4 w-4 text-cyan-400" />
          </div>
          <div className="font-mono-num text-2xl font-bold text-white">{totalGames}</div>
        </div>
        <div className="glass-card rounded-xl p-4">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
            <span>Accuracy</span>
            <Target className="h-4 w-4 text-emerald-400" />
          </div>
          <div className="font-mono-num text-2xl font-bold text-emerald-300">{overallAccuracy}%</div>
        </div>
        <div className="glass-card rounded-xl p-4">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
            <span>Avg Speed</span>
            <Timer className="h-4 w-4 text-purple-400" />
          </div>
          <div className="font-mono-num text-2xl font-bold text-purple-300">{avgResponse}s</div>
        </div>
        <div className="glass-card rounded-xl p-4">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
            <span>Level</span>
            <Zap className="h-4 w-4 text-sky-400" />
          </div>
          <div className="font-display text-xl font-bold text-sky-300 truncate">{perfLevel}</div>
        </div>
        <div className="glass-card rounded-xl p-4">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
            <span>Best Score</span>
            <Trophy className="h-4 w-4 text-amber-400" />
          </div>
          <div className="font-mono-num text-2xl font-bold text-amber-300">{bestOverallScore}</div>
        </div>
        <div className="glass-card rounded-xl p-4">
          <div className="flex items-center justify-between text-slate-400 text-xs mb-1">
            <span>Daily Streak</span>
            <Flame className="h-4 w-4 text-orange-400" />
          </div>
          <div className="font-mono-num text-2xl font-bold text-orange-300">
            {dailyStreak.count || 0}d
          </div>
        </div>
      </div>

      {/* Six Game Cards */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-xl font-bold text-white">Cognitive Practice Games</h2>
          <Link to="/games" className="text-xs font-medium text-cyan-400 hover:underline">
            View all modes →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {GAMES.map((game) => {
            const Icon = GAME_ICONS[game.id] || Gamepad2;
            const best = bestScores[game.id] || 0;
            return (
              <div
                key={game.id}
                className="glass-card glass-card-hover rounded-2xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${game.accent} shadow-lg ${game.glow}`}
                    >
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${game.badgeColor}`}
                    >
                      {game.category}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">{game.title}</h3>
                  <p className="text-xs text-cyan-400/90 font-medium mb-2">{game.subtitle}</p>
                  <p className="text-sm text-slate-400 leading-relaxed mb-4">{game.description}</p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-white/10">
                  <div className="text-xs text-slate-400">
                    Best: <span className="font-mono-num font-bold text-white">{best}</span>
                  </div>
                  <Link
                    to={game.route}
                    onClick={() => sound.click()}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 hover:bg-cyan-500/25 border border-white/10 hover:border-cyan-500/40 px-4 py-2 text-xs font-semibold text-white transition"
                  >
                    <Play className="h-3.5 w-3.5" />
                    Play
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Progress Chart & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 glass-card rounded-2xl p-5">
          <h3 className="font-display text-base font-bold text-white mb-4">
            Overall Progress (Last 10 Sessions)
          </h3>
          {chartData.length === 0 ? (
            <div className="h-56 flex items-center justify-center text-sm text-slate-400">
              Complete a game session to see your progress chart.
            </div>
          ) : (
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="accGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} domain={[0, 100]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      border: '1px solid rgba(34,211,238,0.3)',
                      borderRadius: '12px',
                      color: '#f8fafc',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="accuracy"
                    stroke="#22d3ee"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#accGrad)"
                    name="Accuracy %"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>

        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-base font-bold text-white">Recent Activity</h3>
            <Link to="/history" className="text-xs text-cyan-400 hover:underline">
              All
            </Link>
          </div>
          {history.length === 0 ? (
            <p className="text-sm text-slate-400">No sessions recorded yet.</p>
          ) : (
            <div className="space-y-2.5">
              {history.slice(0, 5).map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2.5 border border-white/10"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-white">{item.gameTitle}</p>
                    <p className="text-[11px] text-slate-400">
                      {item.difficultyReached} • {item.avgResponseTime}s avg
                    </p>
                  </div>
                  <div className="text-right shrink-0 ml-2">
                    <p className="font-mono-num text-sm font-bold text-cyan-300">{item.score} pts</p>
                    <p className="font-mono-num text-[11px] text-emerald-400">{item.accuracy}%</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
