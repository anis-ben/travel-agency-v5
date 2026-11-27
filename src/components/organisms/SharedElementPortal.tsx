'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { useTransitionOrchestrator } from '@/lib/motion/transition-context';

/**
 * SharedElementPortal manages the physical card-to-viewport expansion
 * when a user clicks a destination card, morphing the card's bounding box
 * seamlessly into the full destination header scene.
 *
 * POLISH ENFORCEMENT:
 * Stays mounted until the destination hero is verified loaded (`isHeroReady`),
 * followed by a seamless 0.4s crossfade so there is ZERO black flash on handoff.
 */
export function SharedElementPortal() {
  const { transitionState, morphData, isHeroReady, completeMorph } = useTransitionOrchestrator();
  const [shouldFadeOut, setShouldFadeOut] = useState(false);

  useEffect(() => {
    if (isHeroReady && transitionState === 'morphing') {
      // Delay unmounting slightly to allow new image to be painted
      const timer = setTimeout(() => {
        setShouldFadeOut(true);
        const completeTimer = setTimeout(() => {
          completeMorph();
          setShouldFadeOut(false);
        }, 400);
        return () => clearTimeout(completeTimer);
      }, 250);
      return () => clearTimeout(timer);
    }
  }, [isHeroReady, transitionState, completeMorph]);

  const isVisible = transitionState === 'morphing' && morphData !== null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key={`morph-${morphData.slug}`}
          initial={{
            top: morphData.sourceRect.top,
            left: morphData.sourceRect.left,
            width: morphData.sourceRect.width,
            height: morphData.sourceRect.height,
            borderRadius: 24,
            opacity: 1,
            zIndex: 9998,
            position: 'fixed',
          }}
          animate={{
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            borderRadius: 0,
            opacity: shouldFadeOut ? 0 : 1,
          }}
          exit={{
            opacity: 0,
            transition: { duration: 0.4, ease: 'easeInOut' },
          }}
          transition={{
            duration: 0.55,
            ease: [0.76, 0, 0.24, 1], // Luxury cinematic curve
          }}
          className="overflow-hidden pointer-events-none shadow-2xl"
        >
          <div className="relative w-full h-full bg-[#07090D]">
            <img
              src={morphData.heroImage}
              alt={morphData.title}
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.55 }}
              className="absolute bottom-16 left-12 md:left-20"
            >
              <span className="font-mono text-xs text-brand-accent uppercase tracking-widest block mb-1">
                {morphData.tag}
              </span>
              <h1 className="font-display text-5xl md:text-7xl text-white font-bold tracking-tight">
                {morphData.title}
              </h1>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
