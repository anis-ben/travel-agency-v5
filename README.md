<div align="center">

# AETHERIA VOYAGES

**Expeditionary Solitude & Next-Generation Exploration**

*Curated expeditionary journeys to Earth’s most isolated frontiers — blending editorial dark luxury, uninterrupted spatial transitions, and interactive 3D cartography.*

[![Next.js](https://img.shields.io/badge/Next.js-14.2.24-000000?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18.3.1-149ECA?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6.3-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.15-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.11-FF0055?style=flat-square&logo=framer)](https://www.framer.com/motion/)
[![GSAP](https://img.shields.io/badge/GSAP-3.12.5-88CE02?style=flat-square)](https://gsap.com/)

[English](#-english) • [العربية](#-العربية)

</div>

---

## 🌐 English

### Overview

**Aetheria Voyages** is a next-generation luxury & adventure travel web application built with **Next.js 14 (App Router)** and **TypeScript**. Designed around an *Editorial Dark Luxury* aesthetic (`#07090D` Canvas Void & `#0D1117` Obsidian), it delivers a tactile, high-craft digital experience featuring an interactive 3D WebGL globe, destination-adaptive color systems, cinematic page transitions, and persistent trip curation.

---

### ✨ Key Strengths & Architectural Highlights

- **Cinematic Spatial Transitions (`src/lib/motion/`)**
  - Custom `CurtainOverlay`, `FrozenRouter`, and `TransitionProvider` orchestrate seamless, uninterrupted route transitions across pages.
  - `SharedElementPortal` enables fluid card-to-viewport expansions.
  - `LenisProvider` delivers smooth inertial scrolling across the entire experience.
- **Interactive 3D Cartography (`GlobeAtlas`)**
  - Powered by **Cobe** (WebGL), allowing users to explore isolated global frontiers alongside a live `TelemetryHUD` and `ProgressRail`.
- **Destination-Adaptive Design System (`src/lib/brand/tokens.ts`)**
  - Centralized brand and theme tokens dynamically adapt accent colors, glows, badges, and subtle gradients to match each destination’s natural atmosphere.
- **Persistent Expedition Curation (`SavedTripsProvider`)**
  - Built-in trip bookmarking (`BookmarkButton`) and an interactive `SavedTripsDrawer` for organizing custom expeditions.
- **Atomic Design Component Architecture**
  - Cleanly organized into `atoms/` (`Badge`, `Button`, `CustomCursor`, `GlassPanel`), `molecules/` (`BookmarkButton`, `ProgressRail`, `TelemetryHUD`), and `organisms/` (`CurtainMenu`, `GlobeAtlas`, `Navbar`, `SavedTripsDrawer`, `SharedElementPortal`).
- **Type-Safe & Validated**
  - Strict **TypeScript** configuration paired with **Zod** schema validation and Next.js App Router dynamic routes (`/destinations/[slug]`).

---

### 🧭 Curated Destinations & Adaptive Palettes

| Destination | Slug | Accent Theme | Primary Token |
| :--- | :--- | :--- | :--- |
| **Vestrahorn** | `vestrahorn` | Glacial Cyan | `#38BDF8` |
| **Saint-Antönien** | `saint-antonien` | High Alpine Emerald | `#34D399` |
| **Isla Holbox** | `isla-holbox` | Caribbean Turquoise | `#2DD4BF` |
| **Merzouga** | `merzouga` | Sahara Amber Gold | `#F59E0B` |
| **Machu Picchu** | `machu-picchu` | Andean Cloud Jade | `#10B981` |
| **Nagano** | `nagano` | Cedar & Cherry Crimson | `#F43F5E` |

---

### 🛠 Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | Next.js `14.2.24` (App Router), React `18.3.1` |
| **Language** | TypeScript `5.6.3`, Zod `3.23.8` |
| **Styling** | Tailwind CSS `3.4.15`, `clsx`, `tailwind-merge` |
| **Motion & Scroll** | Framer Motion `11.11.17`, GSAP `3.12.5`, Lenis `1.1.18` |
| **3D & Icons** | Cobe `2.0.1` (WebGL Globe), Lucide React `0.460.0` |
| **Media** | Sharp `0.35.5` |

---

### 📁 Project Structure

```text
src/
├── app/
│   ├── about/page.tsx               # Philosophy & Manifesto
│   ├── destinations/
│   │   ├── page.tsx                 # Destinations Index
│   │   └── [slug]/page.tsx          # Dynamic Destination Dossier
│   ├── experiences/page.tsx         # Curated Experiences
│   ├── plan-trip/page.tsx           # Expedition Planner
│   ├── layout.tsx                   # Root Layout & Global Providers
│   ├── template.tsx                 # Page Transition Wrapper
│   └── page.tsx                     # Overview / Hero Showcase
├── components/
│   ├── atoms/                       # Badge, Button, CustomCursor, GlassPanel
│   ├── molecules/                   # BookmarkButton, ProgressRail, TelemetryHUD
│   └── organisms/                   # CurtainMenu, GlobeAtlas, Navbar, SavedTripsDrawer, SharedElementPortal
├── data/
│   ├── destinations.ts              # Destination Datasets
│   └── experiences.ts               # Experience Datasets
└── lib/
    ├── brand/tokens.ts              # Centralized Brand & Adaptive Palette Tokens
    ├── motion/                      # CurtainOverlay, FrozenRouter, LenisProvider, TransitionContext
    ├── storage/saved-trips.tsx      # Saved Trips State & Persistence
    └── utils.ts                     # Utility Helpers
```

---

### 🚀 Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Available scripts:**
   ```bash
   npm run build       # Production build
   npm run start       # Start production server
   npm run lint        # Run ESLint
   npm run type-check  # Run TypeScript compiler check (tsc --noEmit)
   ```

---

## 🌍 العربية

### نظرة عامة

**Aetheria Voyages** هو تطبيق ويب متطور لوكالة سفر واستكشافات فاخرة، مبني باستخدام **Next.js 14 (App Router)** و**TypeScript**. يعتمد التصميم على طابع **الفخامة الداكنة التحريرية (Editorial Dark Luxury)** بألوان أساسية عميقة (`#07090D` و`#0D1117`)، ويقدم تجربة بصرية تفاعلية تجمع بين كرة أرضية ثلاثية الأبعاد (WebGL)، ونظام ألوان يتكيّف تلقائياً مع كل وجهة، وانتقالات سينمائية سلسة بين الصفحات، وإدارة قائمة الرحلات المحفوظة.

---

### ✨ أبرز نقاط القوة والمزايا المعمارية

- **انتقالات مكانية سينمائية (`src/lib/motion/`)**
  - نظام مخصص يجمع بين `CurtainOverlay` و`FrozenRouter` و`TransitionProvider` لتقديم انتقالات متصلة وسلسة بين الصفحات دون انقطاع بصري.
  - بوابة `SharedElementPortal` لتوسيع البطاقات إلى عرض كامل الشاشة بسلاسة.
  - تمرير ناعم (Smooth Inertial Scroll) عبر مكتبة **Lenis**.
- **خريطة كوكبية ثلاثية الأبعاد تفاعلية (`GlobeAtlas`)**
  - مبنية بمكتبة **Cobe (WebGL)** لاستكشاف الوجهات المعزولة حول العالم، مدعومة بواجهة قياس حية (`TelemetryHUD`) وشريط تقدم (`ProgressRail`).
- **نظام تصميم متكيّف مع كل وجهة (`src/lib/brand/tokens.ts`)**
  - ملف مركزي لرموز الهوية والألوان يغيّر ألوان التمييز والتوهج والتدرجات ديناميكياً ليعكس طبيعة كل وجهة (أزرق جليدي، زمردي ألبي، فيروزي كاريبي، ذهبي صحراوي، أخضر أنديزي، وقرمزي ياباني).
- **حفظ وتخصيص الرحلات (`SavedTripsProvider`)**
  - إمكانية حفظ الوجهات المفضلة عبر `BookmarkButton` وإدارتها من خلال درج جانبي تفاعلي (`SavedTripsDrawer`).
- **بنية مكونات احترافية (Atomic Design)**
  - تقسيم واضح ومنظم للمكونات إلى:
    - `atoms/`: العناصر الأساسية (`Badge`, `Button`, `CustomCursor`, `GlassPanel`)
    - `molecules/`: المكونات المركبة (`BookmarkButton`, `ProgressRail`, `TelemetryHUD`)
    - `organisms/`: الأقسام المتكاملة (`CurtainMenu`, `GlobeAtlas`, `Navbar`, `SavedTripsDrawer`, `SharedElementPortal`)
- **أمان الأنواع والتحقق من البيانات**
  - اعتماد كامل على **TypeScript** الصارم مع التحقق عبر **Zod** ومسارات ديناميكية في Next.js App Router (`/destinations/[slug]`).

---

### 🧭 الوجهات المختارة ونظام الألوان التكيّفي

| الوجهة | المعرّف (`Slug`) | الطابع اللوني | اللون الأساسي |
| :--- | :--- | :--- | :--- |
| **فيستراهورن (Vestrahorn)** | `vestrahorn` | أزرق جليدي | `#38BDF8` |
| **سانت أنتونين (Saint-Antönien)** | `saint-antonien` | زمردي ألبي | `#34D399` |
| **جزيرة هولبوكس (Isla Holbox)** | `isla-holbox` | فيروزي كاريبي | `#2DD4BF` |
| **مرزوكة (Merzouga)** | `merzouga` | ذهبي صحراوي | `#F59E0B` |
| **ماتشو بيتشو (Machu Picchu)** | `machu-picchu` | أخضر أنديزي | `#10B981` |
| **ناغانو (Nagano)** | `nagano` | قرمزي ياباني | `#F43F5E` |

---

### 🛠 التقنيات المستخدمة

- **إطار العمل:** Next.js `14.2.24` (App Router) وReact `18.3.1`
- **اللغة والتحقق:** TypeScript `5.6.3` وZod `3.23.8`
- **التنسيق:** Tailwind CSS `3.4.15` مع `clsx` و`tailwind-merge`
- **الحركة والتمرير:** Framer Motion `11.11.17` وGSAP `3.12.5` وLenis `1.1.18`
- **الرسوم ثلاثية الأبعاد والأيقونات:** Cobe `2.0.1` وLucide React `0.460.0`
- **معالجة الصور:** Sharp `0.35.5`

---

### 🚀 التشغيل المحلي

1. **تثبيت الحزم:**
   ```bash
   npm install
   ```

2. **تشغيل بيئة التطوير:**
   ```bash
   npm run dev
   ```

3. **أوامر إضافية:**
   ```bash
   npm run build       # بناء نسخة الإنتاج
   npm run start       # تشغيل خادم الإنتاج
   npm run lint        # فحص جودة الكود
   npm run type-check  # التحقق من أنواع TypeScript
   ```
