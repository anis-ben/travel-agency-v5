'use client';

import React, { useEffect, useRef, useState, useCallback, Component, ErrorInfo, ReactNode } from 'react';
import createGlobe from 'cobe';
import Image from 'next/image';
import { DESTINATIONS_DATA, type Destination } from '@/data/destinations';
import { useTransitionOrchestrator } from '@/lib/motion/transition-context';
import { formatCurrency } from '@/lib/utils';
import { ArrowUpRight, Compass, Thermometer, Wind } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * WebGL Capability Detector
 */
function isWebGLAvailable(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

/**
 * React Error Boundary for 3D Globe Atlas
 */
interface ErrorBoundaryProps {
  children: ReactNode;
  fallbackDestination: Destination;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class GlobeErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.warn('3D Globe Atlas runtime recovery triggered:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="relative w-full h-[650px] md:h-[750px] flex flex-col items-center justify-center overflow-hidden rounded-3xl glass-panel border border-white/10 p-6 md:p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-brand-accent/10 border border-brand-accent/30 flex items-center justify-center mb-4 text-brand-accent">
            <Compass className="w-8 h-8 animate-spin" />
          </div>
          <h3 className="font-display text-2xl font-bold text-white mb-2">
            Planetary Orbital Telemetry (2D Fallback)
          </h3>
          <p className="font-mono text-xs text-slate-muted max-w-md mb-6 leading-relaxed">
            WebGL acceleration is temporarily constrained in this browser session. Planetary coordinates and expedition dossiers remain fully interactive.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {DESTINATIONS_DATA.map((d) => (
              <span
                key={d.slug}
                className="px-3 py-1.5 rounded-full text-xs font-mono bg-white/5 border border-white/10 text-slate-soft"
              >
                {d.name} // {d.telemetry.coordinates.display}
              </span>
            ))}
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

/**
 * Official cobe spherical coordinate projection: (lat, lng) -> (phi, theta)
 */
const locationToAngles = (lat: number, long: number): [number, number] => [
  Math.PI - ((long * Math.PI) / 180 - Math.PI / 2), // = 1.5 * Math.PI - (long * Math.PI) / 180
  (lat * Math.PI) / 180,
];

function GlobeAtlasInner() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [activeDestination, setActiveDestination] = useState<Destination>(DESTINATIONS_DATA[0]);
  const [hasWebGL, setHasWebGL] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const { triggerCardToDossier } = useTransitionOrchestrator();

  // Focus coordinates for globe rotation
  const focusRef = useRef<[number, number]>([
    DESTINATIONS_DATA[0].telemetry.coordinates.lat,
    DESTINATIONS_DATA[0].telemetry.coordinates.lng,
  ]);
  const currentPhiRef = useRef(0);
  const currentThetaRef = useRef(0.2);

  // Interaction tracking refs
  const pointerInteracting = useRef<boolean>(false);
  const pointerStartPos = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragVelocity = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const isTargeting = useRef<boolean>(true);

  // Markers mapped from destination dataset
  const markers = DESTINATIONS_DATA.map((d) => ({
    location: [d.telemetry.coordinates.lat, d.telemetry.coordinates.lng] as [number, number],
    size: d.slug === activeDestination.slug ? 0.08 : 0.05,
  }));

  const selectDestination = useCallback((dest: Destination) => {
    setActiveDestination(dest);
    focusRef.current = [dest.telemetry.coordinates.lat, dest.telemetry.coordinates.lng];
    isTargeting.current = true;
    dragVelocity.current = { x: 0, y: 0 };
  }, []);

  useEffect(() => {
    if (!isWebGLAvailable()) {
      setHasWebGL(false);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    // Strict guard: do not initialize if canvas dimensions are zero
    const width = canvas.offsetWidth;
    const height = canvas.offsetHeight;
    if (width <= 0 || height <= 0) return;

    let phi = currentPhiRef.current;
    let theta = currentThetaRef.current;
    let currentWidth = width;

    let globeInstance: { update: (opts: Record<string, unknown>) => void; destroy: () => void } | null = null;
    let animId: number | null = null;

    try {
      globeInstance = createGlobe(canvas, {
        devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
        width: currentWidth * 2,
        height: currentWidth * 2,
        phi: 0,
        theta: 0.2,
        dark: 1,
        diffuse: 1.4,
        scale: 1.05,
        mapSamples: 16000,
        mapBrightness: 4.5,
        baseColor: [0.05, 0.08, 0.12],
        markerColor: [0.22, 0.74, 0.97],
        glowColor: [0.15, 0.25, 0.35],
        markers: markers,
      });

      const onResize = () => {
        if (canvas && canvas.offsetWidth > 0) {
          currentWidth = canvas.offsetWidth;
        }
      };
      window.addEventListener('resize', onResize);

      const animate = () => {
        if (!globeInstance) return;

        if (pointerInteracting.current) {
          // While dragging: coordinates are driven by pointer events
          currentPhiRef.current = phi;
          currentThetaRef.current = theta;
        } else {
          // Check momentum inertia
          if (Math.abs(dragVelocity.current.x) > 0.0002 || Math.abs(dragVelocity.current.y) > 0.0002) {
            phi += dragVelocity.current.x;
            theta += dragVelocity.current.y;
            // Clamp theta so poles don't flip upside down
            theta = Math.max(-Math.PI / 3, Math.min(Math.PI / 3, theta));
            dragVelocity.current.x *= 0.92;
            dragVelocity.current.y *= 0.92;
            currentPhiRef.current = phi;
            currentThetaRef.current = theta;
          } else if (isTargeting.current) {
            // Smoothly ease (lerp) camera toward chosen destination marker using official cobe locationToAngles
            const [targetLat, targetLng] = focusRef.current;
            const [targetPhi, targetTheta] = locationToAngles(targetLat, targetLng);

            // Shortest-arc modular angular difference in [-PI, PI]
            const doublePi = Math.PI * 2;
            const phiDiff = ((targetPhi - phi) % doublePi + doublePi * 1.5) % doublePi - Math.PI;

            phi += phiDiff * 0.06;
            theta += (targetTheta - theta) * 0.06;

            currentPhiRef.current = phi;
            currentThetaRef.current = theta;

            // Keep camera locked on the selected destination marker without drifting away
          } else {
            // Subtle living auto-rotation only when no destination is actively focused and not dragging
            phi += 0.0015;
            currentPhiRef.current = phi;
          }
        }

        globeInstance.update({
          phi,
          theta,
          width: currentWidth * 2,
          height: currentWidth * 2,
        });

        animId = requestAnimationFrame(animate);
      };

      animId = requestAnimationFrame(animate);

      return () => {
        if (animId) cancelAnimationFrame(animId);
        window.removeEventListener('resize', onResize);
        if (globeInstance) {
          try {
            globeInstance.destroy();
          } catch {
            // Ignore teardown races in StrictMode
          }
        }
      };
    } catch (err) {
      console.warn('Failed to construct WebGL globe instance:', err);
      setHasWebGL(false);
    }
  }, [activeDestination.slug]);

  // Pointer drag interactions
  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    pointerInteracting.current = true;
    isTargeting.current = false;
    setIsDragging(true);
    pointerStartPos.current = { x: e.clientX, y: e.clientY };
    dragVelocity.current = { x: 0, y: 0 };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!pointerInteracting.current) return;
    const deltaX = e.clientX - pointerStartPos.current.x;
    const deltaY = e.clientY - pointerStartPos.current.y;
    pointerStartPos.current = { x: e.clientX, y: e.clientY };

    const speed = 0.005;
    currentPhiRef.current += deltaX * speed;
    currentThetaRef.current = Math.max(
      -Math.PI / 3,
      Math.min(Math.PI / 3, currentThetaRef.current + deltaY * speed)
    );

    dragVelocity.current = {
      x: deltaX * speed,
      y: deltaY * speed,
    };
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    pointerInteracting.current = false;
    setIsDragging(false);
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {}
  };

  const handleCardMorph = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    triggerCardToDossier(
      {
        slug: activeDestination.slug,
        sourceRect: {
          top: rect.top,
          left: rect.left,
          width: rect.width,
          height: rect.height,
        },
        heroImage: activeDestination.heroImage,
        title: activeDestination.name,
        tag: activeDestination.tag,
      },
      `/destinations/${activeDestination.slug}`
    );
  };

  return (
    <div className="relative w-full h-[650px] md:h-[750px] flex items-center justify-center overflow-hidden rounded-3xl glass-panel border border-white/10 p-6 md:p-12">
      {/* Ambient background glow behind globe */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-brand-accent/5 blur-[120px] pointer-events-none" />

      {/* WebGL Canvas or 2D Graphic Fallback */}
      <div className="relative w-full max-w-[580px] aspect-square flex items-center justify-center">
        {hasWebGL ? (
          <canvas
            ref={canvasRef}
            data-cursor="DRAG"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            style={{
              width: '100%',
              height: '100%',
              maxWidth: '100%',
              aspectRatio: '1',
              touchAction: 'none',
            }}
            className={isDragging ? 'cursor-grabbing' : 'cursor-grab'}
          />
        ) : (
          <div className="w-full h-full rounded-full border border-brand-accent/20 flex flex-col items-center justify-center p-8 bg-brand-accent/5 backdrop-blur-md">
            <Compass className="w-16 h-16 text-brand-accent animate-pulse mb-3" />
            <span className="font-mono text-xs uppercase tracking-widest text-white font-semibold">
              Orbital Coordinates Mode
            </span>
            <span className="font-mono text-[10px] text-slate-muted mt-1">
              {activeDestination.telemetry.coordinates.display}
            </span>
          </div>
        )}
      </div>

      {/* Quick Destination Selectors (Floating Left) */}
      <div className="absolute left-6 md:left-12 top-10 bottom-10 flex flex-col justify-center space-y-2 z-20 pointer-events-auto">
        <span className="font-mono text-[10px] uppercase tracking-widest text-brand-accent mb-2 block">
          Orbital Waypoints
        </span>
        {DESTINATIONS_DATA.map((dest) => {
          const isSelected = dest.slug === activeDestination.slug;
          return (
            <button
              key={dest.slug}
              data-cursor="VIEW"
              onClick={() => selectDestination(dest)}
              className={`text-left px-3.5 py-2 rounded-xl text-xs font-mono transition-all duration-300 flex items-center gap-2.5 ${
                isSelected
                  ? 'bg-brand-accent text-obsidian font-bold shadow-[0_0_20px_rgba(56,189,248,0.35)] scale-105'
                  : 'text-slate-muted hover:text-white glass-panel border border-white/5 hover:border-white/20'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-current" />
              <span>{dest.name}</span>
            </button>
          );
        })}
      </div>

      {/* Floating Refract Liquid Glass Dossier Preview Card (Floating Right) */}
      <div className="absolute right-6 md:right-12 bottom-10 z-20 max-w-sm w-full pointer-events-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeDestination.slug}
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.95 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="glass-dossier p-6 rounded-2xl border border-white/15 space-y-4 shadow-2xl backdrop-blur-md bg-[#07090D]/75"
          >
            <div className="relative h-36 w-full rounded-xl overflow-hidden">
              <img
                src={activeDestination.thumbnailImage || activeDestination.heroImage}
                alt={activeDestination.name}
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-brand-accent block">
                    {activeDestination.country}
                  </span>
                  <h4 className="font-display font-bold text-white text-lg leading-tight">
                    {activeDestination.name}
                  </h4>
                </div>
                <span className="font-mono text-xs font-semibold text-white">
                  {formatCurrency(activeDestination.basePriceUsd)}
                </span>
              </div>
            </div>

            <p className="text-slate-soft text-xs leading-relaxed font-light line-clamp-2">
              {activeDestination.headline}
            </p>

            <div className="flex items-center justify-between border-t border-white/10 pt-3 font-mono text-[11px] text-slate-muted">
              <span className="flex items-center gap-1 text-slate-soft">
                <Thermometer className="w-3.5 h-3.5 text-brand-accent" />
                {activeDestination.telemetry.temp}
              </span>
              <span className="flex items-center gap-1">
                <Wind className="w-3.5 h-3.5 text-slate-dim" />
                {activeDestination.telemetry.wind}
              </span>
              <span className="text-slate-dim">
                {activeDestination.expeditionDuration}
              </span>
            </div>

            <button
              onClick={handleCardMorph}
              data-cursor="RESERVE"
              className="w-full py-2.5 rounded-full bg-white text-obsidian text-xs font-mono font-semibold tracking-wider hover:bg-slate-soft transition-all duration-200 flex items-center justify-center gap-1.5 shadow-glass active:scale-95"
            >
              Enter Frontier →
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export function GlobeAtlas() {
  return (
    <GlobeErrorBoundary fallbackDestination={DESTINATIONS_DATA[0]}>
      <GlobeAtlasInner />
    </GlobeErrorBoundary>
  );
}
