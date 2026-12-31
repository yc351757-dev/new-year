export type PhotoCategory = 'Our Moments' | 'My Favourite Pictures' | 'Forever Memories';

export type CustomizeTab =
  | 'general'
  | 'opening'
  | 'timeline'
  | 'gallery'
  | 'distance'
  | 'music'
  | 'quiz'
  | 'trivia'
  | 'reasons'
  | 'dreams'
  | 'countdown'
  | 'letter'
  | 'newYear';

export interface TimelineItem {
  id: string;
  date: string;
  title: string;
  tag: string;
  description: string;
  emoji: string;
  isEditablePlaceholder?: boolean;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  date: string;
  category: PhotoCategory;
  aspect?: 'portrait' | 'landscape' | 'square';
  isUserUploaded?: boolean;
}

export interface DistanceConfig {
  fromCountry: string;
  fromFlag: string;
  fromCity: string;
  fromLabel: string;
  fromCoords: [number, number]; // [lon, lat]
  fromTimezone: string;
  toCountry: string;
  toFlag: string;
  toCity: string;
  toLabel: string;
  toCoords: [number, number]; // [lon, lat]
  toTimezone: string;
  message: string;
  note: string;
}

export interface SongConfig {
  title: string;
  artist: string;
  albumArt: string;
  audioUrl: string;
  subtitle: string;
  instructions: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  note: string;
  isPlaceholder?: boolean;
}

export interface TriviaQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  reaction: string;
}

export interface ReasonCard {
  id: number;
  title: string;
  message: string;
  accent: 'pink' | 'lavender' | 'cream' | 'rose';
}

export interface DreamItem {
  id: string;
  title: string;
  location: string;
  description: string;
  image: string;
  tag: string;
  done?: boolean;
}

export interface LoveLetterConfig {
  heading: string;
  salutation: string;
  paragraphs: string[];
  closing: string;
  signature: string;
  psNote: string;
}

export interface SiteConfig {
  websiteName: string;
  subtitle: string;
  boyfriendName: string;
  girlfriendName: string;
  year: number;
  opening: {
    greeting: string;
    lead: string;
    buttonLabel: string;
    revealHeading: string;
    revealMessage: string;
    enterLabel: string;
  };
  timeline: TimelineItem[];
  gallery: GalleryPhoto[];
  distance: DistanceConfig;
  song: SongConfig;
  quiz: {
    questions: QuizQuestion[];
    perfectMessage: string;
    greatMessage: string;
    sweetMessage: string;
  };
  trivia: {
    questions: TriviaQuestion[];
    surpriseMessage: string;
  };
  reasons: ReasonCard[];
  dreams: DreamItem[];
  countdown: {
    meetingDate: string | null; // ISO string e.g. '2027-06-15T14:00:00+05:30', null = not configured yet
    heading: string;
    unconfiguredMessage: string;
    subtext: string;
    arrivedMessage: string;
  };
  loveLetter: LoveLetterConfig;
  newYear: {
    heading: string;
    subtext: string;
    buttonLabel: string;
    finalMessage: string;
    finalSubtext: string;
  };
}

export interface SavedPreferences {
  // Existing top-level keys (kept intact so existing user saves are never lost!)
  customBoyfriendName?: string;
  customGirlfriendName?: string;
  customMeetingDate?: string | null;
  customSongUrl?: string;
  customSongArtist?: string;
  customLetterParagraphs?: string[];
  customPhotos?: GalleryPhoto[];
  hiddenPhotoIds?: string[];
  dreamCompletedIds?: string[];
  revealedReasonIds?: number[];
  catchHeartsHighScore?: number;
  memoryMatchBestMoves?: number | null;
  quizBestScore?: number | null;
  triviaBestScore?: number | null;

  // Full editable overrides for every remaining section
  customWebsiteName?: string;
  customSubtitle?: string;
  customYear?: number;
  customOpening?: Partial<SiteConfig['opening']>;
  customTimeline?: TimelineItem[];
  customDistance?: Partial<DistanceConfig>;
  customSongMeta?: Partial<Pick<SongConfig, 'title' | 'albumArt' | 'subtitle' | 'instructions'>>;
  customQuiz?: Partial<SiteConfig['quiz']>;
  customTrivia?: Partial<SiteConfig['trivia']>;
  customReasons?: ReasonCard[];
  customDreams?: DreamItem[];
  customCountdown?: Partial<Omit<SiteConfig['countdown'], 'meetingDate'>>;
  customLetterMeta?: Partial<Omit<LoveLetterConfig, 'paragraphs'>>;
  customNewYear?: Partial<SiteConfig['newYear']>;
}
