import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  Download,
  Globe2,
  Heart,
  Image as ImageIcon,
  MailOpen,
  Music,
  Plane,
  RotateCcw,
  Sparkles,
  Trophy,
  Upload,
  X,
  BookOpen,
  PartyPopper,
  HelpCircle,
  Settings2,
} from 'lucide-react';
import type { CustomizeTab } from '../types/universe';
import { useCustomization } from '../context/CustomizationContext';
import { useMusic } from '../context/MusicContext';
import { Field, SectionNote, inputCls, selectCls } from './editor/EditorFields';
import {
  DreamsEditor,
  GalleryEditor,
  QuizEditor,
  ReasonsEditor,
  TimelineEditor,
  TriviaEditor,
} from './editor/ListEditors';

const TABS: Array<{ id: CustomizeTab; label: string; icon: React.ReactNode }> = [
  { id: 'general', label: 'General', icon: <Settings2 className="h-3.5 w-3.5" /> },
  { id: 'opening', label: 'Opening', icon: <Heart className="h-3.5 w-3.5" /> },
  { id: 'timeline', label: 'Story', icon: <BookOpen className="h-3.5 w-3.5" /> },
  { id: 'gallery', label: 'Photos', icon: <ImageIcon className="h-3.5 w-3.5" /> },
  { id: 'distance', label: 'Map', icon: <Globe2 className="h-3.5 w-3.5" /> },
  { id: 'music', label: 'Music', icon: <Music className="h-3.5 w-3.5" /> },
  { id: 'quiz', label: 'Quiz', icon: <HelpCircle className="h-3.5 w-3.5" /> },
  { id: 'trivia', label: 'Trivia', icon: <Trophy className="h-3.5 w-3.5" /> },
  { id: 'reasons', label: '20 Reasons', icon: <Sparkles className="h-3.5 w-3.5" /> },
  { id: 'dreams', label: 'Future', icon: <Plane className="h-3.5 w-3.5" /> },
  { id: 'countdown', label: 'Countdown', icon: <Calendar className="h-3.5 w-3.5" /> },
  { id: 'letter', label: 'Letter', icon: <MailOpen className="h-3.5 w-3.5" /> },
  { id: 'newYear', label: '2027 Finale', icon: <PartyPopper className="h-3.5 w-3.5" /> },
];

