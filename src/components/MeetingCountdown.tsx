import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarHeart, Heart, Hourglass, Settings2 } from 'lucide-react';
import { useCustomization } from '../context/CustomizationContext';
import { SectionHeader } from './SectionHeader';

interface TimeParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
}

function getTimeRemaining(targetIso: string): TimeParts {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, arrived: false };
}

export const MeetingCountdown: React.FC = () => {
  const { config, meetingDate, openCustomize } = useCustomization();
  const [parts, setParts] = useState<TimeParts | null>(() =>
    meetingDate ? getTimeRemaining(meetingDate) : null
  );

  useEffect(() => {
    if (!meetingDate) {
      setParts(null);
      return;
    }
    setParts(getTimeRemaining(meetingDate));
    const id = window.setInterval(() => {
      setParts(getTimeRemaining(meetingDate));
    }, 1000);
    return () => window.clearInterval(id);
  }, [meetingDate]);

  const formattedDate = meetingDate
    ? new Date(meetingDate).toLocaleString('en-US', {
        dateStyle: 'full',
        timeStyle: 'short',
      })
    : null;

  return (
    <section id="countdown" className="relative z-10 scroll-mt-24 px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-4xl">
        <SectionHeader
          eyebrow="Chapter IX • Until We Meet"
          title={config.countdown.heading}
          subtitle="Until distance becomes just a memory we smile back on."
          editTab="countdown"
        />

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="glass-strong relative overflow-hidden rounded-[2.2rem] px-6 py-12 text-center sm:px-10 sm:py-16"
        >
          {/* Decorative radial halo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-400/15 blur-[95px]"
          />

          <div className="relative z-10">
            {!meetingDate ? (
              /* Unconfigured State */
              <div className="flex flex-col items-center">
                <motion.div
                  animate={{ scale: [1, 1.07, 1], rotate: [0, 3, -3, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-pink-200/35 bg-gradient-to-br from-pink-300/20 to-purple-300/20 shadow-[0_0_40px_rgba(247,168,196,0.28)]"
                >
                  <Hourglass className="h-9 w-9 text-pink-200" />
                </motion.div>

                <p className="max-w-xl font-display text-3xl font-semibold leading-tight text-romantic sm:text-4xl md:text-5xl">
                  &ldquo;{config.countdown.unconfiguredMessage}&rdquo;
                </p>

                <p className="mt-5 max-w-md text-sm leading-relaxed text-[#f5e6f0]/75 sm:text-base">
                  {config.countdown.subtext}
                </p>

                <div className="mt-8 grid w-full max-w-lg grid-cols-4 gap-2.5 sm:gap-4">
                  {['Days', 'Hours', 'Minutes', 'Seconds'].map((label) => (
                    <div
                      key={label}
                      className="rounded-2xl border border-white/12 bg-white/5 px-2 py-4 backdrop-blur-md"
                    >
                      <div className="font-display text-3xl font-bold text-pink-200/45 sm:text-4xl">
                        --
                      </div>
                      <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/45 sm:text-xs">
                        {label}
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => openCustomize('countdown')}
                  className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full border border-pink-200/35 bg-pink-300/15 px-6 py-3 text-xs font-semibold text-pink-100 transition hover:bg-pink-300/25 sm:text-sm"
                >
                  <Settings2 className="h-4 w-4" />
                  Set Our Meeting Date
                </button>
              </div>
            ) : parts?.arrived ? (
              <div className="flex flex-col items-center">
                <Heart className="mb-4 h-16 w-16 animate-bounce fill-pink-300 text-pink-200" />
                <p className="font-display text-3xl font-semibold text-romantic sm:text-5xl">
                  {config.countdown.arrivedMessage}
                </p>
                <button
                  type="button"
                  onClick={() => openCustomize('countdown')}
                  className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/8 px-5 py-2.5 text-xs text-white/80 hover:bg-white/15"
                >
                  Update Date
                </button>
              </div>
            ) : (
              /* Active Live Countdown */
              <div className="flex flex-col items-center">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-pink-200/25 bg-pink-300/12 px-4 py-1.5 text-xs text-pink-100">
                  <CalendarHeart className="h-3.5 w-3.5 text-pink-300" />
                  <span>{formattedDate}</span>
                </div>

                <p className="font-script text-3xl text-[#fde6d8] sm:text-4xl">
                  {config.countdown.unconfiguredMessage}
                </p>

                <div className="mt-8 grid w-full max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
                  {[
                    { label: 'Days', value: parts?.days ?? 0 },
                    { label: 'Hours', value: parts?.hours ?? 0 },
                    { label: 'Minutes', value: parts?.minutes ?? 0 },
                    { label: 'Seconds', value: parts?.seconds ?? 0 },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className="rounded-3xl border border-pink-200/25 bg-gradient-to-b from-white/10 to-white/4 px-4 py-6 shadow-inner backdrop-blur-md"
                    >
                      <div className="font-display text-4xl font-bold tabular-nums text-romantic sm:text-6xl">
                        {String(unit.value).padStart(2, '0')}
                      </div>
                      <div className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-pink-100/70">
                        {unit.label}
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => openCustomize('countdown')}
                  className="mt-8 inline-flex cursor-pointer items-center gap-1.5 text-xs text-white/55 transition hover:text-pink-200"
                >
                  <Settings2 className="h-3.5 w-3.5" />
                  Change meeting date
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
