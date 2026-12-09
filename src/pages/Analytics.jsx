import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { Award, TrendingUp, AlertCircle, Target, Trophy } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ACHIEVEMENTS, GAMES, getPerformanceLevel } from '../utils/constants';

export default function Analytics() {
  const { appState } = useApp();
  const { history, bestScores, unlockedAchievements } = appState;

  const totalGames = history.length;
  const totalQuestions = history.reduce((s, h) => s + (h.totalQuestions || 0), 0);
  const totalCorrect = history.reduce((s, h) => s + (h.correctAnswers || 0), 0);
  const totalIncorrect = history.reduce((s, h) => s + (h.incorrectAnswers || 0), 0);
  const overallAccuracy =
    totalGames > 0
      ? Math.round(history.reduce((s, h) => s + h.accuracy, 0) / totalGames)
      : 0;
  const avgResponseTime =
    totalGames > 0
      ? Math.round((history.reduce((s, h) => s + h.avgResponseTime, 0) / totalGames) * 10) / 10
      : 0;

  const gameStats = GAMES.map((g) => {
    const sessions = history.filter((h) => h.gameId === g.id);
    const avgAcc =
      sessions.length > 0
        ? Math.round(sessions.reduce((s, h) => s + h.accuracy, 0) / sessions.length)
        : 0;
    return {
      id: g.id,
      name: g.title.replace(' Challenge', ''),
      fullName: g.title,
      accuracy: avgAcc,
      bestScore: bestScores[g.id] || 0,
      played: sessions.length,
    };
  });

  const playedGames = gameStats.filter((g) => g.played > 0);
  const strongest =
    playedGames.length > 0
      ? [...playedGames].sort((a, b) => b.accuracy - a.accuracy)[0]
      : null;
  const weakest =
    playedGames.length > 0
      ? [...playedGames].sort((a, b) => a.accuracy - b.accuracy)[0]
      : null;
  const recommended =
    weakest || gameStats.find((g) => g.played === 0) || gameStats[0];

  const skillRating = getPerformanceLevel(overallAccuracy, totalGames);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
          Performance Analytics
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Detailed cognitive breakdown calculated from your local practice sessions.
        </p>
      </div>

      {/* Top KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="glass-card rounded-xl p-4">
          <div className="text-xs text-slate-400">Total Games Played</div>
          <div className="font-mono-num text-2xl font-bold text-white mt-1">{totalGames}</div>
        </div>
        <div className="glass-card rounded-xl p-4">
          <div className="text-xs text-slate-400">Questions Answered</div>
          <div className="font-mono-num text-2xl font-bold text-cyan-300 mt-1">{totalQuestions}</div>
        </div>
        <div className="glass-card rounded-xl p-4">
          <div className="text-xs text-slate-400">Overall Accuracy</div>
          <div className="font-mono-num text-2xl font-bold text-emerald-400 mt-1">
            {overallAccuracy}%
          </div>
        </div>
        <div className="glass-card rounded-xl p-4">
          <div className="text-xs text-slate-400">Avg Response Time</div>
          <div className="font-mono-num text-2xl font-bold text-purple-300 mt-1">
            {avgResponseTime}s
          </div>
        </div>
      </div>

      {/* Personal Performance Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <div className="glass-card rounded-xl p-4 border border-emerald-500/25">
          <div className="flex items-center gap-2 text-xs text-emerald-400 mb-1">
            <TrendingUp className="h-4 w-4" /> Strongest Game
          </div>
          <div className="font-display font-bold text-white">
            {strongest ? `${strongest.fullName} (${strongest.accuracy}%)` : '—'}
          </div>
        </div>
        <div className="glass-card rounded-xl p-4 border border-rose-500/25">
          <div className="flex items-center gap-2 text-xs text-rose-400 mb-1">
            <AlertCircle className="h-4 w-4" /> Weakest Game
          </div>
          <div className="font-display font-bold text-white">
            {weakest ? `${weakest.fullName} (${weakest.accuracy}%)` : '—'}
          </div>
        </div>
        <div className="glass-card rounded-xl p-4 border border-cyan-500/25">
          <div className="flex items-center gap-2 text-xs text-cyan-400 mb-1">
            <Target className="h-4 w-4" /> Recommended
          </div>
          <div className="font-display font-bold text-white">{recommended.fullName}</div>
        </div>
        <div className="glass-card rounded-xl p-4 border border-purple-500/25">
          <div className="flex items-center gap-2 text-xs text-purple-400 mb-1">
            <Trophy className="h-4 w-4" /> Overall Skill Rating
          </div>
          <div className="font-display font-bold text-white">{skillRating}</div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="glass-card rounded-2xl p-5">
          <h3 className="font-display text-base font-bold text-white mb-4">
            Accuracy Across All 6 Games (%)
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={gameStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={12} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    border: '1px solid rgba(34,211,238,0.3)',
                    borderRadius: '12px',
                    color: '#f8fafc',
                  }}
                />
                <Bar dataKey="accuracy" fill="#22d3ee" radius={[6, 6, 0, 0]} name="Accuracy %" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5">
          <h3 className="font-display text-base font-bold text-white mb-4">
            Best Score by Game
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={gameStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    border: '1px solid rgba(168,85,247,0.3)',
                    borderRadius: '12px',
                    color: '#f8fafc',
                  }}
                />
                <Bar dataKey="bestScore" fill="#a855f7" radius={[6, 6, 0, 0]} name="Best Score" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Correct vs Incorrect Summary + Achievements */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="glass-card rounded-2xl p-5">
          <h3 className="font-display text-base font-bold text-white mb-4">
            Correct vs Incorrect
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-emerald-400">Correct Answers</span>
              <span className="font-mono-num font-bold text-white">{totalCorrect}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-rose-400">Incorrect Answers</span>
              <span className="font-mono-num font-bold text-white">{totalIncorrect}</span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-rose-500/30 overflow-hidden">
              <div
                className="h-full bg-emerald-400 transition-all"
                style={{
                  width: `${
                    totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0
                  }%`,
                }}
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 glass-card rounded-2xl p-5">
          <h3 className="font-display text-base font-bold text-white mb-4">
            Achievement Badges ({unlockedAchievements.length}/{ACHIEVEMENTS.length})
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {ACHIEVEMENTS.map((ach) => {
              const unlocked = unlockedAchievements.includes(ach.id);
              return (
                <div
                  key={ach.id}
                  className={`rounded-xl p-3 border transition ${
                    unlocked
                      ? 'bg-cyan-500/10 border-cyan-500/35'
                      : 'bg-white/5 border-white/10 opacity-50'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Award
                      className={`h-4 w-4 ${unlocked ? 'text-amber-400' : 'text-slate-500'}`}
                    />
                    <span className="text-xs font-bold text-white">{ach.title}</span>
                  </div>
                  <p className="text-[11px] text-slate-400">{ach.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
