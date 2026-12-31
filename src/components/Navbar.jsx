import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Instagram, Menu, X, MessageCircle, Sparkles } from 'lucide-react';
import { ARTIST_CONFIG, buildWhatsAppUrl } from '../config';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const scrollToSection = (sectionId) => {
    setMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const quickWhatsApp = buildWhatsAppUrl(
    `Hi ${ARTIST_CONFIG.name}! I saw your portfolio (${ARTIST_CONFIG.handle}) and would love to inquire about a custom artwork.`
  );

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-4 sm:px-6 pt-3 sm:pt-4">
      <nav
        className={`mx-auto max-w-6xl rounded-2xl transition-all duration-300 ${
          scrolled
            ? 'bg-[#090912]/80 backdrop-blur-2xl border border-white/15 shadow-[0_10px_40px_rgba(0,0,0,0.45)]'
            : 'bg-white/[0.03] backdrop-blur-xl border border-white/10'
        }`}
      >
        <div className="flex items-center justify-between px-4 sm:px-6 py-3">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative w-9 h-9 rounded-xl p-[1.5px] overflow-hidden shrink-0">
              <div
                className="absolute inset-[-50%] animate-spin-slow"
                style={{
                  background:
                    'conic-gradient(from 0deg, #06b6d4, #10b981, #f59e0b, #6366f1, #06b6d4)',
                }}
              />
              <div className="relative w-full h-full rounded-[10px] bg-[#0a0b12] flex items-center justify-center">
                <span className="font-display font-extrabold text-xs text-prism">
                  {ARTIST_CONFIG.monogram}
                </span>
              </div>
            </div>
            <div className="leading-tight">
              <div className="font-display font-bold text-sm sm:text-base tracking-tight text-white group-hover:text-cyan-200 transition-colors">
                {ARTIST_CONFIG.name}
              </div>
              <div className="text-[11px] text-cyan-300/80 font-medium">
                {ARTIST_CONFIG.handle}
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            <button
              type="button"
              onClick={() => scrollToSection('gallery')}
              className="px-3.5 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              Gallery
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="px-3.5 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              About
            </button>
            <Link
              to="/contact"
              className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-colors ${
                location.pathname === '/contact'
                  ? 'text-white bg-white/12 border border-white/15'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              Commission
            </Link>
          </div>

          {/* Right CTAs */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href={ARTIST_CONFIG.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-xl text-slate-300 hover:text-white hover:bg-white/10 border border-transparent hover:border-white/15 transition-all"
              aria-label="Follow on Instagram"
              title="Instagram @ponhari_arts"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href={quickWhatsApp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-cyan-500 via-emerald-500 to-teal-500 hover:from-cyan-400 hover:via-emerald-400 hover:to-amber-400 shadow-[0_0_24px_rgba(6,182,212,0.3)] transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Book Art
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-xl text-slate-200 hover:bg-white/10 border border-white/10 transition-colors cursor-pointer"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="md:hidden overflow-hidden border-t border-white/10"
            >
              <div className="px-4 py-4 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => scrollToSection('gallery')}
                  className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/10 cursor-pointer"
                >
                  Gallery
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('about')}
                  className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/10 cursor-pointer"
                >
                  About Pon Hari
                </button>
                <Link
                  to="/contact"
                  className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/10 flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  Commission Custom Art
                </Link>
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <a
                    href={ARTIST_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold text-white bg-white/[0.06] border border-white/15"
                  >
                    <Instagram className="w-4 h-4 text-pink-400" />
                    Instagram
                  </a>
                  <a
                    href={quickWhatsApp}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-cyan-500 to-emerald-500"
                  >
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
