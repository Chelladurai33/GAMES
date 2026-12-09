import { useState } from 'react';
import { Trash2, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DIFFICULTIES } from '../utils/constants';

export default function Settings() {
  const { appState, updateProfile, updateSettings, resetProgress } = useApp();
  const [nameInput, setNameInput] = useState(appState.profile.displayName || 'Aspirant');
  const [savedToast, setSavedToast] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleSaveName = (e) => {
    e.preventDefault();
    updateProfile({ displayName: nameInput.trim() || 'Aspirant' });
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">Settings</h1>
        <p className="text-sm text-slate-400 mt-1">
          Customize your profile, difficulty behavior, timer, and audio preferences.
        </p>
      </div>

      {/* Profile */}
      <form onSubmit={handleSaveName} className="glass-card rounded-2xl p-5 space-y-3">
        <h2 className="font-display text-base font-bold text-white">Player Profile</h2>
        <div className="flex gap-2">
          <input
            type="text"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            maxLength={24}
            placeholder="Enter display name"
            className="flex-1 rounded-xl bg-slate-900 border border-white/15 px-3.5 py-2 text-sm text-white focus:outline-none focus:border-cyan-400"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-400 transition"
          >
            {savedToast ? <Check className="h-4 w-4" /> : null}
            {savedToast ? 'Saved' : 'Save'}
          </button>
        </div>
      </form>

      {/* Gameplay Preferences */}
      <div className="glass-card rounded-2xl p-5 space-y-4">
        <h2 className="font-display text-base font-bold text-white">Gameplay Preferences</h2>

        <label className="flex items-center justify-between cursor-pointer">
          <div>
            <div className="text-sm font-medium text-white">Sound Effects</div>
            <div className="text-xs text-slate-400">Play audio feedback for answers and level ups</div>
          </div>
          <input
            type="checkbox"
            checked={appState.settings.soundEnabled}
            onChange={(e) => updateSettings({ soundEnabled: e.target.checked })}
            className="h-4 w-4 accent-cyan-400"
          />
        </label>

        <label className="flex items-center justify-between cursor-pointer">
          <div>
            <div className="text-sm font-medium text-white">Adaptive Difficulty (Recommended)</div>
            <div className="text-xs text-slate-400">
              Automatically adjust difficulty every {appState.settings.adaptiveStep || 5} questions based on accuracy
            </div>
          </div>
          <input
            type="checkbox"
            checked={appState.settings.adaptiveMode}
            onChange={(e) => updateSettings({ adaptiveMode: e.target.checked })}
            className="h-4 w-4 accent-cyan-400"
          />
        </label>

        {appState.settings.adaptiveMode && (
          <div className="pt-2 border-t border-white/10 flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-white">Questions Per Level Check</div>
              <div className="text-xs text-slate-400">
                How many questions before difficulty can change
              </div>
            </div>
            <select
              value={appState.settings.adaptiveStep || 5}
              onChange={(e) => updateSettings({ adaptiveStep: Number(e.target.value) })}
              className="rounded-lg bg-slate-900 border border-white/15 px-3 py-1.5 text-sm text-white"
            >
              {[2, 3, 4, 5, 7, 10].map((n) => (
                <option key={n} value={n}>
                  Every {n} questions
                </option>
              ))}
            </select>
          </div>
        )}

        <label className="flex items-center justify-between cursor-pointer">
          <div>
            <div className="text-sm font-medium text-white">Countdown Timer</div>
            <div className="text-xs text-slate-400">
              Turn off to practice without time pressure
            </div>
          </div>
          <input
            type="checkbox"
            checked={appState.settings.timerEnabled}
            onChange={(e) => updateSettings({ timerEnabled: e.target.checked })}
            className="h-4 w-4 accent-cyan-400"
          />
        </label>

        {!appState.settings.adaptiveMode && (
          <div className="pt-2 border-t border-white/10 flex items-center justify-between">
            <div className="text-sm font-medium text-white">Manual Starting Difficulty</div>
            <select
              value={appState.settings.startingDifficulty}
              onChange={(e) => updateSettings({ startingDifficulty: e.target.value })}
              className="rounded-lg bg-slate-900 border border-white/15 px-3 py-1.5 text-sm text-white"
            >
              {DIFFICULTIES.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Reset Progress */}
      <div className="glass-card rounded-2xl p-5 border border-rose-500/25 space-y-3">
        <h2 className="font-display text-base font-bold text-rose-300">Danger Zone</h2>
        <p className="text-xs text-slate-400">
          Resetting clears all saved scores, practice history, streaks, and achievements from
          localStorage.
        </p>
        {!confirmReset ? (
          <button
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-rose-500/15 border border-rose-500/30 px-4 py-2 text-sm font-semibold text-rose-300 hover:bg-rose-500/25 transition"
          >
            <Trash2 className="h-4 w-4" />
            Reset All Progress
          </button>
        ) : (
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                resetProgress();
                setConfirmReset(false);
              }}
              className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-500"
            >
              Confirm Reset
            </button>
            <button
              onClick={() => setConfirmReset(false)}
              className="rounded-xl bg-white/10 px-4 py-2 text-sm text-slate-300 hover:bg-white/15"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
