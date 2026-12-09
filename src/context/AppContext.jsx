import { createContext, useContext, useEffect, useState } from 'react';
import {
  loadAppState,
  recordCompletedSession,
  resetAppState,
  saveAppState,
} from '../utils/storage';
import { sound } from '../utils/sound';
import { getScoreBadge } from '../utils/constants';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [appState, setAppState] = useState(() => loadAppState());
  const [badgePromotion, setBadgePromotion] = useState(null);

  useEffect(() => {
    sound.setEnabled(appState.settings.soundEnabled);
    saveAppState(appState);
  }, [appState]);

  const updateProfile = (patch) => {
    setAppState((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...patch },
    }));
  };

  const updateSettings = (patch) => {
    setAppState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  };

  const toggleSound = () => {
    setAppState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        soundEnabled: !prev.settings.soundEnabled,
      },
    }));
  };

  const completeSession = (sessionResult) => {
    setAppState((prev) => {
      const prevTotal = (prev.history || []).reduce((s, h) => s + (h.score || 0), 0);
      const nextState = recordCompletedSession(prev, sessionResult);
      const nextTotal = (nextState.history || []).reduce((s, h) => s + (h.score || 0), 0);
      const prevBadge = getScoreBadge(prevTotal);
      const nextBadge = getScoreBadge(nextTotal);
      if (nextBadge.minScore > prevBadge.minScore) {
        setBadgePromotion({ from: prevBadge, to: nextBadge, totalScore: nextTotal });
        sound.levelUp();
      }
      return nextState;
    });
  };

  const resetProgress = () => {
    const fresh = resetAppState();
    setAppState(fresh);
  };

  return (
    <AppContext.Provider
      value={{
        appState,
        updateProfile,
        updateSettings,
        toggleSound,
        completeSession,
        resetProgress,
        badgePromotion,
        clearBadgePromotion: () => setBadgePromotion(null),
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
