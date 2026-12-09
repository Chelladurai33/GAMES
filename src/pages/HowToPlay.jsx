import { GAMES } from '../utils/constants';

export default function HowToPlay() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">How to Play</h1>
        <p className="text-sm text-slate-400 mt-1">
          Master the rules, adaptive difficulty, and scoring system of Placement Gaming Arena.
        </p>
      </div>

      <div className="glass-card rounded-2xl p-6 border border-cyan-500/25 space-y-3">
        <h2 className="font-display text-lg font-bold text-cyan-300">
          Dynamic Adaptive Difficulty System
        </h2>
        <p className="text-sm text-slate-300 leading-relaxed">
          Every game starts at <strong>Easy</strong> (when Adaptive Mode is enabled). After every{' '}
          <strong>5 questions</strong>, your accuracy is evaluated:
        </p>
        <ul className="list-disc list-inside text-sm text-slate-300 space-y-1">
          <li>
            <strong className="text-emerald-400">80% or higher:</strong> Difficulty increases by 1
            level (up to Expert).
          </li>
          <li>
            <strong className="text-cyan-400">50% – 79%:</strong> Current difficulty is maintained.
          </li>
          <li>
            <strong className="text-amber-400">Below 50%:</strong> Difficulty decreases by 1 level
            (down to Easy).
          </li>
        </ul>
      </div>

      <div className="glass-card rounded-2xl p-6 space-y-2">
        <h2 className="font-display text-lg font-bold text-purple-300">Scoring System</h2>
        <p className="text-sm text-slate-300">
          Base points per correct answer: <strong>Easy = 10</strong>,{' '}
          <strong>Medium = 20</strong>, <strong>Hard = 30</strong>, <strong>Expert = 40</strong>.
          Fast responses earn up to a <strong>50% speed bonus</strong>. Incorrect answers award 0
          points.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {GAMES.map((g) => (
          <div key={g.id} className="glass-card rounded-2xl p-5">
            <h3 className="font-display text-base font-bold text-white">{g.title}</h3>
            <p className="text-xs text-cyan-400 mb-2">{g.subtitle}</p>
            <p className="text-sm text-slate-300">{g.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
