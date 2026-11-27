import { z } from 'zod';

export const ExperienceCategorySchema = z.enum([
  'arctic-expedition',
  'high-altitude',
  'desert-solitude',
  'marine-reserve',
  'ancient-heritage',
  'zen-immersion',
]);

export const ExperienceSchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  category: ExperienceCategorySchema,
  tagline: z.string(),
  heroImage: z.string(),
  elevationProfile: z.string(),
  physicalDemands: z.string(),
  climateFocus: z.string(),
  featuredDestinations: z.array(z.string()), // slugs
  pillars: z.array(z.object({
    title: z.string(),
    description: z.string(),
  })),
});

export type Experience = z.infer<typeof ExperienceSchema>;

export const EXPERIENCES_DATA: Experience[] = [
  {
    id: 'exp-01',
    slug: 'polar-horizons',
    title: 'Polar Horizons & Glacial Solitude',
    category: 'arctic-expedition',
    tagline: 'Witness the dance of polar auroras across volcanic sands and floating ice sheets.',
    heroImage: 'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&w=2000&q=80',
    elevationProfile: '0 m – 650 m (Coastal Basalt & Low Cols)',
    physicalDemands: 'Moderate endurance in sub-zero wind chills',
    climateFocus: 'Sub-polar oceanic, extreme weather variation',
    featuredDestinations: ['vestrahorn'],
    pillars: [
      { title: 'Nocturnal Celestial Tracking', description: 'Remote basecamps calibrated for Bortle Class 1 night skies free of human glow.' },
      { title: 'Subterranean Glacial Caves', description: 'Professional ice navigation through crystal chambers carved by seasonal meltwater.' },
      { title: 'Private Helicopter Logistics', description: 'Point-to-point air access directly to remote coastal peninsulas.' },
    ],
  },
  {
    id: 'exp-02',
    slug: 'alpine-traverses',
    title: 'High Alpine Ridges & Untracked Powder',
    category: 'high-altitude',
    tagline: 'Ski mountaineering and ridge traverses across Switzerland’s most tranquil limestone towers.',
    heroImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2000&q=80',
    elevationProfile: '1,500 m – 2,800 m (High Rätikon Cols)',
    physicalDemands: 'Demanding skinning and technical descent skills',
    climateFocus: 'Alpine continental, dry deep powder',
    featuredDestinations: ['saint-antonien'],
    pillars: [
      { title: 'Pure Backcountry Access', description: 'Zero mechanical ski lifts, only untracked summits and pristine descents.' },
      { title: 'Historic Walser Heritage', description: 'Accommodations preserved across centuries with handcrafted pine and roaring fires.' },
      { title: 'Alpine Safety Protocol', description: 'Highest-grade IFMGA guide accompaniment with digital beacon systems.' },
    ],
  },
  {
    id: 'exp-03',
    slug: 'bioluminescent-archipelagos',
    title: 'Bioluminescent Waters & Marine Solitude',
    category: 'marine-reserve',
    tagline: 'Paddle through glowing nocturnal bays and drift over endless turquoise shallows.',
    heroImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=80',
    elevationProfile: 'Sea Level (0 m – 5 m)',
    physicalDemands: 'Gentle wading, sea kayaking, and snorkeling',
    climateFocus: 'Tropical maritime, warm trade winds',
    featuredDestinations: ['isla-holbox'],
    pillars: [
      { title: 'Yum Balam Reserve Privilege', description: 'Direct access to protected nursery grounds and sandbar migrations.' },
      { title: 'Zero-Emission Marine Transit', description: 'Solar-powered catamarans that leave marine ecosystems undisturbed.' },
      { title: 'Nocturnal Bioluminescence', description: 'Kayaking during moonless periods to experience electric marine illumination.' },
    ],
  },
  {
    id: 'exp-04',
    slug: 'saharan-vastness',
    title: 'Saharan Ergs & Astronomical Nights',
    category: 'desert-solitude',
    tagline: 'Drift across golden sands on camel caravans beneath unblemished constellations.',
    heroImage: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=2000&q=80',
    elevationProfile: '700 m – 850 m (Erg Chebbi Dunes)',
    physicalDemands: 'Moderate desert trekking and camel riding',
    climateFocus: 'Arid desert, high diurnal temperature swing',
    featuredDestinations: ['merzouga'],
    pillars: [
      { title: 'Nomadic Royal Encampments', description: 'Handcrafted camel-hair pavilions with private en-suite luxury.' },
      { title: 'Acoustic Dune Phenomena', description: 'Experiencing the mysterious deep hum of singing sands.' },
      { title: 'Deep Space Observation', description: 'High-powered computerized optics exploring planetary nebulas.' },
    ],
  },
  {
    id: 'exp-05',
    slug: 'andean-cloud-sanctuaries',
    title: 'Andean Cloud Terraces & Lost Citadels',
    category: 'ancient-heritage',
    tagline: 'Walk sacred stone causeways suspended above subtropical mist in the High Andes.',
    heroImage: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=2000&q=80',
    elevationProfile: '2,430 m – 3,400 m (High Andean Cloud Forest)',
    physicalDemands: 'Demanding stair climbs at high altitude',
    climateFocus: 'Subtropical highland, humid mist & cool nights',
    featuredDestinations: ['machu-picchu'],
    pillars: [
      { title: 'Dawn Sanctuary Solitude', description: 'Entry before public arrival to experience the ruins in contemplative silence.' },
      { title: 'Quechua Living Wisdom', description: 'Direct engagement with local master weavers and traditional herbal healers.' },
      { title: 'Luxury Hiram Bingham Rail', description: 'Unrivaled rail luxury through the dramatic Urubamba river canyon.' },
    ],
  },
  {
    id: 'exp-06',
    slug: 'cedar-zen-sanctuaries',
    title: 'Snow-Clad Cedars & Ancient Thermal Springs',
    category: 'zen-immersion',
    tagline: 'Submerge in sulfuric mountain onsens and stroll silent 400-year-old cryptomeria avenues.',
    heroImage: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=2000&q=80',
    elevationProfile: '850 m – 1,400 m (Chūbu Mountain Valleys)',
    physicalDemands: 'Moderate snow walking and meditative stillness',
    climateFocus: 'Cold temperate alpine, heavy snowfall',
    featuredDestinations: ['nagano'],
    pillars: [
      { title: 'Centuries-Old Ryokan Hospitality', description: 'Traditional cedar craftsmanship, tatami stillness, and kaiseki excellence.' },
      { title: 'Natural Geothermal Healing', description: 'Wild mineral hot springs nestled in volcanic river ravines.' },
      { title: 'Zenkō-ji Temple Dawn Rituals', description: 'Private morning Zazen and ceremonial chanting with head monks.' },
    ],
  },
];
