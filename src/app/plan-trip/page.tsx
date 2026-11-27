'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { DESTINATIONS_DATA } from '@/data/destinations';
import { useSavedTrips } from '@/lib/storage/saved-trips';
import { Button } from '@/components/atoms/Button';
import { Badge } from '@/components/atoms/Badge';
import { formatCurrency } from '@/lib/utils';
import { useTransitionOrchestrator } from '@/lib/motion/transition-context';
import {
  Compass,
  CheckCircle2,
  Plane,
  Camera,
  Flame,
  ChevronRight,
  ChevronLeft,
  Send,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function PlanTripContent() {
  const searchParams = useSearchParams();
  const initialDestSlug = searchParams.get('destination') || DESTINATIONS_DATA[0].slug;

  const { triggerCurtainTransition } = useTransitionOrchestrator();

  // 4-Step State Machine with Directional Slide Transitions
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [direction, setDirection] = useState<number>(1);
  const [selectedDestinationSlug, setSelectedDestinationSlug] = useState<string>(initialDestSlug);
  const [selectedPace, setSelectedPace] = useState<'Contemplative' | 'Standard Expedition' | 'High Intensity'>('Standard Expedition');
  const [travelersCount, setTravelersCount] = useState<number>(2);
  const [selectedSeason, setSelectedSeason] = useState<string>('Autumn 2027');
  const [selectedExtras, setSelectedExtras] = useState<string[]>([
    'heli-charter',
    'ifmga-guide',
  ]);
  const [isConfirmed, setIsConfirmed] = useState<boolean>(false);

  // Mouse tilt & specular tracking for 3D Boarding Pass
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const activeDestination =
    DESTINATIONS_DATA.find((d) => d.slug === selectedDestinationSlug) || DESTINATIONS_DATA[0];

  const extrasCatalog = [
    {
      id: 'heli-charter',
      label: 'Private Rotorcraft Charter',
      desc: 'Direct point-to-point turbine helicopter transfers bypassing regional roads.',
      price: 3200,
      icon: Plane,
    },
    {
      id: 'ifmga-guide',
      label: 'Dedicated IFMGA Alpine Guide',
      desc: 'Exclusive 1:1 certified mountain specialist with satellite telemetry support.',
      price: 2400,
      icon: Compass,
    },
    {
      id: 'astro-masterclass',
      label: 'Bortle-1 Astrophotography Pack',
      desc: 'Medium-format digital backs, cooled sensors, and private astronomer direction.',
      price: 1800,
      icon: Camera,
    },
    {
      id: 'geothermal-wellness',
      label: 'Private Mineral Hydrotherapy',
      desc: 'Wood-fired cedar baths and herbal cold plunges prepared nightly at camp.',
      price: 1400,
      icon: Flame,
    },
  ];

  const extrasCost = extrasCatalog
    .filter((e) => selectedExtras.includes(e.id))
    .reduce((acc, curr) => acc + curr.price, 0);

  const totalCost = activeDestination.basePriceUsd * travelersCount + extrasCost;

  const toggleExtra = (id: string) => {
    setSelectedExtras((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 16;
    const y = -((e.clientY - rect.top) / rect.height - 0.5) * 16;
    setTilt({ x, y });
  };

  const handleCardMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const goToStep = (next: number) => {
    setDirection(next > currentStep ? 1 : -1);
    setCurrentStep(next);
  };

  const handleFinalSubmit = () => {
    setIsConfirmed(true);
  };

  const stepVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 30 : -30,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 30 : -30,
      opacity: 0,
      transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] },
    }),
  };

  return (
    <div className="w-full min-h-screen pt-32 pb-24 px-6 md:px-16 max-w-7xl mx-auto">
      {/* Header Row */}
      <div className="pb-10 border-b border-white/10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-brand-accent mb-2 block">
            Mission Architecture // Bespoke Expedition Configurator
          </span>
          <h1 className="font-display text-4xl md:text-6xl text-white font-bold tracking-tight">
            Expedition Assembly
          </h1>
        </div>
        <div className="font-mono text-xs text-slate-muted flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span>Real-time Pricing Synchronized</span>
        </div>
      </div>

      {isConfirmed ? (
        /* Animated SVG Clearance Confirmation Modal */
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="my-16 max-w-2xl mx-auto glass-dossier p-10 md:p-14 rounded-3xl border border-brand-accent/40 text-center space-y-8 shadow-[0_0_80px_rgba(56,189,248,0.2)]"
        >
          {/* Animated SVG Circular Seal */}
          <div className="relative w-36 h-36 mx-auto flex items-center justify-center">
            <motion.svg
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
              className="absolute inset-0 w-full h-full text-brand-accent/50"
              viewBox="0 0 100 100"
            >
              <defs>
                <path
                  id="circlePath"
                  d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                />
              </defs>
              <text fontSize="7.5" fill="currentColor" letterSpacing="2.5" className="font-mono uppercase font-bold">
                <textPath href="#circlePath">
                  AETHERIA VOYAGES • SOVEREIGN CLEARANCE •
                </textPath>
              </text>
            </motion.svg>
            <motion.div
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: -6 }}
              transition={{ delay: 0.2, type: 'spring', damping: 15 }}
              className="w-24 h-24 rounded-full border-2 border-brand-accent bg-brand-accent/10 flex flex-col items-center justify-center text-brand-accent"
            >
              <CheckCircle2 className="w-8 h-8 mb-0.5" />
              <span className="font-mono text-[9px] font-bold tracking-widest uppercase">CLEARED</span>
            </motion.div>
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
              Expedition Blueprint Sealed
            </h2>
            <p className="text-slate-soft text-sm font-light max-w-md mx-auto leading-relaxed">
              Your dossier for <strong className="text-white">{activeDestination.name}</strong> ({activeDestination.country}) has been transmitted to our Expedition Directorate. Mission clearance ID: <span className="font-mono text-brand-accent">#AETH-2027-{activeDestination.slug.toUpperCase()}</span>.
            </p>
          </div>

          <div className="glass-panel p-6 rounded-2xl border border-white/10 text-left font-mono text-xs space-y-2 max-w-md mx-auto">
            <div className="flex justify-between text-slate-muted">
              <span>Target:</span>
              <span className="text-white">{activeDestination.name} ({activeDestination.country})</span>
            </div>
            <div className="flex justify-between text-slate-muted">
              <span>Travelers:</span>
              <span className="text-white">{travelersCount} Explorers</span>
            </div>
            <div className="flex justify-between text-slate-muted">
              <span>Pace Tier:</span>
              <span className="text-white">{selectedPace}</span>
            </div>
            <div className="flex justify-between text-slate-muted">
              <span>Window:</span>
              <span className="text-white">{selectedSeason}</span>
            </div>
            <div className="flex justify-between text-slate-muted border-t border-white/10 pt-2 font-semibold">
              <span className="text-brand-accent">Estimated Total:</span>
              <span className="text-brand-accent">{formatCurrency(totalCost)}</span>
            </div>
          </div>

          <div className="pt-4 flex justify-center gap-4">
            <Button
              variant="primary"
              size="md"
              data-cursor="VIEW"
              onClick={() => triggerCurtainTransition('/destinations')}
            >
              Explore Other Frontiers
            </Button>
            <Button
              variant="glass"
              size="md"
              onClick={() => setIsConfirmed(false)}
            >
              Reconfigure
            </Button>
          </div>
        </motion.div>
      ) : (
        /* 4-Step Builder Grid */
        <div className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Form Controls (Left 7 Cols) */}
          <div className="lg:col-span-7 space-y-10">
            {/* Step Progress Tracker */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4 font-mono text-xs">
              {[
                { step: 1, label: 'Frontier' },
                { step: 2, label: 'Pace' },
                { step: 3, label: 'Window & Party' },
                { step: 4, label: 'Privileges' },
              ].map((s) => (
                <button
                  key={s.step}
                  onClick={() => goToStep(s.step)}
                  className={`flex items-center gap-1.5 transition-colors ${
                    currentStep === s.step
                      ? 'text-brand-accent font-bold'
                      : currentStep > s.step
                      ? 'text-white'
                      : 'text-slate-dim'
                  }`}
                >
                  <span className="w-5 h-5 rounded-full border border-current flex items-center justify-center text-[10px]">
                    0{s.step}
                  </span>
                  <span className="hidden sm:inline">{s.label}</span>
                </button>
              ))}
            </div>

            {/* Directional Slide Steps */}
            <div className="overflow-hidden min-h-[380px]">
              <AnimatePresence mode="wait" custom={direction}>
                {currentStep === 1 && (
                  <motion.div
                    key="step1"
                    custom={direction}
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="font-display text-2xl font-bold text-white">
                        Select Target Frontier
                      </h3>
                      <p className="text-slate-muted text-xs font-light mt-1">
                        Choose from our 6 catalogued planetary biomes.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                      {DESTINATIONS_DATA.map((dest) => {
                        const isSelected = selectedDestinationSlug === dest.slug;
                        return (
                          <button
                            key={dest.slug}
                            type="button"
                            data-cursor="VIEW"
                            onClick={() => setSelectedDestinationSlug(dest.slug)}
                            className={`p-4 rounded-2xl border text-left transition-all duration-300 relative overflow-hidden ${
                              isSelected
                                ? 'border-brand-accent bg-brand-accent/15 shadow-lg ring-1 ring-brand-accent/50'
                                : 'glass-panel border-white/10 hover:border-white/30'
                            }`}
                          >
                            <span className="font-mono text-[9px] uppercase tracking-widest text-slate-muted block">
                              {dest.country}
                            </span>
                            <h4 className="font-display font-semibold text-white text-base">
                              {dest.name}
                            </h4>
                            <span className="font-mono text-xs text-brand-accent block mt-1">
                              {formatCurrency(dest.basePriceUsd)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {currentStep === 2 && (
                  <motion.div
                    key="step2"
                    custom={direction}
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="font-display text-2xl font-bold text-white">
                        Select Expedition Pace & Rigor
                      </h3>
                      <p className="text-slate-muted text-xs font-light mt-1">
                        Tailored to your physical preference and acclimatization timeline.
                      </p>
                    </div>

                    <div className="space-y-3.5">
                      {[
                        {
                          id: 'Contemplative',
                          desc: 'Unhurried photographic observation, long stays at basecamp, gentle walking.',
                        },
                        {
                          id: 'Standard Expedition',
                          desc: 'Balanced daily traverses, technical guide instruction, evening gastronomy.',
                        },
                        {
                          id: 'High Intensity',
                          desc: 'Extended col crossings, nocturnal traverses, demanding terrain ascents.',
                        },
                      ].map((p) => {
                        const isSelected = selectedPace === p.id;
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => setSelectedPace(p.id as any)}
                            className={`w-full p-5 rounded-2xl border text-left transition-all duration-200 ${
                              isSelected
                                ? 'border-brand-accent bg-brand-accent/10 shadow-lg'
                                : 'glass-panel border-white/10 hover:border-white/25'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-display font-semibold text-white text-base">
                                {p.id}
                              </span>
                              {isSelected && <CheckCircle2 className="w-4 h-4 text-brand-accent" />}
                            </div>
                            <p className="text-slate-muted text-xs font-light leading-relaxed">
                              {p.desc}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}

                {currentStep === 3 && (
                  <motion.div
                    key="step3"
                    custom={direction}
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="space-y-8"
                  >
                    <div>
                      <h3 className="font-display text-2xl font-bold text-white">
                        Party Size & Expedition Window
                      </h3>
                      <p className="text-slate-muted text-xs font-light mt-1">
                        Our strict conservation charter caps private parties to {activeDestination.groupSizeLimit} explorers.
                      </p>
                    </div>

                    <div className="space-y-3">
                      <label className="font-mono text-xs text-slate-muted block uppercase">
                        Explorers in Party:
                      </label>
                      <div className="flex gap-3">
                        {[1, 2, 4, 6].map((num) => (
                          <button
                            key={num}
                            type="button"
                            onClick={() => setTravelersCount(num)}
                            className={`flex-1 py-3.5 rounded-2xl font-mono text-sm border transition-colors ${
                              travelersCount === num
                                ? 'border-brand-accent bg-brand-accent/15 text-white font-bold'
                                : 'glass-panel border-white/10 text-slate-muted hover:text-white'
                            }`}
                          >
                            {num} {num === 1 ? 'Explorer' : 'Explorers'}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="font-mono text-xs text-slate-muted block uppercase">
                        Optimal Season Window:
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {['Spring 2027', 'Autumn 2027', 'Winter 2027/28'].map((season) => (
                          <button
                            key={season}
                            type="button"
                            onClick={() => setSelectedSeason(season)}
                            className={`p-3.5 rounded-2xl font-mono text-xs border transition-colors ${
                              selectedSeason === season
                                ? 'border-brand-accent bg-brand-accent/15 text-white font-bold'
                                : 'glass-panel border-white/10 text-slate-muted hover:text-white'
                            }`}
                          >
                            {season}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {currentStep === 4 && (
                  <motion.div
                    key="step4"
                    custom={direction}
                    variants={stepVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="space-y-6"
                  >
                    <div>
                      <h3 className="font-display text-2xl font-bold text-white">
                        Exclusive Expedition Assets
                      </h3>
                      <p className="text-slate-muted text-xs font-light mt-1">
                        Select optional sovereign logistics to accompany your traverse.
                      </p>
                    </div>

                    <div className="space-y-3">
                      {extrasCatalog.map((extra) => {
                        const isSelected = selectedExtras.includes(extra.id);
                        const Icon = extra.icon;
                        return (
                          <div
                            key={extra.id}
                            onClick={() => toggleExtra(extra.id)}
                            className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between ${
                              isSelected
                                ? 'border-brand-accent bg-brand-accent/10'
                                : 'glass-panel border-white/10 hover:border-white/25'
                            }`}
                          >
                            <div className="flex items-center gap-3.5">
                              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-accent">
                                <Icon className="w-5 h-5" />
                              </div>
                              <div>
                                <h4 className="font-display font-medium text-white text-sm">
                                  {extra.label}
                                </h4>
                                <p className="text-slate-muted text-[11px] font-light max-w-sm">
                                  {extra.desc}
                                </p>
                              </div>
                            </div>

                            <div className="text-right pl-4">
                              <span className="font-mono text-xs font-semibold text-white block">
                                +{formatCurrency(extra.price)}
                              </span>
                              <span className="font-mono text-[10px] text-brand-accent">
                                {isSelected ? 'SELECTED' : 'ADD'}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Step Navigation Controls */}
            <div className="flex items-center justify-between pt-6 border-t border-white/10">
              {currentStep > 1 ? (
                <button
                  type="button"
                  onClick={() => goToStep(currentStep - 1)}
                  className="px-5 py-2.5 rounded-full glass-panel border border-white/15 text-xs font-mono text-slate-soft hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  <ChevronLeft className="w-3.5 h-3.5" /> Previous
                </button>
              ) : (
                <div />
              )}

              {currentStep < 4 ? (
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => goToStep(currentStep + 1)}
                >
                  Continue to Step 0{currentStep + 1}
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              ) : (
                <Button variant="secondary" size="lg" data-cursor="RESERVE" onClick={handleFinalSubmit}>
                  Seal Expedition Blueprint
                  <Send className="w-4 h-4 ml-1" />
                </Button>
              )}
            </div>
          </div>

          {/* 3D Interactive Boarding Pass with dynamic specular highlight */}
          <div className="lg:col-span-5 flex justify-center perspective-[1000px]">
            <motion.div
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              animate={{
                rotateY: tilt.x,
                rotateX: tilt.y,
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="sticky top-28 w-full max-w-md rounded-3xl p-8 glass-dossier border border-white/20 shadow-2xl space-y-6 relative overflow-hidden will-change-transform bg-[#07090D]/85 backdrop-blur-md"
              style={{
                boxShadow: '0 30px 60px -15px rgba(0,0,0,0.85), inset 0 1px 0 0 rgba(255,255,255,0.2)',
              }}
            >
              {/* Dynamic Specular Glare */}
              <div
                className="absolute inset-0 pointer-events-none transition-opacity duration-300"
                style={{
                  background: `radial-gradient(circle at ${50 + tilt.x * 3}% ${50 - tilt.y * 3}%, rgba(255,255,255,0.25) 0%, transparent 65%)`,
                }}
              />

              {/* Pass Header */}
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-brand-accent" />
                  <span className="font-display font-bold tracking-widest text-sm text-white">
                    AETHERIA VOYAGES
                  </span>
                </div>
                <Badge variant="mono">BOARDING PASS // T-04</Badge>
              </div>

              {/* Destination Image Crop */}
              <div className="relative h-44 w-full rounded-2xl overflow-hidden border border-white/10">
                <img
                  src={activeDestination.thumbnailImage || activeDestination.heroImage}
                  alt={activeDestination.name}
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-brand-accent block">
                    {activeDestination.country} // {activeDestination.tag}
                  </span>
                  <h3 className="font-display font-bold text-2xl text-white">
                    {activeDestination.name}
                  </h3>
                </div>
              </div>

              {/* Real-Time Live Itinerary Specs */}
              <div className="grid grid-cols-2 gap-4 font-mono text-xs border-b border-white/15 pb-4">
                <div>
                  <span className="text-slate-dim block uppercase text-[10px]">Coordinates</span>
                  <span className="text-slate-soft">{activeDestination.telemetry.coordinates.display}</span>
                </div>
                <div>
                  <span className="text-slate-dim block uppercase text-[10px]">Elevation</span>
                  <span className="text-slate-soft">{activeDestination.telemetry.altitude}</span>
                </div>
                <div>
                  <span className="text-slate-dim block uppercase text-[10px]">Party</span>
                  <span className="text-white font-semibold">{travelersCount} Explorers</span>
                </div>
                <div>
                  <span className="text-slate-dim block uppercase text-[10px]">Season</span>
                  <span className="text-white font-semibold">{selectedSeason}</span>
                </div>
              </div>

              {/* Financial Calculation */}
              <div className="space-y-2">
                <div className="flex justify-between font-mono text-xs text-slate-muted">
                  <span>Base Itinerary ({travelersCount}x):</span>
                  <span>{formatCurrency(activeDestination.basePriceUsd * travelersCount)}</span>
                </div>
                {extrasCost > 0 && (
                  <div className="flex justify-between font-mono text-xs text-slate-muted">
                    <span>Curated Extras ({selectedExtras.length}):</span>
                    <span>+{formatCurrency(extrasCost)}</span>
                  </div>
                )}
                <div className="flex justify-between items-baseline pt-2 border-t border-white/15">
                  <span className="font-mono text-xs text-slate-soft uppercase">Total Investment</span>
                  <span className="font-display text-3xl font-bold text-brand-accent">
                    {formatCurrency(totalCost)}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function PlanTripPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full min-h-screen pt-32 flex items-center justify-center font-mono text-xs text-slate-muted">
          Loading Mission Configurator...
        </div>
      }
    >
      <PlanTripContent />
    </Suspense>
  );
}
