import { Link } from 'react-router-dom';
import { Instagram, Lock, MessageCircle, Globe2, Heart } from 'lucide-react';
import { ARTIST_CONFIG, buildWhatsAppUrl } from '../config';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 mt-24 border-t border-white/10 bg-[#07070c]/60 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Artist Bio */}
          <div className="space-y-3">
            <div className="font-display text-2xl font-extrabold text-prism">
              {ARTIST_CONFIG.name}
            </div>
            <p className="text-sm text-slate-300/90 leading-relaxed max-w-xs">
              &ldquo;{ARTIST_CONFIG.tagline}&rdquo; — {ARTIST_CONFIG.subtitle}.
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-emerald-300 font-medium">
              <Globe2 className="w-3.5 h-3.5" />
              {ARTIST_CONFIG.shippingLabel}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              Explore
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <Link to="/" className="hover:text-cyan-300 transition-colors">
                  Art Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-cyan-300 transition-colors">
                  Commission &amp; Contact
                </Link>
              </li>
              <li>
                <a
                  href={ARTIST_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-pink-300 transition-colors"
                >
                  Instagram ({ARTIST_CONFIG.handle})
                </a>
              </li>
              <li>
                <a
                  href={ARTIST_CONFIG.threadsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-amber-300 transition-colors"
                >
                  Threads ({ARTIST_CONFIG.handle})
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              Direct Inquiry
            </h3>
            <p className="text-sm text-slate-300">
              WhatsApp: <span className="text-white font-medium">{ARTIST_CONFIG.whatsappDisplay}</span>
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={buildWhatsAppUrl(
                  `Hi ${ARTIST_CONFIG.name}! I'd like to discuss a custom glass-breaking artwork.`
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/35 transition-all"
              >
                <MessageCircle className="w-4 h-4 text-emerald-300" />
                WhatsApp
              </a>
              <a
                href={ARTIST_CONFIG.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-pink-500/15 hover:bg-pink-500/25 border border-pink-400/35 transition-all"
              >
                <Instagram className="w-4 h-4 text-pink-300" />
                DM on IG
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-1.5">
            <span>&copy; {year} {ARTIST_CONFIG.name} ({ARTIST_CONFIG.handle}).</span>
            <span className="inline-flex items-center gap-1 text-slate-500">
              Crafted with <Heart className="w-3 h-3 text-rose-400 fill-rose-400/70" />
            </span>
          </div>

          {/* Discreet Admin Lock Icon */}
          <Link
            to="/admin"
            title="Studio Admin"
            aria-label="Studio Admin"
            className="inline-flex items-center gap-1.5 text-slate-600 hover:text-cyan-300 transition-colors p-1.5 rounded-lg hover:bg-white/5"
          >
            <Lock className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
