'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { DESTINATIONS_DATA, type Destination } from '@/data/destinations';
import { TelemetryHUD } from '@/components/molecules/TelemetryHUD';
import { BookmarkButton } from '@/components/molecules/BookmarkButton';
import { Button } from '@/components/atoms/Button';
import { formatIndex } from '@/lib/utils';
import { useTransitionOrchestrator } from '@/lib/motion/transition-context';
import {
  ArrowUpRight,
  Compass,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Globe,
  Star,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function HomePage() {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const { triggerCardToDossier, triggerCurtainTransition } = useTransitionOrchestrator();

  const currentDest = DESTINATIONS_DATA[activeIndex];

  // Auto-dismiss or allow skip on the initial shutter preloader
  useEffect(() => {
    const timer = setTimeout(() => {
      setPreloaderDone(true);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  // SPEED PRIORITY & ZERO-MS PRE-DECODING: Pre-decode all 6 hero images into GPU texture memory
  useEffect(() => {
    DESTINATIONS_DATA.forEach((dest) => {
      if (typeof window !== 'undefined') {
        const img = new window.Image();
        img.src = dest.heroImage;
        img.decode?.().catch(() => {});
        if (dest.thumbnailImage) {
          const thumb = new window.Image();
          thumb.src = dest.thumbnailImage;
          thumb.decode?.().catch(() => {});
        }
      }
    });

    // Prefetch all primary & dynamic routes into browser cache
    const targetRoutes = [
      '/destinations',
      '/experiences',
      '/plan-trip',
      '/about',
      ...DESTINATIONS_DATA.map((d) => `/destinations/${d.slug}`),
    ];
    targetRoutes.forEach((route) => {
      router.prefetch(route);
    });
  }, [router]);

  // Differential mouse parallax listener for 3D depth separation
  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth - 0.5) * 2; // -1 to 1
    const y = (clientY / innerHeight - 0.5) * 2; // -1 to 1
    setMousePos({ x, y });
  };

  const nextDestination = () => {
    setActiveIndex((prev) => (prev + 1) % DESTINATIONS_DATA.length);
  };

  const prevDestination = () => {
    setActiveIndex((prev) => (prev - 1 + DESTINATIONS_DATA.length) % DESTINATIONS_DATA.length);
  };

  const handleCardClick = (e: React.MouseEvent<HTMLDivElement>, dest: Destination, index: number) => {
    if (index === activeIndex) {
      // Direct outbound card-to-viewport morph into destination dossier
      const rect = e.currentTarget.getBoundingClientRect();
      triggerCardToDossier(
        {
          slug: dest.slug,
          sourceRect: {
            top: rect.top,
            left: rect.left,
            width: rect.width,
            height: rect.height,
          },
          heroImage: dest.heroImage,
          title: dest.name,
          tag: dest.tag,
        },
        `/destinations/${dest.slug}`
      );
    } else {
      // Intra-page carousel card expansion & background takeover
      setActiveIndex(index);
    }
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative w-full h-dvh overflow-hidden flex flex-col justify-between pt-20 pb-4 sm:pb-5 px-6 md:px-12 lg:px-16 select-none bg-[#07090D]"
    >
      {/* 1. Cinematic Aerial/Typographic Shutter Preloader */}
      <AnimatePresence>
        {!preloaderDone && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            onClick={() => setPreloaderDone(true)}
            className="fixed inset-0 z-[9999] bg-[#07090D] flex flex-col justify-between p-8 sm:p-12 cursor-pointer overflow-hidden"
          >
            {/* Top row */}
            <div className="flex items-center justify-between font-mono text-xs text-slate-muted">
              <span className="flex items-center gap-2 text-white">
                <Compass className="w-4 h-4 text-brand-accent animate-spin" />
                AETHERIA VOYAGES // SYSTEM INITIALIZATION
              </span>
              <span className="hover:text-brand-accent transition-colors underline">
                CLICK TO ENTER
              </span>
            </div>

            {/* Center Shutter Mark */}
            <div className="text-center space-y-3">
              <motion.div
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="w-1 h-14 bg-brand-accent mx-auto"
              />
              <motion.h1
                initial={{ letterSpacing: '0.6em', opacity: 0 }}
                animate={{ letterSpacing: '0.22em', opacity: 1 }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-4xl sm:text-6xl md:text-7xl font-bold text-white uppercase"
              >
                AETHERIA
              </motion.h1>
              <p className="font-mono text-xs tracking-widest text-slate-muted uppercase">
                Continuous Spatial Telemetry // Earth’s Isolated Horizons
              </p>
            </div>

            {/* Bottom Progress */}
            <div className="w-full flex justify-between items-end font-mono text-xs text-slate-dim">
              <span>LATITUDE & LONGITUDE SYNCHRONIZED</span>
              <span className="text-brand-accent font-semibold">READY // 60 FPS</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. LAYER 0: PERSISTENT GPU-DECODED HERO STAGE (z-0) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {DESTINATIONS_DATA.map((dest, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <motion.div
              key={`hero-layer-${dest.slug}`}
              initial={false}
              animate={{
                opacity: isCurrent ? 1 : 0,
                scale: isCurrent ? 1.08 : 1.15,
              }}
              transition={{
                duration: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                x: mousePos.x * -12,
                y: mousePos.y * -8,
              }}
              className="absolute -inset-10 pointer-events-none will-change-transform"
            >
              <img
                src={dest.heroImage}
                alt={dest.name}
                decoding="async"
                fetchPriority={idx === 0 ? 'high' : 'auto'}
                className="w-full h-full object-cover transition-transform duration-1000 ease-out"
              />
              {/* Atmospheric Dark Tint */}
              <div className="absolute inset-0 bg-[#07090D]/40" />
            </motion.div>
          );
        })}

        {/* Bottom Scrim & Left Gradient (Bottom 25% for card readability, leaving top 40% open & bright) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(to top, rgba(7,9,13,0.92) 15%, rgba(7,9,13,0.35) 45%, transparent 75%)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#07090D]/80 via-transparent to-[#07090D]/40" />
        </div>
      </div>

      {/* 3. LAYER 1: MONUMENTAL BACKGROUND COUNTRY TYPOGRAPHY (z-10 - strictly above images, below foreground cards) */}
      <motion.div
        style={{
          x: mousePos.x * -18,
          y: mousePos.y * -12,
        }}
        className="absolute top-[13%] sm:top-[14%] lg:top-[15%] left-0 right-0 flex items-center justify-center z-10 pointer-events-none select-none"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={`country-${currentDest.country}`}
            initial={{ y: 35, opacity: 0 }}
            animate={{ y: 0, opacity: 0.3 }}
            exit={{ y: -35, opacity: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-black text-[13vw] lg:text-[12vw] leading-none uppercase tracking-tight text-white/30 select-none text-center pointer-events-none drop-shadow-2xl block"
          >
            {currentDest.country}
          </motion.span>
        </AnimatePresence>
      </motion.div>

      {/* 4. LAYER 2: STRICT 2-COLUMN HERO GRID (z-20 - lowered to bottom for 40% top breathing room) */}
      <div className="relative z-20 w-full flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end pb-8 sm:pb-12 lg:pb-14 min-h-0">
        {/* LEFT COLUMN: Narrative, CTAs & Horizontal Telemetry Bar (lg:col-span-5) */}
        <div className="lg:col-span-5 flex flex-col justify-end space-y-3.5 sm:space-y-4">
          {/* Eyebrow */}
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-brand-accent animate-ping" />
            <span className="font-mono text-xs uppercase tracking-widest text-brand-accent">
              {currentDest.tag} // 0{activeIndex + 1} OF 0{DESTINATIONS_DATA.length}
            </span>
          </div>

          {/* Masked Kinetic Serif Title */}
          <div className="overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.h1
                key={`title-${currentDest.slug}`}
                initial={{ y: 35, opacity: 0, clipPath: 'inset(100% 0% 0% 0%)' }}
                animate={{ y: 0, opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                exit={{ y: -35, opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-white leading-[0.95]"
              >
                {currentDest.name}
              </motion.h1>
            </AnimatePresence>
          </div>

          {/* 2-Line Concise Description with subtle slide */}
          <div className="overflow-hidden">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={`desc-${currentDest.slug}`}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="text-slate-soft text-xs sm:text-sm lg:text-base font-light line-clamp-2 leading-relaxed max-w-md"
              >
                {currentDest.narrative}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button
              variant="primary"
              size="md"
              isMagnetic
              data-cursor="VIEW"
              onClick={() => triggerCurtainTransition(`/destinations/${currentDest.slug}`)}
            >
              Uncover Destination
              <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
            </Button>

            <Button
              variant="glass"
              size="md"
              data-cursor="VIEW"
              onClick={() => triggerCurtainTransition('/destinations')}
            >
              <Globe className="w-3.5 h-3.5 mr-1.5 text-brand-accent" />
              Explore Atlas
            </Button>

            <BookmarkButton slug={currentDest.slug} size="md" />
          </div>

          {/* Fixed Horizontal 4-Column Rolling Telemetry Bar */}
          <div className="pt-1">
            <TelemetryHUD telemetry={currentDest.telemetry} orientation="bar" />
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive Destination Card Carousel (lg:col-span-7) */}
        <div className="lg:col-span-7 flex flex-col justify-end pl-0 lg:pl-6 space-y-3 min-w-0">
          {/* Header Controls & Rolling 01 / 06 Counter */}
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="font-mono text-[10px] uppercase tracking-widest text-slate-muted">
              Active Frontiers Queue // Click to Expand
            </span>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <button
                  onClick={prevDestination}
                  className="w-8 h-8 rounded-full glass-panel border border-white/15 hover:border-brand-accent/50 flex items-center justify-center text-white transition-all active:scale-95"
                  aria-label="Previous destination"
                  data-cursor="PREV"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={nextDestination}
                  className="w-8 h-8 rounded-full glass-panel border border-white/15 hover:border-brand-accent/50 flex items-center justify-center text-white transition-all active:scale-95"
                  aria-label="Next destination"
                  data-cursor="NEXT"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Large Rolling 01 / 06 Counter */}
              <div className="flex items-baseline gap-1 font-mono">
                <div className="overflow-hidden h-7 w-8 sm:w-10 relative flex items-center">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={activeIndex}
                      initial={{ y: 22, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -22, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="text-xl sm:text-2xl font-bold text-white block"
                    >
                      {formatIndex(activeIndex + 1)}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <span className="text-xs text-slate-muted">/ 0{DESTINATIONS_DATA.length}</span>
              </div>
            </div>
          </div>

          {/* Visible Horizontal Card Carousel (Direct native WebP img for 0ms lag) */}
          <div className="flex items-center gap-3.5 overflow-x-auto pb-1 scrollbar-none">
            {DESTINATIONS_DATA.map((dest, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <motion.div
                  key={dest.slug}
                  data-cursor="EXPAND"
                  onClick={(e) => handleCardClick(e, dest, idx)}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className={`group relative w-44 sm:w-48 xl:w-50 h-[280px] sm:h-[295px] xl:h-[305px] rounded-2xl overflow-hidden cursor-pointer border transition-all duration-300 shrink-0 ${
                    isCurrent
                      ? 'border-brand-accent ring-2 ring-brand-accent/50 scale-[1.02] shadow-[0_0_30px_rgba(56,189,248,0.25)] z-20'
                      : 'border-white/10 opacity-70 hover:opacity-100 hover:border-white/30 z-10'
                  }`}
                >
                  <img
                    src={dest.thumbnailImage || dest.heroImage}
                    alt={dest.name}
                    decoding="async"
                    loading="eager"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent" />

                  {/* Top rating badge & bookmark */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
                    <span className="flex items-center gap-1 font-mono text-[9px] text-amber-300 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-xs border border-white/10">
                      <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                      {dest.rating.toFixed(2)}
                    </span>
                    <BookmarkButton slug={dest.slug} size="sm" />
                  </div>

                  {/* Bottom details */}
                  <div className="absolute bottom-3 left-3 right-3 z-10 space-y-0.5">
                    <span className="font-mono text-[9px] text-brand-accent uppercase tracking-widest block">
                      {dest.country}
                    </span>
                    <h4 className="font-display font-semibold text-white text-base sm:text-lg block leading-tight">
                      {dest.name}
                    </h4>
                    <span className="font-mono text-[10px] text-slate-muted block">
                      {dest.expeditionDuration} // {dest.difficulty}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 5. BOTTOM PROGRESS RAIL (z-20) */}
      <div className="relative z-20 w-full flex items-center justify-between border-t border-white/10 pt-2.5">
        <div className="flex items-center gap-3 font-mono text-xs text-slate-muted">
          <span className="text-white font-bold tracking-widest">{formatIndex(activeIndex + 1)}</span>
          <div className="w-24 h-[2px] bg-white/15 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-brand-accent"
              animate={{
                width: `${((activeIndex + 1) / DESTINATIONS_DATA.length) * 100}%`,
              }}
              transition={{ duration: 0.45 }}
            />
          </div>
          <span>{formatIndex(DESTINATIONS_DATA.length)}</span>
        </div>

        <div className="font-mono text-[11px] text-slate-muted hidden sm:flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-brand-accent" />
          <span>Spatial Continuity Engine // 60 FPS</span>
        </div>
      </div>
    </div>
  );
}
