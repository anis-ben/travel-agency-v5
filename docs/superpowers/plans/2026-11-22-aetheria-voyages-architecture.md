# AETHERIA VOYAGES — Implementation Plan (Part 1 & 2 Blueprint)

> **For agentic workers:** REQUIRED SUB-SKILL: Use `writing-plans` and `executing-plans` to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a next-generation luxury & adventure travel agency web experience (**AETHERIA VOYAGES**) featuring editorial dark cinematic luxury, Zod-validated global expedition datasets, Lenis + GSAP motion choreography, and an uninterrupted spatial transition engine linking 6 distinct routes.

**Architecture:** Next.js App Router with Feature-Based Architecture and Atomic Design. A persistent Global Transition Orchestrator (`TransitionProvider`, `SharedElementBridge`, `CurtainOverlay`, `FrozenRouter`) manages shared-element card expansions, route-to-route curtain wipes, and 3D mist zoom-throughs while keeping state, saved trips, and telemetry HUD uninterrupted.

**Tech Stack:** Next.js 14/15 (App Router), React 18/19, TypeScript (Strict, zero `any`), Tailwind CSS, GSAP 3 + ScrollTrigger, Lenis (Smooth Scroll), Framer Motion, Lucide React, Zod.

**Spec:** Complete visual & motion reference audit of `references/` combined with user requirements for Part 1 (Architecture & Foundation) and Part 2 (Full Experience Build).

---

## Global Constraints

- **Stack:** Next.js (App Router) + React + Strict TypeScript (`no any`, Zod schemas for external/client data) + Tailwind CSS.
- **Frontend-Only:** Rich, realistic client-side dataset + `localStorage` persistence for bookmarks and saved expeditions.
- **Aesthetic Floor:** Editorial Dark Cinematic Luxury (`#07090D` void canvas, `#0D1117` obsidian surface, `#161B22` smoky glass, `#F5F7FA` crisp typography, `#21262D` hairline borders, destination-adaptive accents).
- **Anti-Slop Directives:** Zero generic AI tropes, zero pastel blobs, zero lorem ipsum, all telemetry values based on real geographic coordinates.
- **Motion Standards:** 60fps GPU-accelerated transforms (`x`, `y`, `scale`, `clip-path`), `anticipatePin: 1`, `lagSmoothing(0)`, full `prefers-reduced-motion` fallbacks.
- **Part 1 Scope Boundary:** Phase 1 (Reference Audit & Blueprint) + Phase 2 (Foundation, Design Tokens, Dataset, Lenis + GSAP Sync, Global Transition Engine, Persistent HUD Shell). Stop and deliver Part 1 Completion Report for approval before building full pages.

---

## Review Focus

1. **App Router Route Exit Skipping:** Next.js App Router unmounts previous routes immediately; must use `FrozenRouter` snapshotting `LayoutRouterContext` to guarantee exit choreography finishes before DOM swap.
2. **GSAP & Lenis Desynchronization:** Dual animation loops cause micro-stuttering; Lenis RAF must be driven strictly through `gsap.ticker.add((time) => lenis.raf(time * 1000))` with `gsap.ticker.lagSmoothing(0)`.
3. **Shared Element Rect Misalignment:** Screen resize or scroll offset during card-to-viewport morph can cause bounding box jumps; `SharedElementBridge` must capture viewport-relative coordinates with scroll normalization.
4. **Hydration & Storage Desync:** `localStorage` saved trips reading during SSR creates React hydration mismatches; must use two-phase client mount pattern or `useSyncExternalStore`.
5. **Reduced-Motion Compliance:** Users with `prefers-reduced-motion: reduce` must receive clean instant cuts or subtle opacity fades without forced scroll hijacking or 3D zooms.

---

## Visual Reference Audit Summary

| Reference File | Motion & Layout Patterns Extracted | Translation to AETHERIA VOYAGES |
|---|---|---|
| `d5273eab17baaede7cda9d0a7cba9b3d.jpg` | Depth-masked headline behind terrain silhouette; 4-metric climate telemetry HUD; horizontal sequential pagination (`01 —— 02`). | Hero depth-masked title `AETHERIA` with foreground landscape; live telemetry bar (Humidity, Wind, Temp, Altitude, Coordinates); bottom-right step rail. |
| `Travel Agency Website Design - Sandhill Studio.mp4` | Aerial zoom entry; split layout with frosted glass dossier card; carousel card expanding into full detail dossier with amenities icons & ratings. | Destination dossier modal & drawer; frosted glass panel (`backdrop-filter: blur(16px)`, hairline gradient border, amenity badges). |
| `Interactive Website • Cards Opening.mp4` | Horizontal card queue; active card expands to full viewport background while queue shifts left; dynamic palette adaptation per destination. | Shared-element card-to-viewport transition engine; destination-adaptive CSS custom properties (`--accent-primary`, `--accent-glow`). |
| `منشور على اللوحة Interaction UI.mp4` | 3D tilted card fan with perspective & Z-offset; atmospheric mist/clouds rolling across depth layers; camera zoom-through transition. | 3D Perspective Card Fan component in Hero Explorer; WebGL/Canvas mist particle layer for route zoom transitions. |
| `منشور على اللوحة layout my app.mp4` | Vertical timeline rail with animated progress bead; floating glass cards with bookmark toggles and ratings; editorial split screen. | Left vertical telemetry rail; interactive bookmark/save trip system with `localStorage` persistence and indicator badges. |

---

## Folder Structure Blueprint

