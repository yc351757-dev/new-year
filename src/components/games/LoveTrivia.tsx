import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Gift, RotateCcw, Trophy } from 'lucide-react';
import { useCustomization } from '../../context/CustomizationContext';

export const LoveTrivia: React.FC = () => {
  const { config, prefs, updatePrefs } = useCustomization();
  const { questions, surpriseMessage } = config.trivia;

  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const q = questions[Math.min(idx, questions.length - 1)];

  const select = (optionIdx: number) => {
    if (picked !== null) return;
    setPicked(optionIdx);
    if (optionIdx === q.correctIndex) setScore((s) => s + 1);
  };

  const next = () => {
    if (idx + 1 >= questions.length) {
      setDone(true);
      if (score > (prefs.triviaBestScore ?? 0)) {
        updatePrefs({ triviaBestScore: score });
      }
    } else {
      setIdx((i) => i + 1);
      setPicked(null);
    }
  };

  const restart = () => {
    setIdx(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  };

  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-5 flex items-center justify-between text-xs text-pink-100/75">
        <span>{done ? 'Trivia Complete!' : `Round ${idx + 1} of ${questions.length}`}</span>
        <span className="inline-flex items-center gap-1.5 font-medium text-pink-200">
          <Trophy className="h-3.5 w-3.5" />
          Score: {score}/{questions.length}
        </span>
      </div>

      <AnimatePresence mode="wait">
        {!done ? (
          <motion.div
            key={q.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className="rounded-3xl border border-white/12 bg-white/5 p-5 sm:p-6"
          >
            <h4 className="font-display text-2xl font-semibold text-[#fff5ec] sm:text-3xl">
              {q.prompt}
            </h4>

            <div className="mt-5 space-y-2.5">
              {q.options.map((opt, i) => {
                const isRight = i === q.correctIndex;
                const isChosen = picked === i;
                let cls = 'border-white/12 bg-white/6 text-[#f5e6f0] hover:bg-white/12';
                if (picked !== null) {
                  if (isRight) cls = 'border-emerald-300/60 bg-emerald-400/18 text-emerald-100';
                  else if (isChosen) cls = 'border-rose-300/60 bg-rose-400/18 text-rose-100';
                  else cls = 'border-white/8 bg-white/4 text-white/40';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={picked !== null}
                    onClick={() => select(i)}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm font-medium transition disabled:cursor-default ${cls}`}
                  >
                    <span>{opt}</span>
                    {picked !== null && isRight && (
                      <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                    )}
                  </button>
                );
              })}
            </div>

            {picked !== null && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4"
              >
                <p className="font-script text-xl text-[#fde6d8]">{q.reaction}</p>
                <button
                  type="button"
                  onClick={next}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-r from-pink-300 to-purple-300 px-5 py-2 text-xs font-semibold text-[#1a0b24]"
                >
                  {idx + 1 >= questions.length ? 'Unlock Surprise' : 'Next'}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="trivia-done"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-3xl border border-pink-200/35 bg-gradient-to-br from-pink-400/15 via-purple-400/12 to-amber-200/10 p-7 text-center"
          >
            <Gift className="mx-auto mb-3 h-10 w-10 text-pink-200" />
            <h4 className="font-display text-3xl font-semibold text-romantic">
              You scored {score} / {questions.length}!
            </h4>
            <p className="mx-auto mt-3 max-w-md font-script text-2xl leading-relaxed text-[#fde6d8]">
              {surpriseMessage}
            </p>
            <button
              type="button"
              onClick={restart}
              className="mt-6 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white hover:bg-white/15"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Play Trivia Again
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
