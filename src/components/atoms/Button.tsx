'use client';

import React, { useRef } from 'react';
import { cn } from '@/lib/utils';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'glass' | 'ghost' | 'magnetic';
  size?: 'sm' | 'md' | 'lg';
  isMagnetic?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      className,
      variant = 'primary',
      size = 'md',
      isMagnetic = false,
      onClick,
      ...props
    },
    ref
  ) => {
    const internalRef = useRef<HTMLButtonElement | null>(null);

    // Magnetic spring physics for high-end feel
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
    const x = useSpring(mouseX, springConfig);
    const y = useSpring(mouseY, springConfig);

    const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (!isMagnetic || !internalRef.current) return;
      const rect = internalRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      mouseX.set((e.clientX - centerX) * 0.35);
      mouseY.set((e.clientY - centerY) * 0.35);
    };

    const handleMouseLeave = () => {
      if (!isMagnetic) return;
      mouseX.set(0);
      mouseY.set(0);
    };

    const baseStyles =
      'inline-flex items-center justify-center font-medium tracking-wide transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-white/30 disabled:opacity-40 disabled:pointer-events-none select-none active:scale-[0.98]';

    const variantStyles = {
      primary:
        'bg-white text-obsidian hover:bg-[#E5E9F0] shadow-[0_0_24px_rgba(255,255,255,0.2)] rounded-full',
      secondary:
        'bg-brand-accent/90 hover:bg-brand-accent text-obsidian shadow-[0_0_24px_rgba(56,189,248,0.3)] rounded-full',
      glass:
        'glass-panel hover:bg-white/10 text-white rounded-full border border-white/15 hover:border-white/30',
      ghost:
        'text-slate-muted hover:text-white hover:bg-white/5 rounded-full',
      magnetic:
        'glass-panel hover:bg-white/10 text-white rounded-full border border-white/20 hover:border-brand-accent/50',
    };

    const sizeStyles = {
      sm: 'text-xs px-4 py-2 gap-1.5',
      md: 'text-sm px-6 py-2.5 gap-2',
      lg: 'text-base px-8 py-3.5 gap-2.5',
    };

    return (
      <motion.button
        ref={(node) => {
          internalRef.current = node;
          if (typeof ref === 'function') ref(node);
          else if (ref) (ref as React.MutableRefObject<HTMLButtonElement | null>).current = node;
        }}
        style={isMagnetic ? { x, y } : undefined}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
        className={cn(baseStyles, variantStyles[variant], sizeStyles[size], className)}
        {...(props as any)}
      >
        {children}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';
