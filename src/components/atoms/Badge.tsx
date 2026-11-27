'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'accent' | 'outline' | 'mono';
  size?: 'sm' | 'md';
}

export function Badge({
  children,
  className,
  variant = 'default',
  size = 'md',
  ...props
}: BadgeProps) {
  const variantStyles = {
    default: 'bg-white/5 border border-white/10 text-slate-soft',
    accent: 'bg-brand-accent/10 border border-brand-accent/30 text-brand-accent',
    outline: 'border border-white/15 text-slate-muted hover:text-white',
    mono: 'bg-obsidian-surface border border-white/10 text-slate-soft font-mono text-[10px] uppercase tracking-wider',
  };

  const sizeStyles = {
    sm: 'text-[11px] px-2.5 py-0.5 rounded-full',
    md: 'text-xs px-3.5 py-1 rounded-full',
  };

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 font-medium transition-colors duration-200 select-none backdrop-blur-xs',
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
