import React from 'react';

export const inputCls =
  'mt-1.5 w-full rounded-xl border border-white/15 bg-white/6 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-pink-300/60 focus:outline-none transition';

export const selectCls =
  'mt-1.5 w-full rounded-xl border border-white/15 bg-[#1d1134] px-3.5 py-2.5 text-sm text-white focus:border-pink-300/60 focus:outline-none transition';

export const labelCls = 'block text-xs font-medium text-pink-100/90';

export const Field: React.FC<{
  label: string;
  children: React.ReactNode;
  hint?: string;
}> = ({ label, children, hint }) => (
  <label className={labelCls}>
    <span>{label}</span>
    {children}
    {hint && <span className="mt-1 block text-[11px] font-normal text-white/45">{hint}</span>}
  </label>
);

export const SectionNote: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <p className="rounded-xl border border-pink-200/15 bg-pink-300/6 px-3.5 py-2.5 text-xs leading-relaxed text-pink-100/80">
    {children}
  </p>
);
