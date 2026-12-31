import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ExternalLink,
  Instagram,
  MessageCircle,
  Sparkles,
  Play,
  Maximize2,
} from 'lucide-react';
import { ARTIST_CONFIG, CATEGORY_BADGE_STYLES, buildWhatsAppUrl } from '../config';
import { resolveMediaUrl, isSpecificInstagramPostUrl } from '../utils/postsStorage';

/**
 * Loads Instagram's official embed.js script once and processes blockquotes.
 */
function ensureInstagramEmbedScript() {
  if (typeof window === 'undefined') return;
  const existing = document.querySelector('script[src="https://www.instagram.com/embed.js"]');
  if (existing) {
    if (window.instgrm?.Embeds?.process) {
      window.instgrm.Embeds.process();
    }
    return;
  }
  const script = document.createElement('script');
  script.src = 'https://www.instagram.com/embed.js';
  script.async = true;
  script.onload = () => {
    window.instgrm?.Embeds?.process?.();
  };
  document.body.appendChild(script);
}

export default function LightboxModal({ post, onClose }) {
  const [viewMode, setViewMode] = useState('artwork'); // 'artwork' | 'embed'
  const canEmbed = post ? isSpecificInstagramPostUrl(post.instagramUrl) : false;

  useEffect(() => {
    if (!post) return;
    setViewMode(post.type === 'reel' && canEmbed ? 'embed' : 'artwork');

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [post, canEmbed, onClose]);

  useEffect(() => {
    if (post && viewMode === 'embed' && canEmbed) {
      const timer = setTimeout(() => {
        ensureInstagramEmbedScript();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [post, viewMode, canEmbed]);

  return (
    <AnimatePresence>
      {post && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-xl overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={post.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: 'spring', damping: 24, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-3xl overflow-hidden bg-[#0c0d16]/95 border border-white/20 shadow-[0_25px_100px_rgba(0,0,0,0.85)]"
          >
            {/* Prismatic top accent bar */}
            <div
              className="h-[3px] w-full"
              style={{
                background:
                  'linear-gradient(90deg, #06b6d4, #10b981, #f59e0b, #6366f1, #ec4899)',
              }}
            />

            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/60 hover:bg-white/15 border border-white/20 text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 max-h-[88vh] overflow-y-auto md:overflow-hidden">
              {/* Left: Artwork or Instagram Embed */}
              <div className="md:col-span-7 bg-[#06060b] flex flex-col items-center justify-center relative min-h-[300px] sm:min-h-[420px] md:max-h-[82vh] overflow-hidden">
                {viewMode === 'embed' && canEmbed ? (
                  <div className="instagram-embed-wrap w-full h-full overflow-y-auto p-4 flex items-center justify-center">
                    <blockquote
                      className="instagram-media"
                      data-instgrm-captioned
                      data-instgrm-permalink={post.instagramUrl}
                      data-instgrm-version="14"
                      style={{
                        background: '#0c0d16',
                        border: 0,
                        borderRadius: '14px',
                        width: '100%',
                        maxWidth: '460px',
                        margin: '0 auto',
                      }}
                    >
                      <a
                        href={post.instagramUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 text-cyan-200 text-sm"
                      >
                        <Instagram className="w-4 h-4" />
                        View this post on Instagram
                      </a>
                    </blockquote>
                  </div>
                ) : (
                  <div className="relative w-full h-full flex items-center justify-center p-2 sm:p-4">
                    <img
                      src={resolveMediaUrl(post.thumbnail)}
                      alt={post.title}
                      className="max-h-[72vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
                    />
                    {post.type === 'reel' && (
                      <a
                        href={post.instagramUrl || ARTIST_CONFIG.instagramUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="absolute bottom-5 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-600/90 hover:bg-pink-500 text-white text-xs font-bold border border-white/30 shadow-xl backdrop-blur-md transition-all"
                      >
                        <Play className="w-3.5 h-3.5 fill-white" />
                        Watch Reel on Instagram
                      </a>
                    )}
                  </div>
                )}

                {/* Toggle between Artwork & Embed when a real post URL is provided */}
                {canEmbed && (
                  <div className="absolute top-4 left-4 flex items-center gap-1 p-1 rounded-xl bg-black/65 backdrop-blur-md border border-white/15">
                    <button
                      type="button"
                      onClick={() => setViewMode('artwork')}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer transition-colors ${
                        viewMode === 'artwork'
                          ? 'bg-white/20 text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Maximize2 className="w-3 h-3" />
                      Image
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('embed')}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold cursor-pointer transition-colors ${
                        viewMode === 'embed'
                          ? 'bg-pink-500/80 text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Instagram className="w-3 h-3" />
                      IG Embed
                    </button>
                  </div>
                )}
              </div>

              {/* Right: Artwork Details & Actions */}
              <div className="md:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-6 overflow-y-auto md:max-h-[82vh] border-t md:border-t-0 md:border-l border-white/10">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 pr-8">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border ${
                        CATEGORY_BADGE_STYLES[post.category] ||
                        'bg-cyan-500/15 text-cyan-200 border-cyan-400/35'
                      }`}
                    >
                      {post.category}
                    </span>
                    {post.type === 'reel' && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-pink-500/20 text-pink-200 border border-pink-400/35">
                        Instagram Reel
                      </span>
                    )}
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                    {post.title}
                  </h2>

                  {post.size && (
                    <div className="inline-flex items-center gap-2 text-xs font-medium text-amber-200 bg-amber-500/10 border border-amber-400/25 px-3 py-1.5 rounded-xl">
                      <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                      {post.size}
                    </div>
                  )}

                  <p className="text-sm text-slate-300 leading-relaxed">
                    {post.caption}
                  </p>

                  <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/10 text-xs text-slate-300/90 space-y-1">
                    <p className="font-semibold text-white">
                      Handcrafted by {ARTIST_CONFIG.name} ({ARTIST_CONFIG.handle})
                    </p>
                    <p>{ARTIST_CONFIG.shippingLabel} Safe multi-layer bubble &amp; hard-box packing.</p>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="space-y-2.5">
                  <a
                    href={buildWhatsAppUrl(
                      `Hi ${ARTIST_CONFIG.name}! I loved "${post.title}" (${post.category}) on your portfolio. I'd like to commission something similar!`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:brightness-110 shadow-[0_10px_30px_rgba(16,185,129,0.3)] transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Order Similar on WhatsApp
                  </a>

                  <a
                    href={post.instagramUrl || ARTIST_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl text-sm font-semibold text-slate-100 bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 transition-all"
                  >
                    <Instagram className="w-4 h-4 text-pink-400" />
                    Open on Instagram
                    <ExternalLink className="w-3.5 h-3.5 opacity-75" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
