const STORAGE_KEY = 'pga_arena_state_v1';

const DEFAULT_STATE = {
  profile: {
    displayName: 'Aspirant',
    targetCompany: 'Placement Assessments',
  },
  settings: {
    soundEnabled: true,
    adaptiveMode: true,
    adaptiveStep: 5,
    startingDifficulty: 'Easy',
    timerEnabled: true,
  },
  bestScores: {},
  history: [],
  dailyStreak: {
    count: 0,
    lastPracticeDate: null,
  },
  unlockedAchievements: [],
};

export function loadAppState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      profile: { ...DEFAULT_STATE.profile, ...(parsed.profile || {}) },
      settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) },
      bestScores: parsed.bestScores || {},
      history: Array.isArray(parsed.history) ? parsed.history : [],
      dailyStreak: { ...DEFAULT_STATE.dailyStreak, ...(parsed.dailyStreak || {}) },
      unlockedAchievements: Array.isArray(parsed.unlockedAchievements)
        ? parsed.unlockedAchievements
        : [],
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

export function saveAppState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetAppState() {
  const fresh = structuredClone(DEFAULT_STATE);
  saveAppState(fresh);
  return fresh;
}

function getTodayDateString() {
  const now = new Date();
  return now.toISOString().slice(0, 10);
}

function getYesterdayDateString() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

export function recordCompletedSession(prevState, sessionResult) {
  const today = getTodayDateString();
  const yesterday = getYesterdayDateString();

  let newStreakCount = prevState.dailyStreak.count || 0;
  const lastDate = prevState.dailyStreak.lastPracticeDate;

  if (lastDate === today) {
    newStreakCount = Math.max(1, newStreakCount);
  } else if (lastDate === yesterday) {
    newStreakCount += 1;
  } else {
    newStreakCount = 1;
  }

  const prevBest = prevState.bestScores[sessionResult.gameId] || 0;
  const updatedBestScores = {
    ...prevState.bestScores,
    [sessionResult.gameId]: Math.max(prevBest, sessionResult.score),
  };

  const updatedHistory = [sessionResult, ...prevState.history].slice(0, 100);

  // Evaluate achievements
  const unlocked = new Set(prevState.unlockedAchievements || []);
  unlocked.add('first_victory');
  if (sessionResult.gameId === 'grid' && sessionResult.score >= 200) {
    unlocked.add('memory_master');
  }
  if (sessionResult.difficultyReached === 'Expert') {
    unlocked.add('logic_expert');
  }
  if (sessionResult.avgResponseTime > 0 && sessionResult.avgResponseTime < 5) {
    unlocked.add('speed_champion');
  }
  if (sessionResult.accuracy === 100) {
    unlocked.add('perfect_round');
  }
  if (updatedHistory.length >= 10) {
    unlocked.add('ten_games');
  }

  const nextState = {
    ...prevState,
    bestScores: updatedBestScores,
    history: updatedHistory,
    dailyStreak: {
      count: newStreakCount,
      lastPracticeDate: today,
    },
    unlockedAchievements: Array.from(unlocked),
  };

  saveAppState(nextState);
  return nextState;
}
