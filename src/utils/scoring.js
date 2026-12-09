import { DIFFICULTIES, DIFFICULTY_CONFIG } from './constants';

export function calculateQuestionPoints(difficulty, isCorrect, responseTimeSec, timeLimitSec = 40) {
  if (!isCorrect) return 0;
  const base = DIFFICULTY_CONFIG[difficulty]?.basePoints ?? 10;
  if (!timeLimitSec || timeLimitSec <= 0) return base;
  const ratio = Math.max(0, Math.min(1, 1 - responseTimeSec / timeLimitSec));
  const speedBonus = Math.round(base * 0.5 * ratio);
  return Math.max(0, base + speedBonus);
}

export function evaluateAdaptiveDifficulty(currentDifficulty, windowResults) {
  if (!windowResults || windowResults.length === 0) {
    return {
      nextDifficulty: currentDifficulty,
      changed: false,
      direction: 'same',
      message: null,
      accuracy: 0,
    };
  }

  const correctCount = windowResults.filter((r) => r.isCorrect).length;
  const accuracy = Math.round((correctCount / windowResults.length) * 100);
  const currentIdx = DIFFICULTIES.indexOf(currentDifficulty);

  if (accuracy >= 80 && currentIdx < DIFFICULTIES.length - 1) {
    const nextDifficulty = DIFFICULTIES[currentIdx + 1];
    return {
      nextDifficulty,
      changed: true,
      direction: 'up',
      accuracy,
      message: `Excellent! Your accuracy is ${accuracy}%. Difficulty increased to ${nextDifficulty.toUpperCase()}!`,
    };
  }

  if (accuracy < 50 && currentIdx > 0) {
    const nextDifficulty = DIFFICULTIES[currentIdx - 1];
    return {
      nextDifficulty,
      changed: true,
      direction: 'down',
      accuracy,
      message: `Keep practising! Difficulty adjusted to ${nextDifficulty.toUpperCase()}.`,
    };
  }

  return {
    nextDifficulty: currentDifficulty,
    changed: false,
    direction: 'same',
    accuracy,
    message: `Steady pace (${accuracy}% accuracy). Maintaining ${currentDifficulty.toUpperCase()} difficulty.`,
  };
}

export function getPerformanceRating(accuracy) {
  if (accuracy >= 90) return 'S+ Elite';
  if (accuracy >= 80) return 'A+ Excellent';
  if (accuracy >= 70) return 'B+ Strong';
  if (accuracy >= 55) return 'C+ Developing';
  return 'Needs Practice';
}
