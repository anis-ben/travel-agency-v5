import type { Metadata } from 'next';
import './globals.css';
import { LenisProvider } from '@/lib/motion/lenis-provider';
import { TransitionProvider } from '@/lib/motion/transition-context';
import { SavedTripsProvider } from '@/lib/storage/saved-trips';
import { Navbar } from '@/components/organisms/Navbar';
import { CurtainOverlay } from '@/lib/motion/curtain-overlay';
import { SharedElementPortal } from '@/components/organisms/SharedElementPortal';

export const metadata: Metadata = {
  title: 'AETHERIA VOYAGES — Next-Gen Luxury & Adventure Expeditions',
  description:
    'Curated expeditionary journeys to Earth’s most isolated frontiers. Uninterrupted spatial transitions, real-time climate telemetry, and bespoke itineraries.',
  keywords: [
    'luxury travel',
    'adventure expeditions',
    'vestrahorn',
    'saint antonien',
    'machu picchu',
    'nagano',
    'aetheria',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-background text-foreground min-h-screen relative antialiased selection:bg-brand-accent/30 selection:text-white">
        <SavedTripsProvider>
          <TransitionProvider>
            <LenisProvider>
              {/* Persistent Minimalist HUD */}
              <Navbar />

              {/* Shared Element Portal (Card-to-Viewport Expansions) */}
              <SharedElementPortal />

              {/* Cinematic Mist Curtain Overlay */}
              <CurtainOverlay />

              {/* Dynamic Page Hierarchy */}
              <main className="relative z-10 w-full min-h-screen">
                {children}
              </main>
            </LenisProvider>
          </TransitionProvider>
        </SavedTripsProvider>
      </body>
    </html>
  );
}
