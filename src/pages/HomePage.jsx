import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowDown,
  MessageCircle,
  Sparkles,
  Globe2,
  Palette,
  Hammer,
  Instagram,
  ShieldCheck,
  Wand2,
} from 'lucide-react';
import {
  ARTIST_CONFIG,
  CATEGORIES,
  CATEGORY_AURAS,
  buildWhatsAppUrl,
} from '../config';
import { loadPosts, resolveMediaUrl, hasCustomLocalPosts } from '../utils/postsStorage';
import ArtistAvatar from '../components/ArtistAvatar';
import PrismaticCard from '../components/PrismaticCard';
import LightboxModal from '../components/LightboxModal';

function ShatteredGlassSvg() {
  return (
    <svg
      viewBox="0 0 1440 820"
      className="absolute inset-0 w-full h-full object-cover pointer-events-none animate-fracture"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="crackCyanGold" x1="0" y1="0" x2="1440" y2="820" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.65" />
          <stop offset="35%" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="68%" stopColor="#f59e0b" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#6366f1" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id="crackEmerald" x1="1440" y1="0" x2="0" y2="820" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10b981" stopOpacity="0.5" />
          <stop offset="50%" stopColor="#e2e8f0" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#ec4899" stopOpacity="0.4" />
        </linearGradient>
      </defs>

      {/* Primary radial impact fractures */}
      <g stroke="url(#crackCyanGold)" strokeWidth="0.9">
        <path d="M720 340 L480 210 L210 110 L0 35" />
        <path d="M720 340 L990 190 L1240 90 L1440 15" />
        <path d="M720 340 L1080 390 L1320 465 L1440 520" />
        <path d="M720 340 L890 590 L1060 760 L1180 820" />
        <path d="M720 340 L510 560 L300 720 L140 820" />
        <path d="M720 340 L370 365 L120 420 L0 480" />
        <path d="M720 340 L670 120 L620 0" />
        <path d="M720 340 L810 105 L895 0" />
      </g>

      {/* Secondary geometric cross-fractures */}
      <g stroke="url(#crackEmerald)" strokeWidth="0.65">
        <path d="M480 210 L370 365 L510 560 L890 590 L1080 390 L990 190 L670 120 Z" />
        <path d="M210 110 L120 420 L300 720" />
        <path d="M1240 90 L1320 465 L1060 760" />
        <path d="M480 210 L620 0" />
        <path d="M990 190 L895 0" />
      </g>

      {/* Tiny sparkling glass stipple points at intersections */}
      <g fill="#ffffff" fillOpacity="0.65">
        <circle cx="480" cy="210" r="2" />
        <circle cx="990" cy="190" r="2" />
        <circle cx="1080" cy="390" r="1.8" />
        <circle cx="890" cy="590" r="2" />
        <circle cx="510" cy="560" r="1.8" />
        <circle cx="370" cy="365" r="2" />
        <circle cx="670" cy="120" r="1.5" />
        <circle cx="210" cy="110" r="1.5" />
        <circle cx="1240" cy="90" r="1.5" />
      </g>
    </svg>
  );
}

