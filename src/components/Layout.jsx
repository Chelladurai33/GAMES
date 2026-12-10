import { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Gamepad2,
  History,
  BarChart3,
  HelpCircle,
  Settings,
  Volume2,
  VolumeX,
  Menu,
  X,
  Flame,
  Sparkles,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { getScoreBadge } from '../utils/constants';
import { sound } from '../utils/sound';
import ConfettiBlast from './ConfettiBlast';

const NAV_ITEMS = [
  { to: '/', label: 'Play Games', icon: Gamepad2 },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export default function Layout() {
  const { appState, toggleSound, badgePromotion, clearBadgePromotion } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const soundEnabled = appState.settings.soundEnabled;
  const displayName = appState.profile.displayName || 'Aspirant';
  const streak = appState.dailyStreak.count || 0;
  const totalScore = (appState.history || []).reduce((sum, h) => sum + (h.score || 0), 0);
  const badge = getScoreBadge(totalScore);

  const SidebarContent = () => (
    <div className="flex h-full flex-col justify-between p-4">
      <div>
        {/* Brand */}
        <div className="mb-6 flex items-center gap-3 px-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 shadow-lg shadow-cyan-500/25">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div>
            <div className="font-display text-sm font-bold tracking-tight text-white">
              PLACEMENT ARENA
            </div>
            <div className="text-[11px] text-cyan-400">Cognitive Practice Arena</div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="space-y-1">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={() => {
                sound.click();
                setMobileOpen(false);
              }}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/15 text-cyan-300 border border-cyan-500/30 shadow-sm shadow-cyan-500/10'
                    : 'text-slate-400 hover:bg-white/5 hover:text-slate-100 border border-transparent'
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Bottom Profile & Sound */}
      <div className="space-y-3 pt-4 border-t border-white/10">
        <div className="glass-card rounded-xl p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 text-sm font-bold text-white">
                {displayName.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-white">{displayName}</p>
                <span
                  className={`inline-block mt-0.5 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${badge.color}`}
                >
                  {badge.title}
                </span>
                <p className="flex items-center gap-1 text-[11px] text-amber-400 mt-1">
                  <Flame className="h-3 w-3" />
                  <span>{streak}d streak • {totalScore} pts</span>
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                toggleSound();
              }}
              title={soundEnabled ? 'Mute sound' : 'Unmute sound'}
              className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-cyan-300 transition-colors"
            >
              {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="relative min-h-screen bg-[#050816] text-slate-100 flex">
      {/* Animated Background Orbs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="bg-orb-1 absolute -top-24 -left-24 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="bg-orb-2 absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-purple-600/10 blur-[130px]" />
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-white/10 bg-[#070b1d]/80 backdrop-blur-xl z-20 sticky top-0 h-screen">
        <SidebarContent />
      </aside>

      {/* Mobile Header + Drawer */}
      <div className="flex-1 flex flex-col min-w-0 z-10">
        <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between border-b border-white/10 bg-[#070b1d]/90 backdrop-blur-xl px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-purple-600">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <span className="font-display text-sm font-bold text-white">PLACEMENT ARENA</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={toggleSound}
              className="rounded-lg p-2 text-slate-300 hover:bg-white/10"
              aria-label="Toggle sound"
            >
              {soundEnabled ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
            </button>
            <button
              onClick={() => setMobileOpen(true)}
              className="rounded-lg p-2 text-slate-300 hover:bg-white/10"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </header>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 lg:hidden bg-black/70 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            >
              <motion.div
                initial={{ x: -280 }}
                animate={{ x: 0 }}
                exit={{ x: -280 }}
                transition={{ type: 'spring', damping: 26, stiffness: 260 }}
                className="h-full w-64 bg-[#070b1d] border-r border-white/10"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex justify-end p-2">
                  <button
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg p-2 text-slate-400 hover:text-white"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <SidebarContent />
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <main className="flex-1 p-4 sm:p-6 w-full">
          {badgePromotion && <ConfettiBlast />}
          <AnimatePresence>
            {badgePromotion && (
              <motion.div
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -15, scale: 0.95 }}
                className="mb-5 glass-card rounded-2xl p-4 sm:p-5 border border-amber-400/50 bg-gradient-to-r from-amber-500/15 via-purple-500/15 to-cyan-500/15 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg shadow-amber-500/15"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 shadow-md">
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="font-display text-base sm:text-lg font-bold text-white">
                      Congratulations! Rank Up!
                    </div>
                    <p className="text-xs sm:text-sm text-slate-200">
                      You&apos;ve been promoted from{' '}
                      <span className="font-semibold text-slate-300">{badgePromotion.from.title}</span>{' '}
                      to{' '}
                      <span className="font-bold text-amber-300">{badgePromotion.to.title}</span>{' '}
                      ({badgePromotion.totalScore} total pts)!
                    </p>
                  </div>
                </div>
                <button
                  onClick={clearBadgePromotion}
                  className="shrink-0 rounded-xl bg-white/15 hover:bg-white/25 px-4 py-2 text-xs font-semibold text-white transition"
                >
                  Awesome!
                </button>
              </motion.div>
            )}
          </AnimatePresence>
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
