import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import {
  Disc3,
  Heart,
  Pause,
  Play,
  Sparkles,
  Upload,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useCustomization } from '../context/CustomizationContext';
import { useMusic } from '../context/MusicContext';
import { SectionHeader } from './SectionHeader';

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export const MusicCorner: React.FC = () => {
  const { config, songArtist } = useCustomization();
  const {
    isPlaying,
    currentTime,
    duration,
    volume,
    muted,
    localFileName,
    usingMusicBox,
    audioError,
    togglePlay,
    seekTo,
    setVolume,
    toggleMute,
    loadAudioFile,
    resetAudioFile,
  } = useMusic();

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    void loadAudioFile(file);
  };

  const handleResetFile = () => {
    void resetAudioFile();
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <section id="music" className="relative z-10 scroll-mt-24 px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-5xl">
        <SectionHeader
          eyebrow="Chapter IV • Soundtrack"
          title="Our Music Corner"
          subtitle={config.song.subtitle}
          editTab="music"
        />

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="glass-card relative overflow-hidden rounded-[2rem] p-6 sm:p-9 md:p-11"
        >
          {/* Ambient glow when playing */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute -left-20 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-pink-400/20 blur-[90px] transition-opacity duration-700 ${
              isPlaying ? 'opacity-100' : 'opacity-35'
            }`}
          />

          <div className="relative grid grid-cols-1 items-center gap-10 md:grid-cols-[290px_1fr]">
            {/* Rotating Vinyl Disc + Album Sleeve */}
            <div className="relative mx-auto flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72">
              {/* Spinning Vinyl peeking out behind sleeve */}
              <div
                className={`absolute right-0 h-56 w-56 rounded-full border border-white/10 shadow-[0_18px_50px_rgba(0,0,0,0.85)] transition-transform duration-700 sm:h-60 sm:w-60 ${
                  isPlaying ? 'translate-x-8' : 'translate-x-2'
                }`}
              >
                <div
                  className={`flex h-full w-full items-center justify-center rounded-full vinyl-spin ${
                    isPlaying ? '' : 'vinyl-paused'
                  }`}
                  style={{
                    background:
                      'repeating-radial-gradient(circle at center, #140f1d 0px, #140f1d 4px, #241936 5px, #181123 6px)',
                  }}
                >
                  {/* Record shimmer */}
                  <div
                    className="pointer-events-none absolute inset-0 rounded-full opacity-35"
                    style={{
                      background:
                        'conic-gradient(from 0deg, transparent 0deg, rgba(255,245,236,0.28) 38deg, transparent 70deg, transparent 180deg, rgba(247,168,196,0.24) 220deg, transparent 260deg)',
                    }}
                  />
                  {/* Center label */}
                  <div className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-2 border-pink-200/50 bg-gradient-to-br from-pink-300 via-rose-300 to-purple-300 shadow-inner">
                    <Heart className="h-5 w-5 fill-[#210d2a] text-[#210d2a]" />
                    <span className="absolute h-2.5 w-2.5 rounded-full bg-[#12091c]" />
                  </div>
                </div>
              </div>

              {/* Album Cover Sleeve */}
              <div className="relative z-10 h-56 w-56 -translate-x-7 overflow-hidden rounded-2xl border border-pink-100/25 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.9)] sm:h-60 sm:w-60">
                <img
                  src={config.song.albumArt}
                  alt={`${config.song.title} album artwork`}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#120820]/90 via-[#120820]/40 to-transparent p-3.5">
                  <p className="font-display text-lg font-semibold leading-tight text-[#fff5ec]">
                    {config.song.title}
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-pink-200/85">
                    Special Edition
                  </p>
                </div>
              </div>
            </div>

            {/* Player Controls */}
            <div className="flex flex-col">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-pink-200/25 bg-pink-300/12 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-pink-200">
                  <Disc3 className={`h-3.5 w-3.5 ${isPlaying ? 'animate-spin' : ''}`} />
                  {usingMusicBox ? 'Music-Box Preview Mode' : 'Saved • Auto-plays on Enter'}
                </span>
              </div>

              <h3 className="mt-4 font-display text-4xl font-semibold text-romantic sm:text-5xl">
                {config.song.title}
              </h3>
              <p className="mt-1 text-sm text-[#f5e6f0]/75 sm:text-base">{songArtist}</p>

              {/* Progress Bar */}
              <div className="mt-7">
                <div className="relative flex items-center">
                  <div
                    className="pointer-events-none absolute left-0 h-[5px] rounded-full bg-gradient-to-r from-pink-300 via-rose-300 to-purple-300"
                    style={{ width: `${progressPct}%` }}
                  />
                  <input
                    type="range"
                    min={0}
                    max={duration || 100}
                    step={0.1}
                    value={Math.min(currentTime, duration || 100)}
                    onChange={(e) => seekTo(Number(e.target.value))}
                    aria-label="Song progress"
                    className="romantic-range relative z-10 w-full"
                  />
                </div>
                <div className="mt-2 flex justify-between font-mono text-xs text-white/60">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Play/Pause + Volume */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-5">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => void togglePlay()}
                  aria-label={isPlaying ? 'Pause music' : 'Play music'}
                  className="inline-flex cursor-pointer items-center gap-3 rounded-full bg-gradient-to-r from-pink-300 via-rose-300 to-purple-300 px-8 py-3.5 text-sm font-semibold text-[#1a0b24] shadow-[0_10px_30px_-8px_rgba(247,168,196,0.75)] transition hover:brightness-105"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-5 w-5 fill-current" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-5 w-5 fill-current" />
                      <span>{usingMusicBox ? 'Play Gentle Melody' : 'Play Our Song'}</span>
                    </>
                  )}
                </motion.button>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={muted ? 'Unmute' : 'Mute'}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/6 text-pink-100 hover:bg-white/12"
                  >
                    {muted || volume === 0 ? (
                      <VolumeX className="h-4 w-4" />
                    ) : (
                      <Volume2 className="h-4 w-4" />
                    )}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.02}
                    value={muted ? 0 : volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    aria-label="Volume"
                    className="romantic-range w-24 sm:w-28"
                  />
                </div>
              </div>

              {audioError && <p className="mt-3 text-xs text-rose-300">{audioError}</p>}

              {/* Legitimate Audio Upload Helper */}
              <div className="mt-7 rounded-2xl border border-white/10 bg-white/4 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-pink-300" />
                    <p className="text-xs leading-relaxed text-[#f5e6f0]/75">
                      {localFileName ? (
                        <>
                          Saved in this browser:{' '}
                          <span className="font-medium text-pink-200">{localFileName}</span> — it
                          starts automatically when clicking &ldquo;Enter Our Universe&rdquo;.
                        </>
                      ) : usingMusicBox ? (
                        <>
                          Playing an original gentle music-box preview until you connect your own
                          audio file of <strong>&ldquo;They Call This Love&rdquo;</strong>. Once
                          loaded, it stays saved and starts automatically on enter.
                        </>
                      ) : (
                        <>
                          Connected to your configured audio file — starts automatically when
                          clicking &ldquo;Enter Our Universe&rdquo;.
                        </>
                      )}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-pink-200/30 bg-pink-300/10 px-3.5 py-1.5 text-xs font-medium text-pink-100 transition hover:bg-pink-300/20"
                    >
                      <Upload className="h-3.5 w-3.5" />
                      <span>{localFileName ? 'Change File' : 'Load Audio File'}</span>
                    </button>
                    {localFileName && (
                      <button
                        type="button"
                        onClick={handleResetFile}
                        className="cursor-pointer text-xs text-white/50 hover:text-white/80"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="audio/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
