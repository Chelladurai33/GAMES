import { createContext, useContext, useEffect, useState } from 'react';
import {
  loadAppState,
  recordCompletedSession,
  resetAppState,
  saveAppState,
} from '../utils/storage';
import { sound } from '../utils/sound';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [appState, setAppState] = useState(() => loadAppState());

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
    setAppState((prev) => recordCompletedSession(prev, sessionResult));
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
