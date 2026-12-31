import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Play, RotateCcw, Trophy } from 'lucide-react';
import { useCustomization } from '../../context/CustomizationContext';

interface FallingHeart {
  id: number;
  x: number; // percentage 8..92
  y: number; // percentage 0..105
  speed: number; // % per second
  size: number;
  points: number;
  emoji: string;
  wobble: number;
}

interface PopFX {
  id: number;
  x: number;
  y: number;
  text: string;
}

const GAME_DURATION = 30;
const HEART_TYPES = [
  { emoji: '💗', points: 1, size: 34 },
  { emoji: '💖', points: 2, size: 36 },
  { emoji: '💕', points: 1, size: 32 },
  { emoji: '💘', points: 3, size: 38 },
  { emoji: '✨', points: 4, size: 30 },
];

export const CatchMyHearts: React.FC = () => {
  const { prefs, updatePrefs } = useCustomization();
  const [phase, setPhase] = useState<'idle' | 'playing' | 'ended'>('idle');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [hearts, setHearts] = useState<FallingHeart[]>([]);
  const [pops, setPops] = useState<PopFX[]>([]);

  const nextIdRef = useRef(1);
  const lastFrameRef = useRef<number | null>(null);
  const spawnAccumRef = useRef(0);
  const scoreRef = useRef(0);

  const highScore = prefs.catchHeartsHighScore ?? 0;

  const endGame = useCallback(() => {
    setPhase('ended');
    setHearts([]);
    if (scoreRef.current > (prefs.catchHeartsHighScore ?? 0)) {
      updatePrefs({ catchHeartsHighScore: scoreRef.current });
    }
  }, [prefs.catchHeartsHighScore, updatePrefs]);

  const startGame = () => {
    scoreRef.current = 0;
    setScore(0);
    setTimeLeft(GAME_DURATION);
    setHearts([]);
    setPops([]);
    spawnAccumRef.current = 0.5;
    lastFrameRef.current = null;
    setPhase('playing');
  };

  // Countdown timer
  useEffect(() => {
    if (phase !== 'playing') return;
    const id = window.setInterval(() => {
      setTimeLeft((t) => (t <= 1 ? 0 : t - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  // Trigger clean end-of-game transition outside state updater
  useEffect(() => {
    if (phase === 'playing' && timeLeft === 0) {
      endGame();
    }
  }, [phase, timeLeft, endGame]);

  // Animation & spawning loop
  useEffect(() => {
    if (phase !== 'playing') return;
    let rafId = 0;

    const tick = (now: number) => {
      if (lastFrameRef.current === null) lastFrameRef.current = now;
      const dt = Math.min(0.05, (now - lastFrameRef.current) / 1000);
      lastFrameRef.current = now;

      spawnAccumRef.current += dt;
      const shouldSpawn = spawnAccumRef.current >= 0.52;
      if (shouldSpawn) spawnAccumRef.current = 0;

      setHearts((prev) => {
        const moved = prev
          .map((h) => ({ ...h, y: h.y + h.speed * dt }))
          .filter((h) => h.y < 108);

        if (shouldSpawn) {
          const spec =
            HEART_TYPES[
              Math.random() < 0.08
                ? 4
                : Math.random() < 0.2
                  ? 3
                  : Math.floor(Math.random() * 3)
            ];
          moved.push({
            id: nextIdRef.current++,
            x: 8 + Math.random() * 82,
            y: -8,
            speed: 24 + Math.random() * 20,
            size: spec.size,
            points: spec.points,
            emoji: spec.emoji,
            wobble: Math.random() * Math.PI * 2,
          });
        }
        return moved;
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [phase]);

  const catchHeart = (h: FallingHeart) => {
    if (phase !== 'playing') return;
    setHearts((prev) => prev.filter((item) => item.id !== h.id));
    scoreRef.current += h.points;
    setScore(scoreRef.current);

    const fxId = nextIdRef.current++;
    setPops((prev) => [...prev, { id: fxId, x: h.x, y: h.y, text: `+${h.points}` }]);
    window.setTimeout(() => {
      setPops((prev) => prev.filter((p) => p.id !== fxId));
    }, 650);
  };

  return (
    <div className="flex flex-col">
      {/* Top stats bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="rounded-full border border-pink-200/25 bg-pink-300/12 px-3.5 py-1.5 text-xs font-semibold text-pink-100">
            Score: <span className="text-white">{score}</span>
          </span>
          <span
            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold ${
              timeLeft <= 7 && phase === 'playing'
                ? 'border-rose-300/60 bg-rose-500/25 text-rose-100'
                : 'border-white/15 bg-white/6 text-[#f5e6f0]'
            }`}
          >
            Time: {timeLeft}s
          </span>
        </div>

        <span className="inline-flex items-center gap-1.5 text-xs text-purple-200/85">
          <Trophy className="h-3.5 w-3.5 text-pink-300" />
          High Score: {highScore}
        </span>
      </div>

      {/* Arena */}
      <div className="relative h-[360px] w-full overflow-hidden rounded-3xl border border-pink-200/20 bg-[radial-gradient(ellipse_at_top,_rgba(244,114,182,0.18),_rgba(16,9,32,0.95)_70%)] select-none sm:h-[400px]">
        {/* Subtle floating stars */}
        <div className="pointer-events-none absolute inset-0 opacity-40" aria-hidden="true">
          {Array.from({ length: 18 }, (_, i) => (
            <span
              key={i}
              className="absolute h-1 w-1 rounded-full bg-white"
              style={{ left: `${(i * 17 + 5) % 95}%`, top: `${(i * 29 + 8) % 90}%` }}
            />
          ))}
        </div>

        {phase === 'playing' &&
          hearts.map((h) => (
            <button
              key={h.id}
              type="button"
              onPointerDown={() => catchHeart(h)}
              aria-label={`Catch heart worth ${h.points} points`}
              className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform active:scale-75"
              style={{
                left: `${h.x}%`,
                top: `${h.y}%`,
                fontSize: h.size,
                filter: 'drop-shadow(0 0 10px rgba(249,168,212,0.65))',
              }}
            >
              {h.emoji}
            </button>
          ))}

        {/* Pop points FX */}
        <AnimatePresence>
          {pops.map((p) => (
            <motion.span
              key={p.id}
              initial={{ opacity: 1, y: 0, scale: 0.9 }}
              animate={{ opacity: 0, y: -34, scale: 1.25 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="pointer-events-none absolute -translate-x-1/2 font-bold text-pink-200 drop-shadow"
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
            >
              {p.text}
            </motion.span>
          ))}
        </AnimatePresence>

        {/* Idle Overlay */}
        {phase === 'idle' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
            <Heart className="mb-3 h-12 w-12 fill-pink-300/85 text-pink-200" />
            <h4 className="font-display text-3xl font-semibold text-[#fff5ec]">Catch My Hearts</h4>
            <p className="mt-2 max-w-sm text-sm text-[#f5e6f0]/75">
              Tap or click the falling hearts before they slip away! Gold stars &amp; sparkles give bonus points. You have 30 seconds.
            </p>
            <button
              type="button"
              onClick={startGame}
              className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-pink-300 via-rose-300 to-purple-300 px-7 py-3 text-sm font-semibold text-[#1a0b24] shadow-lg transition hover:scale-105"
            >
              <Play className="h-4 w-4 fill-current" />
              Start Game
            </button>
          </div>
        )}

        {/* Ended Overlay */}
        {phase === 'ended' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute inset-0 flex flex-col items-center justify-center bg-[#0f081d]/75 p-6 text-center backdrop-blur-sm"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-pink-200">Time&apos;s Up!</p>
            <h4 className="mt-2 font-display text-4xl font-bold text-romantic sm:text-5xl">
              {score} Hearts Caught
            </h4>
            <p className="mt-3 max-w-sm font-script text-2xl text-[#fde6d8]">
              {score >= 30
                ? 'Okay wow, you caught my entire heart twice over! ❤️'
                : 'Every single heart you caught is already yours anyway. 💕'}
            </p>
            <button
              type="button"
              onClick={startGame}
              className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-pink-300 via-rose-300 to-purple-300 px-7 py-3 text-sm font-semibold text-[#1a0b24] shadow-lg transition hover:scale-105"
            >
              <RotateCcw className="h-4 w-4" />
              Play Again
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
};
