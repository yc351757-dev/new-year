import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Heart,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { useCustomization } from '../context/CustomizationContext';
import { SectionHeader } from './SectionHeader';

export const LoveQuiz: React.FC = () => {
  const { config, prefs, updatePrefs, girlfriendName } = useCustomization();
  const { questions, perfectMessage, greatMessage, sweetMessage } = config.quiz;

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = questions[currentIdx];
  const answered = selected !== null;
  const isCorrect = selected === current.correctIndex;

  const handleSelect = (idx: number) => {
    if (answered) return;
    setSelected(idx);
    if (idx === current.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 >= questions.length) {
      setFinished(true);
      const best = prefs.quizBestScore ?? 0;
      if (score > best) {
        updatePrefs({ quizBestScore: score });
      }
    } else {
      setCurrentIdx((i) => i + 1);
      setSelected(null);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  const resultMessage =
    score === questions.length
      ? perfectMessage
      : score >= Math.ceil(questions.length * 0.65)
        ? greatMessage
        : sweetMessage;

  const progress = finished ? 100 : ((currentIdx + (answered ? 1 : 0)) / questions.length) * 100;

  return (
    <section id="quiz" className="relative z-10 scroll-mt-24 px-4 py-20 sm:px-6 md:py-28">
      <div className="mx-auto max-w-3xl">
        <SectionHeader
          eyebrow="Chapter V • Playful Quiz"
          title="How Well Do You Know Us?"
          subtitle={`Sweet questions made just for ${girlfriendName}. Click Edit Section anytime to customize every question and answer!`}
          editTab="quiz"
        />

        <div className="glass-card relative overflow-hidden rounded-[2rem] p-6 sm:p-9">
          {/* Progress header */}
          <div className="mb-6">
            <div className="mb-2 flex items-center justify-between text-xs text-pink-100/75">
              <span>
                {finished
                  ? 'Quiz Complete!'
                  : `Question ${currentIdx + 1} of ${questions.length}`}
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium text-pink-200">
                <Trophy className="h-3.5 w-3.5" />
                Score: {score}/{questions.length}
                {typeof prefs.quizBestScore === 'number' && (
                  <span className="text-white/45">(Best: {prefs.quizBestScore})</span>
                )}
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-pink-300 via-rose-300 to-purple-300"
                initial={false}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              />
            </div>
          </div>

          <AnimatePresence mode="wait">
            {!finished ? (
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.3 }}
              >
                {current.isPlaceholder && (
                  <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-purple-200/25 bg-purple-300/10 px-3 py-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-purple-200">
                    Editable Placeholder
                  </span>
                )}

                <h3 className="font-display text-2xl font-semibold leading-snug text-[#fff5ec] sm:text-3xl">
                  {current.question}
                </h3>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {current.options.map((opt, idx) => {
                    const isPicked = selected === idx;
                    const isRightOpt = idx === current.correctIndex;

                    let styleClass =
                      'border-white/14 bg-white/6 text-[#f5e6f0] hover:border-pink-200/45 hover:bg-white/10';
                    if (answered) {
                      if (isRightOpt) {
                        styleClass =
                          'border-emerald-300/70 bg-emerald-400/18 text-emerald-100 shadow-[0_0_24px_rgba(52,211,153,0.22)]';
                      } else if (isPicked) {
                        styleClass = 'border-rose-300/70 bg-rose-500/20 text-rose-100';
                      } else {
                        styleClass = 'border-white/8 bg-white/4 text-white/45';
                      }
                    }

                    return (
                      <motion.button
                        key={opt}
                        type="button"
                        disabled={answered}
                        whileHover={!answered ? { scale: 1.02 } : undefined}
                        whileTap={!answered ? { scale: 0.98 } : undefined}
                        onClick={() => handleSelect(idx)}
                        className={`flex cursor-pointer items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm font-medium transition disabled:cursor-default sm:text-[15px] ${styleClass}`}
                      >
                        <span>{opt}</span>
                        {answered && isRightOpt && (
                          <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-300" />
                        )}
                        {answered && isPicked && !isRightOpt && (
                          <XCircle className="h-4.5 w-4.5 shrink-0 text-rose-300" />
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                {/* Animated feedback banner */}
                <AnimatePresence>
                  {answered && (
                    <motion.div
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className={`mt-6 flex flex-col justify-between gap-4 rounded-2xl border p-4 sm:flex-row sm:items-center ${
                        isCorrect
                          ? 'border-emerald-300/35 bg-emerald-400/10'
                          : 'border-pink-200/30 bg-pink-400/10'
                      }`}
                    >
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-pink-200">
                          {isCorrect ? 'Sweet! You got it right 💕' : 'Aww, close one! ❤️'}
                        </p>
                        <p className="mt-1 text-sm text-[#fff5ec]/85">{current.note}</p>
                      </div>

                      <button
                        type="button"
                        onClick={handleNext}
                        className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-pink-300 via-rose-300 to-purple-300 px-5 py-2.5 text-xs font-semibold text-[#1a0b24] transition hover:brightness-105"
                      >
                        <span>
                          {currentIdx + 1 >= questions.length ? 'See Result' : 'Next Question'}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                key="quiz-result"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45 }}
                className="py-6 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', bounce: 0.55 }}
                  className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-pink-300/30 via-rose-300/25 to-purple-300/30 ring-1 ring-pink-200/40"
                >
                  <Heart className="h-10 w-10 fill-pink-300 text-pink-300" />
                </motion.div>

                <div className="inline-flex items-center gap-1.5 rounded-full border border-pink-200/25 bg-pink-300/10 px-4 py-1 text-xs uppercase tracking-[0.2em] text-pink-200">
                  <Sparkles className="h-3.5 w-3.5" />
                  Final Score
                </div>

                <h3 className="mt-4 font-display text-5xl font-bold text-romantic sm:text-6xl">
                  {score} / {questions.length}
                </h3>

                <p className="mx-auto mt-4 max-w-lg font-script text-2xl leading-relaxed text-[#fde6d8] sm:text-3xl">
                  {resultMessage}
                </p>

                <button
                  type="button"
                  onClick={handleRestart}
                  className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full border border-pink-200/35 bg-white/10 px-6 py-3 text-sm font-medium text-white transition hover:bg-pink-300/20"
                >
                  <RotateCcw className="h-4 w-4" />
                  Play Quiz Again
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
