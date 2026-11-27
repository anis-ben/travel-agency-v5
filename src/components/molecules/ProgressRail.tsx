'use client';

import React from 'react';
import { cn, formatIndex } from '@/lib/utils';
import { motion } from 'framer-motion';

export interface ProgressRailProps {
  currentIndex: number; // 0-based
  totalCount: number;
  onSelect?: (index: number) => void;
  className?: string;
}

export function ProgressRail({
  currentIndex,
  totalCount,
  onSelect,
  className,
}: ProgressRailProps) {
  const currentNum = formatIndex(currentIndex + 1);
  const totalNum = formatIndex(totalCount);

  return (
    <div className={cn('flex items-center gap-4 select-none font-mono text-xs', className)}>
      <span className="text-white font-bold text-sm tracking-widest">{currentNum}</span>

      {/* Progress Track */}
      <div className="relative w-28 h-[2px] bg-white/15 rounded-full overflow-hidden">
        <motion.div
          className="absolute top-0 bottom-0 left-0 bg-brand-accent"
          initial={false}
          animate={{
            width: `${((currentIndex + 1) / totalCount) * 100}%`,
          }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      <div className="flex items-center gap-2 text-slate-muted">
        {Array.from({ length: totalCount }).map((_, i) => (
          <button
            key={i}
            onClick={() => onSelect?.(i)}
            className={cn(
              'px-1 py-0.5 transition-colors duration-200 hover:text-white',
              currentIndex === i ? 'text-white font-semibold' : 'text-slate-dim'
            )}
          >
            {formatIndex(i + 1)}
          </button>
        ))}
      </div>
    </div>
  );
}
