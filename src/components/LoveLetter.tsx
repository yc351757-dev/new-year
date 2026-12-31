import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, MailOpen, Sparkles } from 'lucide-react';
import { useCustomization } from '../context/CustomizationContext';
import { SectionHeader } from './SectionHeader';

export const LoveLetter: React.FC = () => {
  const { config, girlfriendName, boyfriendName, letterParagraphs } = useCustomization();
  const [opened, setOpened] = useState(false);

  return (
    <section id="letter" className="relative z-10 scroll-mt-24 px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-3xl">
        <SectionHeader
          eyebrow="Chapter X • Handwritten For You"
          title={config.loveLetter.heading}
          subtitle="Take a quiet breath, maybe press play on our song, and open what's inside."
          editTab="letter"
        />

        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="sealed-letter"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -12 }}
              transition={{ duration: 0.45 }}
              className="glass-strong relative overflow-hidden rounded-[2rem] p-8 text-center sm:p-12"
            >
              <div className="mx-auto mb-6 max-w-xs overflow-hidden rounded-2xl border border-pink-200/30 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.85)]">
                <img
                  src="/images/gallery-letter.jpg"
                  alt="Wax-sealed handwritten love letter"
                  className="aspect-square w-full object-cover"
                />
              </div>

              <p className="font-script text-3xl text-[#fde6d8] sm:text-4xl">
                Sealed with love for {girlfriendName}
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#f5e6f0]/70">
                A few honest words from India to Indonesia as we step into 2027 together.
              </p>

              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setOpened(true)}
                className="mt-8 inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-gradient-to-r from-pink-300 via-rose-300 to-purple-300 px-9 py-4 text-base font-semibold text-[#1a0b24] shadow-[0_0_40px_rgba(247,168,196,0.45)] transition hover:shadow-[0_0_55px_rgba(247,168,196,0.68)]"
              >
                <MailOpen className="h-5 w-5" />
                <span>Read My Heart ❤️</span>
              </motion.button>
            </motion.div>
          ) : (
            <motion.article
              key="open-letter"
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="letter-paper relative overflow-hidden rounded-[2rem] px-7 py-10 sm:px-12 sm:py-14"
            >
              {/* Delicate corner seal */}
              <div className="mb-6 flex items-center justify-between border-b border-rose-300/40 pb-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-rose-500/80">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>India 🇮🇳 • 31 Dec 2026</span>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-400/20 text-rose-500">
                  <Heart className="h-5 w-5 fill-rose-500" />
                </div>
              </div>

              <h3 className="font-script text-4xl font-semibold text-[#481f3d] sm:text-5xl">
                {config.loveLetter.salutation}
              </h3>

              <div className="mt-6 space-y-5 font-display text-lg leading-[1.78] text-[#41233b] sm:text-[21px]">
                {letterParagraphs.map((para, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12 + i * 0.14, duration: 0.6 }}
                  >
                    {para}
                  </motion.p>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="mt-10 border-t border-rose-300/40 pt-6"
              >
                <p className="font-display text-lg italic text-[#5f3454]">
                  {config.loveLetter.closing}
                </p>
                <p className="mt-2 font-script text-4xl font-bold text-[#7c2d5c]">
                  {boyfriendName !== 'Me' ? `${boyfriendName} ❤️` : config.loveLetter.signature}
                </p>
                <p className="mt-4 text-xs italic text-[#7a4f6d]">
                  {config.loveLetter.psNote}
                </p>

                <button
                  type="button"
                  onClick={() => setOpened(false)}
                  className="mt-6 cursor-pointer text-xs font-medium text-rose-600/80 underline underline-offset-4 hover:text-rose-700"
                >
                  Fold letter back into envelope
                </button>
              </motion.div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
