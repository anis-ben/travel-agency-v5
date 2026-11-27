'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { useSavedTrips } from '@/lib/storage/saved-trips';
import { Bookmark } from 'lucide-react';
import { motion } from 'framer-motion';

export interface BookmarkButtonProps {
  slug: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export function BookmarkButton({
  slug,
  className,
  size = 'md',
  showLabel = false,
}: BookmarkButtonProps) {
  const { isSaved, toggleTrip } = useSavedTrips();
  const saved = isSaved(slug);

  const iconSizes = {
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  const containerSizes = {
    sm: 'p-1.5',
    md: 'p-2',
    lg: 'p-2.5',
  };

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleTrip(slug);
      }}
      aria-label={saved ? 'Remove from saved expeditions' : 'Save expedition'}
      className={cn(
        'group relative inline-flex items-center gap-2 rounded-full border border-white/10 glass-panel hover:border-white/30 transition-all duration-200 active:scale-95',
        saved && 'border-brand-accent/50 bg-brand-accent/10',
        containerSizes[size],
        className
      )}
    >
      <motion.div
        initial={false}
        animate={{ scale: saved ? [1, 1.3, 1] : 1 }}
        transition={{ duration: 0.3 }}
      >
        <Bookmark
          className={cn(
            iconSizes[size],
            'transition-colors duration-200',
            saved ? 'fill-brand-accent text-brand-accent' : 'text-slate-muted group-hover:text-white'
          )}
        />
      </motion.div>
      {showLabel && (
        <span className="text-xs font-mono uppercase tracking-wider pr-2 text-slate-soft">
          {saved ? 'Saved' : 'Save'}
        </span>
      )}
    </button>
  );
}
