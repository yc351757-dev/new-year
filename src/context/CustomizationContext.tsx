import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import type { CustomizeTab, GalleryPhoto, SavedPreferences, SiteConfig } from '../types/universe';
import { loadPreferences, resetPreferences, savePreferences } from '../utils/storage';

interface CustomizationContextValue {
  prefs: SavedPreferences;
  config: SiteConfig;
  boyfriendName: string;
  girlfriendName: string;
  meetingDate: string | null;
  songUrl: string;
  songArtist: string;
  letterParagraphs: string[];
  allPhotos: GalleryPhoto[];
  completedDreamIds: string[];
  revealedReasonIds: number[];
  isCustomizeOpen: boolean;
  customizeTab: CustomizeTab;
  setCustomizeTab: (tab: CustomizeTab) => void;
  openCustomize: (tab?: CustomizeTab) => void;
  closeCustomize: () => void;
  updatePrefs: (patch: Partial<SavedPreferences>) => void;
  addPhoto: (photo: GalleryPhoto) => void;
  updatePhoto: (id: string, patch: Partial<GalleryPhoto>) => void;
  removePhoto: (id: string) => void;
  toggleDream: (id: string) => void;
  revealReason: (id: number) => void;
  revealAllReasons: () => void;
  resetAllReasons: () => void;
  resetSection: (tab: CustomizeTab) => void;
  resetAllCustomizations: () => void;
}

const CustomizationContext = createContext<CustomizationContextValue | null>(null);

