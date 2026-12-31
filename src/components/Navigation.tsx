import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, Settings2, X } from 'lucide-react';
import { useCustomization } from '../context/CustomizationContext';

const NAV_ITEMS = [
  { href: '#story', label: 'Story' },
  { href: '#gallery', label: 'Memories' },
  { href: '#distance', label: 'Distance' },
  { href: '#music', label: 'Music' },
  { href: '#quiz', label: 'Quiz' },
  { href: '#games', label: 'Games' },
  { href: '#reasons', label: '20 Reasons' },
  { href: '#future', label: 'Future' },
  { href: '#letter', label: 'Letter' },
  { href: '#new-year', label: '2027' },
];

export const Navigation: React.FC<{ onReplayIntro: () => void }> = ({ onReplayIntro }) => {
  const { openCustomize } = useCustomization();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled ? 'py-2.5' : 'py-4'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6">
          <nav
            aria-label="Primary navigation"
            className={`flex w-full items-center justify-between rounded-full px-4 py-2 transition-all duration-300 sm:px-5 ${
              scrolled
                ? 'glass-strong shadow-[0_14px_40px_-10px_rgba(5,2,14,0.85)]'
                : 'border border-white/10 bg-[#140b26]/55 backdrop-blur-lg'
            }`}
          >
            {/* Brand */}
            <a
              href="#top"
              className="flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-[#fff5ec]"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-pink-300 to-purple-300 text-[#1d0c28] shadow-sm">
                <Heart className="h-3.5 w-3.5 fill-current" />
              </span>
              <span className="font-display text-lg tracking-wide">Our Little Universe</span>
            </a>

            {/* Desktop links */}
            <div className="hidden items-center gap-1 lg:flex">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-2.5 py-1.5 text-xs font-medium text-[#f5e6f0]/75 transition hover:bg-white/10 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => openCustomize('general')}
                title="Edit everything on this website"
                aria-label="Edit everything on this website"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-pink-200/20 bg-white/8 px-3 py-1.5 text-xs font-medium text-pink-100 transition hover:bg-pink-300/20 hover:text-white"
              >
                <Settings2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Edit All</span>
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/8 text-white transition hover:bg-white/15 lg:hidden"
              >
                <Menu className="h-4 w-4" />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#080412]/75 backdrop-blur-md lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-strong ml-auto flex h-full w-72 flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="font-display text-xl text-romantic">Chapters</span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-5 flex flex-col gap-1">
                  {NAV_ITEMS.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#fff5ec]/85 transition hover:bg-pink-300/15 hover:text-white"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>

              <div className="space-y-2 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openCustomize('general');
                  }}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-white/10 py-2.5 text-xs font-medium text-pink-100 hover:bg-white/15"
                >
                  <Settings2 className="h-3.5 w-3.5" />
                  Edit Everything
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onReplayIntro();
                  }}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-pink-200/20 py-2.5 text-xs font-medium text-pink-200/80 hover:bg-pink-300/10"
                >
                  <Heart className="h-3.5 w-3.5" />
                  Replay Opening Surprise
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
