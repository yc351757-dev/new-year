import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Heart, Music, Pause, Play, Sparkles } from 'lucide-react';
import { useCustomization } from './context/CustomizationContext';
import { CustomizationProvider } from './context/CustomizationContext';
import { MusicProvider, useMusic } from './context/MusicContext';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { OpeningScreen } from './components/OpeningScreen';
import { Navigation } from './components/Navigation';
import { CustomizeModal } from './components/CustomizeModal';
import { LoveStoryTimeline } from './components/LoveStoryTimeline';
import { PhotoGallery } from './components/PhotoGallery';
import { DistanceMap } from './components/DistanceMap';
import { MusicCorner } from './components/MusicCorner';
import { LoveQuiz } from './components/LoveQuiz';
import { MiniGames } from './components/MiniGames';
import { ReasonsCards } from './components/ReasonsCards';
import { FutureDreamBoard } from './components/FutureDreamBoard';
import { MeetingCountdown } from './components/MeetingCountdown';
import { LoveLetter } from './components/LoveLetter';
import { NewYearFinale } from './components/NewYearFinale';

const UniverseContent: React.FC = () => {
  const { config, boyfriendName, girlfriendName, openCustomize } = useCustomization();
  const { isPlaying, playSong, togglePlay } = useMusic();
  const [entered, setEntered] = useState(false);

  // Lock body scroll while the cinematic opening screen is active
  useEffect(() => {
    document.body.style.overflow = entered ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [entered]);

  const handleEnter = () => {
    // Automatically start our song inside the user click gesture
    void playSong();
    setEntered(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div id="top" className="relative min-h-screen overflow-x-clip text-[#fff5ec]">
      <AmbientBackdrop />

      <AnimatePresence>{!entered && <OpeningScreen onEnter={handleEnter} />}</AnimatePresence>

      {entered && <Navigation onReplayIntro={() => setEntered(false)} />}

      <main className={`relative z-10 transition-opacity duration-700 ${entered ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
        {/* Hero Welcome Section */}
        <section className="relative flex min-h-screen flex-col items-center justify-center px-4 pb-16 pt-28 text-center sm:px-6">
          {/* Cinematic background visual */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <img
              src="/images/gallery-moon.jpg"
              alt=""
              className="h-full w-full object-cover opacity-22 mix-blend-screen"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0d0818]/75 via-[#140c26]/55 to-[#120922]" />
          </div>

          <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={entered ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-pink-200/25 bg-white/8 px-5 py-1.5 text-xs font-medium uppercase tracking-[0.26em] text-pink-100 backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-pink-300" />
              <span>
                {config.distance.fromCountry} {config.distance.fromFlag} • New Year {config.year} •{' '}
                {config.distance.toCountry} {config.distance.toFlag}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={entered ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.85, delay: 0.25 }}
              className="font-display text-5xl font-bold leading-[1.04] tracking-tight text-romantic sm:text-7xl md:text-8xl"
            >
              {config.websiteName}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={entered ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-5 max-w-xl font-script text-3xl text-[#fde6d8]/92 sm:text-4xl"
            >
              {config.subtitle}
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={entered ? { opacity: 1 } : undefined}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="mt-4 max-w-lg text-sm leading-relaxed text-[#f5e6f0]/72 sm:text-base"
            >
              A digital scrapbook, romantic movie, and quiet little corner of the internet crafted
              for <strong className="font-semibold text-pink-200">{girlfriendName}</strong> — with
              every memory, song, game, and wish waiting inside.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={entered ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.75, delay: 0.7 }}
              className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
            >
              <a
                href="#story"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-300 via-rose-300 to-purple-300 px-8 py-3.5 text-sm font-semibold text-[#1a0b24] shadow-[0_0_38px_rgba(247,168,196,0.45)] transition hover:scale-105"
              >
                <Heart className="h-4 w-4 fill-current" />
                Begin Our Story
              </a>
              <a
                href="#music"
                className="inline-flex items-center gap-2 rounded-full border border-pink-200/30 bg-white/8 px-6 py-3.5 text-sm font-medium text-[#fff5ec] backdrop-blur-md transition hover:bg-white/14"
              >
                <Music className="h-4 w-4 text-pink-200" />
                Play Our Song
              </a>
            </motion.div>

            {/* Delicate chapter quick pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={entered ? { opacity: 1 } : undefined}
              transition={{ delay: 0.9 }}
              className="mt-10 flex flex-wrap items-center justify-center gap-2 text-xs text-white/60"
            >
              {[
                { href: '#gallery', label: '📸 Photos' },
                { href: '#distance', label: '🌏 Distance Map' },
                { href: '#quiz', label: '💕 Love Quiz' },
                { href: '#games', label: '🎮 Mini Games' },
                { href: '#reasons', label: '❤️ 20 Reasons' },
                { href: '#letter', label: '💌 Love Letter' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 backdrop-blur-sm transition hover:border-pink-200/35 hover:text-pink-100"
                >
                  {link.label}
                </a>
              ))}
            </motion.div>
          </div>

          <a
            href="#story"
            aria-label="Scroll to our love story"
            className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-[11px] uppercase tracking-[0.2em] text-pink-100/55 transition hover:text-pink-100"
          >
            <span>Scroll</span>
            <ChevronDown className="h-4 w-4 animate-bounce" />
          </a>
        </section>

        {/* All Chapters */}
        <LoveStoryTimeline />
        <PhotoGallery />
        <DistanceMap />
        <MusicCorner />
        <LoveQuiz />
        <MiniGames />
        <ReasonsCards />
        <FutureDreamBoard />
        <MeetingCountdown />
        <LoveLetter />
        <NewYearFinale />
      </main>

      {/* Romantic Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-[#0b0615]/80 px-4 py-10 text-center backdrop-blur-md">
        <div className="mx-auto max-w-3xl space-y-3">
          <p className="font-display text-2xl text-romantic">
            {config.websiteName}
          </p>
          <p className="text-xs text-[#f5e6f0]/60">
            Made with endless love by {boyfriendName} ({config.distance.fromCountry}{' '}
            {config.distance.fromFlag}) for {girlfriendName} ({config.distance.toCountry}{' '}
            {config.distance.toFlag}) • New Year {config.year}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2 text-xs text-pink-200/75">
            <button
              type="button"
              onClick={() => setEntered(false)}
              className="cursor-pointer transition hover:text-pink-100"
            >
              Replay Envelope Surprise
            </button>
            <span className="text-white/25">•</span>
            <button
              type="button"
              onClick={() => openCustomize('general')}
              className="cursor-pointer transition hover:text-pink-100"
            >
              Edit Everything
            </button>
          </div>
        </div>
      </footer>

      {/* Floating mini music controller */}
      {entered && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          onClick={() => void togglePlay()}
          aria-label={isPlaying ? 'Pause song' : 'Play song'}
          className="glass-strong fixed bottom-4 right-4 z-40 inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-pink-200/35 px-4 py-2.5 text-xs font-medium text-[#fff5ec] shadow-[0_12px_35px_-8px_rgba(0,0,0,0.85)] transition hover:border-pink-200/65 sm:bottom-6 sm:right-6"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-pink-300 to-purple-300 text-[#1a0b24]">
            {isPlaying ? <Pause className="h-3.5 w-3.5 fill-current" /> : <Play className="h-3.5 w-3.5 fill-current" />}
          </span>
          <span className="max-w-[140px] truncate">{config.song.title}</span>
          {isPlaying && (
            <span className="flex items-end gap-0.5" aria-hidden="true">
              <span className="h-2.5 w-0.5 animate-pulse rounded-full bg-pink-300" />
              <span className="h-3.5 w-0.5 animate-pulse rounded-full bg-purple-300 [animation-delay:150ms]" />
              <span className="h-2 w-0.5 animate-pulse rounded-full bg-pink-200 [animation-delay:300ms]" />
            </span>
          )}
        </motion.button>
      )}

      <CustomizeModal />
    </div>
  );
};

export default function App() {
  return (
    <CustomizationProvider>
      <MusicProvider>
        <UniverseContent />
      </MusicProvider>
    </CustomizationProvider>
  );
}
