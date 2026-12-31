import React, { useRef } from 'react';
import { ImagePlus, Plus, Trash2 } from 'lucide-react';
import type {
  DreamItem,
  GalleryPhoto,
  PhotoCategory,
  QuizQuestion,
  ReasonCard,
  TimelineItem,
  TriviaQuestion,
} from '../../types/universe';
import { Field, SectionNote, inputCls, selectCls } from './EditorFields';

/* ---------------- TIMELINE EDITOR ---------------- */
export const TimelineEditor: React.FC<{
  items: TimelineItem[];
  onChange: (items: TimelineItem[]) => void;
}> = ({ items, onChange }) => {
  const update = (idx: number, patch: Partial<TimelineItem>) => {
    onChange(items.map((item, i) => (i === idx ? { ...item, ...patch } : item)));
  };
  const remove = (idx: number) => onChange(items.filter((_, i) => i !== idx));
  const add = () =>
    onChange([
      ...items,
      {
        id: `t-${Date.now()}`,
        date: 'New Date',
        title: 'New Chapter',
        tag: `Chapter ${String(items.length + 1).padStart(2, '0')}`,
        description: 'Write your special memory here...',
        emoji: '💖',
      },
    ]);

  return (
    <div className="space-y-4">
      <SectionNote>Edit dates, titles, emojis, and stories — or add/remove milestones.</SectionNote>
      {items.map((item, idx) => (
        <div key={item.id} className="space-y-3 rounded-2xl border border-white/12 bg-white/4 p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-pink-200">
              Milestone #{idx + 1}
            </span>
            <button
              type="button"
              onClick={() => remove(idx)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px] text-rose-200/80 hover:bg-rose-400/15"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <Field label="Emoji">
              <input
                className={inputCls}
                value={item.emoji}
                onChange={(e) => update(idx, { emoji: e.target.value })}
              />
            </Field>
            <Field label="Tag">
              <input
                className={inputCls}
                value={item.tag}
                onChange={(e) => update(idx, { tag: e.target.value })}
              />
            </Field>
            <Field label="Date">
              <input
                className={inputCls}
                value={item.date}
                onChange={(e) => update(idx, { date: e.target.value, isEditablePlaceholder: false })}
              />
            </Field>
          </div>
          <Field label="Title">
            <input
              className={inputCls}
              value={item.title}
              onChange={(e) => update(idx, { title: e.target.value })}
            />
          </Field>
          <Field label="Story">
            <textarea
              rows={2}
              className={inputCls}
              value={item.description}
              onChange={(e) => update(idx, { description: e.target.value })}
            />
          </Field>
        </div>
      ))}
      <button
        type="button"
        onClick={add}
        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-pink-200/35 bg-pink-300/6 py-3 text-xs font-semibold text-pink-100 hover:bg-pink-300/12"
      >
        <Plus className="h-4 w-4" />
        Add New Milestone
      </button>
    </div>
  );
};

