import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Sparkles, Trophy } from 'lucide-react';
import { useCustomization } from '../../context/CustomizationContext';

interface CardItem {
  id: number;
  symbol: string;
  label: string;
  flipped: boolean;
  matched: boolean;
}

const SYMBOLS = [
  { symbol: '🌹', label: 'Rose' },
  { symbol: '💖', label: 'Heart' },
  { symbol: '🌙', label: 'Moon' },
  { symbol: '✨', label: 'Star' },
  { symbol: '💌', label: 'Letter' },
  { symbol: '🦋', label: 'Butterfly' },
];

function createDeck(): CardItem[] {
  const doubled = [...SYMBOLS, ...SYMBOLS].map((item, idx) => ({
    id: idx,
    symbol: item.symbol,
    label: item.label,
    flipped: false,
    matched: false,
  }));
  // Fisher-Yates shuffle
  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return doubled;
}

export const MemoryMatch: React.FC = () => {
  const { prefs, updatePrefs } = useCustomization();
  const [cards, setCards] = useState<CardItem[]>(() => createDeck());
  const [flippedIds, setFlippedIds] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);

  const matchedCount = cards.filter((c) => c.matched).length / 2;
  const won = matchedCount === SYMBOLS.length;

  useEffect(() => {
    if (won) {
      const best = prefs.memoryMatchBestMoves;
      if (best === null || best === undefined || moves < best) {
        updatePrefs({ memoryMatchBestMoves: moves });
      }
    }
  }, [won, moves, prefs.memoryMatchBestMoves, updatePrefs]);

  const handleFlip = (card: CardItem) => {
    if (locked || card.flipped || card.matched) return;
    const nextFlipped = [...flippedIds, card.id];
    setCards((prev) =>
      prev.map((c) => (c.id === card.id ? { ...c, flipped: true } : c))
    );
    setFlippedIds(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      setLocked(true);
      const first = cards.find((c) => c.id === nextFlipped[0]);
      const second = card;

      if (first && first.symbol === second.symbol) {
        window.setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.id === first.id || c.id === second.id ? { ...c, matched: true } : c
            )
          );
          setFlippedIds([]);
          setLocked(false);
        }, 380);
      } else {
        window.setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.id === nextFlipped[0] || c.id === second.id ? { ...c, flipped: false } : c
            )
          );
          setFlippedIds([]);
          setLocked(false);
        }, 780);
      }
    }
  };

  const reset = () => {
    setCards(createDeck());
    setFlippedIds([]);
    setMoves(0);
    setLocked(false);
  };

  return (
    <div className="flex flex-col items-center">
      <div className="mb-5 flex w-full flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="rounded-full border border-pink-200/25 bg-pink-300/12 px-3.5 py-1.5 text-xs font-semibold text-pink-100">
            Moves: {moves}
          </span>
          <span className="rounded-full border border-white/15 bg-white/6 px-3.5 py-1.5 text-xs font-semibold text-[#f5e6f0]">
            Pairs: {matchedCount}/{SYMBOLS.length}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {typeof prefs.memoryMatchBestMoves === 'number' && (
            <span className="inline-flex items-center gap-1.5 text-xs text-purple-200/85">
              <Trophy className="h-3.5 w-3.5 text-pink-300" />
              Best: {prefs.memoryMatchBestMoves} moves
            </span>
          )}
          <button
            type="button"
            onClick={reset}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 text-xs text-white transition hover:bg-white/15"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Shuffle
          </button>
        </div>
      </div>

      {/* Card Grid */}
      <div className="grid w-full max-w-lg grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-3.5">
        {cards.map((card) => {
          const isOpen = card.flipped || card.matched;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => handleFlip(card)}
              aria-label={isOpen ? card.label : 'Hidden memory card'}
              className="perspective-1000 aspect-[4/5] w-full cursor-pointer focus:outline-none"
            >
              <div
                className={`preserve-3d relative h-full w-full transition-transform duration-500 ${
                  isOpen ? 'rotate-y-180' : ''
                }`}
              >
                {/* Back */}
                <div className="backface-hidden absolute inset-0 flex items-center justify-center rounded-2xl border border-pink-200/25 bg-gradient-to-br from-[#2b1749] via-[#21123b] to-[#170c2b] shadow-md transition hover:border-pink-200/55">
                  <span className="text-xl text-pink-200/60">♥</span>
                </div>

                {/* Front */}
                <div
                  className={`backface-hidden rotate-y-180 absolute inset-0 flex flex-col items-center justify-center rounded-2xl border text-center shadow-lg ${
                    card.matched
                      ? 'border-emerald-300/60 bg-gradient-to-br from-emerald-400/20 to-pink-300/20'
                      : 'border-pink-200/50 bg-gradient-to-br from-[#fff5ec] to-[#f8d7e4]'
                  }`}
                >
                  <span className="text-3xl sm:text-4xl">{card.symbol}</span>
                  <span
                    className={`mt-1 text-[10px] font-semibold uppercase tracking-wider ${
                      card.matched ? 'text-emerald-100' : 'text-[#5b2a4b]'
                    }`}
                  >
                    {card.label}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Win Celebration */}
      {won && (
        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="mt-6 flex w-full max-w-lg flex-col items-center rounded-2xl border border-pink-200/35 bg-gradient-to-r from-pink-400/18 via-purple-400/18 to-pink-400/18 p-5 text-center"
        >
          <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-pink-200">
            <Sparkles className="h-4 w-4" />
            Perfect Match!
          </div>
          <p className="mt-1.5 font-script text-2xl text-[#fde6d8]">
            Matched every symbol in {moves} moves — still not as perfect as us though. ❤️
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-r from-pink-300 to-purple-300 px-5 py-2 text-xs font-semibold text-[#1a0b24]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Play Again
          </button>
        </motion.div>
      )}
    </div>
  );
};