```
src/
├── app/
│   ├── layout.tsx                     # Persistent Root Layout (HUD, TransitionProvider, Lenis, Toast)
│   ├── template.tsx                   # Route Enter/Exit template with FrozenRouter & AnimatePresence
│   ├── page.tsx                       # Route 1: Home / Hero Explorer (Part 2)
│   ├── destinations/
│   │   ├── page.tsx                   # Route 2: Destinations Matrix (Part 2)
│   │   └── [slug]/
│   │       └── page.tsx               # Route 3: Destination Dossier (Part 2)
│   ├── experiences/
│   │   └── page.tsx                   # Route 4: Curated Expeditions (Part 2)
│   ├── plan-trip/
│   │   └── page.tsx                   # Route 5: Bespoke Expedition Planner (Part 2)
│   ├── about/
│   │   └── page.tsx                   # Route 6: Philosophy & Stewardship (Part 2)
│   └── globals.css                    # Tailwind + Luxury Dark Glass Utilities + Hairline Borders
├── components/
│   ├── atoms/
│   │   ├── Badge.tsx                  # Biome & Telemetry Tag
│   │   ├── Button.tsx                 # Magnetic Pill & Editorial Button
│   │   └── GlassPanel.tsx             # Smoky Frosted Glass Surface
│   ├── molecules/
│   │   ├── TelemetryHUD.tsx           # Climate & Altitude Telemetry Widget
│   │   ├── BookmarkButton.tsx         # Saved Trips LocalStorage Toggle
│   │   └── ProgressRail.tsx           # Numeric Step Indicator (01 —— 06)
│   └── organisms/
│       ├── Navbar.tsx                 # Translucent Floating Header Shell
│       ├── CurtainMenu.tsx            # Fullscreen Spatial Navigation Overlay
│       ├── SavedTripsDrawer.tsx       # Saved Expeditions Itinerary Tray
│       └── SharedElementPortal.tsx    # Shared-Element Card Transition Portal
├── data/
│   ├── destinations.ts                # 6 Rich Zod-Validated Expeditions
│   └── experiences.ts                 # Curated Expedition Journeys & Biomes
├── lib/
│   ├── brand/
│   │   └── tokens.ts                  # Centralized Brand Colors, Fonts, Telemetry & Defaults
│   ├── motion/
│   │   ├── lenis-provider.tsx         # Lenis Smooth Scroll + GSAP Ticker Sync
│   │   ├── transition-context.tsx     # Global Transition State Machine
│   │   ├── frozen-router.tsx          # App Router Exit Context Snapshot
│   │   └── curtain-overlay.tsx        # Cinema Mist / Curtain Wipe Canvas
│   ├── storage/
│   │   └── saved-trips.ts             # Typed LocalStorage Persistence Hook
│   └── utils.ts                       # Classnames, formatting, telemetry helpers
```

---

## Detailed Task Breakdown

### Task 1: Project Scaffolding & Dependency Installation
- Configure `package.json` with Next.js, React, Tailwind, GSAP, Lenis, Framer Motion, Lucide React, Zod.
- Configure `tsconfig.json` with strict type checking (`strict: true`, `noImplicitAny: true`).
- Configure `tailwind.config.ts` with brand tokens, glass opacities, and hairline borders.
- Configure `src/app/globals.css` with dark luxury base styles, typography smoothing, and custom utilities.

### Task 2: Brand Tokens & Core Design System (`src/lib/brand/tokens.ts`)
- Centralized configuration: Brand identity ("AETHERIA VOYAGES"), palette, destination themes, typography scales.
- Helper functions to compute adaptive accent styles and telemetry formats.

### Task 3: Zod Schemas & Realistic Expedition Datasets (`src/data/`)
- Define strict Zod schemas: `DestinationSchema`, `ItineraryDaySchema`, `TelemetrySchema`, `ExperienceSchema`.
- Author at least 6 rich destinations with verified Unsplash photography, climate telemetry, and multi-day expedition itineraries:
  1. *Vestrahorn – Iceland* (Glacial Fjords & Aurora)
  2. *Saint Antönien – Switzerland* (High Alpine Solitude)
  3. *Isla Holbox – Mexico* (Bioluminescent Marine Reserve)
  4. *Merzouga – Morocco* (Sahara Dune Sea)
  5. *Machu Picchu – Peru* (Cloud Forest Sanctuary)
  6. *Nagano – Japan* (Winter Cedar & Hot Springs)
- Author complementary curated experiences dataset (`experiences.ts`).

### Task 4: Smooth Scroll & GSAP Integration (`src/lib/motion/lenis-provider.tsx`)
- Implement `LenisProvider` connecting Lenis scroll loop directly to `gsap.ticker`.
- Register GSAP `ScrollTrigger` and configure `lagSmoothing(0)`.
- Implement graceful degradation for `prefers-reduced-motion`.

### Task 5: Global Transition Orchestrator & Spatial Continuity Engine
- Implement `TransitionProvider` state machine (`idle`, `morphing`, `curtain`, `ready`).
- Implement `FrozenRouter` to preserve exiting Next.js page state during animated exits.
- Implement `SharedElementBridge` and `SharedElementPortal` for seamless card-to-viewport morphs.
- Implement `CurtainOverlay` with cinematic mist wipe.
- Implement `app/template.tsx` orchestrating route enters and exits.

### Task 6: Persistent Minimal HUD Shell & Saved Trips State
- Implement `SavedTripsContext` & `useSavedTrips` hook with `localStorage` persistence.
- Build `Navbar`: Translucent floating glass header with brand mark, telemetry summary, saved count badge, and menu trigger.
- Build `CurtainMenu`: Fullscreen magnetic modal navigation with destination previews and keyboard navigation (`ESC`).
- Build `SavedTripsDrawer`: Slide-over tray for reviewing bookmarked expeditions.

### Task 7: Compilation & Verification Gate
- Run `tsc --noEmit` and Next.js build verification.
- Verify zero TypeScript errors and clean linting.
- Prepare Phase 1 & 2 Completion Report.
