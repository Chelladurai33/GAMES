import { useMemo } from 'react';
import { motion } from 'framer-motion';

const COLORS = ['#22d3ee', '#a855f7', '#f59e0b', '#10b981', '#f43f5e', '#38bdf8', '#fde047'];

export default function ConfettiBlast() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 65 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        delay: Math.random() * 0.45,
        duration: 2.2 + Math.random() * 1.4,
        rotate: (Math.random() > 0.5 ? 1 : -1) * (180 + Math.random() * 360),
        xDrift: (Math.random() - 0.5) * 140,
        color: COLORS[i % COLORS.length],
        width: 7 + Math.floor(Math.random() * 7),
        height: 10 + Math.floor(Math.random() * 10),
      })),
    []
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: -30, x: 0, opacity: 1, rotate: 0, scale: 0.9 }}
          animate={{
            y: '105vh',
            x: p.xDrift,
            opacity: [1, 1, 0.85, 0],
            rotate: p.rotate,
            scale: 1,
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: 'easeIn',
          }}
          style={{
            position: 'absolute',
            left: p.left,
            top: 0,
            width: p.width,
            height: p.height,
            backgroundColor: p.color,
            borderRadius: '2px',
          }}
        />
      ))}
    </div>
  );
}
