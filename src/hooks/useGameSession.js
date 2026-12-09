import { useCallback, useEffect, useRef, useState } from 'react';
import { DIFFICULTIES, DIFFICULTY_CONFIG } from '../utils/constants';
import {
  calculateQuestionPoints,
  evaluateAdaptiveDifficulty,
  getPerformanceRating,
} from '../utils/scoring';
import { sound } from '../utils/sound';
import { useApp } from '../context/AppContext';

export function useGameSession({
  gameId,
  gameTitle,
  totalQuestions = 10,
  onQuestionAdvance,
}) {
  const { appState, completeSession } = useApp();
  const adaptiveMode = appState.settings.adaptiveMode;
  const adaptiveStep = appState.settings.adaptiveStep || 5;
  const timerEnabled = appState.settings.timerEnabled;
  const initialDifficulty = adaptiveMode
    ? 'Easy'
    : appState.settings.startingDifficulty || 'Easy';

  const [questionIndex, setQuestionIndex] = useState(0);
  const [difficulty, setDifficulty] = useState(initialDifficulty);
  const [difficultyReached, setDifficultyReached] = useState(initialDifficulty);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [highestStreak, setHighestStreak] = useState(0);
  const [results, setResults] = useState([]);
  const [isPaused, setIsPaused] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [feedback, setFeedback] = useState(null); // { isCorrect, explanation, pointsEarned, timedOut }
  const [difficultyNotice, setDifficultyNotice] = useState(null);

  const timeLimit = DIFFICULTY_CONFIG[difficulty]?.timeLimit ?? 40;
  const [timeLeft, setTimeLeft] = useState(timeLimit);
  const questionStartRef = useRef(Date.now());
  const sessionSavedRef = useRef(false);

  // Reset timer when question or difficulty changes
  const resetTimer = useCallback(
    (diff = difficulty) => {
      const limit = DIFFICULTY_CONFIG[diff]?.timeLimit ?? 40;
      setTimeLeft(limit);
      questionStartRef.current = Date.now();
    },
    [difficulty]
  );

  // Countdown effect
  useEffect(() => {
    if (!timerEnabled || isPaused || isFinished || feedback !== null) {
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        if (prev <= 6) {
          sound.tick();
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timerEnabled, isPaused, isFinished, feedback]);

  const submitAnswer = useCallback(
    ({ isCorrect, explanation = '', timedOut = false }) => {
      if (feedback !== null || isFinished) return;

      const elapsedSec = Math.max(
        0.5,
        Math.round(((Date.now() - questionStartRef.current) / 1000) * 10) / 10
      );
      const limit = DIFFICULTY_CONFIG[difficulty]?.timeLimit ?? 40;
      const pointsEarned = calculateQuestionPoints(
        difficulty,
        isCorrect,
        elapsedSec,
        timerEnabled ? limit : 0
      );

      if (isCorrect) {
        sound.correct();
      } else {
        sound.incorrect();
      }

      const newStreak = isCorrect ? streak + 1 : 0;
      const newHighestStreak = Math.max(highestStreak, newStreak);
      const newScore = Math.max(0, score + pointsEarned);

      const entry = {
        questionIndex,
        difficulty,
        isCorrect,
        responseTime: elapsedSec,
        pointsEarned,
      };
      const updatedResults = [...results, entry];

      setScore(newScore);
      setStreak(newStreak);
      setHighestStreak(newHighestStreak);
      setResults(updatedResults);
      setFeedback({
        isCorrect,
        explanation,
        pointsEarned,
        timedOut,
      });

      // Adaptive difficulty check every N questions
      if (adaptiveMode && updatedResults.length % adaptiveStep === 0) {
        const recentWindow = updatedResults.slice(-adaptiveStep);
        const evalResult = evaluateAdaptiveDifficulty(difficulty, recentWindow);
        if (evalResult.changed) {
          setDifficulty(evalResult.nextDifficulty);
          if (
            DIFFICULTIES.indexOf(evalResult.nextDifficulty) >
            DIFFICULTIES.indexOf(difficultyReached)
          ) {
            setDifficultyReached(evalResult.nextDifficulty);
          }
          if (evalResult.direction === 'up') sound.levelUp();
          else sound.levelDown();
        }
        setDifficultyNotice(evalResult);
      }
    },
    [
      feedback,
      isFinished,
      difficulty,
      timerEnabled,
      streak,
      highestStreak,
      score,
      questionIndex,
      results,
      adaptiveMode,
      difficultyReached,
    ]
  );

  // Handle timer expiration
  useEffect(() => {
    if (timerEnabled && timeLeft === 0 && feedback === null && !isFinished && !isPaused) {
      submitAnswer({
        isCorrect: false,
        explanation: 'Time expired before an answer was submitted.',
        timedOut: true,
      });
    }
  }, [timerEnabled, timeLeft, feedback, isFinished, isPaused, submitAnswer]);

  const nextQuestion = useCallback(() => {
    setDifficultyNotice(null);
    if (questionIndex + 1 >= totalQuestions) {
      setIsFinished(true);
      sound.gameOver();

      if (!sessionSavedRef.current) {
        sessionSavedRef.current = true;
        const correctCount = results.filter((r) => r.isCorrect).length;
        const accuracy =
          results.length > 0 ? Math.round((correctCount / results.length) * 100) : 0;
        const avgResponseTime =
          results.length > 0
            ? Math.round(
                (results.reduce((sum, r) => sum + r.responseTime, 0) / results.length) * 10
              ) / 10
            : 0;

        completeSession({
          id: `${gameId}_${Date.now()}`,
          gameId,
          gameTitle,
          date: new Date().toISOString(),
          totalQuestions: results.length,
          correctAnswers: correctCount,
          incorrectAnswers: results.length - correctCount,
          accuracy,
          score,
          avgResponseTime,
          highestStreak,
          difficultyReached,
          rating: getPerformanceRating(accuracy),
        });
      }
      return;
    }

    const nextIdx = questionIndex + 1;
    setQuestionIndex(nextIdx);
    setFeedback(null);
    resetTimer(difficulty);
    if (onQuestionAdvance) onQuestionAdvance(nextIdx, difficulty);
  }, [
    questionIndex,
    totalQuestions,
    results,
    completeSession,
    gameId,
    gameTitle,
    score,
    highestStreak,
    difficultyReached,
    resetTimer,
    difficulty,
    onQuestionAdvance,
  ]);

  const restart = useCallback(() => {
    sessionSavedRef.current = false;
    setQuestionIndex(0);
    setDifficulty(initialDifficulty);
    setDifficultyReached(initialDifficulty);
    setScore(0);
    setStreak(0);
    setHighestStreak(0);
    setResults([]);
    setIsPaused(false);
    setIsFinished(false);
    setFeedback(null);
    setDifficultyNotice(null);
    resetTimer(initialDifficulty);
  }, [initialDifficulty, resetTimer]);

  const correctCount = results.filter((r) => r.isCorrect).length;
  const accuracy =
    results.length > 0 ? Math.round((correctCount / results.length) * 100) : 0;
  const avgResponseTime =
    results.length > 0
      ? Math.round(
          (results.reduce((sum, r) => sum + r.responseTime, 0) / results.length) * 10
        ) / 10
      : 0;

  return {
    questionIndex,
    totalQuestions,
    difficulty,
    difficultyReached,
    score,
    streak,
    highestStreak,
    results,
    correctCount,
    incorrectCount: results.length - correctCount,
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
    submitAnswer,
    nextQuestion,
    restart,
  };
}
