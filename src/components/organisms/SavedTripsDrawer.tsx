'use client';

import React from 'react';
import Image from 'next/image';
import { DESTINATIONS_DATA } from '@/data/destinations';
import { useSavedTrips } from '@/lib/storage/saved-trips';
import { useTransitionOrchestrator } from '@/lib/motion/transition-context';
import { formatCurrency } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, ArrowRight, Compass, Shield } from 'lucide-react';

export interface SavedTripsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SavedTripsDrawer({ isOpen, onClose }: SavedTripsDrawerProps) {
  const { savedSlugs, removeTrip, clearAll } = useSavedTrips();
  const { triggerCurtainTransition } = useTransitionOrchestrator();

  const savedDestinations = DESTINATIONS_DATA.filter((d) => savedSlugs.includes(d.slug));

  const handleDestinationClick = (slug: string) => {
    onClose();
    triggerCurtainTransition(`/destinations/${slug}`);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[9991] bg-black/70 backdrop-blur-sm"
          />

          {/* Drawer Tray */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 bottom-0 z-[9992] w-full max-w-md bg-[#0D1117] border-l border-white/10 shadow-2xl flex flex-col justify-between p-6 sm:p-8 overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div className="flex items-center gap-2.5">
                <Compass className="w-5 h-5 text-brand-accent" />
                <h3 className="font-display font-semibold text-lg text-white">
                  Expedition Dossier
                </h3>
                <span className="font-mono text-xs px-2 py-0.5 rounded-full bg-white/10 text-brand-accent">
                  {savedDestinations.length}
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-full border border-white/10 text-slate-muted hover:text-white hover:border-white/30 transition-colors"
                aria-label="Close dossier"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Expedition List */}
            <div className="flex-1 py-6 overflow-y-auto space-y-4">
              {savedDestinations.length === 0 ? (
                <div className="h-64 flex flex-col items-center justify-center text-center p-6 text-slate-muted">
                  <Compass className="w-10 h-10 text-slate-dim mb-3" />
                  <p className="text-sm font-medium text-slate-soft">No Saved Expeditions Yet</p>
                  <p className="text-xs text-slate-dim mt-1 max-w-xs">
                    Explore our curated frontiers and bookmark journeys to review telemetry and build your bespoke itinerary.
                  </p>
                </div>
              ) : (
                savedDestinations.map((dest) => (
                  <div
                    key={dest.slug}
                    className="group relative rounded-xl border border-white/10 bg-white/5 p-3 flex gap-3.5 hover:border-brand-accent/40 transition-colors"
                  >
                    <div className="relative w-20 h-20 rounded-lg overflow-hidden shrink-0">
                      <Image
                        src={dest.thumbnailImage || dest.heroImage}
                        alt={dest.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[9px] uppercase tracking-wider text-brand-accent">
                            {dest.country}
                          </span>
                          <button
                            onClick={() => removeTrip(dest.slug)}
                            aria-label={`Remove ${dest.name}`}
                            className="text-slate-dim hover:text-rose-400 p-1 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <h4 className="font-display font-medium text-white text-base leading-tight">
                          {dest.name}
                        </h4>
                      </div>
                      <div className="flex items-center justify-between pt-2">
                        <span className="font-mono text-xs font-semibold text-slate-soft">
                          {formatCurrency(dest.basePriceUsd)}
                        </span>
                        <button
                          onClick={() => handleDestinationClick(dest.slug)}
                          className="text-[11px] font-mono tracking-wider text-brand-accent hover:underline flex items-center gap-1"
                        >
                          View Dossier <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {savedDestinations.length > 0 && (
              <div className="border-t border-white/10 pt-5 space-y-3">
                <div className="flex items-center justify-between font-mono text-xs text-slate-muted">
                  <span>Selected Frontiers:</span>
                  <span className="text-white font-semibold">{savedDestinations.length}</span>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={clearAll}
                    className="flex-1 py-2.5 rounded-full border border-white/15 text-xs font-mono text-slate-muted hover:text-white hover:border-white/30 transition-colors"
                  >
                    Clear All
                  </button>
                  <button
                    onClick={() => {
                      onClose();
                      triggerCurtainTransition('/plan-trip');
                    }}
                    className="flex-2 px-6 py-2.5 rounded-full bg-brand-accent text-obsidian text-xs font-mono font-semibold hover:bg-brand-accent/90 transition-colors"
                  >
                    Configure Trip
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
