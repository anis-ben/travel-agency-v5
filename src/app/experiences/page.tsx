'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { EXPERIENCES_DATA, type Experience } from '@/data/experiences';
import { Button } from '@/components/atoms/Button';
import { Badge } from '@/components/atoms/Badge';
import { useTransitionOrchestrator } from '@/lib/motion/transition-context';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ExperiencesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const { triggerCurtainTransition } = useTransitionOrchestrator();

  const categories = [
    { id: 'all', label: 'All Chapters' },
    { id: 'arctic-expedition', label: 'Arctic Frontiers' },
    { id: 'high-altitude', label: 'Alpine Traverses' },
    { id: 'marine-reserve', label: 'Marine Shallows' },
    { id: 'desert-solitude', label: 'Saharan Ergs' },
    { id: 'ancient-heritage', label: 'Andean Heritage' },
    { id: 'zen-immersion', label: 'Zen Wilderness' },
  ];

  const filtered = EXPERIENCES_DATA.filter((exp) => {
    return selectedCategory === 'all' || exp.category === selectedCategory;
  });

  const handleBookExperience = (exp: Experience) => {
    triggerCurtainTransition(`/plan-trip?experience=${exp.slug}&destination=${exp.featuredDestinations[0]}`);
  };

  return (
    <div className="w-full min-h-screen pt-32 pb-24 px-6 md:px-16 max-w-7xl mx-auto relative">
      {/* Chapter Editorial Header */}
      <div className="pb-12 border-b border-white/10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="font-mono text-xs uppercase tracking-widest text-brand-accent mb-2 block">
            Curated Chapters // Asymmetric Portfolio
          </span>
          <h1 className="font-display text-4xl md:text-6xl text-white font-bold tracking-tight">
            Expedition Chapters
          </h1>
        </div>
        <p className="text-slate-muted max-w-md text-sm md:text-base font-light leading-relaxed">
          Crafted for voyagers who prioritize geological majesty, physical rigor, and sovereign privacy over conventional tourism conduits.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="py-8 flex items-center gap-2 overflow-x-auto pb-4">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            data-cursor="FILTER"
            className={`px-4 py-1.5 rounded-full text-xs font-mono tracking-wider whitespace-nowrap transition-colors ${
              selectedCategory === cat.id
                ? 'bg-brand-accent text-obsidian font-bold shadow-md'
                : 'glass-panel text-slate-muted hover:text-white'
            }`}
          >
            {cat.label.toUpperCase()}
          </button>
        ))}
      </div>

      {/* Asymmetric Chapters Showcase */}
      <div className="py-8 space-y-24">
        {filtered.map((exp, idx) => {
          const isEven = idx % 2 === 0;
          return (
            <motion.article
              key={exp.slug}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-10 items-center ${
                isEven ? '' : 'lg:flex-row-reverse'
              }`}
            >
              {/* Media Block (Asymmetric sizing with clean in-place hover feedback) */}
              <div
                className={`relative rounded-3xl overflow-hidden glass-panel border border-white/10 hover:border-brand-accent/50 hover:shadow-[0_0_40px_rgba(56,189,248,0.2)] group cursor-pointer transition-all duration-500 ${
                  isEven ? 'lg:col-span-7 h-[420px] md:h-[500px]' : 'lg:col-span-7 h-[420px] md:h-[500px] lg:order-2'
                }`}
                onClick={() => handleBookExperience(exp)}
              >
                <Image
                  src={exp.heroImage}
                  alt={exp.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <div className="absolute top-6 left-6">
                  <Badge variant="mono">CHAPTER 0{idx + 1}</Badge>
                </div>
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                  <div>
                    <span className="font-mono text-[10px] uppercase text-brand-accent tracking-widest block mb-1">
                      {exp.climateFocus}
                    </span>
                    <h3 className="font-display font-bold text-2xl md:text-3xl text-white">
                      {exp.title}
                    </h3>
                  </div>
                  <div className="w-12 h-12 rounded-full glass-panel border border-white/20 flex items-center justify-center text-white group-hover:bg-brand-accent group-hover:text-obsidian transition-colors">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Narrative & Field Specs */}
              <div
                className={`space-y-6 ${
                  isEven ? 'lg:col-span-5' : 'lg:col-span-5 lg:order-1'
                }`}
              >
                <div className="space-y-2">
                  <span className="font-mono text-xs uppercase tracking-widest text-brand-accent">
                    {exp.category.replace('-', ' ')}
                  </span>
                  <h2 className="font-display text-3xl font-bold text-white">
                    {exp.tagline}
                  </h2>
                </div>

                {/* Technical Parameters */}
                <div className="grid grid-cols-2 gap-4 py-4 border-y border-white/10 font-mono text-xs">
                  <div>
                    <span className="text-slate-dim block uppercase">Elevation Band</span>
                    <span className="text-white font-medium">{exp.elevationProfile}</span>
                  </div>
                  <div>
                    <span className="text-slate-dim block uppercase">Physical Demand</span>
                    <span className="text-white font-medium">{exp.physicalDemands}</span>
                  </div>
                </div>

                {/* Pillars List */}
                <div className="space-y-3">
                  {exp.pillars.map((pillar, pIdx) => (
                    <div key={pIdx} className="glass-panel p-3.5 rounded-xl border border-white/5 space-y-0.5">
                      <h4 className="font-mono text-xs font-semibold text-white">
                        {pillar.title}
                      </h4>
                      <p className="text-slate-muted text-[11px] font-light leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Linked Action Button */}
                <div className="pt-2 flex items-center gap-4">
                  <Button
                    variant="primary"
                    size="md"
                    data-cursor="RESERVE"
                    onClick={() => handleBookExperience(exp)}
                  >
                    Configure in Trip Planner
                    <ArrowUpRight className="w-4 h-4 ml-1" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="md"
                    data-cursor="VIEW"
                    onClick={() => triggerCurtainTransition(`/destinations/${exp.featuredDestinations[0]}`)}
                  >
                    View Destination
                  </Button>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
