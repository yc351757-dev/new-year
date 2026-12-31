import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { useCustomization } from './CustomizationContext';
import { MUSIC_BOX_DURATION, MusicBoxPlayer } from '../utils/musicBox';
import { clearUploadedAudio, loadUploadedAudio, saveUploadedAudio } from '../utils/audioStore';

interface MusicContextValue {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  muted: boolean;
  localFileName: string | null;
  usingMusicBox: boolean;
  audioError: string | null;
  playSong: () => Promise<void>;
  pauseSong: () => void;
  togglePlay: () => Promise<void>;
  seekTo: (sec: number) => void;
  setVolume: (vol: number) => void;
  toggleMute: () => void;
  loadAudioFile: (file: File) => Promise<void>;
  resetAudioFile: () => Promise<void>;
}

const MusicContext = createContext<MusicContextValue | null>(null);

export const MusicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { songUrl } = useCustomization();
  const audioRef = useRef<HTMLAudioElement>(null);
  const musicBoxRef = useRef<MusicBoxPlayer | null>(null);
  const localUrlRef = useRef<string | null>(null);

  const [localAudioUrl, setLocalAudioUrl] = useState<string | null>(null);
  const [localFileName, setLocalFileName] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(MUSIC_BOX_DURATION);
  const [volume, setVolumeState] = useState(0.75);
  const [muted, setMuted] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);

  const activeAudioSrc = localAudioUrl || songUrl || '';
  const usingMusicBox = !activeAudioSrc;

  // Initialize gentle music-box fallback once
  useEffect(() => {
    const mb = new MusicBoxPlayer();
    mb.setOnProgress((curr, dur) => {
      setCurrentTime(curr);
      setDuration(dur);
    });
    mb.setVolume(volume);
    musicBoxRef.current = mb;

    return () => {
      mb.destroy();
      musicBoxRef.current = null;
    };
  }, []);

  // Restore previously uploaded song from IndexedDB on load
  useEffect(() => {
    let active = true;
    void loadUploadedAudio().then((record) => {
      if (!active || !record) return;
      const url = URL.createObjectURL(record.blob);
      if (localUrlRef.current) URL.revokeObjectURL(localUrlRef.current);
      localUrlRef.current = url;
      setLocalAudioUrl(url);
      setLocalFileName(record.name);
    });
    return () => {
      active = false;
      if (localUrlRef.current) {
        URL.revokeObjectURL(localUrlRef.current);
        localUrlRef.current = null;
      }
    };
  }, []);

  // Keep audio element & music box volume in sync
  useEffect(() => {
    const eff = muted ? 0 : volume;
    if (audioRef.current) audioRef.current.volume = eff;
    musicBoxRef.current?.setVolume(eff);
  }, [volume, muted]);

  // Reset duration label when falling back to music box
  useEffect(() => {
    if (!activeAudioSrc) {
      setDuration(MUSIC_BOX_DURATION);
    }
  }, [activeAudioSrc]);

  const playSong = useCallback(async () => {
    setAudioError(null);
    if (!activeAudioSrc) {
      musicBoxRef.current?.play();
      setIsPlaying(true);
      return;
    }

    musicBoxRef.current?.pause();
    const audio = audioRef.current;
    if (!audio) return;
    try {
      audio.volume = muted ? 0 : volume;
      await audio.play();
      setIsPlaying(true);
    } catch {
      setAudioError(
        'Could not play this audio file. Please check the file path or load an MP3/M4A/OGG file.'
      );
      setIsPlaying(false);
    }
  }, [activeAudioSrc, muted, volume]);

  const pauseSong = useCallback(() => {
    if (!activeAudioSrc) {
      musicBoxRef.current?.pause();
    } else {
      audioRef.current?.pause();
    }
    setIsPlaying(false);
  }, [activeAudioSrc]);

  const togglePlay = useCallback(async () => {
    if (isPlaying) pauseSong();
    else await playSong();
  }, [isPlaying, pauseSong, playSong]);

  const seekTo = useCallback(
    (sec: number) => {
      setCurrentTime(sec);
      if (!activeAudioSrc) {
        musicBoxRef.current?.seek(sec);
      } else if (audioRef.current) {
        audioRef.current.currentTime = sec;
      }
    },
    [activeAudioSrc]
  );

  const setVolume = useCallback((vol: number) => {
    setMuted(false);
    setVolumeState(Math.max(0, Math.min(1, vol)));
  }, []);

  const toggleMute = useCallback(() => {
    setMuted((m) => !m);
  }, []);

  const loadAudioFile = useCallback(async (file: File) => {
    musicBoxRef.current?.pause();
    if (localUrlRef.current) URL.revokeObjectURL(localUrlRef.current);
    const url = URL.createObjectURL(file);
    localUrlRef.current = url;
    setLocalAudioUrl(url);
    setLocalFileName(file.name);
    setCurrentTime(0);
    setAudioError(null);
    setIsPlaying(false);
    try {
      await saveUploadedAudio(file);
    } catch {
      // File still works in current session even if IndexedDB is unavailable
    }
  }, []);

  const resetAudioFile = useCallback(async () => {
    audioRef.current?.pause();
    if (localUrlRef.current) {
      URL.revokeObjectURL(localUrlRef.current);
      localUrlRef.current = null;
    }
    setLocalAudioUrl(null);
    setLocalFileName(null);
    setCurrentTime(0);
    setIsPlaying(false);
    setAudioError(null);
    await clearUploadedAudio();
  }, []);

  return (
    <MusicContext.Provider
      value={{
        isPlaying,
        currentTime,
        duration,
        volume,
        muted,
        localFileName,
        usingMusicBox,
        audioError,
        playSong,
        pauseSong,
        togglePlay,
        seekTo,
        setVolume,
        toggleMute,
        loadAudioFile,
        resetAudioFile,
      }}
    >
      {activeAudioSrc && (
        <audio
          ref={audioRef}
          src={activeAudioSrc}
          preload="auto"
          loop
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onError={() =>
            setAudioError('Audio file could not be loaded. Check the URL or upload another file.')
          }
        />
      )}
      {children}
    </MusicContext.Provider>
  );
};

export function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) {
    throw new Error('useMusic must be used within MusicProvider');
  }
  return ctx;
}