export const CustomizationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [prefs, setPrefs] = useState<SavedPreferences>(() => loadPreferences());
  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);
  const [customizeTab, setCustomizeTab] = useState<CustomizeTab>('general');

  useEffect(() => {
    savePreferences(prefs);
  }, [prefs]);

  const updatePrefs = (patch: Partial<SavedPreferences>) => {
    setPrefs((prev) => ({ ...prev, ...patch }));
  };

  const openCustomize = (tab?: CustomizeTab) => {
    if (tab) setCustomizeTab(tab);
    setIsCustomizeOpen(true);
  };

  const addPhoto = (photo: GalleryPhoto) => {
    setPrefs((prev) => ({
      ...prev,
      customPhotos: [photo, ...(prev.customPhotos ?? [])],
    }));
  };

  const updatePhoto = (id: string, patch: Partial<GalleryPhoto>) => {
    setPrefs((prev) => {
      const customPhotos = prev.customPhotos ?? [];
      const inCustom = customPhotos.some((p) => p.id === id);
      if (inCustom) {
        return {
          ...prev,
          customPhotos: customPhotos.map((p) => (p.id === id ? { ...p, ...patch } : p)),
        };
      }
      // Clone default photo into customPhotos with edited values and hide original
      const base = SITE_CONFIG.gallery.find((p) => p.id === id);
      if (!base) return prev;
      return {
        ...prev,
        customPhotos: [{ ...base, ...patch, isUserUploaded: true }, ...customPhotos],
        hiddenPhotoIds: Array.from(new Set([...(prev.hiddenPhotoIds ?? []), id])),
      };
    });
  };

  const removePhoto = (id: string) => {
    setPrefs((prev) => {
      const isCustom = (prev.customPhotos ?? []).some((p) => p.id === id);
      if (isCustom) {
        return {
          ...prev,
          customPhotos: (prev.customPhotos ?? []).filter((p) => p.id !== id),
        };
      }
      return {
        ...prev,
        hiddenPhotoIds: Array.from(new Set([...(prev.hiddenPhotoIds ?? []), id])),
      };
    });
  };

  const toggleDream = (id: string) => {
    setPrefs((prev) => {
      const current = new Set(prev.dreamCompletedIds ?? []);
      if (current.has(id)) current.delete(id);
      else current.add(id);
      return { ...prev, dreamCompletedIds: Array.from(current) };
    });
  };

  const revealReason = (id: number) => {
    setPrefs((prev) => {
      const current = new Set(prev.revealedReasonIds ?? []);
      if (current.has(id)) current.delete(id);
      else current.add(id);
      return { ...prev, revealedReasonIds: Array.from(current) };
    });
  };

  const revealAllReasons = () => {
    setPrefs((prev) => ({
      ...prev,
      revealedReasonIds: (prev.customReasons ?? SITE_CONFIG.reasons).map((r) => r.id),
    }));
  };

  const resetAllReasons = () => {
    setPrefs((prev) => ({
      ...prev,
      revealedReasonIds: [],
    }));
  };

  const resetSection = (tab: CustomizeTab) => {
    setPrefs((prev) => {
      const next = { ...prev };
      switch (tab) {
        case 'general':
          delete next.customWebsiteName;
          delete next.customSubtitle;
          delete next.customBoyfriendName;
          delete next.customGirlfriendName;
          delete next.customYear;
          break;
        case 'opening':
          delete next.customOpening;
          break;
        case 'timeline':
          delete next.customTimeline;
          break;
        case 'gallery':
          delete next.customPhotos;
          delete next.hiddenPhotoIds;
          break;
        case 'distance':
          delete next.customDistance;
          break;
        case 'music':
          delete next.customSongUrl;
          delete next.customSongArtist;
          delete next.customSongMeta;
          break;
        case 'quiz':
          delete next.customQuiz;
          break;
        case 'trivia':
          delete next.customTrivia;
          break;
        case 'reasons':
          delete next.customReasons;
          break;
        case 'dreams':
          delete next.customDreams;
          break;
        case 'countdown':
          delete next.customMeetingDate;
          delete next.customCountdown;
          break;
        case 'letter':
          delete next.customLetterParagraphs;
          delete next.customLetterMeta;
          break;
        case 'newYear':
          delete next.customNewYear;
          break;
      }
      return next;
    });
  };

  const resetAllCustomizations = () => {
    resetPreferences();
    setPrefs({});
  };

  const value = useMemo<CustomizationContextValue>(() => {
    const customPhotos = prefs.customPhotos ?? [];
    const hidden = new Set(prefs.hiddenPhotoIds ?? []);
    const basePhotos =
      customPhotos.length > 0 ? [] : SITE_CONFIG.gallery.filter((p) => !hidden.has(p.id));
    const allPhotos = [...customPhotos, ...basePhotos];

    const boyfriendName = prefs.customBoyfriendName?.trim() || SITE_CONFIG.boyfriendName;
    const girlfriendName = prefs.customGirlfriendName?.trim() || SITE_CONFIG.girlfriendName;
    const meetingDate =
      prefs.customMeetingDate !== undefined
        ? prefs.customMeetingDate
        : SITE_CONFIG.countdown.meetingDate;
    const songUrl =
      prefs.customSongUrl !== undefined ? prefs.customSongUrl : SITE_CONFIG.song.audioUrl;
    const songArtist = prefs.customSongArtist?.trim() || SITE_CONFIG.song.artist;
    const letterParagraphs =
      prefs.customLetterParagraphs && prefs.customLetterParagraphs.length > 0
        ? prefs.customLetterParagraphs
        : SITE_CONFIG.loveLetter.paragraphs;

    const config: SiteConfig = {
      websiteName: prefs.customWebsiteName?.trim() || SITE_CONFIG.websiteName,
      subtitle: prefs.customSubtitle?.trim() || SITE_CONFIG.subtitle,
      boyfriendName,
      girlfriendName,
      year: typeof prefs.customYear === 'number' && !Number.isNaN(prefs.customYear)
        ? prefs.customYear
        : SITE_CONFIG.year,
      opening: {
        ...SITE_CONFIG.opening,
        ...prefs.customOpening,
      },
      timeline: prefs.customTimeline ?? SITE_CONFIG.timeline,
      gallery: allPhotos,
      distance: {
        ...SITE_CONFIG.distance,
        ...prefs.customDistance,
      },
      song: {
        ...SITE_CONFIG.song,
        ...prefs.customSongMeta,
        artist: songArtist,
        audioUrl: songUrl,
      },
      quiz: {
        ...SITE_CONFIG.quiz,
        ...prefs.customQuiz,
        questions: prefs.customQuiz?.questions ?? SITE_CONFIG.quiz.questions,
      },
      trivia: {
        ...SITE_CONFIG.trivia,
        ...prefs.customTrivia,
        questions: prefs.customTrivia?.questions ?? SITE_CONFIG.trivia.questions,
      },
      reasons: prefs.customReasons ?? SITE_CONFIG.reasons,
      dreams: prefs.customDreams ?? SITE_CONFIG.dreams,
      countdown: {
        ...SITE_CONFIG.countdown,
        ...prefs.customCountdown,
        meetingDate,
      },
      loveLetter: {
        ...SITE_CONFIG.loveLetter,
        ...prefs.customLetterMeta,
        paragraphs: letterParagraphs,
      },
      newYear: {
        ...SITE_CONFIG.newYear,
        ...prefs.customNewYear,
      },
    };

    return {
      prefs,
      config,
      boyfriendName,
      girlfriendName,
      meetingDate,
      songUrl,
      songArtist,
      letterParagraphs,
      allPhotos,
      completedDreamIds: prefs.dreamCompletedIds ?? [],
      revealedReasonIds: prefs.revealedReasonIds ?? [],
      isCustomizeOpen,
      customizeTab,
      setCustomizeTab,
      openCustomize,
      closeCustomize: () => setIsCustomizeOpen(false),
      updatePrefs,
      addPhoto,
      updatePhoto,
      removePhoto,
      toggleDream,
      revealReason,
      revealAllReasons,
      resetAllReasons,
      resetSection,
      resetAllCustomizations,
    };
  }, [prefs, isCustomizeOpen, customizeTab]);

  return (
    <CustomizationContext.Provider value={value}>{children}</CustomizationContext.Provider>
  );
};

export function useCustomization() {
  const ctx = useContext(CustomizationContext);
  if (!ctx) {
    throw new Error('useCustomization must be used within CustomizationProvider');
  }
  return ctx;
}
