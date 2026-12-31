export const ARTIST_CONFIG = {
  name: 'Pon Hari',
  monogram: 'PH',
  handle: '@ponhari_arts',
  instagramHandle: 'ponhari_arts',
  instagramUrl: 'https://www.instagram.com/ponhari_arts/',
  threadsUrl: 'https://www.threads.net/@ponhari_arts',
  profileImage: `${import.meta.env.BASE_URL}images/profile.jpg`,
  tagline: 'Just be kind',
  subtitle: 'Hand-Stippled Glass Breaking Art & Vibrant Canvas Works',
  shippingLabel: 'Worldwide shipping available ✨',
  whatsappNumber: '916381999121',
  whatsappDisplay: '+91 63819 99121',
  location: 'Tamil Nadu, India',
  adminPin: '1999',
  storageKey: 'ponhari_arts_posts_v1',
  stats: [
    { label: 'Artworks', value: '49+', accent: 'from-cyan-400 to-emerald-400' },
    { label: 'Followers', value: '715+', accent: 'from-amber-400 to-orange-400' },
    { label: 'Shipping', value: 'Worldwide', accent: 'from-indigo-400 to-cyan-300' },
  ],
};

export const CATEGORIES = [
  { id: 'All', label: 'All Works' },
  { id: 'Portraits', label: 'Portraits' },
  { id: 'Devotional', label: 'Devotional' },
  { id: 'Vehicles', label: 'Vehicles' },
  { id: 'Custom', label: 'Custom' },
  { id: 'Reels', label: 'Reels' },
];

export const FORM_CATEGORIES = [
  'Portrait',
  'Devotional',
  'Vehicle/Machine',
  'Couple',
  'Custom',
];

export const FORM_SIZES = [
  'A4 (8.3 × 11.7 in)',
  'A3 (11.7 × 16.5 in)',
  'A2 (16.5 × 23.4 in)',
  'Custom Dimensions',
];

/**
 * Ambient color-mesh aura presets per gallery category filter.
 */
export const CATEGORY_AURAS = {
  All: {
    blob1: 'rgba(6, 182, 212, 0.24)',    // Peacock Cyan
    blob2: 'rgba(16, 185, 129, 0.18)',   // Emerald Green
    blob3: 'rgba(245, 158, 11, 0.17)',   // Saffron Gold
    blob4: 'rgba(99, 102, 241, 0.22)',   // Royal Indigo
    label: 'Prismatic Studio',
    ringClass: 'from-cyan-400 via-emerald-400 to-amber-400',
  },
  Portraits: {
    blob1: 'rgba(6, 182, 212, 0.30)',    // Cyan
    blob2: 'rgba(226, 232, 240, 0.18)',  // Silver
    blob3: 'rgba(99, 102, 241, 0.22)',   // Indigo
    blob4: 'rgba(56, 189, 248, 0.18)',   // Ice Blue
    label: 'Silver Fracture Aura',
    ringClass: 'from-cyan-300 via-slate-200 to-indigo-400',
  },
  Devotional: {
    blob1: 'rgba(245, 158, 11, 0.28)',   // Saffron Gold
    blob2: 'rgba(16, 185, 129, 0.25)',   // Emerald Peacock
    blob3: 'rgba(6, 182, 212, 0.20)',    // Peacock Cyan
    blob4: 'rgba(234, 88, 12, 0.16)',    // Warm Amber
    label: 'Peacock & Gold Aura',
    ringClass: 'from-amber-400 via-emerald-400 to-cyan-400',
  },
  Vehicles: {
    blob1: 'rgba(59, 130, 246, 0.30)',   // Electric Blue
    blob2: 'rgba(239, 68, 68, 0.22)',    // Crimson Tail-light
    blob3: 'rgba(6, 182, 212, 0.20)',    // Cyan Chrome
    blob4: 'rgba(99, 102, 241, 0.20)',   // Royal Indigo
    label: 'Electric Chrome Aura',
    ringClass: 'from-blue-400 via-cyan-300 to-rose-500',
  },
  Custom: {
    blob1: 'rgba(168, 85, 247, 0.26)',   // Violet
    blob2: 'rgba(245, 158, 11, 0.22)',   // Gold
    blob3: 'rgba(6, 182, 212, 0.20)',    // Cyan
    blob4: 'rgba(236, 72, 153, 0.18)',   // Magenta
    label: 'Iridescent Custom Aura',
    ringClass: 'from-purple-400 via-pink-400 to-amber-300',
  },
  Reels: {
    blob1: 'rgba(236, 72, 153, 0.26)',   // Reel Pink
    blob2: 'rgba(245, 158, 11, 0.24)',   // Amber
    blob3: 'rgba(99, 102, 241, 0.26)',   // Indigo
    blob4: 'rgba(6, 182, 212, 0.20)',    // Cyan
    label: 'Reel Spotlight Aura',
    ringClass: 'from-pink-400 via-amber-400 to-indigo-400',
  },
};

export const CATEGORY_BADGE_STYLES = {
  Portraits: 'bg-cyan-500/15 text-cyan-200 border-cyan-400/35',
  Devotional: 'bg-amber-500/15 text-amber-200 border-amber-400/35',
  Vehicles: 'bg-rose-500/15 text-rose-200 border-rose-400/35',
  Custom: 'bg-purple-500/15 text-purple-200 border-purple-400/35',
  Reels: 'bg-pink-500/15 text-pink-200 border-pink-400/35',
};

export function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${ARTIST_CONFIG.whatsappNumber}?text=${encoded}`;
}
