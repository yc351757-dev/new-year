import React from 'react';
import { motion } from 'framer-motion';
import { Check, MapPin, Plane, Sparkles } from 'lucide-react';
import { useCustomization } from '../context/CustomizationContext';
import { SectionHeader } from './SectionHeader';

export const FutureDreamBoard: React.FC = () => {
  const { config, completedDreamIds, toggleDream } = useCustomization();
  const doneSet = new Set(completedDreamIds);

  return (
    <section id="future" className="relative z-10 scroll-mt-24 px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Chapter VIII • Dream Board"
          title="Our Future Together"
          subtitle="Every dream we're saving for the day the ocean stops sitting between us. Tap any dream to mark it when it comes true."
          editTab="dreams"
        />

        <div className="mb-8 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-pink-200/20 bg-white/6 px-4 py-2 text-xs text-pink-100/90 backdrop-blur-md">
            <Plane className="h-3.5 w-3.5 text-pink-300" />
            <span>
              Dreams achieved together: <strong>{completedDreamIds.length}</strong> /{' '}
              {config.dreams.length}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {config.dreams.map((dream, idx) => {
            const isDone = doneSet.has(dream.id);
            return (
              <motion.article
                key={dream.id}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.6, delay: Math.min(idx * 0.06, 0.25) }}
                whileHover={{ y: -6 }}
                className={`glass-card group flex flex-col overflow-hidden rounded-3xl transition ${
                  isDone ? 'border-emerald-300/45 shadow-[0_0_32px_rgba(52,211,153,0.16)]' : ''
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1a0f30]">
                  <img
                    src={dream.image}
                    alt={dream.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-[center_35%] transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#120820]/85 via-[#120820]/15 to-transparent" />

                  <span className="absolute left-3.5 top-3.5 rounded-full border border-white/25 bg-black/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-pink-100 backdrop-blur-md">
                    {dream.tag}
                  </span>

                  <button
                    type="button"
                    onClick={() => toggleDream(dream.id)}
                    aria-label={isDone ? `Unmark ${dream.title}` : `Mark ${dream.title} as achieved`}
                    className={`absolute right-3.5 top-3.5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition ${
                      isDone
                        ? 'border-emerald-300 bg-emerald-400 text-[#0d2218]'
                        : 'border-white/30 bg-black/35 text-white/85 hover:bg-pink-300/30'
                    }`}
                  >
                    {isDone ? <Check className="h-4 w-4 stroke-[3]" /> : <Sparkles className="h-4 w-4" />}
                  </button>

                  <div className="absolute bottom-3.5 left-4 right-4">
                    <p className="inline-flex items-center gap-1 text-[11px] font-medium text-pink-200/90">
                      <MapPin className="h-3 w-3" />
                      {dream.location}
                    </p>
                    <h3 className="mt-0.5 font-display text-2xl font-semibold text-[#fff5ec]">
                      {dream.title}
                    </h3>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <p className="text-sm leading-relaxed text-[#f5e6f0]/75">{dream.description}</p>
                  <button
                    type="button"
                    onClick={() => toggleDream(dream.id)}
                    className={`mt-4 inline-flex w-fit cursor-pointer items-center gap-1.5 text-xs font-medium transition ${
                      isDone ? 'text-emerald-300' : 'text-pink-200/80 hover:text-pink-100'
                    }`}
                  >
                    {isDone ? '✓ Come true together' : 'Tap to mark when it happens →'}
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
