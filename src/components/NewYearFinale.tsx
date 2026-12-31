import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Pencil, Sparkles } from 'lucide-react';
import { useCustomization } from '../context/CustomizationContext';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  decay: number;
  color: string;
  size: number;
}

interface Petal {
  x: number;
  y: number;
  vy: number;
  vx: number;
  size: number;
  rot: number;
  vrot: number;
  color: string;
}

const FW_COLORS = ['#fbcfe8', '#f9a8d4', '#c4b5fd', '#fde6d8', '#fb7185', '#fef08a'];
const PETAL_COLORS = ['#f9a8d4', '#fda4af', '#f5d0fe', '#fecdd3'];

export const NewYearFinale: React.FC = () => {
  const { config, openCustomize } = useCustomization();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);
  const burstTriggerRef = useRef<((count?: number) => void) | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let visible = false;

    const particles: Particle[] = [];
    const petals: Petal[] = Array.from({ length: 28 }, () => ({
      x: Math.random() * 1200,
      y: Math.random() * 700,
      vy: 0.45 + Math.random() * 0.75,
      vx: -0.35 + Math.random() * 0.7,
      size: 5 + Math.random() * 5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.035,
      color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
    }));

    const resize = () => {
      const rect = section.getBoundingClientRect();
      width = Math.max(300, Math.floor(rect.width));
      height = Math.max(500, Math.floor(rect.height));
      canvas.width = width;
      canvas.height = height;
    };

    const spawnFirework = (cx?: number, cy?: number) => {
      const x = cx ?? width * (0.15 + Math.random() * 0.7);
      const y = cy ?? height * (0.14 + Math.random() * 0.42);
      const color = FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)];
      const count = 42;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.12;
        const speed = 1.6 + Math.random() * 3.8;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: 0.012 + Math.random() * 0.011,
          color: i % 5 === 0 ? '#fff5ec' : color,
          size: 1.8 + Math.random() * 2.2,
        });
      }
    };

    burstTriggerRef.current = (n = 5) => {
      for (let i = 0; i < n; i++) {
        window.setTimeout(() => spawnFirework(), i * 190);
      }
    };

    resize();
    window.addEventListener('resize', resize);

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries.some((e) => e.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(section);

    let tick = 0;
    const render = () => {
      tick++;
      ctx.clearRect(0, 0, width, height);

      if (visible) {
        if (tick % 78 === 0) {
          spawnFirework();
        }
        if (tick % 140 === 35) {
          spawnFirework();
        }
      }

      // Draw falling rose petals
      for (const p of petals) {
        p.x += p.vx + Math.sin(tick * 0.015 + p.rot) * 0.25;
        p.y += p.vy;
        p.rot += p.vrot;
        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 20) p.x = -20;
        if (p.x < -20) p.x = width + 20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.55;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.58, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Update & draw firework particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const pt = particles[i];
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.vy += 0.032; // gentle gravity
        pt.vx *= 0.985;
        pt.life -= pt.decay;

        if (pt.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, pt.life);
        ctx.fillStyle = pt.color;
        ctx.shadowColor = pt.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
    };
  }, []);

  const handleRevealSurprise = () => {
    setRevealed(true);
    burstTriggerRef.current?.(7);
  };

  return (
    <section
      ref={sectionRef}
      id="new-year"
      className="relative z-10 flex min-h-[82vh] scroll-mt-16 flex-col items-center justify-center overflow-hidden px-4 py-24 sm:px-6 md:py-32"
      style={{
        background:
          'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(244,114,182,0.18), transparent 65%), radial-gradient(ellipse 75% 55% at 50% 85%, rgba(167,139,250,0.2), transparent 65%)',
      }}
    >
      {/* Live Fireworks & Rose Petals Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-pink-200/30 bg-white/8 px-5 py-1.5 text-xs font-medium uppercase tracking-[0.26em] text-pink-100 backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5 text-amber-200" />
          <span>Midnight • {config.year}</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 26, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="font-display text-5xl font-bold leading-[1.06] text-romantic sm:text-6xl md:text-7xl"
        >
          {config.newYear.heading}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mx-auto mt-6 max-w-2xl font-script text-3xl leading-snug text-[#fde6d8]/95 sm:text-4xl"
        >
          {config.newYear.subtext}
        </motion.p>

        {/* Floating mini heart trio */}
        <div className="my-8 flex items-center justify-center gap-5 text-2xl">
          {[0, 0.35, 0.7].map((delay, i) => (
            <motion.span
              key={i}
              animate={{ y: [0, -10, 0], scale: [1, 1.16, 1] }}
              transition={{ duration: 2.6, delay, repeat: Infinity, ease: 'easeInOut' }}
            >
              {i === 1 ? '💖' : '🌸'}
            </motion.span>
          ))}
        </div>

        {/* Final Surprise Button */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleRevealSurprise}
          className="group relative inline-flex cursor-pointer items-center gap-2.5 overflow-hidden rounded-full border border-pink-100/45 bg-gradient-to-r from-pink-300 via-rose-300 to-purple-300 px-9 py-4 text-base font-semibold text-[#1a0b24] shadow-[0_0_50px_rgba(247,168,196,0.55)] transition hover:shadow-[0_0_70px_rgba(247,168,196,0.82)]"
        >
          <Heart className="h-5 w-5 fill-current" />
          <span>
            {revealed ? 'Light Up the Sky Again ✨' : config.newYear.buttonLabel}
          </span>
        </motion.button>

        <div className="mt-4">
          <button
            type="button"
            onClick={() => openCustomize('newYear')}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/12 bg-white/5 px-3 py-1 text-[11px] font-medium text-pink-100/70 backdrop-blur-sm transition hover:border-pink-200/40 hover:bg-pink-300/15 hover:text-white"
          >
            <Pencil className="h-3 w-3" />
            <span>Edit Finale</span>
          </button>
        </div>

        {/* Revealed Promise Card */}
        <AnimatePresence>
          {revealed && (
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 26 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="glass-strong mx-auto mt-10 max-w-2xl rounded-[2rem] border-pink-200/45 px-7 py-9 shadow-[0_0_60px_rgba(244,114,182,0.3)] sm:px-10 sm:py-11"
            >
              <p className="font-display text-3xl font-bold leading-snug text-gold-rose sm:text-4xl md:text-5xl">
                &ldquo;{config.newYear.finalMessage}&rdquo;
              </p>
              <p className="mt-4 text-sm text-[#f5e6f0]/80 sm:text-base">
                {config.newYear.finalSubtext}
              </p>
              <p className="mt-5 text-xs uppercase tracking-[0.26em] text-pink-200/75">
                India 🇮🇳 &nbsp;♥&nbsp; Indonesia 🇮🇩
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
