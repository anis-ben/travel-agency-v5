'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface GlassPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'dossier' | 'inset';
  glow?: boolean;
}

export function GlassPanel({
  children,
  className,
  variant = 'default',
  glow = false,
  ...props
}: GlassPanelProps) {
  const variantStyles = {
    default: 'glass-panel rounded-2xl',
    elevated: 'glass-panel-elevated rounded-3xl',
    dossier: 'glass-dossier rounded-2xl',
    inset: 'bg-black/40 border border-white/5 rounded-xl backdrop-blur-sm',
  };

  return (
    <div
      className={cn(
        'relative overflow-hidden transition-all duration-300',
        variantStyles[variant],
        glow && 'before:absolute before:inset-0 before:bg-gradient-to-tr before:from-brand-accent/5 before:to-transparent before:pointer-events-none',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
