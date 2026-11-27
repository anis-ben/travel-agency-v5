'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTransitionOrchestrator } from './transition-context';

/**
 * CurtainOverlay provides a crisp, cinematic 3D mist & curtain wipe during route changes,
 * creating atmospheric depth with snappy 0.42s duration inspired by the reference videos.
 */
export function CurtainOverlay() {
  const { transitionState } = useTransitionOrchestrator();
  const isClosing = transitionState === 'curtain_closing';
  const isOpening = transitionState === 'curtain_opening';
  const isVisible = isClosing || isOpening;

  return (
    <AnimatePresence mode="wait">
      {isVisible && (
        <motion.div
          key="global-curtain"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9990] pointer-events-none flex flex-col justify-between"
        >
          {/* Top Curtain Blade */}
          <motion.div
            initial={{ y: '-100%' }}
            animate={{ y: isClosing ? '0%' : '-100%' }}
            transition={{ duration: 0.42, ease: [0.76, 0, 0.24, 1] }}
            className="w-full h-1/2 bg-[#07090D] border-b border-white/10 relative overflow-hidden"
          >
            {/* Ambient mist streak */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-white/5 opacity-40" />
            <div className="absolute bottom-6 left-12 font-mono text-[10px] tracking-widest text-slate-muted uppercase">
              Aetheria // Route Transition Conduit
            </div>
          </motion.div>

          {/* Bottom Curtain Blade */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: isClosing ? '0%' : '100%' }}
            transition={{ duration: 0.42, ease: [0.76, 0, 0.24, 1] }}
            className="w-full h-1/2 bg-[#07090D] border-t border-white/10 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-transparent via-cyan-500/5 to-white/5 opacity-40" />
            <div className="absolute top-6 right-12 font-mono text-[10px] tracking-widest text-slate-muted uppercase">
              Telemetry Synchronized // 60 FPS
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
