import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { useCustomization } from '../../context/CustomizationContext';

function playfulScore(a: string, b: string): number {
  const cleanA = a.trim().toLowerCase();
  const cleanB = b.trim().toLowerCase();
  if (!cleanA || !cleanB) return 0;

  // Easter egg: if Amanda is one of the names, always give an adorably high playful score!
  if (cleanA.includes('amanda') || cleanB.includes('amanda')) {
    const hash = Array.from(cleanA + cleanB).reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    return 94 + (hash % 7); // 94% - 100%
  }

  const combined = [cleanA, cleanB].sort().join('♥');
  let sum = 0;
  for (let i = 0; i < combined.length; i++) {
    sum = (sum * 31 + combined.charCodeAt(i)) % 10000;
  }
  return 68 + (sum % 32); // Playful range 68-99%
}

function getMessage(pct: number): string {
  if (pct >= 98) return 'Certified soulmate energy — even the stars are smiling at this! ✨';
  if (pct >= 90) return 'Two countries couldn’t slow this connection down for even a second. 💕';
  if (pct >= 80) return 'Warm laughs, late-night calls, and endless cute memories ahead! 🌙';
  return 'Sweet chemistry with room for a thousand more adventures together! 🌸';
}

export const LoveCalculator: React.FC = () => {
  const { boyfriendName, girlfriendName } = useCustomization();
  const [name1, setName1] = useState(boyfriendName === 'Me' ? '' : boyfriendName);
  const [name2, setName2] = useState(girlfriendName);
  const [result, setResult] = useState<number | null>(null);
  const [calculating, setCalculating] = useState(false);

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const first = name1.trim() || 'Me';
    const second = name2.trim() || 'Amanda';
    setCalculating(true);
    setResult(null);
    window.setTimeout(() => {
      setResult(playfulScore(first, second));
      setCalculating(false);
    }, 850);
  };

  return (
    <div className="mx-auto max-w-lg text-center">
      <p className="mb-6 text-sm text-[#f5e6f0]/75">
        Just for laughs and smiles — type any two names below to see what the universe playfully says!
      </p>

      <form onSubmit={handleCalculate} className="space-y-4">
        <div className="flex flex-col items-center gap-3 sm:flex-row">
          <input
            type="text"
            value={name1}
            onChange={(e) => setName1(e.target.value)}
            placeholder="Your name (India 🇮🇳)"
            aria-label="First name"
            className="w-full rounded-2xl border border-white/15 bg-white/6 px-4 py-3 text-center text-sm text-white placeholder:text-white/40 focus:border-pink-300/60 focus:outline-none"
          />
          <Heart className="h-6 w-6 shrink-0 fill-pink-300 text-pink-300" />
          <input
            type="text"
            value={name2}
            onChange={(e) => setName2(e.target.value)}
            placeholder="Her name (Indonesia 🇮🇩)"
            aria-label="Second name"
            className="w-full rounded-2xl border border-white/15 bg-white/6 px-4 py-3 text-center text-sm text-white placeholder:text-white/40 focus:border-pink-300/60 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={calculating}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-pink-300 via-rose-300 to-purple-300 px-8 py-3 text-sm font-semibold text-[#1a0b24] shadow-lg transition hover:scale-105 disabled:opacity-70"
        >
          <Sparkles className="h-4 w-4" />
          {calculating ? 'Asking the stars...' : 'Calculate Compatibility'}
        </button>
      </form>

      {/* Playful Gauge Result */}
      <div className="mt-8 min-h-[168px]">
        {calculating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-8"
          >
            <motion.div
              animate={{ scale: [1, 1.25, 1] }}
              transition={{ duration: 0.7, repeat: Infinity }}
              className="text-4xl"
            >
              💗
            </motion.div>
            <p className="mt-2 text-xs uppercase tracking-[0.2em] text-pink-200/80">
              Measuring heartbeats...
            </p>
          </motion.div>
        )}

        {result !== null && !calculating && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="rounded-3xl border border-pink-200/30 bg-white/6 p-6"
          >
            <div className="font-display text-6xl font-bold text-romantic">{result}%</div>
            <div className="mx-auto mt-3 h-3 max-w-xs overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${result}%` }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-pink-300 via-rose-400 to-purple-300"
              />
            </div>
            <p className="mt-4 font-script text-2xl text-[#fde6d8]">{getMessage(result)}</p>
            <p className="mt-2 text-[11px] text-white/45">
              Made purely for fun — real love isn&apos;t measured by an algorithm!
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};
