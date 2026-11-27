'use client';

import React, { useEffect, useState, useRef } from 'react';
import { notFound, useRouter, useParams } from 'next/navigation';
import { getDestinationBySlug, DESTINATIONS_DATA } from '@/data/destinations';
import { TelemetryHUD } from '@/components/molecules/TelemetryHUD';
import { BookmarkButton } from '@/components/molecules/BookmarkButton';
import { Button } from '@/components/atoms/Button';
import { Badge } from '@/components/atoms/Badge';
import { formatCurrency } from '@/lib/utils';
import { useTransitionOrchestrator } from '@/lib/motion/transition-context';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform, useVelocity } from 'framer-motion';

export default function DestinationDetailPage() {
  const router = useRouter();
  const routeParams = useParams();
  const slug = (routeParams?.slug as string) || '';
  const dest = getDestinationBySlug(slug);
  const { notifyDestinationHeroLoaded, triggerCardToDossier, triggerCurtainTransition } =
    useTransitionOrchestrator();

  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);

  // Horizontal Scroll-Scrubbed Itinerary track ref
  const itinerarySectionRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: itinerarySectionRef,
    offset: ['start end', 'end start'],
  });

  // Velocity-driven skew for cinematic momentum
  const scrollVelocity = useVelocity(scrollYProgress);
  const skewX = useTransform(scrollVelocity, [-1, 1], [-6, 6]);

  // Transform vertical scroll to horizontal travel across itinerary
  const xTranslate = useTransform(scrollYProgress, [0.1, 0.9], ['0%', '-55%']);

  // Next destination calculation for continuous pull-through footer
  const currentIndex = DESTINATIONS_DATA.findIndex((d) => d.slug === slug);
  const nextDest = DESTINATIONS_DATA[(currentIndex + 1) % DESTINATIONS_DATA.length] || DESTINATIONS_DATA[0];

  // Notify orchestrator when hero image is decoded and ready
  const handleHeroLoaded = () => {
    notifyDestinationHeroLoaded();
  };

  if (!dest) {
    notFound();
  }

  const handleNextDestinationMorph = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    triggerCardToDossier(
      {
        slug: nextDest.slug,
        sourceRect: {
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height,
        },
        heroImage: nextDest.heroImage,
        title: nextDest.name,
        tag: nextDest.tag,
      },
      `/destinations/${nextDest.slug}`
    );
  };

  return (
    <div className="w-full min-h-screen text-white bg-[#07090D] overflow-x-hidden">
      {/* 1. IMMERSIVE HERO HEADER (HANDOFF RECEIVER) */}
      <div className="relative w-full h-[85vh] min-h-[600px] overflow-hidden flex flex-col justify-between p-6 md:p-16">
        <img
          src={dest.heroImage}
          alt={dest.name}
          fetchPriority="high"
          decoding="async"
          onLoad={handleHeroLoaded}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07090D] via-[#07090D]/35 to-[#07090D]/75" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07090D]/90 via-[#07090D]/30 to-transparent" />

        {/* Back Link */}
        <div className="relative z-10 pt-20">
          <button
            onClick={() => triggerCurtainTransition('/destinations')}
            data-cursor="VIEW"
            className="inline-flex items-center gap-2 font-mono text-xs text-slate-soft hover:text-white transition-colors glass-panel px-4 py-2 rounded-full border border-white/10"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Planetary Atlas
          </button>
        </div>

        {/* Hero Title & Telemetry Overlay */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center gap-3">
              <Badge variant="accent">{dest.tag}</Badge>
              <span className="font-mono text-xs text-slate-soft">
                {dest.country} // {dest.telemetry.coordinates.display}
              </span>
            </div>

            <motion.h1
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95]"
            >
              {dest.name}
            </motion.h1>

            <p className="text-slate-soft text-lg max-w-2xl font-light leading-relaxed">
              {dest.headline}
            </p>
          </div>

          {/* Quick Booking Anchor */}
          <div className="lg:col-span-4 flex flex-col items-start lg:items-end space-y-4">
            <div className="glass-panel p-5 rounded-2xl border border-white/15 w-full max-w-xs space-y-3 shadow-glass">
              <div className="flex items-center justify-between text-xs font-mono text-slate-muted">
                <span>Expedition Base</span>
                <span className="text-white font-bold text-base">
                  {formatCurrency(dest.basePriceUsd)}
                </span>
              </div>
              <Button
                variant="primary"
                size="md"
                data-cursor="RESERVE"
                className="w-full justify-center"
                onClick={() => triggerCurtainTransition(`/plan-trip?destination=${dest.slug}`)}
              >
                Assemble Expedition
                <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* 2. REAL-TIME TELEMETRY STRIP */}
      <div className="border-y border-white/10 bg-[#0A0D14]/80 backdrop-blur-md px-6 md:px-16 py-4">
        <TelemetryHUD telemetry={dest.telemetry} orientation="bar" />
      </div>

      {/* 3. EXPEDITION DOSSIER & NARRATIVE */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-20 grid grid-cols-1 lg:grid-cols-12 gap-16">
        {/* Left: Narrative & Key Amenities */}
        <div className="lg:col-span-7 space-y-12">
          <div className="space-y-4">
            <span className="font-mono text-xs uppercase tracking-widest text-brand-accent block">
              Chapter 01 // Biome Context
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              The Untamed Frontier
            </h2>
            <p className="text-slate-soft text-base leading-relaxed font-light">
              {dest.narrative}
            </p>
          </div>

          {/* Expedition Amenities Cards */}
          <div className="space-y-4">
            <span className="font-mono text-xs uppercase tracking-widest text-brand-accent block">
              Curated Provisions & Amenities
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {dest.amenities.map((amenity, idx) => (
                <div
                  key={amenity.id}
                  className="p-5 rounded-2xl glass-panel border border-white/10 space-y-2 hover:border-brand-accent/40 transition-colors"
                >
                  <div className="w-7 h-7 rounded-lg bg-brand-accent/10 border border-brand-accent/30 flex items-center justify-center text-brand-accent font-mono text-xs">
                    0{idx + 1}
                  </div>
                  <h4 className="font-display font-semibold text-white text-base">
                    {amenity.label}
                  </h4>
                  <p className="text-slate-muted text-xs leading-relaxed font-light">
                    {amenity.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Photo Gallery Switcher */}
          <div className="space-y-4 pt-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-brand-accent">
                Visual Field Notes ({dest.gallery.length} Plates)
              </span>
              <div className="flex items-center gap-2">
                {dest.gallery.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveGalleryIndex(i)}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${i === activeGalleryIndex
                      ? 'bg-brand-accent w-6'
                      : 'bg-white/20 hover:bg-white/40'
                      }`}
                    aria-label={`View photo plate ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            <div className="relative h-[420px] rounded-3xl overflow-hidden glass-panel border border-white/15">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeGalleryIndex}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.55 }}
                  className="relative w-full h-full"
                >
                  <img
                    src={dest.gallery[activeGalleryIndex]}
                    alt={`${dest.name} field photo ${activeGalleryIndex + 1}`}
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="font-mono text-xs text-white/90 glass-panel px-3.5 py-1.5 rounded-full border border-white/15">
                      Plate 0{activeGalleryIndex + 1} // {dest.name} Archive Record
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Right: Technical Specifications & Expedition Package */}
        <div className="lg:col-span-5 space-y-8">
          {/* Dossier Specifications Card */}
          <div className="p-8 rounded-3xl glass-dossier border border-white/15 space-y-6">
            <div className="border-b border-white/10 pb-4">
              <span className="font-mono text-xs text-brand-accent uppercase tracking-widest block mb-1">
                Expedition Manifest
              </span>
              <h3 className="font-display text-2xl font-bold text-white">
                Technical Specifications
              </h3>
            </div>

            <div className="space-y-4 font-mono text-xs">
              <div className="flex items-center justify-between py-2 border-b border-white/5">
                <span className="text-slate-muted">Duration</span>
                <span className="text-white font-semibold">{dest.expeditionDuration}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-white/5">
                <span className="text-slate-muted">Difficulty Grade</span>
                <span className="text-brand-accent font-semibold">{dest.difficulty}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-white/5">
                <span className="text-slate-muted">Optimal Season</span>
                <span className="text-white font-semibold">{dest.telemetry.bestSeason}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-white/5">
                <span className="text-slate-muted">Elevation Peak</span>
                <span className="text-white font-semibold">{dest.telemetry.altitude}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-white/5">
                <span className="text-slate-muted">Coordinates</span>
                <span className="text-white font-semibold">{dest.telemetry.coordinates.display}</span>
              </div>
            </div>

            {/* Inclusions Checkmarks */}
            <div className="pt-2 space-y-3">
              <span className="font-mono text-[11px] uppercase tracking-widest text-slate-muted block">
                Standard Protocol Inclusions
              </span>
              <div className="space-y-2">
                {[
                  'Bespoke expedition permits & national park charters',
                  'IFMGA certified lead guide & satellite communications',
                  'Ultralight all-weather shelter & thermal provisions',
                  'Complete carbon offset & wildlife preservation tribute',
                ].map((inc, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-slate-soft">
                    <CheckCircle2 className="w-4 h-4 text-brand-accent shrink-0 mt-0.5" />
                    <span>{inc}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-white/10">
              <Button
                variant="primary"
                size="lg"
                data-cursor="RESERVE"
                className="w-full justify-center"
                onClick={() => triggerCurtainTransition(`/plan-trip?destination=${dest.slug}`)}
              >
                Initiate Expedition Brief
                <ArrowUpRight className="w-4 h-4 ml-1.5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* 4. HORIZONTAL SCROLL-SCRUBBED ITINERARY TRACK (VELOCITY SKEW) */}
      <div
        ref={itinerarySectionRef}
        className="w-full bg-[#05070A] py-24 border-y border-white/10 overflow-hidden relative"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-16 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-brand-accent block mb-2">
              Timeline Telemetry // Day-by-Day Route
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white">
              Expedition Trajectory
            </h2>
          </div>
          <span className="font-mono text-xs text-slate-muted">
            Scroll vertically to traverse expedition trajectory
          </span>
        </div>

        {/* Horizontal Scrub Track with Dynamic Velocity Skew */}
        <motion.div
          style={{ x: xTranslate, skewX }}
          className="flex items-stretch gap-6 px-6 md:px-16 w-max will-change-transform"
        >
          {dest.itinerary.map((day) => (
            <div
              key={day.day}
              className="w-[340px] md:w-[420px] rounded-3xl glass-panel border border-white/10 p-8 flex flex-col justify-between space-y-6 shrink-0 shadow-glass"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-brand-accent uppercase tracking-widest">
                    Day 0{day.day}
                  </span>
                  <span className="font-mono text-[11px] text-slate-muted glass-panel px-3 py-1 rounded-full border border-white/5">
                    {day.highlight}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold text-white leading-snug">
                  {day.title}
                </h3>
                <p className="text-slate-soft text-sm leading-relaxed font-light">
                  {day.summary}
                </p>
              </div>

              <div className="border-t border-white/10 pt-4 flex items-center justify-between font-mono text-xs text-slate-muted">
                <span>Waypoint Telemetry</span>
                <span className="text-white">Confirmed</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* 5. CONTINUOUS PULL-THROUGH FOOTER: NEXT DESTINATION MORPH */}
      <div className="relative w-full py-28 px-6 md:px-16 overflow-hidden">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <span className="font-mono text-xs uppercase tracking-widest text-brand-accent block">
            Continuous Horizon Conduit
          </span>
          <h2 className="font-display text-4xl sm:text-6xl font-bold text-white">
            Next Uncharted Frontier
          </h2>
          <p className="text-slate-muted text-sm max-w-lg mx-auto font-light">
            Unbroken spatial continuity directly bridges to the next planetary dossier.
          </p>

          {/* Morph Trigger Card */}
          <motion.div
            data-cursor="EXPAND"
            whileHover={{ scale: 1.02, y: -4 }}
            onClick={handleNextDestinationMorph}
            className="group relative max-w-2xl mx-auto h-72 sm:h-80 rounded-3xl overflow-hidden cursor-pointer border border-white/15 hover:border-brand-accent/60 transition-all duration-500 shadow-2xl mt-8"
          >
            <img
              src={nextDest.heroImage}
              alt={nextDest.name}
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/20" />

            <div className="absolute inset-0 flex flex-col justify-end p-8 text-left space-y-2">
              <span className="font-mono text-xs text-brand-accent uppercase tracking-widest">
                0{currentIndex + 2 > DESTINATIONS_DATA.length ? 1 : currentIndex + 2} // {nextDest.country}
              </span>
              <div className="flex items-end justify-between">
                <h3 className="font-display text-4xl sm:text-5xl font-bold text-white group-hover:text-brand-accent transition-colors">
                  {nextDest.name}
                </h3>
                <div className="w-12 h-12 rounded-full glass-panel border border-white/20 flex items-center justify-center text-white group-hover:border-brand-accent group-hover:scale-110 transition-all">
                  <ArrowRight className="w-5 h-5 text-brand-accent" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
