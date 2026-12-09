const ALL_SHAPES = ['circle', 'plus', 'triangle', 'square', 'diamond', 'star'];

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function generateSwitchPuzzle(difficulty) {
  const count =
    difficulty === 'Easy'
      ? 4
      : difficulty === 'Medium'
      ? 4
      : difficulty === 'Hard'
      ? 5
      : 6;

  const topShapes = shuffle(ALL_SHAPES).slice(0, count);
  const indices = Array.from({ length: count }, (_, i) => i + 1);

  // Ensure permutation is not identity
  let perm = shuffle(indices);
  if (perm.every((v, i) => v === i + 1)) {
    [perm[0], perm[1]] = [perm[1], perm[0]];
  }

  const bottomShapes = perm.map((pos) => topShapes[pos - 1]);
  const answerCode = perm.join('');

  // Generate 3 distinct distractor codes
  const distractors = new Set();
  while (distractors.size < 3) {
    const d = shuffle(indices).join('');
    if (d !== answerCode) {
      distractors.add(d);
    }
  }

  const options = shuffle([answerCode, ...Array.from(distractors)]);

  return {
    topShapes,
    bottomShapes,
    answerCode,
    options,
    explanation: `Top positions 1–${count} map to bottom order ${answerCode} (${perm
      .map((p, i) => `#${i + 1}←${p}`)
      .join(', ')}).`,
  };
}
