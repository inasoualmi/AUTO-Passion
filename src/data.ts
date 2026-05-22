import { GalleryItem, ProjectItem, CampaignMood } from './types';

// Image paths from generator
export const HERO_IMAGE = '/src/assets/images/hero_bg_1779443540110.png';
export const INAS_PORTRAIT = '/src/assets/images/inas_portrait_1779443562337.png';
export const CAR_DETAIL = '/src/assets/images/car_detail_1779443586181.png';
export const NIGHT_DRIVE = '/src/assets/images/night_drive_1779443607456.png';
export const CAMPAIGN_EDITORIAL = '/src/assets/images/campaign_editorial_1779443624352.png';

// Premium high-contrast stock image URLs to complete grids
export const STOCK_IMAGES = {
  porscheSteering: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=800',
  carbonTexture: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=800',
  porscheProfile: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800',
  headlightMist: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&q=80&w=800',
  trackTexture: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&q=80&w=800',
};

export const EDITORIAL_COPY = {
  brandName: 'INAS OUALMI',
  brandSubtitle: 'CREATIVE DIRECTION & MOTORSPORT AESTHETICS',
  hero: {
    title: 'Performance. Identity. Motion.',
    description: 'An editorial exploration of speed, raw engineering, and pristine luxury identity. Elevating German craftsmanship and motorsport heritage into sculpted visual narratives.',
    scrollText: 'SCROLL TO EXPLORE',
  },
  about: {
    title: 'THE DESIGN ARCHITECT OF SPEED',
    intro: 'Inas Oualmi is a creative director and visual storyteller working at the intersection of haute couture, motorsport culture, and high-performance branding.',
    bio1: 'Driven by the hyper-precise geometry of racing machinery and the quiet sophistication of German engineering, she crafts premium campaign identities that transcend digital screens. Her design philosophy revolves around heavy typographic control, extreme negative spaces, and capturing the physical emotion of motion blur.',
    bio2: 'Drawing inspiration from classic Porsche print advertisements, modern fashion houses, and late-night endurance races at Le Mans, her work establishes a disciplined dialogue between velocity and timeless luxury. This is racing as art, sculpted for the high-end avant-garde.',
    values: [
      { num: '01', title: 'PRECISION', desc: 'Every millisecond. Every point of kerning. A ruthless devotion to mechanical detail.' },
      { num: '02', title: 'MONOCHROME', desc: 'Restraint in palette to expose pure shape, light, shadow, and kinetic energy.' },
      { num: '03', title: 'SPEED', desc: 'Expressing motion not through noise, but through silent, elegant visual fluidities.' },
    ],
  },
};

export const GALLERY_ARCHIVE: GalleryItem[] = [
  {
    id: 'g-01',
    src: CAR_DETAIL,
    title: 'ROTATIVE FORCE',
    category: 'Engineering Detail',
    shutterSpeed: '1/320s',
    aperture: 'f/2.8',
    focalLength: '85mm',
    location: 'Monza Circuit',
    aspect: 'aspect-square',
  },
  {
    id: 'g-02',
    src: STOCK_IMAGES.porscheSteering,
    title: 'TACTILE INTERACTION',
    category: 'Interior Ergonomics',
    shutterSpeed: '1/125s',
    aperture: 'f/1.4',
    focalLength: '50mm',
    location: 'Stuttgart Studio',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'g-03',
    src: NIGHT_DRIVE,
    title: 'ENDURANCE FLUIDITY',
    category: 'Action Blur',
    shutterSpeed: '1/15s',
    aperture: 'f/4.0',
    focalLength: '35mm',
    location: 'Endurance Track',
    aspect: 'aspect-video',
  },
  {
    id: 'g-04',
    src: STOCK_IMAGES.carbonTexture,
    title: 'MATERIAL MATRIX',
    category: 'Composite Structure',
    shutterSpeed: '1/250s',
    aperture: 'f/5.6',
    focalLength: '90mm Macro',
    location: 'Wind Tunnel',
    aspect: 'aspect-square',
  },
  {
    id: 'g-05',
    src: STOCK_IMAGES.porscheProfile,
    title: 'SILHOUETTE NOIR',
    category: 'Automotive Form',
    shutterSpeed: '1/500s',
    aperture: 'f/2.0',
    focalLength: '135mm',
    location: 'Black Forest Route',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'g-06',
    src: STOCK_IMAGES.headlightMist,
    title: 'LUMINOUS SPECTRE',
    category: 'Atmospheric Physics',
    shutterSpeed: '1/80s',
    aperture: 'f/1.8',
    focalLength: '50mm',
    location: 'Spa-Francorchamps',
    aspect: 'aspect-video',
  },
];

export const CAMPAIGN_MOODBOARD: CampaignMood[] = [
  {
    id: 'm-01',
    title: 'KINETIC SILENCE',
    category: 'Visual Theory',
    src: CAMPAIGN_EDITORIAL,
    quote: 'True speed is elegant. It is a mathematical curve cutting through stagnant space.',
    tags: ['Porsche Heritage', 'Swiss Typography', 'Pure Negative Space'],
  },
  {
    id: 'm-02',
    title: 'NOCTURNAL TELEMETRY',
    category: 'Aesthetic Blueprint',
    src: STOCK_IMAGES.trackTexture,
    quote: 'Under neon mist, the apex line becomes a glowing canvas of absolute commitment.',
    tags: ['Monochrome Racing', 'Le Mans Night', 'Subtle Carmine Red Accents'],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'p-01',
    title: 'THE CHRONO 911 IDENTITY',
    subtitle: 'Porsche Culture Editorial Strategy',
    year: '2025',
    category: 'Brand Architecture / Print Campaign',
    src: STOCK_IMAGES.porscheProfile,
    description: 'A comprehensive visual redesign of heritage literature celebrating pure mechanical layouts. Fusing 1970s print styling with digital high-fashion typography grids.',
    details: [
      'Editorial Layout Design & Spatial Alignment',
      'Curated Typography Selection (Heavy Sans paired with Fine-line Italics)',
      'Aero-dynamic Matte-black Finish Covers',
      'Monochrome Photographic Storytelling',
    ],
  },
  {
    id: 'p-02',
    title: 'VELOCITY & SILK',
    subtitle: 'Motorsport x Luxury Apparel Campaign',
    year: '2026',
    category: 'Creative Direction & Photography',
    src: CAR_DETAIL,
    description: 'An avant-garde exploration blending the raw carbon fiber of Formula 1 monocoques with structured technical couture fabrics.',
    details: [
      'Visual Moodboard & Materials Research',
      'Cinematic Campaign Video Direction',
      'Contrast-heavy Studio Lighting Setup',
      'Digital Design Direction & Interactive Editorial Site Development',
    ],
  },
  {
    id: 'p-03',
    title: 'APEX ARCHIVE V.1',
    subtitle: 'Endurance Racing Cinematic Monograph',
    year: '2026',
    category: 'Self-Published Book & Print Design',
    src: NIGHT_DRIVE,
    description: 'An ultra-limited, high-density collection of dark night-racing imagery printed on heavy textured Fedrigoni paper, featuring custom technical transcripts.',
    details: [
      'Over 200 pages of curatorial night race imagery',
      'Custom typographic numbering referencing dashboard metrics',
      'Exquisite dark-silver foil-stamped minimalist hardback cover',
      'Exhibited in Munich and Paris Design Galleries',
    ],
  },
];
