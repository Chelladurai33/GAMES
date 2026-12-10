function hasPath(rows, cols, start, goal, blockedSet) {
  const queue = [start];
  const visited = new Set([`${start[0]},${start[1]}`]);
  const dirs = [
    [0, 1],
    [0, -1],
    [1, 0],
    [-1, 0],
  ];

  while (queue.length > 0) {
    const [r, c] = queue.shift();
    if (r === goal[0] && c === goal[1]) return true;
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      const k = `${nr},${nc}`;
      if (
        nr >= 0 &&
        nr < rows &&
        nc >= 0 &&
        nc < cols &&
        !blockedSet.has(k) &&
        !visited.has(k)
      ) {
        visited.add(k);
        queue.push([nr, nc]);
      }
    }
  }
  return false;
}

function getShortestPath(rows, cols, start, goal, blockedSet) {
  const queue = [[start]];
  const visited = new Set([`${start[0]},${start[1]}`]);
  const dirs = [
    [0, 1],
    [0, -1],
    [1, 0],
    [-1, 0],
  ];

  while (queue.length > 0) {
    const path = queue.shift();
    const [r, c] = path[path.length - 1];
    if (r === goal[0] && c === goal[1]) return path;
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      const k = `${nr},${nc}`;
      if (
        nr >= 0 &&
        nr < rows &&
        nc >= 0 &&
        nc < cols &&
        !blockedSet.has(k) &&
        !visited.has(k)
      ) {
        visited.add(k);
        queue.push([...path, [nr, nc]]);
      }
    }
  }
  return null;
}

export function generateMotionPuzzle(difficulty) {
  const cfg = {
    Easy: { rows: 5, cols: 4, obstacles: 6, blocks: 3 },
    Medium: { rows: 5, cols: 5, obstacles: 9, blocks: 4 },
    Hard: { rows: 6, cols: 5, obstacles: 12, blocks: 5 },
    Expert: { rows: 6, cols: 6, obstacles: 15, blocks: 6 },
  }[difficulty] || { rows: 5, cols: 4, obstacles: 6, blocks: 3 };

  const { rows, cols, obstacles: obsTarget, blocks: blockTarget } = cfg;
  const blockColors = ['#38bdf8', '#a855f7', '#10b981', '#f43f5e', '#f59e0b'];

  for (let attempt = 0; attempt < 30; attempt++) {
    const hole = [0, Math.floor(Math.random() * cols)];
    const ball = [rows - 1, Math.floor(Math.random() * cols)];
    const obsSet = new Set();
    const obstacles = [];

    // Place obstacles while keeping a valid path from ball to hole
    for (let i = 0; i < obsTarget * 3 && obstacles.length < obsTarget; i++) {
      const r = Math.floor(Math.random() * rows);
      const c = Math.floor(Math.random() * cols);
      const k = `${r},${c}`;
      if (
        (r === hole[0] && c === hole[1]) ||
        (r === ball[0] && c === ball[1]) ||
        obsSet.has(k)
      ) {
        continue;
      }
      obsSet.add(k);
      if (hasPath(rows, cols, ball, hole, obsSet)) {
        obstacles.push([r, c]);
      } else {
        obsSet.delete(k);
      }
    }

    // Find shortest path and place colored blocks directly on it so player must slide them
    const path = getShortestPath(rows, cols, ball, hole, obsSet);
    if (!path || path.length < 4) continue;

    const blocks = [];
    const blockSet = new Set();
    const interior = path.slice(1, path.length - 1);

    // Place blocks on the shortest path first
    for (let i = 0; i < interior.length && blocks.length < blockTarget; i++) {
      const [r, c] = interior[i];
      const k = `${r},${c}`;
      if (!blockSet.has(k)) {
        blockSet.add(k);
        blocks.push({
          id: `b${blocks.length}`,
          r,
          c,
          color: blockColors[blocks.length % blockColors.length],
        });
      }
    }

    // Fill remaining blocks in nearby cells
    for (let i = 0; i < 20 && blocks.length < blockTarget; i++) {
      const r = Math.floor(Math.random() * rows);
      const c = Math.floor(Math.random() * cols);
      const k = `${r},${c}`;
      if (
        (r === hole[0] && c === hole[1]) ||
        (r === ball[0] && c === ball[1]) ||
        obsSet.has(k) ||
        blockSet.has(k)
      ) {
        continue;
      }
      blockSet.add(k);
      blocks.push({
        id: `b${blocks.length}`,
        r,
        c,
        color: blockColors[blocks.length % blockColors.length],
      });
    }

    return {
      rows,
      cols,
      hole,
      ball,
      obstacles,
      blocks,
    };
  }

  // Fallback
  return {
    rows: 5,
    cols: 3,
    hole: [0, 1],
    ball: [4, 1],
    obstacles: [
      [1, 0],
      [1, 2],
      [3, 0],
      [3, 2],
    ],
    blocks: [
      { id: 'b0', r: 2, c: 1, color: '#38bdf8' },
      { id: 'b1', r: 1, c: 1, color: '#a855f7' },
    ],
  };
}
