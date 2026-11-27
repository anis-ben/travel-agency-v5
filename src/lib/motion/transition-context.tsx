'use client';

import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import { useRouter } from 'next/navigation';

export type TransitionState = 'idle' | 'morphing' | 'curtain_closing' | 'curtain_opening';

export interface MorphData {
  slug: string;
  sourceRect: {
    top: number;
    left: number;
    width: number;
    height: number;
  };
  heroImage: string;
  title: string;
  tag: string;
}

interface TransitionContextValue {
  transitionState: TransitionState;
  morphData: MorphData | null;
  isHeroReady: boolean;
  triggerCardToDossier: (data: MorphData, targetHref: string) => void;
  triggerCurtainTransition: (targetHref: string) => void;
  notifyDestinationHeroLoaded: () => void;
  completeMorph: () => void;
  isTransitioning: boolean;
}

const TransitionContext = createContext<TransitionContextValue | undefined>(undefined);

export function TransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [transitionState, setTransitionState] = useState<TransitionState>('idle');
  const [morphData, setMorphData] = useState<MorphData | null>(null);
  const [isHeroReady, setIsHeroReady] = useState(false);
  const fallbackTimerRef = useRef<NodeJS.Timeout | null>(null);

  /**
   * Card-to-Viewport Shared-Element Transition
   * Captures clicked card coordinates and triggers spatial expansion into the destination route
   */
  const triggerCardToDossier = useCallback(
    (data: MorphData, targetHref: string) => {
      setMorphData(data);
      setIsHeroReady(false);
      setTransitionState('morphing');

      // Overlap route navigation immediately so bundle downloads concurrently with the expansion
      router.push(targetHref);

      // Safe fallback timer so the morph portal never hangs even on slow networks
      if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = setTimeout(() => {
        setIsHeroReady(true);
      }, 1000);
    },
    [router]
  );

  /**
   * Called by the destination page once its high-res hero image is decoded and mounted
   * to ensure zero black flash during handoff
   */
  const notifyDestinationHeroLoaded = useCallback(() => {
    if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current);
    setIsHeroReady(true);
  }, []);

  /**
   * Curtain Mist Route Transition (Snappy 0.40s duration with early 130ms push overlap)
   * Closes an editorial mist curtain across the screen, navigates early, then opens on the new route
   */
  const triggerCurtainTransition = useCallback(
    (targetHref: string) => {
      if (transitionState !== 'idle') return;

      setTransitionState('curtain_closing');

      // Overlap navigation early (130ms) during the closing animation
      setTimeout(() => {
        router.push(targetHref);
      }, 130);

      // Transition smoothly into opening blade phase
      setTimeout(() => {
        setTransitionState('curtain_opening');
        setTimeout(() => {
          setTransitionState('idle');
        }, 380);
      }, 380);
    },
    [router, transitionState]
  );

  const completeMorph = useCallback(() => {
    setMorphData(null);
    setIsHeroReady(false);
    setTransitionState('idle');
  }, []);

  return (
    <TransitionContext.Provider
      value={{
        transitionState,
        morphData,
        isHeroReady,
        triggerCardToDossier,
        triggerCurtainTransition,
        notifyDestinationHeroLoaded,
        completeMorph,
        isTransitioning: transitionState !== 'idle',
      }}
    >
      {children}
    </TransitionContext.Provider>
  );
}

export function useTransitionOrchestrator(): TransitionContextValue {
  const context = useContext(TransitionContext);
  if (!context) {
    throw new Error('useTransitionOrchestrator must be used within a TransitionProvider');
  }
  return context;
}
