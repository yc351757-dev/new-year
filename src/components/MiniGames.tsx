import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calculator, Gamepad2, Heart, LayoutGrid, Sparkles } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { CatchMyHearts } from './games/CatchMyHearts';
import { MemoryMatch } from './games/MemoryMatch';
import { LoveCalculator } from './games/LoveCalculator';
import { LoveTrivia } from './games/LoveTrivia';

type GameId = 'hearts' | 'memory' | 'calculator' | 'trivia';

const GAMES: Array<{ id: GameId; label: string; subtitle: string; icon: React.ReactNode }> = [
  {
    id: 'hearts',
    label: 'Catch My Hearts',
    subtitle: '30-sec catcher',
    icon: <Heart className="h-4 w-4" />,
  },
  {
    id: 'memory',
    label: 'Memory Match',
    subtitle: 'Flip & pair',
    icon: <LayoutGrid className="h-4 w-4" />,
  },
  {
    id: 'calculator',
    label: 'Love Calculator',
    subtitle: 'Just for fun',
    icon: <Calculator className="h-4 w-4" />,
  },
  {
    id: 'trivia',
    label: 'Our Love Trivia',
    subtitle: 'Surprise finale',
    icon: <Sparkles className="h-4 w-4" />,
  },
];

export const MiniGames: React.FC = () => {
  const [active, setActive] = useState<GameId>('hearts');

  return (
    <section id="games" className="relative z-10 scroll-mt-24 px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-4xl">
        <SectionHeader
          eyebrow="Chapter VI • Arcade of Us"
          title="Romantic Mini Games"
          subtitle="Four fully playable little games made to bring a smile to your face whenever we miss each other."
          editTab="trivia"
        />

        {/* Game Selector Tabs */}
        <div className="mb-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {GAMES.map((g) => {
            const isActive = active === g.id;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => setActive(g.id)}
                className={`group flex cursor-pointer flex-col items-center justify-center rounded-2xl border px-3 py-3.5 text-center transition ${
                  isActive
                    ? 'border-pink-200/55 bg-gradient-to-br from-pink-300/25 via-rose-300/20 to-purple-300/25 text-white shadow-[0_10px_28px_-10px_rgba(247,168,196,0.5)]'
                    : 'border-white/10 bg-white/5 text-[#f5e6f0]/75 hover:border-pink-200/30 hover:bg-white/8 hover:text-white'
                }`}
              >
                <span
                  className={`mb-1.5 flex h-8 w-8 items-center justify-center rounded-full ${
                    isActive
                      ? 'bg-gradient-to-br from-pink-300 to-purple-300 text-[#1b0c27]'
                      : 'bg-white/8 text-pink-200'
                  }`}
                >
                  {g.icon}
                </span>
                <span className="text-xs font-semibold sm:text-sm">{g.label}</span>
                <span className="text-[10px] text-white/50">{g.subtitle}</span>
              </button>
            );
          })}
        </div>

        {/* Active Game Panel */}
        <div className="glass-card rounded-[2rem] p-5 sm:p-8">
          <div className="mb-5 flex items-center gap-2 border-b border-white/10 pb-3 text-xs uppercase tracking-[0.2em] text-pink-200/80">
            <Gamepad2 className="h-4 w-4 text-pink-300" />
            <span>{GAMES.find((g) => g.id === active)?.label}</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              {active === 'hearts' && <CatchMyHearts />}
              {active === 'memory' && <MemoryMatch />}
              {active === 'calculator' && <LoveCalculator />}
              {active === 'trivia' && <LoveTrivia />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
