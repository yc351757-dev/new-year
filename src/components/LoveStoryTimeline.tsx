import React from 'react';
import { motion } from 'framer-motion';
import { CalendarHeart, Edit3 } from 'lucide-react';
import { useCustomization } from '../context/CustomizationContext';
import { SectionHeader } from './SectionHeader';

export const LoveStoryTimeline: React.FC = () => {
  const { config, openCustomize } = useCustomization();
  return (
    <section id="story" className="relative z-10 scroll-mt-24 px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          eyebrow="Chapter I • Our Timeline"
          title="Our Love Story"
          subtitle="From our very first hello across two countries to every promise we're carrying into 2027."
          editTab="timeline"
        />

        <div className="relative">
          {/* Central glowing line */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-5 top-2 w-px bg-gradient-to-b from-transparent via-pink-300/50 to-transparent md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-10 md:space-y-14">
            {config.timeline.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 36, x: isLeft ? -18 : 18 }}
                  whileInView={{ opacity: 1, y: 0, x: 0 }}
                  viewport={{ once: true, amount: 0.28 }}
                  transition={{ duration: 0.72, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative flex items-start md:items-center ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Node marker */}
                  <div className="absolute left-5 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border border-pink-200/45 bg-gradient-to-br from-[#2d1847] to-[#1a0d2e] text-base shadow-[0_0_24px_rgba(247,168,196,0.45)] md:left-1/2">
                    <span role="img" aria-hidden="true">
                      {item.emoji}
                    </span>
                  </div>

                  {/* Card */}
                  <div
                    className={`ml-14 w-full md:ml-0 md:w-[calc(50%-2.5rem)] ${
                      isLeft ? 'md:mr-auto md:pr-2 md:text-right' : 'md:ml-auto md:pl-2 md:text-left'
                    }`}
                  >
                    <motion.article
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.25 }}
                      className="glass-card group relative overflow-hidden rounded-3xl p-6 sm:p-7"
                    >
                      <div className="pointer-events-none absolute -right-12 -top-12 h-28 w-28 rounded-full bg-pink-300/10 blur-2xl transition-opacity group-hover:opacity-100" />

                      <div
                        className={`flex flex-wrap items-center gap-2 ${
                          isLeft ? 'md:justify-end' : 'md:justify-start'
                        }`}
                      >
                        <span className="rounded-full border border-pink-200/20 bg-pink-300/10 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-pink-200">
                          {item.tag}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs text-[#f3d5c1]/80">
                          <CalendarHeart className="h-3.5 w-3.5 text-pink-300/80" />
                          {item.date}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-2xl font-semibold text-[#fff5ec] sm:text-3xl">
                        {item.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#f5e6f0]/75 sm:text-[15px]">
                        {item.description}
                      </p>

                      {item.isEditablePlaceholder && (
                        <button
                          type="button"
                          onClick={() => openCustomize('timeline')}
                          className={`mt-4 inline-flex cursor-pointer items-center gap-1.5 text-[11px] hover:text-pink-200 ${
                            isLeft ? 'md:justify-end' : ''
                          }`}
                          style={{ color: 'rgba(196,181,253,0.78)' }}
                        >
                          <Edit3 className="h-3 w-3" />
                          <span>Click to edit</span>
                        </button>
                      )}
                    </motion.article>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
