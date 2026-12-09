function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function generateDigitQuestion(difficulty, usedSignatures = new Set()) {
  for (let attempt = 0; attempt < 25; attempt++) {
    const q = buildDigit(difficulty);
    if (!usedSignatures.has(q.signature)) {
      usedSignatures.add(q.signature);
      return q;
    }
  }
  return buildDigit(difficulty);
}

function buildDigit(difficulty) {
  if (difficulty === 'Easy') {
    const a = 12 + Math.floor(Math.random() * 30);
    const b = 5 + Math.floor(Math.random() * 20);
    const op = Math.random() > 0.5 ? '+' : '-';
    const ans = op === '+' ? a + b : a - b;
    const options = shuffle([ans, ans + 2, ans - 3, ans + 5]);
    return {
      signature: `easy_${a}_${op}_${b}`,
      prompt: `Solve: ${a} ${op} ${b} = ?`,
      options,
      answer: ans,
      explanation: `${a} ${op} ${b} = ${ans}.`,
    };
  }

  if (difficulty === 'Medium') {
    const start = 3 + Math.floor(Math.random() * 8);
    const mult = 2;
    const add = 1 + Math.floor(Math.random() * 3);
    const s1 = start;
    const s2 = s1 * mult + add;
    const s3 = s2 * mult + add;
    const s4 = s3 * mult + add;
    const ans = s4 * mult + add;
    const options = shuffle([ans, ans + 2, ans - 4, ans + 6]);
    return {
      signature: `med_${s1}_${add}`,
      prompt: `Find the missing number: ${s1}, ${s2}, ${s3}, ${s4}, ?`,
      options,
      answer: ans,
      explanation: `Each term is (previous × ${mult}) + ${add}. So (${s4} × ${mult}) + ${add} = ${ans}.`,
    };
  }

  if (difficulty === 'Hard') {
    const a = 4 + Math.floor(Math.random() * 9);
    const b = 3 + Math.floor(Math.random() * 8);
    const c = 2 + Math.floor(Math.random() * 6);
    const ans = a * b + c * c;
    const options = shuffle([ans, ans + 3, ans - 5, ans + 8]);
    return {
      signature: `hard_${a}_${b}_${c}`,
      prompt: `Evaluate: (${a} × ${b}) + ${c}² = ?`,
      options,
      answer: ans,
      explanation: `${a} × ${b} = ${a * b}, and ${c}² = ${c * c}. Total = ${ans}.`,
    };
  }

  // Expert: Operator / Missing factor puzzle
  const x = 5 + Math.floor(Math.random() * 12);
  const y = 3 + Math.floor(Math.random() * 7);
  const z = 4 + Math.floor(Math.random() * 10);
  const rhs = x * y - z;
  const options = shuffle([x, x + 2, x - 1, x + 4]);
  return {
    signature: `exp_${x}_${y}_${z}`,
    prompt: `Find the missing value (?): (? × ${y}) - ${z} = ${rhs}`,
    options,
    answer: x,
    explanation: `(? × ${y}) = ${rhs} + ${z} = ${rhs + z}. Dividing by ${y} gives ${x}.`,
  };
}
