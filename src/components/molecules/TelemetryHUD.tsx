'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import type { Telemetry } from '@/data/destinations';
import { Droplets, Wind, Thermometer, Mountain } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface TelemetryHUDProps {
  telemetry: Telemetry;
  className?: string;
  orientation?: 'horizontal' | 'compact' | 'vertical' | 'bar';
}

function RollingValue({ value }: { value: string }) {
  return (
    <div className="overflow-hidden h-5 relative flex items-center">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={value}
          initial={{ y: 12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -12, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="text-xs sm:text-sm font-semibold tracking-tight text-white font-mono truncate block"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

export function TelemetryHUD({
  telemetry,
  className,
  orientation = 'horizontal',
}: TelemetryHUDProps) {
  const metrics = [
    {
      label: 'Humidity',
      value: telemetry.humidity,
      icon: Droplets,
    },
    {
      label: 'Wind',
      value: telemetry.wind,
      icon: Wind,
    },
    {
      label: 'Temp',
      value: telemetry.temp,
      icon: Thermometer,
    },
    {
      label: 'Altitude',
      value: telemetry.altitude,
      icon: Mountain,
    },
  ];

  if (orientation === 'compact') {
    return (
      <div className={cn('flex items-center gap-5 font-mono text-xs text-slate-muted', className)}>
        <span className="flex items-center gap-1.5 text-slate-soft">
          <Thermometer className="w-3.5 h-3.5 text-brand-accent" />
          <RollingValue value={telemetry.temp} />
        </span>
        <span className="flex items-center gap-1.5">
          <Wind className="w-3.5 h-3.5 text-slate-dim" />
          <RollingValue value={telemetry.wind} />
        </span>
        <span className="flex items-center gap-1.5">
          <Mountain className="w-3.5 h-3.5 text-slate-dim" />
          <RollingValue value={telemetry.altitude} />
        </span>
      </div>
    );
  }

  // Strict 4-Column Horizontal Bar (For Hero & Constrained Columns)
  if (orientation === 'bar' || orientation === 'horizontal') {
    return (
      <div
        className={cn(
          'w-full grid grid-cols-4 gap-2 sm:gap-3 px-4 py-3 rounded-xl glass-panel border border-white/10 shadow-glass select-none',
          className
        )}
      >
        {metrics.map((m) => {
          const Icon = m.icon;
          return (
            <div key={m.label} className="flex flex-col justify-center">
              <span className="text-[9px] uppercase font-mono tracking-widest text-slate-muted flex items-center gap-1 mb-0.5 truncate">
                <Icon className="w-2.5 h-2.5 text-brand-accent/80 shrink-0" />
                <span className="truncate">{m.label}</span>
              </span>
              <RollingValue value={m.value} />
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div
      className={cn(
        'glass-panel px-6 py-4 rounded-2xl flex flex-col gap-4 border border-white/10 shadow-glass',
        className
      )}
    >
      {metrics.map((m) => {
        const Icon = m.icon;
        return (
          <div key={m.label} className="flex flex-col">
            <span className="text-[10px] uppercase font-mono tracking-widest text-slate-muted flex items-center gap-1.5 mb-1">
              <Icon className="w-3 h-3 text-brand-accent/80" />
              {m.label}
            </span>
            <RollingValue value={m.value} />
          </div>
        );
      })}
    </div>
  );
}
