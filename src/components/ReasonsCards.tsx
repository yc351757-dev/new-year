import React from 'react';
import { motion } from 'framer-motion';
import { Eye, Heart, RotateCcw } from 'lucide-react';
import { useCustomization } from '../context/CustomizationContext';
import { SectionHeader } from './SectionHeader';

const ACCENT_BACK: Record<string, string> = {
  pink: 'from-pink-400/20 via-[#2a1542] to-[#1a0d2e] border-pink-200/30',
  lavender: 'from-purple-400/22 via-[#231542] to-[#190d2e] border-purple-200/30',
  cream: 'from-amber-200/16 via-[#2a183b] to-[#1a0e2c] border-amber-100/25',
  rose: 'from-rose-400/20 via-[#2c143c] to-[#1a0d2b] border-rose-200/30',
};

export const ReasonsCards: React.FC = () => {
  const { config, revealedReasonIds, revealReason, revealAllReasons, resetAllReasons } =
    useCustomization();

  const revealedSet = new Set(revealedReasonIds);

  return (
    <section id="reasons" className="relative z-10 scroll-mt-24 px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Chapter VII • Little Truths"
          title={`${config.reasons.length} Reasons Why I Love You`}
          subtitle="Tap any card to flip it open and read one reason you mean so much to me."
          editTab="reasons"
        />

        {/* Progress & quick actions */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-pink-200/25 bg-white/6 px-4 py-2 text-xs text-pink-100">
            <Heart className="h-3.5 w-3.5 fill-pink-300 text-pink-300" />
            <span>
              Opened <strong>{revealedReasonIds.length}</strong> of {config.reasons.length} reasons
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={revealAllReasons}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-pink-200/30 bg-pink-300/12 px-4 py-2 text-xs font-medium text-pink-100 transition hover:bg-pink-300/22"
            >
              <Eye className="h-3.5 w-3.5" />
              Reveal All
            </button>
            {revealedReasonIds.length > 0 && (
              <button
                type="button"
                onClick={resetAllReasons}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-white/70 transition hover:bg-white/10 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Fold Back
              </button>
            )}
          </div>
        </div>

        {/* 20 Interactive Flip Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {config.reasons.map((reason, idx) => {
            const isFlipped = revealedSet.has(reason.id);
            return (
              <motion.div
                key={reason.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: Math.min((idx % 4) * 0.05, 0.2) }}
                className="perspective-1000 h-52"
              >
                <button
                  type="button"
                  onClick={() => revealReason(reason.id)}
                  aria-label={`Reason number ${reason.id}: ${isFlipped ? reason.title : 'Tap to reveal'}`}
                  className="h-full w-full cursor-pointer text-left focus:outline-none"
                >
                  <div
                    className={`preserve-3d relative h-full w-full transition-transform duration-600 ${
                      isFlipped ? 'rotate-y-180' : ''
                    }`}
                  >
                    {/* Front (Closed Card) */}
                    <div
                      className={`backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-3xl border bg-gradient-to-br p-5 text-center shadow-[0_14px_35px_-16px_rgba(0,0,0,0.75)] transition hover:border-pink-200/60 ${
                        ACCENT_BACK[reason.accent] ?? ACCENT_BACK.pink
                      }`}
                    >
                      <span className="mb-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-pink-200/75">
                        Reason #{String(reason.id).padStart(2, '0')}
                      </span>
                      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-pink-200/30 bg-white/8 text-pink-200">
                        <Heart className="h-5 w-5 fill-pink-300/60" />
                      </div>
                      <span className="mt-3 text-xs text-white/55">Tap to reveal</span>
                    </div>

                    {/* Back (Revealed Reason) */}
                    <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl border border-rose-200/50 bg-gradient-to-br from-[#fff8f1] via-[#fdeaf0] to-[#f2e2fa] p-5 text-[#3e213a] shadow-xl">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-rose-500">
                          #{String(reason.id).padStart(2, '0')}
                        </span>
                        <Heart className="h-3.5 w-3.5 fill-rose-400 text-rose-400" />
                      </div>

                      <div>
                        <h3 className="font-display text-xl font-bold leading-tight text-[#411d3a]">
                          {reason.title}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#5c3352]">
                          {reason.message}
                        </p>
                      </div>

                      <span className="text-[10px] text-rose-500/70">Tap to fold back</span>
                    </div>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
