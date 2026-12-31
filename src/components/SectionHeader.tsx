import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Pencil, Sparkles } from 'lucide-react';
import type { CustomizeTab } from '../types/universe';
import { useCustomization } from '../context/CustomizationContext';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  editTab?: CustomizeTab;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  editTab,
}) => {
  const { openCustomize } = useCustomization();
  const centered = align === 'center';
  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 md:mb-16 ${centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left'}`}
    >
      <div
        className={`mb-4 inline-flex items-center gap-2 rounded-full border border-pink-200/20 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.22em] text-pink-200/90 backdrop-blur-md ${
          centered ? 'justify-center' : ''
        }`}
      >
        <Sparkles className="h-3.5 w-3.5 text-pink-300" />
        <span>{eyebrow}</span>
      </div>

      <h2 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-romantic sm:text-5xl md:text-6xl">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-sm leading-relaxed text-[#f5e6f0]/75 sm:text-base md:text-lg">
          {subtitle}
        </p>
      )}

      <div className={`mt-6 flex items-center gap-3 ${centered ? 'justify-center' : ''}`}>
        <span className="h-px w-12 bg-gradient-to-r from-transparent to-pink-300/60" />
        <Heart className="h-3.5 w-3.5 fill-pink-300/70 text-pink-300" />
        <span className="h-px w-12 bg-gradient-to-l from-transparent to-lavender-300/60" style={{ background: 'linear-gradient(to left, transparent, rgba(196,181,253,0.6))' }} />
      </div>

      {editTab && (
        <div className={`mt-4 flex ${centered ? 'justify-center' : 'justify-start'}`}>
          <button
            type="button"
            onClick={() => openCustomize(editTab)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/12 bg-white/5 px-3 py-1 text-[11px] font-medium text-pink-100/70 backdrop-blur-sm transition hover:border-pink-200/40 hover:bg-pink-300/15 hover:text-white"
          >
            <Pencil className="h-3 w-3" />
            <span>Edit Section</span>
          </button>
        </div>
      )}
    </motion.div>
  );
};
