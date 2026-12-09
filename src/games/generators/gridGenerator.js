export function generateGridPuzzle(difficulty) {
  const configs = {
    Easy: { size: 4, count: 3, memorizeMs: 2500 },
    Medium: { size: 5, count: 6, memorizeMs: 2200 },
    Hard: { size: 6, count: 10, memorizeMs: 2000 },
    Expert: { size: 7, count: 14, memorizeMs: 1800 },
  };
  const cfg = configs[difficulty] || configs.Easy;
  const totalCells = cfg.size * cfg.size;
  const indices = Array.from({ length: totalCells }, (_, i) => i);

  // Fisher-Yates shuffle
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }

  const targets = indices.slice(0, cfg.count).sort((a, b) => a - b);
  return {
    size: cfg.size,
    targets,
    memorizeMs: cfg.memorizeMs,
  };
}
