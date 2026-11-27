'use client';

import React, { useState } from 'react';
import dynamic from 'next/dynamic';
import { DESTINATIONS_DATA, type Destination } from '@/data/destinations';
import { BookmarkButton } from '@/components/molecules/BookmarkButton';
import { Badge } from '@/components/atoms/Badge';
import { Button } from '@/components/atoms/Button';
import { formatCurrency } from '@/lib/utils';
import { useTransitionOrchestrator } from '@/lib/motion/transition-context';
import { Globe, Layers, ArrowUpRight, ChevronLeft, ChevronRight, Compass } from 'lucide-react';
import { motion } from 'framer-motion';

// Lazy-load the 3D Globe with ssr: false
const LazyGlobeAtlas = dynamic(
  () => import('@/components/organisms/GlobeAtlas').then((mod) => mod.GlobeAtlas),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-[650px] rounded-3xl glass-panel border border-white/10 flex flex-col items-center justify-center text-slate-muted font-mono text-xs gap-3">
        <Compass className="w-8 h-8 text-brand-accent animate-spin" />
        <span>Initializing WebGL 3D Globe Atlas...</span>
      </div>
    ),
  }
);

export default function DestinationsPage() {
  const [viewMode, setViewMode] = useState<'3d-fan' | 'globe'>('3d-fan');
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [fanCenterIndex, setFanCenterIndex] = useState(2); // centered initially on Isla Holbox
  const { triggerCardToDossier } = useTransitionOrchestrator();

  const tags = ['all', 'Arctic Frontier', 'Alpine Sanctuary', 'Marine Sanctuary', 'Desert Solitude', 'Andean Heritage', 'Zen Wilderness'];

  const filtered = DESTINATIONS_DATA.filter((dest) => {
    return selectedTag === 'all' || dest.tag.toLowerCase() === selectedTag.toLowerCase();
  });

  const handleCardExpand = (e: React.MouseEvent<HTMLDivElement | HTMLButtonElement>, dest: Destination) => {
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
  };

  const handleWheelFan = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) > 25 || Math.abs(e.deltaY) > 25) {
      if (e.deltaY > 0 || e.deltaX > 0) {
        setFanCenterIndex((prev) => (prev + 1) % DESTINATIONS_DATA.length);
      } else {
        setFanCenterIndex((prev) => (prev - 1 + DESTINATIONS_DATA.length) % DESTINATIONS_DATA.length);
      }
    }
  };

  return (
    <div className="w-full min-h-screen pt-32 pb-24 px-6 md:px-16 max-w-7xl mx-auto">
      {/* Header Row & Mode Toggle */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/10">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-brand-accent mb-2 block">
            Planetary Atlas // Interactive Exploration
          </span>
          <h1 className="font-display text-4xl md:text-6xl text-white font-bold tracking-tight">
            Destinations Matrix
          </h1>
        </div>

        {/* Dual Mode Switcher: 3D Perspective Fan vs 3D Globe Atlas */}
        <div className="flex items-center gap-2 p-1.5 rounded-full glass-panel border border-white/10 self-start md:self-auto shadow-glass">
          <button
            onClick={() => setViewMode('3d-fan')}
            data-cursor="VIEW"
            className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider flex items-center gap-2 transition-all duration-200 ${
              viewMode === '3d-fan'
                ? 'bg-brand-accent text-obsidian font-bold shadow-sm'
                : 'text-slate-muted hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            3D Card Fan
          </button>
          <button
            onClick={() => setViewMode('globe')}
            data-cursor="VIEW"
            className={`px-4 py-2 rounded-full text-xs font-mono tracking-wider flex items-center gap-2 transition-all duration-200 ${
              viewMode === 'globe'
                ? 'bg-brand-accent text-obsidian font-bold shadow-sm'
                : 'text-slate-muted hover:text-white'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            3D Globe Atlas
          </button>
        </div>
      </div>

      {/* Region / Vibe Glass Filters */}
      <div className="py-8 flex items-center gap-2 overflow-x-auto pb-4">
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => setSelectedTag(tag)}
            data-cursor="FILTER"
            className={`px-4 py-1.5 rounded-full text-xs font-mono tracking-wider whitespace-nowrap transition-colors ${
              selectedTag === tag
                ? 'bg-white text-obsidian font-semibold shadow-md'
                : 'glass-panel text-slate-muted hover:text-white'
            }`}
          >
            {tag === 'all' ? 'ALL FRONTIERS' : tag.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Main Interactive Stage */}
      <div className="py-6">
        {viewMode === 'globe' ? (
          <motion.div
            key="globe-view"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5 }}
          >
            <LazyGlobeAtlas />
          </motion.div>
        ) : (
          /* 1. 3D Tilted Card Fan Stage with Wheel/Drag Inertia */
          <motion.div
            key="fan-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            onWheel={handleWheelFan}
            className="relative w-full h-[620px] md:h-[700px] rounded-3xl glass-panel border border-white/10 overflow-hidden flex flex-col justify-between p-6 md:p-12"
          >
            {/* Atmospheric Drifting Mist / Clouds Backdrop */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#07090D] via-[#0D1117]/60 to-[#07090D] pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/10 via-transparent to-transparent pointer-events-none" />

            {/* Stage Title */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-slate-muted">
                Perspective Depth Engine // Active Focus: {DESTINATIONS_DATA[fanCenterIndex]?.name}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setFanCenterIndex((prev) => (prev - 1 + DESTINATIONS_DATA.length) % DESTINATIONS_DATA.length)}
                  className="w-9 h-9 rounded-full glass-panel border border-white/10 hover:border-brand-accent/50 flex items-center justify-center text-white transition-all active:scale-95"
                  aria-label="Previous fan card"
                  data-cursor="PREV"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setFanCenterIndex((prev) => (prev + 1) % DESTINATIONS_DATA.length)}
                  className="w-9 h-9 rounded-full glass-panel border border-white/10 hover:border-brand-accent/50 flex items-center justify-center text-white transition-all active:scale-95"
                  aria-label="Next fan card"
                  data-cursor="NEXT"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 3D Tilted Cards Fan Stage */}
            <div className="relative z-10 my-auto w-full h-96 flex items-center justify-center perspective-[1200px]">
              {DESTINATIONS_DATA.map((dest, idx) => {
                const offset = idx - fanCenterIndex;
                const isCenter = offset === 0;
                const rotateY = offset * -14;
                const translateX = offset * 140;
                const translateZ = -Math.abs(offset) * 110;
                const scale = 1 - Math.abs(offset) * 0.1;
                const opacity = Math.abs(offset) > 2 ? 0.3 : 1 - Math.abs(offset) * 0.18;

                return (
                  <motion.div
                    key={dest.slug}
                    data-cursor={isCenter ? 'EXPAND' : 'VIEW'}
                    onClick={(e) => {
                      if (isCenter) {
                        handleCardExpand(e, dest);
                      } else {
                        setFanCenterIndex(idx);
                      }
                    }}
                    animate={{
                      rotateY,
                      x: translateX,
                      z: translateZ,
                      scale,
                      opacity,
                    }}
                    whileHover={{ scale: scale * 1.03 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className={`absolute w-64 md:w-72 h-80 md:h-96 rounded-2xl overflow-hidden cursor-pointer border shadow-2xl transition-colors duration-300 ${
                      isCenter
                        ? 'border-brand-accent ring-2 ring-brand-accent/50 z-30 shadow-[0_0_35px_rgba(56,189,248,0.3)]'
                        : 'border-white/10 hover:border-white/30 z-10'
                    }`}
                  >
                    <img
                      src={dest.thumbnailImage || dest.heroImage}
                      alt={dest.name}
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                    <div className="absolute top-4 right-4">
                      <BookmarkButton slug={dest.slug} size="sm" />
                    </div>
                    <div className="absolute bottom-5 left-5 right-5 space-y-1">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-brand-accent">
                        {dest.country}
                      </span>
                      <h4 className="font-display font-bold text-white text-xl">
                        {dest.name}
                      </h4>
                      <p className="font-mono text-xs text-slate-soft">
                        {formatCurrency(dest.basePriceUsd)} // {dest.expeditionDuration}
                      </p>
                      {isCenter && (
                        <div className="pt-2">
                          <span className="inline-flex items-center gap-1 text-[11px] font-mono text-brand-accent underline">
                            Uncover Dossier <ArrowUpRight className="w-3 h-3" />
                          </span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom active telemetry snippet */}
            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-4">
              <span className="font-mono text-xs text-slate-muted">
                {DESTINATIONS_DATA[fanCenterIndex]?.telemetry.coordinates.display} // Elevation {DESTINATIONS_DATA[fanCenterIndex]?.telemetry.altitude}
              </span>
              <Button
                variant="primary"
                size="sm"
                data-cursor="EXPAND"
                onClick={(e) => handleCardExpand(e, DESTINATIONS_DATA[fanCenterIndex])}
              >
                Launch Expedition Dossier
                <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
              </Button>
            </div>
          </motion.div>
        )}
      </div>

      {/* Secondary Comprehensive Grid of All Frontiers */}
      <div className="pt-16 space-y-8">
        <div className="border-b border-white/10 pb-4 flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-white">
            All Frontiers Dossier Index
          </h2>
          <span className="font-mono text-xs text-slate-muted">
            {filtered.length} Frontiers Available
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((dest) => (
            <div
              key={dest.slug}
              data-cursor="EXPAND"
              onClick={(e) => handleCardExpand(e, dest)}
              className="group rounded-3xl overflow-hidden glass-panel border border-white/10 hover:border-brand-accent/40 cursor-pointer transition-all duration-300 hover:-translate-y-1.5"
            >
              <div className="relative h-64 w-full overflow-hidden">
                <img
                  src={dest.thumbnailImage || dest.heroImage}
                  alt={dest.name}
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117] via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  <Badge variant="mono">{dest.tag}</Badge>
                </div>
                <div className="absolute top-4 right-4">
                  <BookmarkButton slug={dest.slug} size="md" />
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <span className="font-mono text-[10px] uppercase text-brand-accent tracking-widest block">
                    {dest.country}
                  </span>
                  <h3 className="font-display font-bold text-2xl text-white group-hover:text-brand-accent transition-colors">
                    {dest.name}
                  </h3>
                  <p className="text-slate-muted text-xs leading-relaxed line-clamp-2 mt-1">
                    {dest.narrative}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-4 font-mono text-xs">
                  <span className="text-slate-muted">{dest.expeditionDuration}</span>
                  <span className="text-white font-semibold">{formatCurrency(dest.basePriceUsd)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