/* ---------------- GALLERY EDITOR ---------------- */
export const GalleryEditor: React.FC<{
  photos: GalleryPhoto[];
  onAdd: (photo: GalleryPhoto) => void;
  onUpdate: (id: string, patch: Partial<GalleryPhoto>) => void;
  onRemove: (id: string) => void;
}> = ({ photos, onAdd, onUpdate, onRemove }) => {
  const fileRef = useRef<HTMLInputElement>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onAdd({
          id: `user-${Date.now()}`,
          src: reader.result,
          title: file.name.replace(/\.[^/.]+$/, '') || 'Our New Memory',
          caption: 'A favourite moment saved forever.',
          date: new Date().toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          }),
          category: 'Our Moments',
          aspect: 'portrait',
          isUserUploaded: true,
        });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <SectionNote>Edit captions, titles, dates &amp; categories of all photos.</SectionNote>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-pink-300/20 px-4 py-2 text-xs font-semibold text-pink-100 hover:bg-pink-300/30"
        >
          <ImagePlus className="h-3.5 w-3.5" />
          Upload Photo
        </button>
        <input ref={fileRef} type="file" accept="image/*" onChange={handleUpload} className="hidden" />
      </div>

      {photos.length === 0 && (
        <p className="py-8 text-center text-sm text-white/50">No photos yet — upload one above!</p>
      )}

      {photos.map((photo) => (
        <div
          key={photo.id}
          className="grid grid-cols-1 gap-4 rounded-2xl border border-white/12 bg-white/4 p-4 sm:grid-cols-[88px_1fr]"
        >
          <img
            src={photo.src}
            alt={photo.title}
            className="h-28 w-full rounded-xl object-cover sm:h-24 sm:w-[88px]"
          />
          <div className="space-y-2.5">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <Field label="Title">
                <input
                  className={inputCls}
                  value={photo.title}
                  onChange={(e) => onUpdate(photo.id, { title: e.target.value })}
                />
              </Field>
              <Field label="Date">
                <input
                  className={inputCls}
                  value={photo.date}
                  onChange={(e) => onUpdate(photo.id, { date: e.target.value })}
                />
              </Field>
            </div>
            <Field label="Category">
              <select
                className={selectCls}
                value={photo.category}
                onChange={(e) => onUpdate(photo.id, { category: e.target.value as PhotoCategory })}
              >
                <option value="Our Moments">Our Moments</option>
                <option value="My Favourite Pictures">My Favourite Pictures</option>
                <option value="Forever Memories">Forever Memories</option>
              </select>
            </Field>
            <Field label="Caption">
              <input
                className={inputCls}
                value={photo.caption}
                onChange={(e) => onUpdate(photo.id, { caption: e.target.value })}
              />
            </Field>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => onRemove(photo.id)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px] text-rose-200/80 hover:bg-rose-400/15"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete Photo
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

/* ---------------- QUIZ EDITOR ---------------- */
export const QuizEditor: React.FC<{
  questions: QuizQuestion[];
  perfectMessage: string;
  greatMessage: string;
  sweetMessage: string;
  onChange: (patch: {
    questions: QuizQuestion[];
    perfectMessage: string;
    greatMessage: string;
    sweetMessage: string;
  }) => void;
}> = ({ questions, perfectMessage, greatMessage, sweetMessage, onChange }) => {
  const updateQ = (idx: number, patch: Partial<QuizQuestion>) => {
    onChange({
      questions: questions.map((q, i) => (i === idx ? { ...q, ...patch } : q)),
      perfectMessage,
      greatMessage,
      sweetMessage,
    });
  };
  const updateOpt = (qIdx: number, optIdx: number, value: string) => {
    const q = questions[qIdx];
    const options = q.options.map((o, i) => (i === optIdx ? value : o));
    updateQ(qIdx, { options, isPlaceholder: false });
  };
  const addQ = () => {
    onChange({
      questions: [
        ...questions,
        {
          id: `q-${Date.now()}`,
          question: 'New question about us?',
          options: ['Option A', 'Option B', 'Option C', 'Option D'],
          correctIndex: 0,
          note: 'A sweet note for this answer!',
        },
      ],
      perfectMessage,
      greatMessage,
      sweetMessage,
    });
  };
  const removeQ = (idx: number) => {
    onChange({
      questions: questions.filter((_, i) => i !== idx),
      perfectMessage,
      greatMessage,
      sweetMessage,
    });
  };

  return (
    <div className="space-y-4">
      <SectionNote>Edit every question, its 4 options, the correct answer, and final score messages.</SectionNote>
      {questions.map((q, idx) => (
        <div key={q.id} className="space-y-3 rounded-2xl border border-white/12 bg-white/4 p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-pink-200">
              Question #{idx + 1}
            </span>
            {questions.length > 1 && (
              <button
                type="button"
                onClick={() => removeQ(idx)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px] text-rose-200/80 hover:bg-rose-400/15"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </button>
            )}
          </div>
          <Field label="Question">
            <input
              className={inputCls}
              value={q.question}
              onChange={(e) => updateQ(idx, { question: e.target.value, isPlaceholder: false })}
            />
          </Field>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {q.options.map((opt, oi) => (
              <Field key={oi} label={`Option ${oi + 1}${q.correctIndex === oi ? ' ✓ (Correct)' : ''}`}>
                <input
                  className={inputCls}
                  value={opt}
                  onChange={(e) => updateOpt(idx, oi, e.target.value)}
                />
              </Field>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-[160px_1fr]">
            <Field label="Correct Answer">
              <select
                className={selectCls}
                value={q.correctIndex}
                onChange={(e) => updateQ(idx, { correctIndex: Number(e.target.value) })}
              >
                {q.options.map((_, oi) => (
                  <option key={oi} value={oi}>
                    Option {oi + 1}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Feedback Note">
              <input
                className={inputCls}
                value={q.note}
                onChange={(e) => updateQ(idx, { note: e.target.value })}
              />
            </Field>
          </div>
        </div>
      ))}
      <button
        type="button"
        onClick={addQ}
        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-pink-200/35 bg-pink-300/6 py-3 text-xs font-semibold text-pink-100 hover:bg-pink-300/12"
      >
        <Plus className="h-4 w-4" />
        Add Question
      </button>

      <div className="space-y-3 rounded-2xl border border-white/12 bg-white/4 p-4">
        <span className="text-xs font-semibold uppercase tracking-wider text-pink-200">
          Result Screen Messages
        </span>
        <Field label="Perfect Score Message">
          <textarea
            rows={2}
            className={inputCls}
            value={perfectMessage}
            onChange={(e) => onChange({ questions, perfectMessage: e.target.value, greatMessage, sweetMessage })}
          />
        </Field>
        <Field label="Great Score Message">
          <textarea
            rows={2}
            className={inputCls}
            value={greatMessage}
            onChange={(e) => onChange({ questions, perfectMessage, greatMessage: e.target.value, sweetMessage })}
          />
        </Field>
        <Field label="Sweet Encouragement Message">
          <textarea
            rows={2}
            className={inputCls}
            value={sweetMessage}
            onChange={(e) => onChange({ questions, perfectMessage, greatMessage, sweetMessage: e.target.value })}
          />
        </Field>
      </div>
    </div>
  );
};

/* ---------------- TRIVIA EDITOR ---------------- */
export const TriviaEditor: React.FC<{
  questions: TriviaQuestion[];
  surpriseMessage: string;
  onChange: (patch: { questions: TriviaQuestion[]; surpriseMessage: string }) => void;
}> = ({ questions, surpriseMessage, onChange }) => {
  const updateQ = (idx: number, patch: Partial<TriviaQuestion>) => {
    onChange({
      questions: questions.map((q, i) => (i === idx ? { ...q, ...patch } : q)),
      surpriseMessage,
    });
  };
  const updateOpt = (qIdx: number, optIdx: number, value: string) => {
    const q = questions[qIdx];
    updateQ(qIdx, { options: q.options.map((o, i) => (i === optIdx ? value : o)) });
  };
  const addQ = () =>
    onChange({
      questions: [
        ...questions,
        {
          id: `tr-${Date.now()}`,
          prompt: 'New love trivia prompt?',
          options: ['Option A', 'Option B', 'Option C', 'Option D'],
          correctIndex: 0,
          reaction: 'So sweet!',
        },
      ],
      surpriseMessage,
    });
  const removeQ = (idx: number) =>
    onChange({ questions: questions.filter((_, i) => i !== idx), surpriseMessage });

  return (
    <div className="space-y-4">
      <SectionNote>Customize the “Our Love Trivia” mini-game questions and final surprise message.</SectionNote>
      {questions.map((q, idx) => (
        <div key={q.id} className="space-y-3 rounded-2xl border border-white/12 bg-white/4 p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-pink-200">
              Trivia #{idx + 1}
            </span>
            {questions.length > 1 && (
              <button
                type="button"
                onClick={() => removeQ(idx)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px] text-rose-200/80 hover:bg-rose-400/15"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </button>
            )}
          </div>
          <Field label="Prompt">
            <input
              className={inputCls}
              value={q.prompt}
              onChange={(e) => updateQ(idx, { prompt: e.target.value })}
            />
          </Field>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {q.options.map((opt, oi) => (
              <Field key={oi} label={`Option ${oi + 1}${q.correctIndex === oi ? ' ✓' : ''}`}>
                <input
                  className={inputCls}
                  value={opt}
                  onChange={(e) => updateOpt(idx, oi, e.target.value)}
                />
              </Field>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-[150px_1fr]">
            <Field label="Correct Option">
              <select
                className={selectCls}
                value={q.correctIndex}
                onChange={(e) => updateQ(idx, { correctIndex: Number(e.target.value) })}
              >
                {q.options.map((_, oi) => (
                  <option key={oi} value={oi}>
                    Option {oi + 1}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Reaction Message">
              <input
                className={inputCls}
                value={q.reaction}
                onChange={(e) => updateQ(idx, { reaction: e.target.value })}
              />
            </Field>
          </div>
        </div>
      ))}
      <button
        type="button"
        onClick={addQ}
        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-pink-200/35 bg-pink-300/6 py-3 text-xs font-semibold text-pink-100 hover:bg-pink-300/12"
      >
        <Plus className="h-4 w-4" />
        Add Trivia Question
      </button>
      <Field label="Final Surprise Message">
        <textarea
          rows={3}
          className={inputCls}
          value={surpriseMessage}
          onChange={(e) => onChange({ questions, surpriseMessage: e.target.value })}
        />
      </Field>
    </div>
  );
};

/* ---------------- REASONS EDITOR ---------------- */
export const ReasonsEditor: React.FC<{
  reasons: ReasonCard[];
  onChange: (reasons: ReasonCard[]) => void;
}> = ({ reasons, onChange }) => {
  const update = (idx: number, patch: Partial<ReasonCard>) => {
    onChange(reasons.map((r, i) => (i === idx ? { ...r, ...patch } : r)));
  };
  const add = () => {
    const accents: ReasonCard['accent'][] = ['pink', 'lavender', 'cream', 'rose'];
    const nextId = reasons.reduce((m, r) => Math.max(m, r.id), 0) + 1;
    onChange([
      ...reasons,
      {
        id: nextId,
        title: 'Another Sweet Reason',
        message: 'Write why you love her here...',
        accent: accents[nextId % 4],
      },
    ]);
  };
  const remove = (idx: number) => onChange(reasons.filter((_, i) => i !== idx));

  return (
    <div className="space-y-3.5">
      <SectionNote>Edit every flip card’s title, message, and color theme.</SectionNote>
      {reasons.map((r, idx) => (
        <div key={r.id} className="space-y-2.5 rounded-2xl border border-white/12 bg-white/4 p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-pink-200">
              Reason #{String(r.id).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => remove(idx)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px] text-rose-200/80 hover:bg-rose-400/15"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_140px]">
            <Field label="Title">
              <input
                className={inputCls}
                value={r.title}
                onChange={(e) => update(idx, { title: e.target.value })}
              />
            </Field>
            <Field label="Card Color">
              <select
                className={selectCls}
                value={r.accent}
                onChange={(e) => update(idx, { accent: e.target.value as ReasonCard['accent'] })}
              >
                <option value="pink">Pink</option>
                <option value="lavender">Lavender</option>
                <option value="cream">Cream</option>
                <option value="rose">Rose</option>
              </select>
            </Field>
          </div>
          <Field label="Message">
            <textarea
              rows={2}
              className={inputCls}
              value={r.message}
              onChange={(e) => update(idx, { message: e.target.value })}
            />
          </Field>
        </div>
      ))}
      <button
        type="button"
        onClick={add}
        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-pink-200/35 bg-pink-300/6 py-3 text-xs font-semibold text-pink-100 hover:bg-pink-300/12"
      >
        <Plus className="h-4 w-4" />
        Add Reason Card
      </button>
    </div>
  );
};

/* ---------------- DREAMS EDITOR ---------------- */
export const DreamsEditor: React.FC<{
  dreams: DreamItem[];
  onChange: (dreams: DreamItem[]) => void;
}> = ({ dreams, onChange }) => {
  const update = (idx: number, patch: Partial<DreamItem>) => {
    onChange(dreams.map((d, i) => (i === idx ? { ...d, ...patch } : d)));
  };
  const remove = (idx: number) => onChange(dreams.filter((_, i) => i !== idx));
  const add = () =>
    onChange([
      ...dreams,
      {
        id: `d-${Date.now()}`,
        title: 'New Dream Together',
        location: 'Anywhere Together',
        tag: 'Wish',
        description: 'Describe this dream moment...',
        image: '/images/dream-sunset.jpg',
      },
    ]);

  const handleImageFile = (idx: number, file: File | undefined) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        update(idx, { image: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-4">
      <SectionNote>Edit dream cards, upload custom photos for any dream, or add new wishes.</SectionNote>
      {dreams.map((d, idx) => (
        <div key={d.id} className="space-y-3 rounded-2xl border border-white/12 bg-white/4 p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-pink-200">
              Dream #{idx + 1}
            </span>
            <button
              type="button"
              onClick={() => remove(idx)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-1 text-[11px] text-rose-200/80 hover:bg-rose-400/15"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete
            </button>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <Field label="Title">
              <input
                className={inputCls}
                value={d.title}
                onChange={(e) => update(idx, { title: e.target.value })}
              />
            </Field>
            <Field label="Location">
              <input
                className={inputCls}
                value={d.location}
                onChange={(e) => update(idx, { location: e.target.value })}
              />
            </Field>
            <Field label="Tag">
              <input
                className={inputCls}
                value={d.tag}
                onChange={(e) => update(idx, { tag: e.target.value })}
              />
            </Field>
          </div>
          <Field label="Description">
            <textarea
              rows={2}
              className={inputCls}
              value={d.description}
              onChange={(e) => update(idx, { description: e.target.value })}
            />
          </Field>
          <div className="flex flex-wrap items-center gap-3">
            <img src={d.image} alt={d.title} className="h-14 w-20 rounded-lg object-cover" />
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-pink-200/30 bg-pink-300/10 px-3.5 py-1.5 text-xs font-medium text-pink-100 hover:bg-pink-300/20">
              <ImagePlus className="h-3.5 w-3.5" />
              Upload Photo
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handleImageFile(idx, e.target.files?.[0])}
              />
            </label>
          </div>
        </div>
      ))}
      <button
        type="button"
        onClick={add}
        className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-pink-200/35 bg-pink-300/6 py-3 text-xs font-semibold text-pink-100 hover:bg-pink-300/12"
      >
        <Plus className="h-4 w-4" />
        Add Dream Card
      </button>
    </div>
  );
};
