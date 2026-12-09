export default function GamePreviewIcon({ gameId }) {
  if (gameId === 'geosudo') {
    return (
      <div className="h-24 w-24 rounded-2xl bg-gradient-to-br from-blue-900 to-indigo-950 border-2 border-cyan-400/40 p-2 shadow-lg shadow-blue-500/20 grid grid-cols-3 gap-1">
        <div className="rounded bg-white/90" />
        <div className="rounded bg-white/90 flex items-center justify-center">
          <div className="h-3 w-3 rounded-full bg-lime-600" />
        </div>
        <div className="rounded bg-white/90" />
        <div className="rounded bg-white/90 flex items-center justify-center">
          <div className="h-3 w-3 bg-red-600 rounded-xs" />
        </div>
        <div className="rounded bg-white/90" />
        <div className="rounded bg-white/90" />
        <div className="rounded bg-cyan-400/25 border border-cyan-300 flex items-center justify-center text-xs font-bold text-cyan-200">
          ?
        </div>
        <div className="rounded bg-white/90" />
        <div className="rounded bg-white/90 flex items-center justify-center">
          <div className="w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-b-[9px] border-b-blue-700" />
        </div>
      </div>
    );
  }

  if (gameId === 'switch') {
    return (
      <div className="h-24 w-24 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-700 border-2 border-sky-300/50 p-2 shadow-lg shadow-sky-500/25 flex flex-col items-center justify-between">
        <div className="flex gap-1">
          <div className="h-3.5 w-3.5 rounded-sm bg-white flex items-center justify-center">
            <div className="h-2 w-2 rounded-full bg-lime-500" />
          </div>
          <div className="h-3.5 w-3.5 rounded-sm bg-white flex items-center justify-center">
            <div className="h-2 w-2 bg-lime-500" />
          </div>
          <div className="h-3.5 w-3.5 rounded-sm bg-white flex items-center justify-center">
            <div className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[7px] border-b-lime-500" />
          </div>
        </div>
        <div className="rounded bg-white/95 px-2 py-0.5 font-mono-num text-[10px] font-bold text-slate-900">
          3142
        </div>
        <div className="flex gap-1">
          <div className="h-3.5 w-3.5 rounded-sm bg-white flex items-center justify-center">
            <div className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[7px] border-b-lime-500" />
          </div>
          <div className="h-3.5 w-3.5 rounded-sm bg-white flex items-center justify-center">
            <div className="h-2 w-2 rounded-full bg-lime-500" />
          </div>
          <div className="h-3.5 w-3.5 rounded-sm bg-white flex items-center justify-center">
            <div className="h-2 w-2 bg-lime-500" />
          </div>
        </div>
      </div>
    );
  }

  if (gameId === 'inductive') {
    return (
      <div className="h-24 w-24 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-purple-400/40 p-2 shadow-lg shadow-purple-500/20 grid grid-cols-3 gap-1">
        <div className="rounded bg-white/95 flex items-center justify-center">
          <div className="h-2.5 w-2.5 bg-orange-600 rounded-xs" />
        </div>
        <div className="rounded bg-white/95 flex items-center justify-center">
          <div className="h-2.5 w-2.5 rounded-full bg-purple-600" />
        </div>
        <div className="rounded bg-white/95 flex items-center justify-center">
          <div className="h-2.5 w-2.5 bg-orange-600 rounded-xs" />
        </div>
        <div className="rounded bg-white/95 flex items-center justify-center">
          <div className="h-2.5 w-2.5 bg-green-600 rounded-xs" />
        </div>
        <div className="rounded bg-white/95 flex items-center justify-center">
          <div className="h-2.5 w-2.5 bg-blue-600 rounded-full" />
        </div>
        <div className="rounded bg-white/95 flex items-center justify-center">
          <div className="h-2.5 w-2.5 bg-green-600 rounded-xs" />
        </div>
        <div className="rounded bg-white/95 flex items-center justify-center">
          <div className="h-2.5 w-2.5 bg-orange-600 rounded-xs" />
        </div>
        <div className="rounded bg-white/95 flex items-center justify-center">
          <div className="h-2.5 w-2.5 rounded-full bg-purple-600" />
        </div>
        <div className="rounded bg-white/95 flex items-center justify-center">
          <div className="h-2.5 w-2.5 bg-orange-600 rounded-xs" />
        </div>
      </div>
    );
  }

  if (gameId === 'motion') {
    return (
      <div className="h-24 w-24 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-950 border-2 border-amber-400/40 p-2 shadow-lg shadow-amber-500/20 grid grid-cols-3 gap-1">
        <div className="rounded bg-white/10" />
        <div className="rounded bg-white/10 flex items-center justify-center">
          <div className="h-3 w-3 rounded-full bg-black border border-slate-500" />
        </div>
        <div className="rounded bg-white/10" />
        <div className="rounded bg-sky-400" />
        <div className="rounded bg-slate-700 flex items-center justify-center text-[9px] text-slate-300 font-bold">
          ✕
        </div>
        <div className="rounded bg-purple-500" />
        <div className="rounded bg-white/10 flex items-center justify-center">
          <div className="h-3 w-3 rounded-full bg-amber-400" />
        </div>
        <div className="rounded bg-white/10" />
        <div className="rounded bg-slate-700 flex items-center justify-center text-[9px] text-slate-300 font-bold">
          ✕
        </div>
      </div>
    );
  }

  if (gameId === 'grid') {
    return (
      <div className="h-24 w-24 rounded-2xl bg-gradient-to-br from-cyan-950 to-slate-900 border-2 border-cyan-400/40 p-2 shadow-lg shadow-cyan-500/20 grid grid-cols-3 gap-1">
        <div className="rounded bg-cyan-400 shadow-sm shadow-cyan-400/50" />
        <div className="rounded bg-white/10" />
        <div className="rounded bg-white/10" />
        <div className="rounded bg-white/10" />
        <div className="rounded bg-cyan-400 shadow-sm shadow-cyan-400/50" />
        <div className="rounded bg-white/10" />
        <div className="rounded bg-white/10" />
        <div className="rounded bg-white/10" />
        <div className="rounded bg-cyan-400 shadow-sm shadow-cyan-400/50" />
      </div>
    );
  }

  // digit
  return (
    <div className="h-24 w-24 rounded-2xl bg-gradient-to-br from-violet-900 to-indigo-950 border-2 border-violet-400/40 p-2 shadow-lg shadow-violet-500/20 flex flex-col items-center justify-center gap-1">
      <div className="font-mono-num text-xs font-bold text-cyan-300">4 × 7 + ?</div>
      <div className="rounded-lg bg-white/10 px-2.5 py-0.5 font-mono-num text-sm font-bold text-white">
        = 35
      </div>
    </div>
  );
}
