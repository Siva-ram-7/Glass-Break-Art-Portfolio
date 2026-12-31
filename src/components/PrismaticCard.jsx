import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Sparkles, ArrowUpRight, Image as ImageIcon } from 'lucide-react';
import { CATEGORY_BADGE_STYLES } from '../config';
import { resolveMediaUrl } from '../utils/postsStorage';

/**
 * Gallery card featuring:
 * - Cursor-tracking prismatic rainbow/silver glass-reflection sheen
 * - Iridescent gradient border on hover
 * - Animated play badge for Instagram Reels
 * - Graceful artwork fallback if thumbnail URL fails
 */
export default function PrismaticCard({ post, onSelect, index = 0 }) {
  const cardRef = useRef(null);
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });
  const [imgError, setImgError] = useState(false);

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setGlare({ x, y, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  const thumbSrc = resolveMediaUrl(post.thumbnail);
  const isReel = post.type === 'reel';
  const badgeClass =
    CATEGORY_BADGE_STYLES[post.category] ||
    'bg-cyan-500/15 text-cyan-200 border-cyan-400/35';

  // Masonry-like varied aspect heights
  const aspectClass =
    post.aspect === 'tall'
      ? 'aspect-[3/4]'
      : post.aspect === 'wide'
      ? 'aspect-[4/3]'
      : 'aspect-[4/4]';

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.3) }}
      className="break-inside-avoid mb-5 sm:mb-6"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => onSelect(post)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(post);
          }
        }}
        className="prismatic-card group relative rounded-2xl overflow-hidden bg-white/[0.04] backdrop-blur-xl border border-white/15 cursor-pointer transition-transform duration-300 hover:-translate-y-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
      >
        {/* Artwork Image Container */}
        <div className={`relative w-full ${aspectClass} overflow-hidden bg-[#0c0d16]`}>
          {thumbSrc && !imgError ? (
            <img
              src={thumbSrc}
              alt={post.title}
              loading="lazy"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-cyan-950/70 via-[#0d0e1a] to-amber-950/50">
              <ImageIcon className="w-10 h-10 text-cyan-300/60 mb-3" />
              <p className="font-display font-bold text-slate-200">{post.title}</p>
              <span className="mt-1 text-xs text-slate-400">Preview on Instagram</span>
            </div>
          )}

          {/* Cursor-tracking Prismatic Glass Reflection Sheen */}
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-300 mix-blend-screen"
            style={{
              opacity: glare.opacity * 0.65,
              background: `
                radial-gradient(circle 220px at ${glare.x}% ${glare.y}%,
                  rgba(255, 255, 255, 0.52) 0%,
                  rgba(103, 232, 249, 0.30) 24%,
                  rgba(167, 139, 250, 0.22) 45%,
                  rgba(251, 191, 36, 0.16) 65%,
                  transparent 80%
                )
              `,
            }}
          />

          {/* Diagonal subtle etched-glass reflection band */}
          <div
            className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background:
                'linear-gradient(125deg, transparent 20%, rgba(255,255,255,0.16) 46%, rgba(6,182,212,0.12) 52%, transparent 72%)',
            }}
          />

          {/* Top badges */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border backdrop-blur-md ${badgeClass}`}
            >
              {post.featured && <Sparkles className="w-3 h-3" />}
              {post.category}
            </span>

            {isReel && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-pink-500/80 text-white border border-white/30 backdrop-blur-md shadow-lg">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
                </span>
                REEL
              </span>
            )}
          </div>

          {/* Center Animated Play Button for Reels */}
          {isReel && (
            <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
              <div className="relative flex items-center justify-center w-14 h-14 rounded-full bg-black/45 backdrop-blur-md border border-white/40 shadow-[0_0_30px_rgba(236,72,153,0.45)] group-hover:scale-110 transition-transform duration-300">
                <Play className="w-6 h-6 text-white fill-white ml-0.5" />
              </div>
            </div>
          )}

          {/* Bottom dark gradient scrim */}
          <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#07070c] via-[#07070c]/75 to-transparent pointer-events-none" />

          {/* Bottom text content */}
          <div className="absolute inset-x-0 bottom-0 p-4 z-10 flex items-end justify-between gap-3">
            <div className="min-w-0">
              <h3 className="font-display font-bold text-base sm:text-lg text-white leading-snug line-clamp-2 group-hover:text-cyan-100 transition-colors">
                {post.title}
              </h3>
              {post.size && (
                <p className="mt-0.5 text-xs text-slate-300/80 truncate">{post.size}</p>
              )}
            </div>
            <div className="shrink-0 w-9 h-9 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-gradient-to-br group-hover:from-cyan-400 group-hover:to-amber-400 group-hover:text-[#07070c] transition-all duration-300">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
