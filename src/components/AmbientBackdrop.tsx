import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

interface StarSpec {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
}

interface HeartSpec {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  drift: number;
}

export const AmbientBackdrop: React.FC = () => {
  const stars = useMemo<StarSpec[]>(
    () =>
      Array.from({ length: 52 }, (_, i) => ({
        id: i,
        left: `${(i * 19.7 + 7) % 100}%`,
        top: `${(i * 31.3 + 5) % 100}%`,
        size: i % 5 === 0 ? 3 : i % 3 === 0 ? 2 : 1.5,
        duration: 2.8 + (i % 6) * 0.7,
        delay: (i % 10) * 0.45,
        opacity: 0.35 + (i % 4) * 0.16,
      })),
    []
  );

  const hearts = useMemo<HeartSpec[]>(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        left: `${(i * 8.7 + 4) % 96}%`,
        size: 11 + (i % 4) * 4,
        duration: 16 + (i % 5) * 4,
        delay: i * 1.9,
        drift: (i % 2 === 0 ? 1 : -1) * (18 + (i % 3) * 10),
      })),
    []
  );

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Soft aurora glow orbs */}
      <motion.div
        className="absolute -left-32 -top-32 h-[34rem] w-[34rem] rounded-full blur-[120px]"
        style={{ background: 'radial-gradient(circle, rgba(167,139,250,0.22), transparent 70%)' }}
        animate={{ x: [0, 40, 0], y: [0, 28, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -right-24 top-[28%] h-[30rem] w-[30rem] rounded-full blur-[120px]"
        style={{ background: 'radial-gradient(circle, rgba(244,114,182,0.18), transparent 70%)' }}
        animate={{ x: [0, -35, 0], y: [0, 42, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 21, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[10%] left-[25%] h-[26rem] w-[26rem] rounded-full blur-[130px]"
        style={{ background: 'radial-gradient(circle, rgba(253,230,216,0.1), transparent 70%)' }}
        animate={{ x: [0, 30, 0], y: [0, -30, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Twinkling starfield */}
      {stars.map((s) => (
        <motion.span
          key={s.id}
          className="absolute rounded-full bg-[#fff5ec]"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            boxShadow:
              s.size >= 3 ? '0 0 10px rgba(255,245,236,0.9), 0 0 18px rgba(247,168,196,0.5)' : 'none',
          }}
          animate={{ opacity: [s.opacity * 0.25, s.opacity, s.opacity * 0.25], scale: [0.8, 1.2, 0.8] }}
          transition={{ duration: s.duration, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {/* Subtle floating hearts */}
      {hearts.map((h) => (
        <motion.span
          key={h.id}
          className="absolute -bottom-8 text-pink-300/25 select-none"
          style={{ left: h.left, fontSize: h.size }}
          animate={{
            y: ['0vh', '-112vh'],
            x: [0, h.drift, 0],
            opacity: [0, 0.35, 0.28, 0],
            rotate: [-8, 10, -6],
          }}
          transition={{
            duration: h.duration,
            delay: h.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          ♥
        </motion.span>
      ))}
    </div>
  );
};
