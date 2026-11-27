/**
 * AETHERIA VOYAGES — Centralized Brand Tokens & Theme Configuration
 * Edit this file to customize the brand identity, typography, telemetry parameters,
 * and destination-adaptive accent tokens across the entire application.
 */

export interface DestinationPalette {
  primary: string;
  glow: string;
  badgeBg: string;
  badgeBorder: string;
  badgeText: string;
  subtleGradient: string;
}

export const BRAND_CONFIG = {
  name: 'AETHERIA',
  subName: 'VOYAGES',
  fullName: 'AETHERIA VOYAGES',
  tagline: 'Expeditionary Solitude & Next-Generation Exploration',
  manifesto:
    'We curate uncompromising expeditions to Earth’s most isolated thresholds. From wind-sculpted Arctic headlands to high Andean sanctuaries, our journeys balance raw geological grandeur with discreet luxury.',
  
  // Base Canvas & Surface Tokens (Editorial Dark Luxury)
  theme: {
    canvasVoid: '#07090D',
    canvasObsidian: '#0D1117',
    surfaceElevated: '#131821',
    surfaceGlass: 'rgba(13, 17, 23, 0.72)',
    surfaceDossier: 'rgba(10, 14, 20, 0.88)',
    borderHairline: 'rgba(255, 255, 255, 0.08)',
    borderSubtle: 'rgba(255, 255, 255, 0.14)',
    borderActive: 'rgba(255, 255, 255, 0.28)',
    
    // Core Typography Tokens
    textCrisp: '#F5F7FA',
    textMuted: '#8B949E',
    textDim: '#484F58',
    textInverse: '#07090D',
  },

  // Destination-Adaptive Palette Registry
  destinationPalettes: {
    vestrahorn: {
      primary: '#38BDF8', // Glacial Cyan
      glow: 'rgba(56, 189, 248, 0.25)',
      badgeBg: 'rgba(56, 189, 248, 0.12)',
      badgeBorder: 'rgba(56, 189, 248, 0.32)',
      badgeText: '#7DD3FC',
      subtleGradient: 'linear-gradient(135deg, rgba(56,189,248,0.2) 0%, rgba(13,17,23,0) 70%)',
    },
    'saint-antonien': {
      primary: '#34D399', // High Alpine Emerald / Glacier Lime
      glow: 'rgba(52, 211, 153, 0.25)',
      badgeBg: 'rgba(52, 211, 153, 0.12)',
      badgeBorder: 'rgba(52, 211, 153, 0.32)',
      badgeText: '#6EE7B7',
      subtleGradient: 'linear-gradient(135deg, rgba(52,211,153,0.2) 0%, rgba(13,17,23,0) 70%)',
    },
    'isla-holbox': {
      primary: '#2DD4BF', // Caribbean Turquoise
      glow: 'rgba(45, 212, 191, 0.25)',
      badgeBg: 'rgba(45, 212, 191, 0.12)',
      badgeBorder: 'rgba(45, 212, 191, 0.32)',
      badgeText: '#5EEAD4',
      subtleGradient: 'linear-gradient(135deg, rgba(45,212,191,0.2) 0%, rgba(13,17,23,0) 70%)',
    },
    merzouga: {
      primary: '#F59E0B', // Sahara Amber Gold
      glow: 'rgba(245, 158, 11, 0.25)',
      badgeBg: 'rgba(245, 158, 11, 0.12)',
      badgeBorder: 'rgba(245, 158, 11, 0.32)',
      badgeText: '#FCD34D',
      subtleGradient: 'linear-gradient(135deg, rgba(245,158,11,0.2) 0%, rgba(13,17,23,0) 70%)',
    },
    'machu-picchu': {
      primary: '#10B981', // Andean Cloud Jade
      glow: 'rgba(16, 185, 129, 0.25)',
      badgeBg: 'rgba(16, 185, 129, 0.12)',
      badgeBorder: 'rgba(16, 185, 129, 0.32)',
      badgeText: '#34D399',
      subtleGradient: 'linear-gradient(135deg, rgba(16,185,129,0.2) 0%, rgba(13,17,23,0) 70%)',
    },
    nagano: {
      primary: '#F43F5E', // Cedar & Cherry Crimson
      glow: 'rgba(244, 63, 94, 0.25)',
      badgeBg: 'rgba(244, 63, 94, 0.12)',
      badgeBorder: 'rgba(244, 63, 94, 0.32)',
      badgeText: '#FDA4AF',
      subtleGradient: 'linear-gradient(135deg, rgba(244,63,94,0.2) 0%, rgba(13,17,23,0) 70%)',
    },
  } as Record<string, DestinationPalette>,

  // Default fallback palette
  fallbackPalette: {
    primary: '#38BDF8',
    glow: 'rgba(56, 189, 248, 0.25)',
    badgeBg: 'rgba(56, 189, 248, 0.12)',
    badgeBorder: 'rgba(56, 189, 248, 0.32)',
    badgeText: '#7DD3FC',
    subtleGradient: 'linear-gradient(135deg, rgba(56,189,248,0.2) 0%, rgba(13,17,23,0) 70%)',
  } satisfies DestinationPalette,

  // Navigation Links
  routes: [
    { label: 'Overview', href: '/', id: '01' },
    { label: 'Destinations', href: '/destinations', id: '02' },
    { label: 'Experiences', href: '/experiences', id: '03' },
    { label: 'Plan Expedition', href: '/plan-trip', id: '04' },
    { label: 'Philosophy', href: '/about', id: '05' },
  ],

  // Social Channels
  socials: [
    { label: 'Instagram', href: 'https://instagram.com', handle: '@aetheria.voyages' },
    { label: 'X (Twitter)', href: 'https://twitter.com', handle: '@aetheria_exp' },
    { label: 'Journal', href: '/about#manifesto', handle: 'Vol. IX' },
  ],
} as const;

export function getDestinationPalette(slug: string): DestinationPalette {
  return BRAND_CONFIG.destinationPalettes[slug] ?? BRAND_CONFIG.fallbackPalette;
}