export default function HomePage({ activeCategory, onCategoryChange }) {
  const [posts, setPosts] = useState(() => loadPosts());
  const [selectedPost, setSelectedPost] = useState(null);
  const [isLocalPreview, setIsLocalPreview] = useState(() => hasCustomLocalPosts());

  useEffect(() => {
    const syncPosts = () => {
      setPosts(loadPosts());
      setIsLocalPreview(hasCustomLocalPosts());
    };
    window.addEventListener('ponhari:posts-updated', syncPosts);
    window.addEventListener('storage', syncPosts);
    return () => {
      window.removeEventListener('ponhari:posts-updated', syncPosts);
      window.removeEventListener('storage', syncPosts);
    };
  }, []);

  const filteredPosts = useMemo(() => {
    if (activeCategory === 'All') return posts;
    if (activeCategory === 'Reels') return posts.filter((p) => p.type === 'reel');
    return posts.filter((p) => p.category === activeCategory);
  }, [posts, activeCategory]);

  // Grab up to 3 featured thumbnails to float around the hero portrait
  const floatingThumbs = useMemo(() => {
    const featured = posts.filter((p) => p.thumbnail).slice(0, 3);
    return featured;
  }, [posts]);

  const currentAura = CATEGORY_AURAS[activeCategory] || CATEGORY_AURAS.All;

  const scrollToGallery = () => {
    document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative z-10">
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative min-h-[96vh] flex items-center pt-28 pb-16 sm:pt-32 sm:pb-20 overflow-hidden">
        <ShatteredGlassSvg />

        <div className="relative mx-auto max-w-6xl w-full px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-7 text-center lg:text-left order-2 lg:order-1 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.06] border border-white/15 backdrop-blur-xl text-xs font-semibold text-cyan-200 shadow-lg"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>{ARTIST_CONFIG.handle}</span>
                <span className="text-white/30">•</span>
                <span className="text-amber-200">&ldquo;{ARTIST_CONFIG.tagline}&rdquo;</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08 }}
                className="font-display font-extrabold text-4xl sm:text-6xl xl:text-[4.35rem] leading-[1.04] tracking-tight text-white"
              >
                Art Carved in{' '}
                <span className="text-prism block sm:inline">Glass &amp; Color</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.16 }}
                className="text-base sm:text-lg text-slate-300/95 max-w-xl mx-auto lg:mx-0 leading-relaxed"
              >
                Custom <strong className="text-white font-semibold">hand-stippled glass breaking portraits</strong>,
                devotional canvas works, and automotive etchings by{' '}
                <strong className="text-cyan-200 font-semibold">{ARTIST_CONFIG.name}</strong> — crafted
                dot by dot to catch light from every angle.{' '}
                <span className="text-amber-200 font-medium">{ARTIST_CONFIG.shippingLabel}</span>
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24 }}
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-1"
              >
                <button
                  type="button"
                  onClick={scrollToGallery}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl text-sm font-bold text-[#07070c] bg-gradient-to-r from-cyan-300 via-emerald-300 to-amber-300 hover:brightness-110 shadow-[0_0_35px_rgba(6,182,212,0.35)] transition-all cursor-pointer"
                >
                  Explore Gallery
                  <ArrowDown className="w-4 h-4" />
                </button>

                <a
                  href={buildWhatsAppUrl(
                    `Hi ${ARTIST_CONFIG.name}! I'd like to commission a custom glass-breaking artwork.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl text-sm font-bold text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/20 backdrop-blur-xl transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-300" />
                  Commission on WhatsApp
                </a>
              </motion.div>

              {/* Stat Badges */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.34 }}
                className="pt-4 grid grid-cols-3 gap-3 max-w-md mx-auto lg:mx-0"
              >
                {ARTIST_CONFIG.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="glass-panel rounded-2xl p-3 sm:p-3.5 text-center"
                  >
                    <div
                      className={`font-display font-extrabold text-lg sm:text-xl bg-gradient-to-r ${stat.accent} bg-clip-text text-transparent`}
                    >
                      {stat.value}
                    </div>
                    <div className="text-[11px] font-medium text-slate-300/80 mt-0.5">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right Portrait + Floating Parallax Artwork Thumbnails */}
            <div className="lg:col-span-5 order-1 lg:order-2 flex items-center justify-center relative py-6">
              <div className="relative w-72 h-72 sm:w-96 sm:h-96 flex items-center justify-center">
                {/* Floating thumbnail 1 (top-left) */}
                {floatingThumbs[0] && (
                  <motion.button
                    type="button"
                    onClick={() => setSelectedPost(floatingThumbs[0])}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1, y: [0, -10, 0] }}
                    transition={{
                      opacity: { duration: 0.6, delay: 0.3 },
                      scale: { duration: 0.6, delay: 0.3 },
                      y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
                    }}
                    className="hidden sm:block absolute -top-2 -left-4 w-24 h-28 rounded-2xl overflow-hidden border border-white/25 shadow-[0_14px_35px_rgba(0,0,0,0.65)] -rotate-6 hover:rotate-0 hover:scale-105 transition-transform cursor-pointer z-20"
                    title={floatingThumbs[0].title}
                  >
                    <img
                      src={resolveMediaUrl(floatingThumbs[0].thumbnail)}
                      alt={floatingThumbs[0].title}
                      className="w-full h-full object-cover"
                    />
                  </motion.button>
                )}

                {/* Floating thumbnail 2 (bottom-left) */}
                {floatingThumbs[1] && (
                  <motion.button
                    type="button"
                    onClick={() => setSelectedPost(floatingThumbs[1])}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1, y: [0, 9, 0] }}
                    transition={{
                      opacity: { duration: 0.6, delay: 0.42 },
                      scale: { duration: 0.6, delay: 0.42 },
                      y: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
                    }}
                    className="hidden sm:block absolute bottom-2 -left-8 w-20 h-24 rounded-2xl overflow-hidden border border-cyan-300/35 shadow-[0_14px_35px_rgba(6,182,212,0.28)] rotate-6 hover:rotate-0 hover:scale-105 transition-transform cursor-pointer z-20"
                    title={floatingThumbs[1].title}
                  >
                    <img
                      src={resolveMediaUrl(floatingThumbs[1].thumbnail)}
                      alt={floatingThumbs[1].title}
                      className="w-full h-full object-cover"
                    />
                  </motion.button>
                )}

                {/* Floating thumbnail 3 (top-right) */}
                {floatingThumbs[2] && (
                  <motion.button
                    type="button"
                    onClick={() => setSelectedPost(floatingThumbs[2])}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
                    transition={{
                      opacity: { duration: 0.6, delay: 0.52 },
                      scale: { duration: 0.6, delay: 0.52 },
                      y: { duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 1 },
                    }}
                    className="hidden sm:block absolute top-8 -right-6 w-24 h-28 rounded-2xl overflow-hidden border border-amber-300/35 shadow-[0_14px_35px_rgba(245,158,11,0.28)] rotate-6 hover:rotate-0 hover:scale-105 transition-transform cursor-pointer z-20"
                    title={floatingThumbs[2].title}
                  >
                    <img
                      src={resolveMediaUrl(floatingThumbs[2].thumbnail)}
                      alt={floatingThumbs[2].title}
                      className="w-full h-full object-cover"
                    />
                  </motion.button>
                )}

                {/* Subtle outer dashed prism orbit ring */}
                <div
                  className="absolute inset-4 rounded-full border border-dashed border-white/15 animate-spin-slow"
                  style={{ animationDuration: '32s' }}
                  aria-hidden="true"
                />

                {/* Central glowing artist portrait */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.88 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ArtistAvatar size="xl" showBadge />
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== FILTERABLE GALLERY SECTION ==================== */}
      <section id="gallery" className="py-16 sm:py-24 scroll-mt-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Section header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">
                <Sparkles className="w-3.5 h-3.5" />
                Curated Collection
              </div>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight">
                Featured <span className="text-prism">Artworks</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-300/90 max-w-xl">
                Hover over any piece to catch the prismatic glass glare. Click to inspect
                full details or open the live Instagram Post &amp; Reel.
              </p>
            </div>

            {/* Active Dynamic Category Aura Indicator */}
            <div className="flex items-center gap-2.5 self-start md:self-auto px-3.5 py-2 rounded-2xl glass-panel">
              <span
                className={`w-3 h-3 rounded-full bg-gradient-to-r ${currentAura.ringClass} shadow-lg`}
              />
              <span className="text-xs font-semibold text-slate-200">
                {currentAura.label}
              </span>
              {isLocalPreview && (
                <span className="ml-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-200 border border-amber-400/35">
                  Preview Draft
                </span>
              )}
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-8 no-scrollbar">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              const count =
                cat.id === 'All'
                  ? posts.length
                  : cat.id === 'Reels'
                  ? posts.filter((p) => p.type === 'reel').length
                  : posts.filter((p) => p.category === cat.id).length;

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onCategoryChange(cat.id)}
                  className={`relative shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-semibold transition-colors cursor-pointer ${
                    active ? 'text-[#07070c]' : 'text-slate-300 hover:text-white bg-white/[0.04] border border-white/10 hover:border-white/25'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="activeFilterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${CATEGORY_AURAS[cat.id]?.ringClass || 'from-cyan-300 to-amber-300'} shadow-[0_0_24px_rgba(6,182,212,0.3)]`}
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                  <span
                    className={`relative z-10 text-[11px] font-bold px-1.5 py-0.5 rounded-full ${
                      active ? 'bg-black/20 text-[#07070c]' : 'bg-white/10 text-slate-300'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Responsive Masonry Gallery */}
          {filteredPosts.length > 0 ? (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 sm:gap-6">
              <AnimatePresence mode="popLayout">
                {filteredPosts.map((post, idx) => (
                  <PrismaticCard
                    key={post.id}
                    post={post}
                    index={idx}
                    onSelect={setSelectedPost}
                  />
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="glass-panel rounded-3xl p-12 text-center">
              <Wand2 className="w-10 h-10 text-cyan-300/70 mx-auto mb-3" />
              <h3 className="font-display text-xl font-bold text-white">
                No artworks in this category yet
              </h3>
              <p className="text-sm text-slate-400 mt-1 mb-5">
                Explore other categories or commission a custom piece directly with Pon Hari.
              </p>
              <button
                type="button"
                onClick={() => onCategoryChange('All')}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-white/10 hover:bg-white/20 text-white border border-white/15 cursor-pointer"
              >
                Show All Works
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ==================== ABOUT / CRAFT SECTION ==================== */}
      <section id="about" className="py-16 sm:py-24 scroll-mt-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="relative rounded-3xl overflow-hidden glass-panel p-7 sm:p-10 lg:p-14">
            {/* Subtle corner color washes */}
            <div
              className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full blur-[90px] bg-amber-500/20"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full blur-[90px] bg-cyan-500/20"
              aria-hidden="true"
            />

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-4 flex flex-col items-center text-center space-y-4">
                <ArtistAvatar size="lg" />
                <div>
                  <h3 className="font-display font-extrabold text-2xl text-white">
                    {ARTIST_CONFIG.name}
                  </h3>
                  <p className="text-sm text-cyan-300 font-medium">{ARTIST_CONFIG.handle}</p>
                  <p className="mt-1 font-serif-accent italic text-amber-200 text-base">
                    &ldquo;{ARTIST_CONFIG.tagline}&rdquo;
                  </p>
                </div>
              </div>

              <div className="lg:col-span-8 space-y-6">
                <div className="space-y-3">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-300">
                    Behind the Craft
                  </span>
                  <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white leading-tight">
                    Turning Shattered Glass Into{' '}
                    <span className="text-prism">Timeless Emotion</span>
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300/95 leading-relaxed">
                    Every portrait begins as a blank sheet of dark safety glass. Using a
                    precision hand-stippling tool, thousands of controlled micro-fractures are
                    carved carefully to reveal facial expressions, divine aura, or automotive
                    reflections in pure luminous white. Alongside etched glass, I also create
                    vibrant devotional paintings full of peacock blues, emeralds, and gold.
                  </p>
                </div>

                {/* Craft pillars */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-2">
                    <Hammer className="w-5 h-5 text-cyan-300" />
                    <h4 className="font-display font-bold text-sm text-white">
                      100% Hand-Stippled
                    </h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Zero lasers or prints—every single sparkle is hand-tapped with patience.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-2">
                    <Palette className="w-5 h-5 text-amber-300" />
                    <h4 className="font-display font-bold text-sm text-white">
                      Vibrant Canvas Works
                    </h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Rich devotional &amp; custom paintings designed to light up your wall.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-2">
                    <ShieldCheck className="w-5 h-5 text-emerald-300" />
                    <h4 className="font-display font-bold text-sm text-white">
                      Safe Global Shipping
                    </h4>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Multi-layer shatter-safe packing delivered worldwide with tracking.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-sm font-bold text-[#07070c] bg-gradient-to-r from-amber-300 via-emerald-300 to-cyan-300 hover:brightness-110 transition-all"
                  >
                    <Globe2 className="w-4 h-4" />
                    Request a Custom Commission
                  </Link>
                  <a
                    href={ARTIST_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-semibold text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 transition-all"
                  >
                    <Instagram className="w-4 h-4 text-pink-400" />
                    Follow {ARTIST_CONFIG.handle}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <LightboxModal post={selectedPost} onClose={() => setSelectedPost(null)} />
    </div>
  );
}
