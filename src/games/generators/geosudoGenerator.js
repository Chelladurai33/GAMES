export const GEO_SYMBOLS = [
  { id: 'circle', label: 'Circle', color: '#65a30d' },
  { id: 'triangle', label: 'Triangle', color: '#1d4ed8' },
  { id: 'square', label: 'Square', color: '#dc2626' },
  { id: 'diamond', label: 'Diamond', color: '#f59e0b' },
  { id: 'star', label: 'Star', color: '#9333ea' },
  { id: 'hex', label: 'Hexagon', color: '#0891b2' },
];

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function generateGeoSudoPuzzle(difficulty) {
  const size =
    difficulty === 'Easy'
      ? 3
      : difficulty === 'Medium'
      ? 4
      : difficulty === 'Hard'
      ? 5
      : 6;

  const symbols = GEO_SYMBOLS.slice(0, size);
  const rowOrder = shuffle(Array.from({ length: size }, (_, i) => i));
  const colOrder = shuffle(Array.from({ length: size }, (_, i) => i));
  const symOrder = shuffle(symbols);

  const solution = rowOrder.map((r) =>
    colOrder.map((c) => symOrder[(r + c) % size].id)
  );

  // Pick one target cell '?'
  const targetRow = Math.floor(Math.random() * size);
  const targetCol = Math.floor(Math.random() * size);
  const answer = solution[targetRow][targetCol];

  // Reveal enough clues in the target row and column (and a few others) so '?' is uniquely deducible
  const grid = Array.from({ length: size }, () => Array(size).fill(null));
  for (let c = 0; c < size; c++) {
    if (c !== targetCol && Math.random() > 0.25) {
      grid[targetRow][c] = solution[targetRow][c];
    }
  }
  for (let r = 0; r < size; r++) {
    if (r !== targetRow && Math.random() > 0.25) {
      grid[r][targetCol] = solution[r][targetCol];
    }
  }
  // Ensure at least size - 1 clues exist across target row + target col
  let clueCount = 0;
  for (let i = 0; i < size; i++) {
    if (grid[targetRow][i]) clueCount++;
    if (grid[i][targetCol]) clueCount++;
  }
  if (clueCount < size - 1) {
    for (let c = 0; c < size; c++) {
      if (c !== targetCol) grid[targetRow][c] = solution[targetRow][c];
    }
  }

  return {
    size,
    symbols,
    grid,
    targetRow,
    targetCol,
    answer,
    explanation: `In row ${targetRow + 1} and column ${targetCol + 1}, each symbol appears once. The missing symbol at '?' is ${
      symbols.find((s) => s.id === answer)?.label || answer
    }.`,
  };
}
