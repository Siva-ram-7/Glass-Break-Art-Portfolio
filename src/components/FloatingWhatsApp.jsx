import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { ARTIST_CONFIG, buildWhatsAppUrl } from '../config';

export default function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(
    `Hi ${ARTIST_CONFIG.name}! I'm interested in ordering a custom artwork from ${ARTIST_CONFIG.handle}.`
  );

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.7, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5 pl-3.5 pr-4 py-3 rounded-full bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white shadow-[0_10px_35px_rgba(16,185,129,0.45)] border border-white/25"
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span className="absolute inline-flex h-full w-full rounded-full bg-white/40 animate-ping" />
        <MessageCircle className="relative w-5 h-5" />
      </span>
      <span className="hidden sm:inline text-xs font-bold tracking-wide">
        WhatsApp
      </span>
    </motion.a>
  );
}
