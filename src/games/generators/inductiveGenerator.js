const GRID_SYMBOLS = [
  { id: 'plus', color: '#ea580c', name: 'Orange Cross' },
  { id: 'square', color: '#16a34a', name: 'Green Square' },
  { id: 'triangle', color: '#1e3a8a', name: 'Blue Triangle' },
  { id: 'circle', color: '#9333ea', name: 'Purple Circle' },
];

function randomSym(excludeId = null) {
  const pool = excludeId
    ? GRID_SYMBOLS.filter((s) => s.id !== excludeId)
    : GRID_SYMBOLS;
  return pool[Math.floor(Math.random() * pool.length)].id;
}

function makeEmptyGrid() {
  return Array.from({ length: 9 }, () => randomSym());
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const RULES = [
  {
    id: 'corners_same',
    description: 'All 4 corners of the 3×3 grid contain the exact same symbol.',
    generateValid: (symId) => {
      const g = makeEmptyGrid();
      const target = symId || randomSym();
      [0, 2, 6, 8].forEach((idx) => (g[idx] = target));
      return g;
    },
    generateInvalid: (symId) => {
      const g = makeEmptyGrid();
      const target = symId || randomSym();
      [0, 2, 6].forEach((idx) => (g[idx] = target));
      g[8] = randomSym(target);
      return g;
    },
  },
  {
    id: 'center_row_same',
    description: 'All 3 cells in the middle row contain the same symbol.',
    generateValid: (symId) => {
      const g = makeEmptyGrid();
      const target = symId || randomSym();
      [3, 4, 5].forEach((idx) => (g[idx] = target));
      return g;
    },
    generateInvalid: (symId) => {
      const g = makeEmptyGrid();
      const target = symId || randomSym();
      g[3] = target;
      g[4] = target;
      g[5] = randomSym(target);
      return g;
    },
  },
  {
    id: 'main_diagonal_same',
    description: 'The main diagonal (top-left to bottom-right) has the same symbol.',
    generateValid: (symId) => {
      const g = makeEmptyGrid();
      const target = symId || randomSym();
      [0, 4, 8].forEach((idx) => (g[idx] = target));
      return g;
    },
    generateInvalid: (symId) => {
      const g = makeEmptyGrid();
      const target = symId || randomSym();
      g[0] = target;
      g[4] = target;
      g[8] = randomSym(target);
      return g;
    },
  },
  {
    id: 'center_col_same',
    description: 'All 3 cells in the middle column contain the same symbol.',
    generateValid: (symId) => {
      const g = makeEmptyGrid();
      const target = symId || randomSym();
      [1, 4, 7].forEach((idx) => (g[idx] = target));
      return g;
    },
    generateInvalid: (symId) => {
      const g = makeEmptyGrid();
      const target = symId || randomSym();
      g[1] = target;
      g[4] = target;
      g[7] = randomSym(target);
      return g;
    },
  },
  {
    id: 'vertical_symmetry',
    description: 'The left column and right column are exact mirrors of each other.',
    generateValid: () => {
      const g = makeEmptyGrid();
      g[2] = g[0];
      g[5] = g[3];
      g[8] = g[6];
      return g;
    },
    generateInvalid: () => {
      const g = makeEmptyGrid();
      g[2] = g[0];
      g[5] = g[3];
      g[8] = randomSym(g[6]);
      return g;
    },
  },
];

export function generateInductiveQuestion(difficulty, usedSignatures = new Set()) {
  const rulePool =
    difficulty === 'Easy'
      ? RULES.slice(0, 3)
      : difficulty === 'Medium'
      ? RULES.slice(0, 4)
      : RULES;

  const rule = rulePool[Math.floor(Math.random() * rulePool.length)];
  const sym1 = randomSym();
  const sym2 = randomSym(sym1);

  const ref1 = rule.generateValid(sym1);
  const ref2 = rule.generateValid(sym2);

  const valid1 = { grid: rule.generateValid(randomSym()), isCorrect: true };
  const valid2 = { grid: rule.generateValid(randomSym()), isCorrect: true };
  const invalid1 = { grid: rule.generateInvalid(randomSym()), isCorrect: false };
  const invalid2 = { grid: rule.generateInvalid(randomSym()), isCorrect: false };

  const options = shuffle([valid1, valid2, invalid1, invalid2]);

  const sig = `${rule.id}_${Date.now()}_${Math.random()}`;
  usedSignatures.add(sig);

  return {
    signature: sig,
    references: [ref1, ref2],
    options,
    explanation: rule.description,
  };
}
