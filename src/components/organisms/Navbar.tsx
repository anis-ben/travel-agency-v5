'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { usePathname, useRouter } from 'next/navigation';
import { BRAND_CONFIG } from '@/lib/brand/tokens';
import { useSavedTrips } from '@/lib/storage/saved-trips';
import { useTransitionOrchestrator } from '@/lib/motion/transition-context';
import { cn } from '@/lib/utils';
import { Bookmark, Menu, Compass } from 'lucide-react';

// SPEED PRIORITY: Lazy-load heavy overlay drawers so initial layout hydration stays ultra-lean
const CurtainMenu = dynamic(
  () => import('./CurtainMenu').then((mod) => mod.CurtainMenu),
  { ssr: false }
);

const SavedTripsDrawer = dynamic(
  () => import('./SavedTripsDrawer').then((mod) => mod.SavedTripsDrawer),
  { ssr: false }
);

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { count } = useSavedTrips();
  const { triggerCurtainTransition } = useTransitionOrchestrator();
  const [menuOpen, setMenuOpen] = useState(false);
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (pathname === href) return;
    triggerCurtainTransition(href);
  };

  const handleNavHover = (href: string) => {
    router.prefetch(href);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-5 md:px-12 flex items-center justify-between pointer-events-none">
        {/* Brand Monogram */}
        <div className="pointer-events-auto">
          <Link
            href="/"
            data-cursor="HOME"
            onClick={(e) => handleNavClick(e, '/')}
            onMouseEnter={() => handleNavHover('/')}
            className="group flex items-center gap-3"
          >
            <div className="w-9 h-9 rounded-full bg-white/5 border border-white/15 flex items-center justify-center backdrop-blur-md group-hover:border-brand-accent/50 group-hover:scale-105 transition-all duration-300">
              <Compass className="w-4 h-4 text-brand-accent group-hover:rotate-45 transition-transform duration-500" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-semibold tracking-widest text-sm text-white group-hover:text-brand-accent transition-colors">
                {BRAND_CONFIG.name}
              </span>
              <span className="font-mono text-[9px] tracking-widest text-slate-muted uppercase">
                {BRAND_CONFIG.subName}
              </span>
            </div>
          </Link>
        </div>

        {/* Central Floating Navigation Pill (Desktop) */}
        <nav className="hidden md:flex pointer-events-auto items-center gap-1.5 px-3 py-1.5 rounded-full glass-panel border border-white/10 shadow-glass">
          {BRAND_CONFIG.routes.map((route) => {
            const isActive = pathname === route.href || (route.href !== '/' && pathname.startsWith(route.href));
            return (
              <a
                key={route.id}
                href={route.href}
                data-cursor="EXPLORE"
                onClick={(e) => handleNavClick(e, route.href)}
                onMouseEnter={() => handleNavHover(route.href)}
                className={cn(
                  'px-4 py-1.5 rounded-full text-xs font-mono tracking-wider transition-all duration-200 select-none',
                  isActive
                    ? 'bg-white/10 text-white font-medium shadow-inner'
                    : 'text-slate-muted hover:text-white hover:bg-white/5'
                )}
              >
                <span className="text-[10px] text-brand-accent mr-1.5">{route.id}</span>
                {route.label}
              </a>
            );
          })}
        </nav>

        {/* Right HUD Actions */}
        <div className="pointer-events-auto flex items-center gap-3">
          {/* Saved Trips Pill */}
          <button
            type="button"
            data-cursor="DOSSIER"
            onClick={() => setSavedDrawerOpen(true)}
            aria-label="Open saved expeditions"
            className="glass-panel px-3.5 py-2 rounded-full border border-white/10 hover:border-white/25 flex items-center gap-2 text-xs font-mono text-slate-soft transition-all duration-200 hover:text-white active:scale-95 shadow-glass"
          >
            <Bookmark className="w-3.5 h-3.5 text-brand-accent" />
            <span className="hidden sm:inline">Dossier</span>
            {count > 0 && (
              <span className="w-4 h-4 rounded-full bg-brand-accent text-obsidian text-[10px] font-bold flex items-center justify-center">
                {count}
              </span>
            )}
          </button>

          {/* Fullscreen Curtain Menu Toggle */}
          <button
            type="button"
            data-cursor="MENU"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            className="w-10 h-10 rounded-full glass-panel border border-white/10 hover:border-brand-accent/50 flex items-center justify-center text-white transition-all duration-300 active:scale-95 shadow-glass"
          >
            <Menu className="w-4 h-4 text-slate-soft hover:text-white" />
          </button>
        </div>
      </header>

      {/* Lazy Loaded Drawers */}
      <CurtainMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      <SavedTripsDrawer isOpen={savedDrawerOpen} onClose={() => setSavedDrawerOpen(false)} />
    </>
  );
}
