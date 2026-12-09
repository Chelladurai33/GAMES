export const DIFFICULTIES = ['Easy', 'Medium', 'Hard', 'Expert'];

export const DIFFICULTY_CONFIG = {
  Easy: {
    label: 'Easy',
    basePoints: 10,
    timeLimit: 35,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/15',
    border: 'border-emerald-500/30',
  },
  Medium: {
    label: 'Medium',
    basePoints: 20,
    timeLimit: 40,
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/15',
    border: 'border-cyan-500/30',
  },
  Hard: {
    label: 'Hard',
    basePoints: 30,
    timeLimit: 45,
    color: 'text-purple-400',
    bg: 'bg-purple-500/15',
    border: 'border-purple-500/30',
  },
  Expert: {
    label: 'Expert',
    basePoints: 40,
    timeLimit: 50,
    color: 'text-rose-400',
    bg: 'bg-rose-500/15',
    border: 'border-rose-500/30',
  },
};

export const GAMES = [
  {
    id: 'grid',
    title: 'Grid Challenge',
    subtitle: 'Visual Memory & Position Recall',
    category: 'Memory',
    description:
      'Memorize highlighted cells on a dynamic grid before they vanish, then recall their exact positions.',
    accent: 'from-cyan-500 to-blue-600',
    glow: 'shadow-cyan-500/20',
    badgeColor: 'text-cyan-300 bg-cyan-500/15 border-cyan-500/30',
    route: '/games/grid',
    questionsPerSession: 10,
    tags: ['Cognitive', 'Visual Memory'],
  },
  {
    id: 'inductive',
    title: 'Inductive Reasoning',
    subtitle: 'Pattern & Sequence Recognition',
    category: 'Logic',
    description:
      'Decode shape, rotation, color, and number sequences to predict the next logical element.',
    accent: 'from-purple-500 to-indigo-600',
    glow: 'shadow-purple-500/20',
    badgeColor: 'text-purple-300 bg-purple-500/15 border-purple-500/30',
    route: '/games/inductive',
    questionsPerSession: 10,
    tags: ['Cognitive', 'Pattern Logic'],
  },
  {
    id: 'geosudo',
    title: 'Deductive Challenge',
    subtitle: 'Deductive Symbol Sudoku',
    category: 'Deduction',
    description:
      'Complete 4×4 and 6×6 geometric symbol grids so every row and column contains each symbol once.',
    accent: 'from-emerald-500 to-teal-600',
    glow: 'shadow-emerald-500/20',
    badgeColor: 'text-emerald-300 bg-emerald-500/15 border-emerald-500/30',
    route: '/games/geosudo',
    questionsPerSession: 8,
    tags: ['Cognitive', 'Deduction'],
  },
  {
    id: 'motion',
    title: 'Motion Challenge',
    subtitle: 'Spatial Object Tracking',
    category: 'Spatial',
    description:
      'Track multiple colored objects moving across a grid with obstacles and direction changes.',
    accent: 'from-amber-500 to-orange-600',
    glow: 'shadow-amber-500/20',
    badgeColor: 'text-amber-300 bg-amber-500/15 border-amber-500/30',
    route: '/games/motion',
    questionsPerSession: 10,
    tags: ['Cognitive', 'Spatial'],
  },
  {
    id: 'switch',
    title: 'Switch Challenge',
    subtitle: 'Logical State Switching',
    category: 'Decision',
    description:
      'Analyze how interconnected switches transform colors, shapes, and positions to match the target.',
    accent: 'from-pink-500 to-rose-600',
    glow: 'shadow-pink-500/20',
    badgeColor: 'text-pink-300 bg-pink-500/15 border-pink-500/30',
    route: '/games/switch',
    questionsPerSession: 10,
    tags: ['Cognitive', 'Switching'],
  },
  {
    id: 'digit',
    title: 'Digit Challenge',
    subtitle: 'Numerical Reasoning & Speed',
    category: 'Numerical',
    description:
      'Solve missing-number puzzles, series, and operator equations under time pressure.',
    accent: 'from-sky-500 to-violet-600',
    glow: 'shadow-sky-500/20',
    badgeColor: 'text-sky-300 bg-sky-500/15 border-sky-500/30',
    route: '/games/digit',
    questionsPerSession: 10,
    tags: ['Cognitive', 'Numerical'],
  },
];

export const ACHIEVEMENTS = [
  {
    id: 'first_victory',
    title: 'First Victory',
    description: 'Complete your first practice session.',
    icon: 'Trophy',
  },
  {
    id: 'memory_master',
    title: 'Memory Master',
    description: 'Score 200+ points in Grid Challenge.',
    icon: 'Brain',
  },
  {
    id: 'logic_expert',
    title: 'Logic Expert',
    description: 'Reach Expert difficulty in any game.',
    icon: 'Zap',
  },
  {
    id: 'speed_champion',
    title: 'Speed Champion',
    description: 'Finish a session with average response time under 5s.',
    icon: 'Timer',
  },
  {
    id: 'perfect_round',
    title: 'Perfect Round',
    description: 'Achieve 100% accuracy in any completed session.',
    icon: 'Sparkles',
  },
  {
    id: 'ten_games',
    title: '10 Games Completed',
    description: 'Complete 10 total practice sessions.',
    icon: 'Award',
  },
];

export const SCORE_BADGES = [
  { minScore: 10000, title: 'Mythic Legend', color: 'text-rose-300 bg-rose-500/20 border-rose-400/40' },
  { minScore: 5000, title: 'Diamond Grandmaster', color: 'text-cyan-300 bg-cyan-500/20 border-cyan-400/40' },
  { minScore: 2000, title: 'Platinum Master', color: 'text-purple-300 bg-purple-500/20 border-purple-400/40' },
  { minScore: 1000, title: 'Gold Tactician', color: 'text-amber-300 bg-amber-500/20 border-amber-400/40' },
  { minScore: 500, title: 'Silver Strategist', color: 'text-slate-200 bg-slate-400/20 border-slate-300/40' },
  { minScore: 100, title: 'Bronze Challenger', color: 'text-orange-300 bg-orange-500/20 border-orange-400/40' },
];

export function getScoreBadge(totalScore) {
  for (const badge of SCORE_BADGES) {
    if (totalScore >= badge.minScore) return badge;
  }
  return { minScore: 0, title: 'Rookie', color: 'text-slate-400 bg-white/5 border-white/15' };
}

export function getPerformanceLevel(overallAccuracy, totalGames) {
  if (totalGames === 0) return 'Rookie';
  if (overallAccuracy >= 85 && totalGames >= 8) return 'Grandmaster';
  if (overallAccuracy >= 75 && totalGames >= 5) return 'Pro';
  if (overallAccuracy >= 60 && totalGames >= 2) return 'Challenger';
  return 'Apprentice';
}
