import React, { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Heart,
  ImagePlus,
  Pencil,
  Trash2,
  X,
} from 'lucide-react';
import type { GalleryPhoto, PhotoCategory } from '../types/universe';
import { useCustomization } from '../context/CustomizationContext';
import { SectionHeader } from './SectionHeader';

const CATEGORIES: Array<'All' | PhotoCategory> = [
  'All',
  'Our Moments',
  'My Favourite Pictures',
  'Forever Memories',
];

export const PhotoGallery: React.FC = () => {
  const { allPhotos, addPhoto, removePhoto, openCustomize } = useCustomization();
  const [selectedCategory, setSelectedCategory] = useState<'All' | PhotoCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showUploadForm, setShowUploadForm] = useState(false);

  // Upload form state
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [previewSrc, setPreviewSrc] = useState<string | null>(null);
  const [newTitle, setNewTitle] = useState('');
  const [newCaption, setNewCaption] = useState('');
  const [newDate, setNewDate] = useState('');
  const [newCategory, setNewCategory] = useState<PhotoCategory>('Our Moments');
  const [uploadError, setUploadError] = useState('');

  const filteredPhotos = useMemo(() => {
    if (selectedCategory === 'All') return allPhotos;
    return allPhotos.filter((p) => p.category === selectedCategory);
  }, [allPhotos, selectedCategory]);

  const activePhoto: GalleryPhoto | null =
    lightboxIndex !== null && filteredPhotos[lightboxIndex] ? filteredPhotos[lightboxIndex] : null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('Please choose a valid image file (JPG, PNG, WebP).');
      return;
    }
    setUploadError('');
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPreviewSrc(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddPhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!previewSrc) {
      setUploadError('Select a photo first to add it to our gallery.');
      return;
    }
    const photo: GalleryPhoto = {
      id: `user-${Date.now()}`,
      src: previewSrc,
      title: newTitle.trim() || 'Our New Memory',
      caption: newCaption.trim() || 'Another favourite moment saved forever.',
      date: newDate.trim() || new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      category: newCategory,
      aspect: 'portrait',
      isUserUploaded: true,
    };
    addPhoto(photo);
    setPreviewSrc(null);
    setNewTitle('');
    setNewCaption('');
    setNewDate('');
    setShowUploadForm(false);
    setSelectedCategory('All');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const goPrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filteredPhotos.length) % filteredPhotos.length);
  };

  const goNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length);
  };

  return (
    <section id="gallery" className="relative z-10 scroll-mt-24 px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeader
          eyebrow="Chapter II • Scrapbook"
          title="Our Memories"
          subtitle="A gallery of moments we treasure and views we're waiting to share. Click any photo to open it full-screen, or upload our real pictures right here."
          editTab="gallery"
        />

        {/* Controls: Category pills + Upload button */}
        <div className="mb-10 flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium tracking-wide transition sm:text-sm ${
                    active
                      ? 'bg-gradient-to-r from-pink-300 via-rose-300 to-purple-300 text-[#1b0c27] shadow-[0_6px_22px_-6px_rgba(247,168,196,0.7)]'
                      : 'border border-white/12 bg-white/5 text-[#f5e6f0]/80 hover:border-pink-200/35 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setShowUploadForm((v) => !v)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-pink-200/35 bg-pink-300/12 px-5 py-2.5 text-xs font-semibold text-pink-100 transition hover:bg-pink-300/22 sm:text-sm"
          >
            <ImagePlus className="h-4 w-4 text-pink-200" />
            <span>{showUploadForm ? 'Close Uploader' : 'Add Our Photo'}</span>
          </button>
        </div>

        {/* Inline Photo Uploader */}
        <AnimatePresence>
          {showUploadForm && (
            <motion.form
              initial={{ opacity: 0, height: 0, y: -12 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              onSubmit={handleAddPhoto}
              className="glass-strong mb-10 overflow-hidden rounded-3xl p-6 sm:p-7"
            >
              <div className="grid grid-cols-1 gap-6 md:grid-cols-[200px_1fr]">
                <div>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="group relative flex aspect-[4/5] w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed border-pink-200/40 bg-white/5 text-center transition hover:border-pink-200/80 hover:bg-white/8"
                  >
                    {previewSrc ? (
                      <img
                        src={previewSrc}
                        alt="Preview"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <>
                        <Camera className="mb-2 h-8 w-8 text-pink-200/80" />
                        <span className="px-4 text-xs text-pink-100/80">
                          Click to choose a photo
                        </span>
                      </>
                    )}
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block text-xs font-medium text-pink-100/90">
                      Memory Title
                      <input
                        type="text"
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        placeholder="e.g., Our First Video Call"
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/6 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-pink-300/60 focus:outline-none"
                      />
                    </label>
                    <label className="block text-xs font-medium text-pink-100/90">
                      Date
                      <input
                        type="text"
                        value={newDate}
                        onChange={(e) => setNewDate(e.target.value)}
                        placeholder="e.g., Oct 2026"
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/6 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-pink-300/60 focus:outline-none"
                      />
                    </label>
                  </div>

                  <label className="block text-xs font-medium text-pink-100/90">
                    Category
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value as PhotoCategory)}
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#1b1030] px-3.5 py-2.5 text-sm text-white focus:border-pink-300/60 focus:outline-none"
                    >
                      <option value="Our Moments">Our Moments</option>
                      <option value="My Favourite Pictures">My Favourite Pictures</option>
                      <option value="Forever Memories">Forever Memories</option>
                    </select>
                  </label>

                  <label className="block text-xs font-medium text-pink-100/90">
                    Romantic Caption
                    <input
                      type="text"
                      value={newCaption}
                      onChange={(e) => setNewCaption(e.target.value)}
                      placeholder="Write a sweet line about this picture..."
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/6 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-pink-300/60 focus:outline-none"
                    />
                  </label>

                  {uploadError && <p className="text-xs text-rose-300">{uploadError}</p>}

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <p className="text-[11px] text-white/50">
                      Stored privately in your browser (never uploaded to any server).
                    </p>
                    <button
                      type="submit"
                      className="cursor-pointer rounded-full bg-gradient-to-r from-pink-300 via-rose-300 to-purple-300 px-6 py-2.5 text-xs font-semibold text-[#1a0b24] shadow-lg transition hover:brightness-105"
                    >
                      Save to Gallery ❤️
                    </button>
                  </div>
                </div>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Masonry Photo Grid */}
        {filteredPhotos.length === 0 ? (
          <div className="glass-card rounded-3xl px-6 py-14 text-center">
            <Camera className="mx-auto mb-3 h-10 w-10 text-pink-200/60" />
            <p className="font-display text-2xl text-[#fff5ec]">No photos in this category yet</p>
            <p className="mt-1.5 text-sm text-white/60">
              Switch back to &ldquo;All&rdquo; or click &ldquo;Add Our Photo&rdquo; above to add one here.
            </p>
          </div>
        ) : (
          <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {filteredPhotos.map((photo, idx) => (
            <motion.figure
              key={photo.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: Math.min(idx * 0.05, 0.25) }}
              className="glass-card group relative break-inside-avoid overflow-hidden rounded-3xl p-3 transition duration-300 hover:border-pink-200/40"
            >
              {/* Soft scrapbook tape accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1.5 z-10 h-3 w-14 -translate-x-1/2 -rotate-2 rounded-sm bg-[#fff5ec]/35 backdrop-blur-sm"
              />

              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="block w-full cursor-pointer overflow-hidden rounded-2xl focus:outline-none"
              >
                <div
                  className={`relative w-full overflow-hidden bg-[#1a0f30] ${
                    photo.aspect === 'landscape'
                      ? 'aspect-[4/3]'
                      : photo.aspect === 'square'
                        ? 'aspect-square'
                        : 'aspect-[3/4]'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#120820]/65 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <span className="absolute bottom-3 left-3 rounded-full border border-white/25 bg-black/40 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-md">
                    {photo.category}
                  </span>
                </div>
              </button>

              <figcaption className="px-2 pb-1.5 pt-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#fff5ec]">
                      {photo.title}
                    </h3>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-pink-200/70">
                      {photo.date}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-0.5">
                    <button
                      type="button"
                      onClick={() => openCustomize('gallery')}
                      title="Edit photo details"
                      aria-label="Edit photo details"
                      className="cursor-pointer rounded-full p-1.5 text-white/40 transition hover:bg-pink-300/20 hover:text-pink-100"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removePhoto(photo.id)}
                      title={photo.isUserUploaded ? 'Remove uploaded photo' : 'Remove photo'}
                      aria-label={photo.isUserUploaded ? 'Remove uploaded photo' : 'Remove photo'}
                      className="cursor-pointer rounded-full p-1.5 text-white/40 transition hover:bg-rose-400/20 hover:text-rose-200"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <p className="mt-2 font-script text-xl leading-snug text-[#f5e6f0]/85">
                  {photo.caption}
                </p>
              </figcaption>
            </motion.figure>
          ))}
          </div>
        )}

        <p className="mt-8 text-center text-xs text-white/45">
          Only your added photos are displayed once you upload them. For permanent photos across all
          devices, place files in <code className="text-pink-200/80">public/images/</code> and update{' '}
          <code className="text-pink-200/80">src/config/siteConfig.ts</code>.
        </p>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#06030d]/92 p-4 backdrop-blur-xl sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 sm:right-6 sm:top-6"
            >
              <X className="h-5 w-5" />
            </button>

            {filteredPhotos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goPrev();
                  }}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 sm:left-6"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goNext();
                  }}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20 sm:right-6"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl md:flex-row"
            >
              <div className="flex max-h-[60vh] flex-1 items-center justify-center bg-[#0d0719] md:max-h-[85vh]">
                <img
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  className="max-h-[60vh] w-full object-contain md:max-h-[85vh]"
                />
              </div>
              <div className="flex flex-col justify-between p-6 md:w-80 md:p-7">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-pink-200/25 bg-pink-300/12 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-pink-200">
                    <Heart className="h-3 w-3 fill-pink-300 text-pink-300" />
                    {activePhoto.category}
                  </span>
                  <h3 className="mt-4 font-display text-3xl font-semibold text-[#fff5ec]">
                    {activePhoto.title}
                  </h3>
                  <p className="mt-1 text-xs uppercase tracking-[0.16em] text-pink-200/70">
                    {activePhoto.date}
                  </p>
                  <p className="mt-5 font-script text-2xl leading-relaxed text-[#f7e7f2]">
                    {activePhoto.caption}
                  </p>
                </div>
                <p className="mt-6 text-xs text-white/45">
                  Photo {lightboxIndex + 1} of {filteredPhotos.length}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
