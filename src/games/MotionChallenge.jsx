import { useEffect, useState } from 'react';
import GameShell from '../components/GameShell';
import { useGameSession } from '../hooks/useGameSession';
import { generateMotionPuzzle } from './generators/motionGenerator';
import { sound } from '../utils/sound';

export default function MotionChallenge() {
  const session = useGameSession({
    gameId: 'motion',
    gameTitle: 'Motion Challenge',
    totalQuestions: 10,
  });

  const [puzzle, setPuzzle] = useState(() => generateMotionPuzzle(session.difficulty));
  const [ball, setBall] = useState(puzzle.ball);
  const [blocks, setBlocks] = useState(puzzle.blocks);
  const [selected, setSelected] = useState(null); // 'ball' | block.id
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    const next = generateMotionPuzzle(session.difficulty);
    setPuzzle(next);
    setBall(next.ball);
    setBlocks(next.blocks);
    setSelected(null);
    setMoves(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session.questionIndex]);

  const isOccupied = (r, c) => {
    if (puzzle.obstacles.some(([or, oc]) => or === r && oc === c)) return true;
    if (ball[0] === r && ball[1] === c) return true;
    if (blocks.some((b) => b.r === r && b.c === c)) return true;
    return false;
  };

  const handleCellClick = (r, c) => {
    if (session.feedback !== null || session.isPaused) return;

    // Select ball
    if (ball[0] === r && ball[1] === c) {
      sound.click();
      setSelected('ball');
      return;
    }

    // Select colored block
    const clickedBlock = blocks.find((b) => b.r === r && b.c === c);
    if (clickedBlock) {
      sound.click();
      setSelected(clickedBlock.id);
      return;
    }

    // Helper: check if straight-line path along row or col is clear
    const isLineClear = (fromR, fromC, toR, toC, allowHole = false) => {
      if (fromR !== toR && fromC !== toC) return false;
      if (fromR === toR && fromC === toC) return false;
      const dr = Math.sign(toR - fromR);
      const dc = Math.sign(toC - fromC);
      let cr = fromR + dr;
      let cc = fromC + dc;
      while (cr !== toR || cc !== toC) {
        if (isOccupied(cr, cc)) return false;
        cr += dr;
        cc += dc;
      }
      const isHole = puzzle.hole[0] === toR && puzzle.hole[1] === toC;
      if (isOccupied(toR, toC)) return false;
      if (isHole && !allowHole) return false;
      return true;
    };

    // Move selected item along clear row or column
    if (!selected) return;

    if (selected === 'ball') {
      const isHole = puzzle.hole[0] === r && puzzle.hole[1] === c;
      if (isLineClear(ball[0], ball[1], r, c, true)) {
        sound.click();
        setBall([r, c]);
        setMoves((m) => m + 1);
        if (isHole) {
          session.submitAnswer({
            isCorrect: true,
            explanation: `Goal reached in ${moves + 1} moves!`,
          });
        }
      }
      return;
    }

    const blk = blocks.find((b) => b.id === selected);
    if (blk) {
      if (isLineClear(blk.r, blk.c, r, c, false)) {
        sound.click();
        setBlocks((prev) =>
          prev.map((b) => (b.id === blk.id ? { ...b, r, c } : b))
        );
        setMoves((m) => m + 1);
      }
    }
  };

  const handleRestart = () => {
    session.restart();
    const next = generateMotionPuzzle('Easy');
    setPuzzle(next);
    setBall(next.ball);
    setBlocks(next.blocks);
    setSelected(null);
    setMoves(0);
  };

  return (
    <GameShell
      title="Motion Challenge – Path & Sliding"
      subtitle="Slide colored blocks out of the way and move the yellow ball into the black hole."
      session={session}
      onRestart={handleRestart}
    >
      <div className="flex flex-col items-center space-y-4">
        <div className="flex items-center gap-4 text-xs">
          <span className="rounded-full bg-white/10 px-3 py-1 text-slate-300">
            Moves: <strong className="font-mono-num text-cyan-300">{moves}</strong>
          </span>
          <span className="rounded-full bg-amber-500/15 border border-amber-500/30 px-3 py-1 text-amber-300">
            Click ball or block, then click any clear cell in its row or column
          </span>
        </div>

        <div
          className="grid gap-1.5 sm:gap-2 bg-slate-900/70 p-3 rounded-2xl border border-white/10"
          style={{ gridTemplateColumns: `repeat(${puzzle.cols}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: puzzle.rows * puzzle.cols }, (_, idx) => {
            const r = Math.floor(idx / puzzle.cols);
            const c = idx % puzzle.cols;
            const isObs = puzzle.obstacles.some(([or, oc]) => or === r && oc === c);
            const isHole = puzzle.hole[0] === r && puzzle.hole[1] === c;
            const isBall = ball[0] === r && ball[1] === c;
            const blk = blocks.find((b) => b.r === r && b.c === c);

            const isSelected =
              (selected === 'ball' && isBall) || (blk && selected === blk.id);

            return (
              <button
                key={`${r}-${c}`}
                type="button"
                onClick={() => handleCellClick(r, c)}
                disabled={isObs || session.feedback !== null}
                className={`h-13 w-13 sm:h-15 sm:w-15 rounded-xl border flex items-center justify-center transition ${isObs
                  ? 'bg-amber-900/90 border-amber-700 cursor-not-allowed text-amber-200 font-extrabold text-xl shadow-inner'
                  : isSelected
                    ? 'ring-2 ring-cyan-400 border-cyan-400 bg-white/10'
                    : 'bg-white/5 border-white/10 hover:border-cyan-400/40'
                  }`}
                style={blk ? { backgroundColor: blk.color, borderColor: 'rgba(255,255,255,0.3)' } : undefined}
              >
                {isObs && '✕'}
                {isHole && (
                  <span
                    className={`h-8 w-8 rounded-full bg-black border-2 border-slate-500 shadow-inner flex items-center justify-center ${
                      isBall ? 'ring-2 ring-emerald-400' : ''
                    }`}
                  >
                    {isBall && (
                      <span className="h-6 w-6 rounded-full bg-amber-400 shadow-lg shadow-amber-400/40 border-2 border-amber-200" />
                    )}
                  </span>
                )}
                {isBall && !isHole && (
                  <span className="h-8 w-8 rounded-full bg-amber-400 shadow-lg shadow-amber-400/40 border-2 border-amber-200" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </GameShell>
  );
}
