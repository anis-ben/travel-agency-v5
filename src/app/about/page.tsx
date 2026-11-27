'use client';

import React, { useState } from 'react';
import { BRAND_CONFIG } from '@/lib/brand/tokens';
import { Button } from '@/components/atoms/Button';
import { Badge } from '@/components/atoms/Badge';
import { useTransitionOrchestrator } from '@/lib/motion/transition-context';
import {
  ShieldCheck,
  Compass,
  Globe,
  Leaf,
  Users,
  Award,
  Send,
  X,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AboutPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [inquirySent, setInquirySent] = useState(false);
  const { triggerCurtainTransition } = useTransitionOrchestrator();

  const manifestoParagraph =
    'We believe Earth’s most transformative encounters do not reside along paved turnpikes or crowded lookout terraces. They live at the thresholds — where cold glacial air spills into volcanic ocean lagoons, where 400-year-old cryptomeria trees silence the human mind, and where starlight falls across pure desert dunes without a lumen of artificial interference.';

  const manifestoWords = manifestoParagraph.split(' ');

  const bentoMetrics = [
    {
      num: '06',
      label: 'Sovereign Frontiers',
      detail: 'Catalogued with private air, heli, and high-alpine access.',
    },
    {
      num: '100%',
      label: 'Carbon & Trace Zero',
      detail: 'Antarctic-standard leave-no-trace protocols across every expedition.',
    },
    {
      num: '04',
      label: 'Max Explorer Cap',
      detail: 'Strict privacy ceiling preserving psychological solitude and ecological health.',
    },
    {
      num: '1:1',
      label: 'IFMGA Alpine Ratio',
      detail: 'Every high-risk traverse is paired with internationally certified directors.',
    },
  ];

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInquirySent(true);
  };

  return (
    <div className="w-full min-h-screen pt-32 pb-24 px-6 md:px-16 max-w-7xl mx-auto">
      {/* 1. MANIFESTO HEADER & KINETIC WORD REVEAL (scroll-scrubbed-word-reveal) */}
      <div className="pb-16 border-b border-white/10 space-y-8">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-brand-accent animate-ping" />
          <span className="font-mono text-xs uppercase tracking-widest text-brand-accent">
            Agency Philosophy // The Aetheria Manifesto
          </span>
        </div>

        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.05] max-w-5xl">
          Earth’s Most Isolated Thresholds, Engineered with Uncompromising Precision.
        </h1>

        {/* Word-by-Word Kinetic Narrative */}
        <div className="max-w-4xl py-6 flex flex-wrap gap-x-2 gap-y-1 text-lg md:text-2xl font-light text-slate-soft leading-relaxed">
          {manifestoWords.map((word, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0.2, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.7 }}
              transition={{ duration: 0.35, delay: (index % 8) * 0.04 }}
              className="inline-block text-white"
            >
              {word}
            </motion.span>
          ))}
        </div>
      </div>

      {/* 2. HAIRLINE-BORDERED BENTO METRICS (container-lines, number-details) */}
      <div className="py-20 space-y-8">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <span className="font-mono text-xs uppercase tracking-widest text-slate-muted">
            Telemetry Performance // 2026-2027 Standards
          </span>
          <span className="font-mono text-xs text-brand-accent">04 Core Pillars</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {bentoMetrics.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel p-8 rounded-3xl border border-white/10 flex flex-col justify-between space-y-8 hover:border-brand-accent/40 transition-colors"
            >
              <div className="flex items-center justify-between font-mono text-xs text-slate-dim border-b border-white/5 pb-3">
                <span>METRIC // 0{idx + 1}</span>
                <span className="w-2 h-2 rounded-full bg-brand-accent/60" />
              </div>
              <div className="space-y-1">
                <span className="font-display font-bold text-5xl md:text-6xl text-white tracking-tight block">
                  {item.num}
                </span>
                <h3 className="font-mono font-semibold text-sm text-brand-accent">
                  {item.label}
                </h3>
              </div>
              <p className="text-slate-muted text-xs font-light leading-relaxed border-t border-white/5 pt-4">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 3. ETHICAL STEWARDSHIP & CONSERVATION ACCORD */}
      <div className="py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center glass-dossier p-8 md:p-14 rounded-3xl border border-white/15">
        <div className="lg:col-span-7 space-y-6">
          <Badge variant="accent">ANTARCTIC TREATY PRINCIPLES</Badge>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white">
            The Sovereign Solitude Accord
          </h2>
          <p className="text-slate-soft text-base font-light leading-relaxed">
            We operate in environments so delicate that human intrusion typically damages the acoustic and ecological equilibrium. Our operations employ zero-emission electric tenders, pack-in-pack-out waste cycles, and direct reinvestment into local indigenous ranger groups.
          </p>
          <div className="pt-2 flex items-center gap-6 font-mono text-xs text-slate-muted">
            <span className="flex items-center gap-2">
              <Leaf className="w-4 h-4 text-emerald-400" />
              100% Bio-Neutral
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-brand-accent" />
              IFMGA Certified
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col items-center justify-center p-8 rounded-2xl glass-panel border border-white/10 text-center space-y-5">
          <Compass className="w-12 h-12 text-brand-accent animate-spin" />
          <h3 className="font-display font-semibold text-xl text-white">
            Direct Concierge Consultation
          </h3>
          <p className="text-slate-muted text-xs font-light max-w-xs">
            Initiate a confidential dialogue with our Senior Expedition Architect.
          </p>
          <Button
            variant="primary"
            size="md"
            data-cursor="VIEW"
            onClick={() => setModalOpen(true)}
          >
            Open Concierge Channel
            <Send className="w-3.5 h-3.5 ml-1" />
          </Button>
        </div>
      </div>

      {/* 4. MAGNETIC CONCIERGE MODAL */}
      <AnimatePresence>
        {modalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="fixed inset-0 z-[9996] bg-black/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-x-6 top-1/2 -translate-y-1/2 max-w-lg mx-auto z-[9997] glass-dossier p-8 md:p-10 rounded-3xl border border-white/20 shadow-2xl space-y-6"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-brand-accent" />
                  <span className="font-mono text-xs uppercase tracking-widest text-white font-semibold">
                    Encrypted Concierge Dispatch
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="w-8 h-8 rounded-full glass-panel border border-white/10 flex items-center justify-center text-slate-muted hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {inquirySent ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-brand-accent/20 border border-brand-accent/50 flex items-center justify-center text-brand-accent mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-white">
                    Transmission Dispatched
                  </h3>
                  <p className="text-slate-muted text-xs leading-relaxed max-w-sm mx-auto">
                    Your confidential brief has been logged. Our Directorate team will respond via encrypted telemetry within 4 planetary hours.
                  </p>
                  <Button
                    variant="glass"
                    size="sm"
                    onClick={() => {
                      setInquirySent(false);
                      setModalOpen(false);
                    }}
                  >
                    Close Terminal
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleModalSubmit} className="space-y-4 font-mono text-xs">
                  <div className="space-y-1.5">
                    <label className="text-slate-muted uppercase text-[10px]">Explorer Full Identity</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Lord Alistair Vance"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-brand-accent"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-slate-muted uppercase text-[10px]">Secure Email Telemetry</label>
                    <input
                      type="email"
                      required
                      placeholder="vance@sovereign-outpost.ch"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-brand-accent"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-slate-muted uppercase text-[10px]">Frontier Objective</label>
                    <textarea
                      rows={3}
                      required
                      placeholder="Special requirements, expedition timing, or bespoke aerial chartered routes..."
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-brand-accent resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <Button type="submit" variant="primary" size="md" className="w-full justify-center">
                      Transmit Confidential Inquiry
                      <Send className="w-3.5 h-3.5 ml-1" />
                    </Button>
                  </div>
                </form>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
