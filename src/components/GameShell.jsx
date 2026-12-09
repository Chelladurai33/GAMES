import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Pause,
  Play,
  RotateCcw,
  LogOut,
  Timer,
  Flame,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Trophy,
  Zap,
  Target,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { DIFFICULTY_CONFIG } from '../utils/constants';
import { getPerformanceRating } from '../utils/scoring';
import CircularProgress from './CircularProgress';

export default function GameShell({
  title,
  subtitle,
  session,
  onRestart,
  children,
}) {
  const navigate = useNavigate();
  const {
    questionIndex,
    totalQuestions,
    difficulty,
    difficultyReached,
    score,
    streak,
    highestStreak,
    correctCount,
    incorrectCount,
    accuracy,
    avgResponseTime,
    timeLeft,
    timeLimit,
    timerEnabled,
    isPaused,
    setIsPaused,
    isFinished,
    feedback,
    difficultyNotice,
    nextQuestion,
  } = session;

  const diffStyle = DIFFICULTY_CONFIG[difficulty] || DIFFICULTY_CONFIG.Easy;
  const progressPct = Math.round(((questionIndex + (feedback ? 1 : 0)) / totalQuestions) * 100);

  // Keyboard shortcut: Enter to advance when feedback is visible
  useEffect(() => {
    const onKeyDown = (e) => {
      if (feedback && !isPaused && !isFinished && e.key === 'Enter') {
        e.preventDefault();
        nextQuestion();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [feedback, isPaused, isFinished, nextQuestion]);

  if (isFinished) {
    const rating = getPerformanceRating(accuracy);
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="mx-auto max-w-2xl glass-card rounded-2xl p-6 sm:p-8 border border-cyan-500/25"
      >
        <div className="text-center mb-6">
          <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-purple-600 shadow-lg shadow-cyan-500/25">
            <Trophy className="h-8 w-8 text-white" />
          </div>
          <h2 className="font-display text-2xl font-bold text-white">Session Complete!</h2>
          <p className="text-sm text-slate-400 mt-1">{title} — {rating}</p>
        </div>

        <div className="flex justify-center mb-6">
          <CircularProgress value={accuracy} size={110} strokeWidth={9} label="Accuracy" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
          <div className="rounded-xl bg-white/5 p-3.5 border border-white/10">
            <div className="text-xs text-slate-400">Total Points</div>
            <div className="font-mono-num text-xl font-bold text-cyan-300 mt-0.5">{score}</div>
          </div>
          <div className="rounded-xl bg-white/5 p-3.5 border border-white/10">
            <div className="text-xs text-slate-400">Correct / Wrong</div>
            <div className="font-mono-num text-xl font-bold text-white mt-0.5">
              <span className="text-emerald-400">{correctCount}</span> /{' '}
              <span className="text-rose-400">{incorrectCount}</span>
            </div>
          </div>
          <div className="rounded-xl bg-white/5 p-3.5 border border-white/10">
            <div className="text-xs text-slate-400">Avg Response</div>
            <div className="font-mono-num text-xl font-bold text-purple-300 mt-0.5">
              {avgResponseTime}s
            </div>
          </div>
          <div className="rounded-xl bg-white/5 p-3.5 border border-white/10">
            <div className="text-xs text-slate-400">Highest Streak</div>
            <div className="font-mono-num text-xl font-bold text-amber-400 mt-0.5">
              {highestStreak}
            </div>
          </div>
          <div className="rounded-xl bg-white/5 p-3.5 border border-white/10">
            <div className="text-xs text-slate-400">Difficulty Reached</div>
            <div className={`text-lg font-bold mt-0.5 ${DIFFICULTY_CONFIG[difficultyReached]?.color}`}>
              {difficultyReached}
            </div>
          </div>
          <div className="rounded-xl bg-white/5 p-3.5 border border-white/10">
            <div className="text-xs text-slate-400">Total Questions</div>
            <div className="font-mono-num text-xl font-bold text-white mt-0.5">
              {totalQuestions}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={onRestart}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 hover:brightness-110 transition"
          >
            <RotateCcw className="h-4 w-4" />
            Play Again
          </button>
          <button
            onClick={() => navigate('/games')}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold text-slate-200 hover:bg-white/15 transition"
          >
            All Games
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="w-full space-y-4">
      {/* Top HUD */}
      <div className="glass-card rounded-2xl p-4">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div>
            <h1 className="font-display text-lg sm:text-xl font-bold text-white">{title}</h1>
            <p className="text-xs text-slate-400">{subtitle}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPaused((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/15 transition"
            >
              {isPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              {isPaused ? 'Resume' : 'Pause'}
            </button>
            <button
              onClick={onRestart}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/15 transition"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Restart
            </button>
            <button
              onClick={() => navigate('/games')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-rose-500/15 border border-rose-500/30 px-3 py-1.5 text-xs font-medium text-rose-300 hover:bg-rose-500/25 transition"
            >
              <LogOut className="h-3.5 w-3.5" />
              Exit
            </button>
          </div>
        </div>

        {/* Metrics Row */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs">
          <div className="rounded-xl bg-white/5 px-3 py-2 border border-white/10 flex items-center justify-between">
            <span className="text-slate-400">Question</span>
            <span className="font-mono-num font-bold text-white">
              {questionIndex + 1}/{totalQuestions}
            </span>
          </div>
          <div className="rounded-xl bg-white/5 px-3 py-2 border border-white/10 flex items-center justify-between">
            <span className="text-slate-400">Level</span>
            <span className={`font-semibold ${diffStyle.color}`}>{difficulty}</span>
          </div>
          <div className="rounded-xl bg-white/5 px-3 py-2 border border-white/10 flex items-center justify-between">
            <span className="text-slate-400 flex items-center gap-1">
              <Zap className="h-3 w-3 text-cyan-400" /> Score
            </span>
            <span className="font-mono-num font-bold text-cyan-300">{score}</span>
          </div>
          <div className="rounded-xl bg-white/5 px-3 py-2 border border-white/10 flex items-center justify-between">
            <span className="text-slate-400 flex items-center gap-1">
              <Target className="h-3 w-3 text-emerald-400" /> Acc
            </span>
            <span className="font-mono-num font-bold text-emerald-300">{accuracy}%</span>
          </div>
          <div className="col-span-2 sm:col-span-1 rounded-xl bg-white/5 px-3 py-2 border border-white/10 flex items-center justify-between">
            <span className="text-slate-400 flex items-center gap-1">
              {timerEnabled ? (
                <>
                  <Timer className="h-3 w-3 text-amber-400" /> Time
                </>
              ) : (
                <>
                  <Flame className="h-3 w-3 text-amber-400" /> Streak
                </>
              )}
            </span>
            {timerEnabled ? (
              <span
                className={`font-mono-num font-bold ${
                  timeLeft <= 6 ? 'text-rose-400 animate-pulse' : 'text-amber-300'
                }`}
              >
                {timeLeft}s
              </span>
            ) : (
              <span className="font-mono-num font-bold text-amber-300">{streak}</span>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-3 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        {timerEnabled && (
          <div className="mt-1 h-1 w-full rounded-full bg-white/5 overflow-hidden">
            <div
              className={`h-full transition-all duration-1000 linear ${
                timeLeft <= 6 ? 'bg-rose-500' : 'bg-amber-400/70'
              }`}
              style={{ width: `${Math.max(0, (timeLeft / timeLimit) * 100)}%` }}
            />
          </div>
        )}
      </div>

      {/* Adaptive Difficulty Notification */}
      <AnimatePresence>
        {difficultyNotice && difficultyNotice.message && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`rounded-xl px-4 py-3 text-sm font-medium border ${
              difficultyNotice.direction === 'up'
                ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                : difficultyNotice.direction === 'down'
                ? 'bg-amber-500/15 border-amber-500/30 text-amber-300'
                : 'bg-cyan-500/15 border-cyan-500/30 text-cyan-300'
            }`}
          >
            {difficultyNotice.message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Game Area */}
      <div className="relative glass-card rounded-2xl p-5 sm:p-7 min-h-[340px]">
        {isPaused ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Pause className="h-12 w-12 text-cyan-400 mb-3" />
            <h3 className="font-display text-xl font-bold text-white">Game Paused</h3>
            <p className="text-sm text-slate-400 mt-1 mb-5">
              Timer is paused. Resume whenever you are ready.
            </p>
            <button
              onClick={() => setIsPaused(false)}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-2.5 text-sm font-semibold text-white"
            >
              <Play className="h-4 w-4" />
              Resume Game
            </button>
          </div>
        ) : (
          children
        )}
      </div>

      {/* Feedback & Next Question */}
      <AnimatePresence>
        {feedback && !isPaused && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`glass-card rounded-2xl p-4 sm:p-5 border ${
              feedback.isCorrect ? 'border-emerald-500/40' : 'border-rose-500/40'
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                {feedback.isCorrect ? (
                  <CheckCircle2 className="h-6 w-6 text-emerald-400 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="h-6 w-6 text-rose-400 shrink-0 mt-0.5" />
                )}
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`font-display font-bold ${
                        feedback.isCorrect ? 'text-emerald-300' : 'text-rose-300'
                      }`}
                    >
                      {feedback.isCorrect
                        ? `Correct! +${feedback.pointsEarned} pts`
                        : feedback.timedOut
                        ? 'Time Expired!'
                        : 'Incorrect'}
                    </span>
                  </div>
                  {feedback.explanation && (
                    <p className="text-sm text-slate-300 mt-1">{feedback.explanation}</p>
                  )}
                </div>
              </div>
              <button
                onClick={nextQuestion}
                className="shrink-0 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110 transition"
              >
                {questionIndex + 1 >= totalQuestions ? 'View Results' : 'Next Question'}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
