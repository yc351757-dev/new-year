import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Sparkles, ArrowRight } from 'lucide-react';
import { useCustomization } from '../context/CustomizationContext';

interface OpeningScreenProps {
  onEnter: () => void;
}

interface BurstHeart {
  id: number;
  x: number;
  y: number;
  scale: number;
  rotate: number;
  delay: number;
  color: string;
}

const HEART_COLORS = ['#f9a8d4', '#fbcfe8', '#c4b5fd', '#fde6d8', '#fb7185', '#f472b6'];

export const OpeningScreen: React.FC<OpeningScreenProps> = ({ onEnter }) => {
  const { config } = useCustomization();
  const { girlfriendName } = config;
  const [stage, setStage] = useState<'closed' | 'opening' | 'revealed'>('closed');
  const [burstHearts, setBurstHearts] = useState<BurstHeart[]>([]);

  const handleOpen = () => {
    if (stage !== 'closed') return;
    setStage('opening');

    // Generate dramatic floating heart burst
    const hearts: BurstHeart[] = Array.from({ length: 34 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 34 + (Math.random() - 0.5) * 0.35;
      const dist = 120 + Math.random() * 280;
      return {
        id: i,
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist - 90,
        scale: 0.65 + Math.random() * 1.15,
        rotate: (Math.random() - 0.5) * 90,
        delay: Math.random() * 0.25,
        color: HEART_COLORS[i % HEART_COLORS.length],
      };
    });
    setBurstHearts(hearts);

    window.setTimeout(() => {
      setStage('revealed');
    }, 950);
  };

  return (
    <motion.div
      key="opening-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-6 py-10"
      style={{
        background:
          'radial-gradient(ellipse 85% 65% at 50% 35%, rgba(196,181,253,0.22), transparent 60%), radial-gradient(ellipse 70% 55% at 20% 80%, rgba(244,114,182,0.2), transparent 60%), linear-gradient(180deg, #0b0615 0%, #170d2c 52%, #0e081a 100%)',
      }}
    >
      {/* Decorative glowing moon */}
      <motion.div
        className="pointer-events-none absolute right-[10%] top-[8%] h-24 w-24 rounded-full sm:h-32 sm:w-32"
        style={{
          background:
            'radial-gradient(circle at 35% 35%, #fff8f0 0%, #f9e3d8 50%, rgba(247,168,196,0.35) 100%)',
          boxShadow: '0 0 80px rgba(255,245,236,0.45), 0 0 140px rgba(196,181,253,0.35)',
        }}
        animate={{ y: [0, -8, 0], opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Twinkling stars */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {Array.from({ length: 40 }, (_, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-[#fff5ec]"
            style={{
              left: `${(i * 23.4 + 3) % 98}%`,
              top: `${(i * 17.8 + 4) % 95}%`,
              width: i % 4 === 0 ? 3 : 2,
              height: i % 4 === 0 ? 3 : 2,
            }}
            animate={{ opacity: [0.15, 0.9, 0.15] }}
            transition={{
              duration: 2.4 + (i % 5) * 0.6,
              delay: (i % 7) * 0.3,
              repeat: Infinity,
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex w-full max-w-xl flex-col items-center text-center">
        <AnimatePresence mode="wait">
          {stage === 'closed' && (
            <motion.div
              key="closed-intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.7 }}
              className="flex flex-col items-center"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.15, duration: 0.6 }}
                className="mb-5 inline-flex items-center gap-2 rounded-full border border-pink-200/25 bg-white/8 px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-pink-200 backdrop-blur-md"
              >
                <Sparkles className="h-3.5 w-3.5 text-pink-300" />
                <span>A New Year {config.year} Surprise</span>
              </motion.div>

              <h1 className="font-display text-5xl font-semibold tracking-tight text-romantic sm:text-6xl md:text-7xl">
                {config.opening.greeting}
              </h1>

              <p className="mt-4 max-w-md font-script text-3xl text-[#fde6d8]/90 sm:text-4xl">
                {config.opening.lead}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Interactive Wax-Sealed Envelope */}
        <div className="relative my-10 flex items-center justify-center">
          {/* Heart burst layer */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            {burstHearts.map((h) => (
              <motion.span
                key={h.id}
                initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
                animate={{
                  x: h.x,
                  y: h.y,
                  scale: h.scale,
                  opacity: [1, 1, 0],
                  rotate: h.rotate,
                }}
                transition={{
                  duration: 1.85,
                  delay: h.delay,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="absolute select-none text-2xl"
                style={{
                  color: h.color,
                  filter: `drop-shadow(0 0 10px ${h.color})`,
                }}
              >
                ♥
              </motion.span>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {stage !== 'revealed' ? (
              <motion.button
                key="envelope-box"
                type="button"
                onClick={handleOpen}
                whileHover={stage === 'closed' ? { scale: 1.04, y: -4 } : undefined}
                whileTap={stage === 'closed' ? { scale: 0.98 } : undefined}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92, y: 20 }}
                transition={{ duration: 0.6 }}
                aria-label="Open love envelope"
                className="group relative h-52 w-80 cursor-pointer focus:outline-none sm:h-60 sm:w-96"
              >
                {/* Glow behind envelope */}
                <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-pink-400/30 via-purple-400/20 to-amber-200/25 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

                {/* Envelope base */}
                <div className="relative h-full w-full overflow-hidden rounded-2xl border border-pink-100/50 bg-gradient-to-br from-[#fff7ef] via-[#fde9e4] to-[#f6d9e5] shadow-[0_28px_70px_-18px_rgba(0,0,0,0.85)]">
                  {/* Sliding love letter card inside */}
                  <motion.div
                    initial={{ y: 12 }}
                    animate={stage === 'opening' ? { y: -115, scale: 1.04 } : { y: 12 }}
                    transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-x-5 top-5 bottom-4 flex flex-col items-center justify-center rounded-xl border border-rose-200/70 bg-gradient-to-b from-white to-[#fff2f5] p-4 shadow-lg"
                  >
                    <Heart className="mb-1.5 h-6 w-6 fill-rose-400 text-rose-400" />
                    <p className="font-script text-2xl text-[#5a2a47]">For {girlfriendName}</p>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-rose-400">
                      India 🇮🇳 → Indonesia 🇮🇩
                    </p>
                  </motion.div>

                  {/* Left & right side flaps */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      clipPath: 'polygon(0 0, 50% 54%, 0 100%)',
                      background: 'linear-gradient(135deg, #fce7ec 0%, #f5ccd9 100%)',
                    }}
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      clipPath: 'polygon(100% 0, 50% 54%, 100% 100%)',
                      background: 'linear-gradient(225deg, #fce7ec 0%, #f1c3d3 100%)',
                    }}
                  />
                  {/* Bottom flap */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      clipPath: 'polygon(0 100%, 50% 48%, 100% 100%)',
                      background: 'linear-gradient(180deg, #fae0e8 0%, #eed0df 100%)',
                    }}
                  />
                </div>

                {/* Top flap with 3D open rotation */}
                <motion.div
                  className="pointer-events-none absolute inset-x-0 top-0 h-[58%] origin-top"
                  animate={stage === 'opening' ? { rotateX: 180, opacity: 0.7 } : { rotateX: 0 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    transformStyle: 'preserve-3d',
                    zIndex: stage === 'opening' ? 1 : 20,
                  }}
                >
                  <div
                    className="h-full w-full rounded-t-2xl"
                    style={{
                      clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                      background: 'linear-gradient(180deg, #fff5ec 0%, #f9d4e0 100%)',
                      boxShadow: '0 8px 20px rgba(90, 42, 71, 0.16)',
                    }}
                  />
                </motion.div>

                {/* Wax heart seal */}
                <motion.div
                  animate={
                    stage === 'opening'
                      ? { scale: 0, opacity: 0 }
                      : { scale: [1, 1.08, 1], opacity: 1 }
                  }
                  transition={
                    stage === 'opening'
                      ? { duration: 0.3 }
                      : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
                  }
                  className="absolute left-1/2 top-[52%] z-30 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-rose-200/70 bg-gradient-to-br from-rose-400 via-pink-500 to-rose-600 shadow-[0_8px_24px_rgba(225,29,72,0.5)]"
                >
                  <Heart className="h-6 w-6 fill-white text-white" />
                </motion.div>
              </motion.button>
            ) : (
              <motion.div
                key="revealed-card"
                initial={{ opacity: 0, scale: 0.88, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="letter-paper relative max-w-md rounded-3xl px-7 py-9 text-center sm:px-10 sm:py-11"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-rose-100 text-rose-500 shadow-inner">
                  <Heart className="h-6 w-6 fill-rose-500" />
                </div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-rose-500/80">
                  India 🇮🇳 • Same Moon • Indonesia 🇮🇩
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold text-[#421f38] sm:text-4xl">
                  {config.opening.revealHeading}
                </h2>
                <p className="mt-4 font-script text-2xl leading-snug text-[#5b314e] sm:text-[26px]">
                  {config.opening.revealMessage}
                </p>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onEnter}
                  className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#5a2453] via-[#8b3062] to-[#c45b88] px-8 py-3.5 text-sm font-semibold tracking-wide text-white shadow-[0_14px_30px_-8px_rgba(139,48,98,0.65)] transition hover:shadow-[0_18px_38px_-8px_rgba(196,91,136,0.75)]"
                >
                  <span>{config.opening.enterLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Open Surprise Button */}
        <AnimatePresence>
          {stage === 'closed' && (
            <motion.button
              type="button"
              onClick={handleOpen}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ delay: 0.35, duration: 0.6 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className="group relative inline-flex cursor-pointer items-center gap-2.5 overflow-hidden rounded-full border border-pink-200/40 bg-gradient-to-r from-pink-400/90 via-rose-400/90 to-purple-400/90 px-9 py-4 text-base font-semibold text-[#1a0b24] shadow-[0_0_40px_rgba(244,114,182,0.45)] transition hover:shadow-[0_0_55px_rgba(244,114,182,0.68)]"
            >
              <span className="relative z-10">{config.opening.buttonLabel}</span>
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </motion.button>
          )}
        </AnimatePresence>

        {stage === 'closed' && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-5 text-xs tracking-widest text-pink-100/50 uppercase"
          >
            Tap the envelope or button above
          </motion.p>
        )}
      </div>
    </motion.div>
  );
};
