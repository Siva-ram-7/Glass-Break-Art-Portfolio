import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { ARTIST_CONFIG } from '../config';

/**
 * Circular artist portrait wrapped in a rotating iridescent conic-gradient ring.
 * Gracefully falls back to an artistic gradient monogram ring if profile.jpg is missing.
 */
export default function ArtistAvatar({
  size = 'lg',
  showBadge = false,
  className = '',
}) {
  const [imgFailed, setImgFailed] = useState(false);

  const sizeMap = {
    sm: { outer: 'w-11 h-11 p-[2px]', text: 'text-sm' },
    md: { outer: 'w-24 h-24 p-[3px]', text: 'text-2xl' },
    lg: { outer: 'w-48 h-48 sm:w-56 sm:h-56 p-[4px]', text: 'text-5xl' },
    xl: { outer: 'w-56 h-56 sm:w-64 sm:h-64 p-[5px]', text: 'text-6xl' },
  };

  const dims = sizeMap[size] || sizeMap.lg;

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      {/* Soft diffused rainbow halo behind the ring */}
      <div
        className="absolute -inset-3 rounded-full opacity-55 blur-2xl animate-spin-slow"
        style={{
          background:
            'conic-gradient(from 0deg, #06b6d4, #10b981, #f59e0b, #6366f1, #ec4899, #06b6d4)',
        }}
        aria-hidden="true"
      />

      {/* Rotating iridescent border ring */}
      <div className={`relative rounded-full overflow-hidden ${dims.outer} shadow-2xl`}>
        <div
          className="absolute inset-[-50%] animate-spin-slow"
          style={{
            background:
              'conic-gradient(from 0deg, #06b6d4, #10b981, #f59e0b, #ffffff, #6366f1, #ec4899, #06b6d4)',
          }}
          aria-hidden="true"
        />

        {/* Inner dark glass cutout */}
        <div className="relative w-full h-full rounded-full overflow-hidden bg-[#0a0b12] border-2 border-[#07070c]/90">
          {!imgFailed ? (
            <img
              src={ARTIST_CONFIG.profileImage}
              alt={`${ARTIST_CONFIG.name} (${ARTIST_CONFIG.handle})`}
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center relative bg-gradient-to-br from-cyan-950 via-[#0c0e1a] to-amber-950/70">
              {/* Subtle cracked-glass SVG lines inside fallback avatar */}
              <svg
                viewBox="0 0 200 200"
                className="absolute inset-0 w-full h-full opacity-35"
                fill="none"
              >
                <path
                  d="M100 100 L22 40 M100 100 L175 55 M100 100 L160 175 M100 100 L45 162 M100 100 L98 10 M58 70 L32 108 M136 78 L188 118"
                  stroke="url(#avatarCrack)"
                  strokeWidth="1.2"
                />
                <defs>
                  <linearGradient id="avatarCrack" x1="0" y1="0" x2="200" y2="200">
                    <stop offset="0%" stopColor="#67e8f9" />
                    <stop offset="50%" stopColor="#fde68a" />
                    <stop offset="100%" stopColor="#a5b4fc" />
                  </linearGradient>
                </defs>
              </svg>
              <span
                className={`relative font-display font-extrabold tracking-tight text-prism ${dims.text}`}
              >
                {ARTIST_CONFIG.monogram}
              </span>
              {size === 'lg' || size === 'xl' ? (
                <span className="relative mt-1 text-[11px] uppercase tracking-[0.22em] text-cyan-200/80 font-medium">
                  @ponhari_arts
                </span>
              ) : null}
            </div>
          )}

          {/* Subtle glass glint sweep */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.03) 34%, transparent 60%)',
            }}
          />
        </div>
      </div>

      {/* Optional floating verified-artist badge */}
      {showBadge && (
        <div className="absolute -bottom-2 right-1 sm:right-2 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0c0d16]/90 backdrop-blur-xl border border-white/20 shadow-lg">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span className="text-[11px] font-semibold tracking-wide text-slate-100">
            Glass Artist
          </span>
        </div>
      )}
    </div>
  );
}