export const CustomizeModal: React.FC = () => {
  const {
    config,
    isCustomizeOpen,
    customizeTab,
    setCustomizeTab,
    closeCustomize,
    updatePrefs,
    addPhoto,
    updatePhoto,
    removePhoto,
    resetSection,
    resetAllCustomizations,
  } = useCustomization();
  const { localFileName, loadAudioFile, resetAudioFile } = useMusic();
  const songInputRef = useRef<HTMLInputElement>(null);
  const [exported, setExported] = useState(false);

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'our-little-universe-config.json';
    a.click();
    URL.revokeObjectURL(url);
    setExported(true);
    window.setTimeout(() => setExported(false), 1800);
  };

  return (
    <AnimatePresence>
      {isCustomizeOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#06030d]/82 p-2.5 backdrop-blur-md sm:p-5"
          onClick={closeCustomize}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 18 }}
            transition={{ duration: 0.24 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-strong flex h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-7">
              <div>
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-pink-200/85">
                  <Sparkles className="h-3.5 w-3.5 text-pink-300" />
                  Live Editor • Auto-Saves Instantly
                </div>
                <h3 className="mt-0.5 font-display text-2xl font-semibold text-romantic sm:text-3xl">
                  Edit Everything in Our Universe
                </h3>
              </div>
              <button
                type="button"
                onClick={closeCustomize}
                aria-label="Close editor"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body: Sidebar tabs on desktop, horizontal scroll tabs on mobile */}
            <div className="flex min-h-0 flex-1 flex-col md:flex-row">
              <nav
                aria-label="Editor sections"
                className="flex shrink-0 gap-1.5 overflow-x-auto border-b border-white/10 bg-[#120922]/55 p-3 md:w-52 md:flex-col md:overflow-y-auto md:border-b-0 md:border-r"
              >
                {TABS.map((t) => {
                  const active = customizeTab === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setCustomizeTab(t.id)}
                      className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl px-3.5 py-2 text-left text-xs font-medium transition ${
                        active
                          ? 'bg-gradient-to-r from-pink-300/28 to-purple-300/25 text-white ring-1 ring-pink-200/40'
                          : 'text-[#f5e6f0]/70 hover:bg-white/8 hover:text-white'
                      }`}
                    >
                      <span className={active ? 'text-pink-200' : 'text-white/50'}>{t.icon}</span>
                      <span className="whitespace-nowrap">{t.label}</span>
                    </button>
                  );
                })}
              </nav>

              {/* Scrollable Editor Content */}
              <div className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-7">
                {customizeTab === 'general' && (
                  <div className="space-y-4">
                    <SectionNote>
                      Update names, website title, subtitle, and year — changes appear immediately everywhere.
                    </SectionNote>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <Field label="Your Name (India 🇮🇳)">
                        <input
                          className={inputCls}
                          value={config.boyfriendName}
                          onChange={(e) => updatePrefs({ customBoyfriendName: e.target.value })}
                        />
                      </Field>
                      <Field label="Girlfriend's Name (Indonesia 🇮🇩)">
                        <input
                          className={inputCls}
                          value={config.girlfriendName}
                          onChange={(e) => updatePrefs({ customGirlfriendName: e.target.value })}
                        />
                      </Field>
                    </div>
                    <Field label="Website Name">
                      <input
                        className={inputCls}
                        value={config.websiteName}
                        onChange={(e) => updatePrefs({ customWebsiteName: e.target.value })}
                      />
                    </Field>
                    <Field label="Subtitle">
                      <input
                        className={inputCls}
                        value={config.subtitle}
                        onChange={(e) => updatePrefs({ customSubtitle: e.target.value })}
                      />
                    </Field>
                    <Field label="New Year">
                      <input
                        type="number"
                        className={inputCls}
                        value={config.year}
                        onChange={(e) => updatePrefs({ customYear: Number(e.target.value) })}
                      />
                    </Field>
                  </div>
                )}

                {customizeTab === 'opening' && (
                  <div className="space-y-4">
                    <SectionNote>Customize the cinematic envelope surprise screen.</SectionNote>
                    <Field label="Greeting Line">
                      <input
                        className={inputCls}
                        value={config.opening.greeting}
                        onChange={(e) =>
                          updatePrefs({ customOpening: { ...config.opening, greeting: e.target.value } })
                        }
                      />
                    </Field>
                    <Field label="Subtitle Lead">
                      <input
                        className={inputCls}
                        value={config.opening.lead}
                        onChange={(e) =>
                          updatePrefs({ customOpening: { ...config.opening, lead: e.target.value } })
                        }
                      />
                    </Field>
                    <Field label="Envelope Button Label">
                      <input
                        className={inputCls}
                        value={config.opening.buttonLabel}
                        onChange={(e) =>
                          updatePrefs({
                            customOpening: { ...config.opening, buttonLabel: e.target.value },
                          })
                        }
                      />
                    </Field>
                    <Field label="Revealed Card Heading">
                      <input
                        className={inputCls}
                        value={config.opening.revealHeading}
                        onChange={(e) =>
                          updatePrefs({
                            customOpening: { ...config.opening, revealHeading: e.target.value },
                          })
                        }
                      />
                    </Field>
                    <Field label="Revealed Card Message">
                      <textarea
                        rows={3}
                        className={inputCls}
                        value={config.opening.revealMessage}
                        onChange={(e) =>
                          updatePrefs({
                            customOpening: { ...config.opening, revealMessage: e.target.value },
                          })
                        }
                      />
                    </Field>
                    <Field label="Enter Button Label">
                      <input
                        className={inputCls}
                        value={config.opening.enterLabel}
                        onChange={(e) =>
                          updatePrefs({
                            customOpening: { ...config.opening, enterLabel: e.target.value },
                          })
                        }
                      />
                    </Field>
                  </div>
                )}

                {customizeTab === 'timeline' && (
                  <TimelineEditor
                    items={config.timeline}
                    onChange={(customTimeline) => updatePrefs({ customTimeline })}
                  />
                )}

                {customizeTab === 'gallery' && (
                  <GalleryEditor
                    photos={config.gallery}
                    onAdd={addPhoto}
                    onUpdate={updatePhoto}
                    onRemove={removePhoto}
                  />
                )}

                {customizeTab === 'distance' && (
                  <div className="space-y-4">
                    <SectionNote>
                      Update your countries, cities, time zones, coordinates (longitude, latitude), and message.
                    </SectionNote>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-3 rounded-2xl border border-white/12 bg-white/4 p-4">
                        <span className="text-xs font-semibold uppercase tracking-wider text-pink-200">
                          From (You)
                        </span>
                        <Field label="Country">
                          <input
                            className={inputCls}
                            value={config.distance.fromCountry}
                            onChange={(e) =>
                              updatePrefs({
                                customDistance: { ...config.distance, fromCountry: e.target.value },
                              })
                            }
                          />
                        </Field>
                        <Field label="Flag Emoji">
                          <input
                            className={inputCls}
                            value={config.distance.fromFlag}
                            onChange={(e) =>
                              updatePrefs({
                                customDistance: { ...config.distance, fromFlag: e.target.value },
                              })
                            }
                          />
                        </Field>
                        <Field label="Time Zone">
                          <select
                            className={selectCls}
                            value={config.distance.fromTimezone}
                            onChange={(e) =>
                              updatePrefs({
                                customDistance: { ...config.distance, fromTimezone: e.target.value },
                              })
                            }
                          >
                            <option value="Asia/Kolkata">India (IST, UTC+5:30)</option>
                            <option value="Asia/Jakarta">Indonesia WIB (UTC+7)</option>
                            <option value="Asia/Makassar">Indonesia WITA (UTC+8)</option>
                            <option value="Asia/Jayapura">Indonesia WIT (UTC+9)</option>
                          </select>
                        </Field>
                        <div className="grid grid-cols-2 gap-2">
                          <Field label="Longitude">
                            <input
                              type="number"
                              step="0.01"
                              className={inputCls}
                              value={config.distance.fromCoords[0]}
                              onChange={(e) =>
                                updatePrefs({
                                  customDistance: {
                                    ...config.distance,
                                    fromCoords: [Number(e.target.value), config.distance.fromCoords[1]],
                                  },
                                })
                              }
                            />
                          </Field>
                          <Field label="Latitude">
                            <input
                              type="number"
                              step="0.01"
                              className={inputCls}
                              value={config.distance.fromCoords[1]}
                              onChange={(e) =>
                                updatePrefs({
                                  customDistance: {
                                    ...config.distance,
                                    fromCoords: [config.distance.fromCoords[0], Number(e.target.value)],
                                  },
                                })
                              }
                            />
                          </Field>
                        </div>
                      </div>

                      <div className="space-y-3 rounded-2xl border border-white/12 bg-white/4 p-4">
                        <span className="text-xs font-semibold uppercase tracking-wider text-purple-200">
                          To ({config.girlfriendName})
                        </span>
                        <Field label="Country">
                          <input
                            className={inputCls}
                            value={config.distance.toCountry}
                            onChange={(e) =>
                              updatePrefs({
                                customDistance: { ...config.distance, toCountry: e.target.value },
                              })
                            }
                          />
                        </Field>
                        <Field label="Flag Emoji">
                          <input
                            className={inputCls}
                            value={config.distance.toFlag}
                            onChange={(e) =>
                              updatePrefs({
                                customDistance: { ...config.distance, toFlag: e.target.value },
                              })
                            }
                          />
                        </Field>
                        <Field label="Time Zone">
                          <select
                            className={selectCls}
                            value={config.distance.toTimezone}
                            onChange={(e) =>
                              updatePrefs({
                                customDistance: { ...config.distance, toTimezone: e.target.value },
                              })
                            }
                          >
                            <option value="Asia/Jakarta">Indonesia WIB (UTC+7)</option>
                            <option value="Asia/Makassar">Indonesia WITA (UTC+8)</option>
                            <option value="Asia/Jayapura">Indonesia WIT (UTC+9)</option>
                            <option value="Asia/Kolkata">India (IST, UTC+5:30)</option>
                          </select>
                        </Field>
                        <div className="grid grid-cols-2 gap-2">
                          <Field label="Longitude">
                            <input
                              type="number"
                              step="0.01"
                              className={inputCls}
                              value={config.distance.toCoords[0]}
                              onChange={(e) =>
                                updatePrefs({
                                  customDistance: {
                                    ...config.distance,
                                    toCoords: [Number(e.target.value), config.distance.toCoords[1]],
                                  },
                                })
                              }
                            />
                          </Field>
                          <Field label="Latitude">
                            <input
                              type="number"
                              step="0.01"
                              className={inputCls}
                              value={config.distance.toCoords[1]}
                              onChange={(e) =>
                                updatePrefs({
                                  customDistance: {
                                    ...config.distance,
                                    toCoords: [config.distance.toCoords[0], Number(e.target.value)],
                                  },
                                })
                              }
                            />
                          </Field>
                        </div>
                      </div>
                    </div>

                    <Field label="Romantic Quote">
                      <textarea
                        rows={2}
                        className={inputCls}
                        value={config.distance.message}
                        onChange={(e) =>
                          updatePrefs({ customDistance: { ...config.distance, message: e.target.value } })
                        }
                      />
                    </Field>
                    <Field label="Small Helper Note">
                      <input
                        className={inputCls}
                        value={config.distance.note}
                        onChange={(e) =>
                          updatePrefs({ customDistance: { ...config.distance, note: e.target.value } })
                        }
                      />
                    </Field>
                  </div>
                )}

                {customizeTab === 'music' && (
                  <div className="space-y-4">
                    <SectionNote>
                      Upload your own audio file (saved in this browser &amp; auto-plays when clicking
                      &ldquo;Enter Our Universe&rdquo;) or paste a direct audio URL.
                    </SectionNote>
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/12 bg-white/4 p-4">
                      <div>
                        <p className="text-xs font-medium text-pink-100">Uploaded Song File</p>
                        <p className="text-xs text-white/55">
                          {localFileName ?? 'No local file uploaded yet.'}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => songInputRef.current?.click()}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-pink-300/20 px-4 py-2 text-xs font-semibold text-pink-100 hover:bg-pink-300/30"
                        >
                          <Upload className="h-3.5 w-3.5" />
                          {localFileName ? 'Change Audio' : 'Upload Audio'}
                        </button>
                        {localFileName && (
                          <button
                            type="button"
                            onClick={() => void resetAudioFile()}
                            className="cursor-pointer text-xs text-white/55 hover:text-rose-200"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                      <input
                        ref={songInputRef}
                        type="file"
                        accept="audio/*"
                        className="hidden"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) void loadAudioFile(f);
                          e.target.value = '';
                        }}
                      />
                    </div>
                    <Field label="Song Title">
                      <input
                        className={inputCls}
                        value={config.song.title}
                        onChange={(e) =>
                          updatePrefs({ customSongMeta: { ...config.song, title: e.target.value } })
                        }
                      />
                    </Field>
                    <Field label="Artist Name">
                      <input
                        className={inputCls}
                        value={config.song.artist}
                        onChange={(e) => updatePrefs({ customSongArtist: e.target.value })}
                      />
                    </Field>
                    <Field label="Subtitle">
                      <input
                        className={inputCls}
                        value={config.song.subtitle}
                        onChange={(e) =>
                          updatePrefs({ customSongMeta: { ...config.song, subtitle: e.target.value } })
                        }
                      />
                    </Field>
                    <Field label="Or Authorized Audio URL (MP3/OGG)">
                      <input
                        className={inputCls}
                        placeholder="/audio/our-song.mp3"
                        value={config.song.audioUrl}
                        onChange={(e) => updatePrefs({ customSongUrl: e.target.value })}
                      />
                    </Field>
                  </div>
                )}

                {customizeTab === 'quiz' && (
                  <QuizEditor
                    questions={config.quiz.questions}
                    perfectMessage={config.quiz.perfectMessage}
                    greatMessage={config.quiz.greatMessage}
                    sweetMessage={config.quiz.sweetMessage}
                    onChange={(customQuiz) => updatePrefs({ customQuiz })}
                  />
                )}

                {customizeTab === 'trivia' && (
                  <TriviaEditor
                    questions={config.trivia.questions}
                    surpriseMessage={config.trivia.surpriseMessage}
                    onChange={(customTrivia) => updatePrefs({ customTrivia })}
                  />
                )}

                {customizeTab === 'reasons' && (
                  <ReasonsEditor
                    reasons={config.reasons}
                    onChange={(customReasons) => updatePrefs({ customReasons })}
                  />
                )}

                {customizeTab === 'dreams' && (
                  <DreamsEditor
                    dreams={config.dreams}
                    onChange={(customDreams) => updatePrefs({ customDreams })}
                  />
                )}

                {customizeTab === 'countdown' && (
                  <div className="space-y-4">
                    <SectionNote>Leave the meeting date blank until you&apos;ve decided your real date.</SectionNote>
                    <Field label="Our First Meeting Date & Time">
                      <div className="flex gap-2">
                        <input
                          type="datetime-local"
                          className={`${inputCls} [color-scheme:dark]`}
                          value={config.countdown.meetingDate ? config.countdown.meetingDate.slice(0, 16) : ''}
                          onChange={(e) =>
                            updatePrefs({
                              customMeetingDate: e.target.value
                                ? new Date(e.target.value).toISOString()
                                : null,
                            })
                          }
                        />
                        {config.countdown.meetingDate && (
                          <button
                            type="button"
                            onClick={() => updatePrefs({ customMeetingDate: null })}
                            className="mt-1.5 cursor-pointer rounded-xl border border-white/15 bg-white/6 px-3 text-xs text-pink-200 hover:bg-white/12"
                          >
                            Clear
                          </button>
                        )}
                      </div>
                    </Field>
                    <Field label="Section Heading">
                      <input
                        className={inputCls}
                        value={config.countdown.heading}
                        onChange={(e) =>
                          updatePrefs({
                            customCountdown: { ...config.countdown, heading: e.target.value },
                          })
                        }
                      />
                    </Field>
                    <Field label="Message Before Date Is Set">
                      <input
                        className={inputCls}
                        value={config.countdown.unconfiguredMessage}
                        onChange={(e) =>
                          updatePrefs({
                            customCountdown: {
                              ...config.countdown,
                              unconfiguredMessage: e.target.value,
                            },
                          })
                        }
                      />
                    </Field>
                    <Field label="Subtext">
                      <textarea
                        rows={2}
                        className={inputCls}
                        value={config.countdown.subtext}
                        onChange={(e) =>
                          updatePrefs({
                            customCountdown: { ...config.countdown, subtext: e.target.value },
                          })
                        }
                      />
                    </Field>
                    <Field label="Message When Countdown Hits Zero">
                      <input
                        className={inputCls}
                        value={config.countdown.arrivedMessage}
                        onChange={(e) =>
                          updatePrefs({
                            customCountdown: { ...config.countdown, arrivedMessage: e.target.value },
                          })
                        }
                      />
                    </Field>
                  </div>
                )}

                {customizeTab === 'letter' && (
                  <div className="space-y-4">
                    <SectionNote>Edit every word of your handwritten love letter.</SectionNote>
                    <Field label="Section Heading">
                      <input
                        className={inputCls}
                        value={config.loveLetter.heading}
                        onChange={(e) =>
                          updatePrefs({
                            customLetterMeta: { ...config.loveLetter, heading: e.target.value },
                          })
                        }
                      />
                    </Field>
                    <Field label="Salutation">
                      <input
                        className={inputCls}
                        value={config.loveLetter.salutation}
                        onChange={(e) =>
                          updatePrefs({
                            customLetterMeta: { ...config.loveLetter, salutation: e.target.value },
                          })
                        }
                      />
                    </Field>
                    <Field
                      label="Letter Paragraphs"
                      hint="Separate each paragraph with a blank line."
                    >
                      <textarea
                        rows={8}
                        className={`${inputCls} leading-relaxed`}
                        value={config.loveLetter.paragraphs.join('\n\n')}
                        onChange={(e) => {
                          const paras = e.target.value
                            .split(/\n\s*\n/)
                            .map((p) => p.trim())
                            .filter(Boolean);
                          updatePrefs({ customLetterParagraphs: paras });
                        }}
                      />
                    </Field>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <Field label="Closing Line">
                        <input
                          className={inputCls}
                          value={config.loveLetter.closing}
                          onChange={(e) =>
                            updatePrefs({
                              customLetterMeta: { ...config.loveLetter, closing: e.target.value },
                            })
                          }
                        />
                      </Field>
                      <Field label="Signature">
                        <input
                          className={inputCls}
                          value={config.loveLetter.signature}
                          onChange={(e) =>
                            updatePrefs({
                              customLetterMeta: { ...config.loveLetter, signature: e.target.value },
                            })
                          }
                        />
                      </Field>
                    </div>
                    <Field label="P.S. Note">
                      <input
                        className={inputCls}
                        value={config.loveLetter.psNote}
                        onChange={(e) =>
                          updatePrefs({
                            customLetterMeta: { ...config.loveLetter, psNote: e.target.value },
                          })
                        }
                      />
                    </Field>
                  </div>
                )}

                {customizeTab === 'newYear' && (
                  <div className="space-y-4">
                    <SectionNote>Edit the New Year 2027 fireworks finale &amp; final promise.</SectionNote>
                    <Field label="Main Heading">
                      <input
                        className={inputCls}
                        value={config.newYear.heading}
                        onChange={(e) =>
                          updatePrefs({ customNewYear: { ...config.newYear, heading: e.target.value } })
                        }
                      />
                    </Field>
                    <Field label="Subtitle">
                      <textarea
                        rows={2}
                        className={inputCls}
                        value={config.newYear.subtext}
                        onChange={(e) =>
                          updatePrefs({ customNewYear: { ...config.newYear, subtext: e.target.value } })
                        }
                      />
                    </Field>
                    <Field label="Surprise Button Label">
                      <input
                        className={inputCls}
                        value={config.newYear.buttonLabel}
                        onChange={(e) =>
                          updatePrefs({
                            customNewYear: { ...config.newYear, buttonLabel: e.target.value },
                          })
                        }
                      />
                    </Field>
                    <Field label="Final Promise Message">
                      <textarea
                        rows={2}
                        className={inputCls}
                        value={config.newYear.finalMessage}
                        onChange={(e) =>
                          updatePrefs({
                            customNewYear: { ...config.newYear, finalMessage: e.target.value },
                          })
                        }
                      />
                    </Field>
                    <Field label="Final Subtext">
                      <input
                        className={inputCls}
                        value={config.newYear.finalSubtext}
                        onChange={(e) =>
                          updatePrefs({
                            customNewYear: { ...config.newYear, finalSubtext: e.target.value },
                          })
                        }
                      />
                    </Field>
                  </div>
                )}
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#120922]/75 px-5 py-3.5 sm:px-7">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => resetSection(customizeTab)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-xs text-white/70 hover:border-pink-200/40 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset This Tab
                </button>
                <button
                  type="button"
                  onClick={resetAllCustomizations}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/10 px-3.5 py-1.5 text-xs text-white/50 hover:border-rose-300/40 hover:text-rose-200"
                >
                  Reset All
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleExport}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-pink-200/30 bg-white/8 px-4 py-1.5 text-xs font-medium text-pink-100 hover:bg-white/15"
                >
                  <Download className="h-3.5 w-3.5" />
                  {exported ? 'Exported!' : 'Export JSON'}
                </button>
                <button
                  type="button"
                  onClick={closeCustomize}
                  className="cursor-pointer rounded-full bg-gradient-to-r from-pink-300 via-rose-300 to-purple-300 px-5 py-1.5 text-xs font-semibold text-[#1a0b24] hover:brightness-105"
                >
                  Done
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
