'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BRAND_CONFIG } from '@/lib/brand/tokens';
import { DESTINATIONS_DATA } from '@/data/destinations';
import { useTransitionOrchestrator } from '@/lib/motion/transition-context';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Compass, ShieldCheck } from 'lucide-react';
import Image from 'next/image';

export interface CurtainMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CurtainMenu({ isOpen, onClose }: CurtainMenuProps) {
  const pathname = usePathname();
  const { triggerCurtainTransition } = useTransitionOrchestrator();

  // Close on ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const handleRouteSelect = (href: string) => {
    onClose();
    if (pathname !== href) {
      triggerCurtainTransition(href);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[9995] bg-[#07090D]/95 backdrop-blur-2xl flex flex-col justify-between p-6 md:p-14 overflow-y-auto"
        >
          {/* Top Header Row */}
          <div className="flex items-center justify-between border-b border-white/10 pb-6">
            <div className="flex items-center gap-3">
              <Compass className="w-5 h-5 text-brand-accent animate-pulse" />
              <span className="font-display font-bold text-white tracking-widest text-lg">
                {BRAND_CONFIG.fullName}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-2.5 rounded-full border border-white/15 text-slate-muted hover:text-white hover:border-white/40 transition-colors"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Central Grid: Navigation Links (Left) + Destination Preview Showcase (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-10 my-auto">
            {/* Route Links */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
              {BRAND_CONFIG.routes.map((route, idx) => {
                const isActive = pathname === route.href;
                return (
                  <motion.div
                    key={route.id}
                    initial={{ x: -24, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: idx * 0.06, duration: 0.45 }}
                  >
                    <a
                      href={route.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleRouteSelect(route.href);
                      }}
                      className="group flex items-baseline gap-4 py-2 text-3xl md:text-5xl lg:text-6xl font-display font-medium text-slate-dim hover:text-white transition-all duration-300"
                    >
                      <span className="font-mono text-sm md:text-base text-brand-accent/70 tracking-widest group-hover:text-brand-accent">
                        {route.id}
                      </span>
                      <span className="tracking-tight group-hover:translate-x-2 transition-transform duration-300">
                        {route.label}
                      </span>
                      <ArrowUpRight className="w-6 h-6 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-brand-accent" />
                    </a>
                  </motion.div>
                );
              })}
            </div>

            {/* Right: Curated Expeditions Showcase */}
            <div className="lg:col-span-5 hidden lg:flex flex-col justify-center pl-8 border-l border-white/10">
              <span className="text-[10px] uppercase font-mono tracking-widest text-brand-accent mb-4">
                Featured Expeditions // Active Portals
              </span>
              <div className="grid grid-cols-2 gap-4">
                {DESTINATIONS_DATA.slice(0, 4).map((dest) => (
                  <button
                    key={dest.slug}
                    data-cursor="EXPAND"
                    onClick={() => handleRouteSelect(`/destinations/${dest.slug}`)}
                    className="group relative h-40 rounded-xl overflow-hidden border border-white/10 hover:border-brand-accent/50 text-left transition-all duration-300"
                  >
                    <Image
                      src={dest.thumbnailImage || dest.heroImage}
                      alt={dest.name}
                      fill
                      sizes="220px"
                      className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3">
                      <span className="font-mono text-[9px] text-brand-accent uppercase tracking-wider block">
                        {dest.country}
                      </span>
                      <span className="font-display font-semibold text-white text-sm block">
                        {dest.name}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Footer Info */}
          <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-xs text-slate-muted">
            <div className="flex items-center gap-6">
              {BRAND_CONFIG.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {s.label} <span className="text-slate-dim">({s.handle})</span>
                </a>
              ))}
            </div>
            <div className="flex items-center gap-2 text-slate-dim">
              <ShieldCheck className="w-3.5 h-3.5 text-brand-accent" />
              <span>Uncompromised Precision & Conservation Standards</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
