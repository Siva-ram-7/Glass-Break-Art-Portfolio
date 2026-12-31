import { motion } from 'framer-motion';
import { CATEGORY_AURAS } from '../config';

export default function AmbientBackground({ activeCategory = 'All' }) {
  const aura = CATEGORY_AURAS[activeCategory] || CATEGORY_AURAS.All;

  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Deep obsidian base */}
      <div className="absolute inset-0 bg-[#07070c]" />

      {/* Dynamic Ambient Color-Mesh Blobs */}
      <motion.div
        animate={{ backgroundColor: aura.blob1 }}
        transition={{ duration: 1.1, ease: 'easeInOut' }}
        className="absolute -top-36 -left-32 w-[42rem] h-[42rem] rounded-full blur-[130px] animate-blob-1"
      />
      <motion.div
        animate={{ backgroundColor: aura.blob2 }}
        transition={{ duration: 1.1, ease: 'easeInOut' }}
        className="absolute top-[18%] -right-40 w-[38rem] h-[38rem] rounded-full blur-[130px] animate-blob-2"
      />
      <motion.div
        animate={{ backgroundColor: aura.blob3 }}
        transition={{ duration: 1.1, ease: 'easeInOut' }}
        className="absolute bottom-[-10rem] left-[18%] w-[44rem] h-[44rem] rounded-full blur-[140px] animate-blob-1"
        style={{ animationDelay: '-6s' }}
      />
      <motion.div
        animate={{ backgroundColor: aura.blob4 }}
        transition={{ duration: 1.1, ease: 'easeInOut' }}
        className="absolute top-[52%] right-[12%] w-[30rem] h-[30rem] rounded-full blur-[120px] animate-blob-2"
        style={{ animationDelay: '-9s' }}
      />

      {/* Subtle dotted texture mimicking fine stippled glass */}
      <div className="absolute inset-0 noise-overlay opacity-45" />

      {/* Top subtle vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#07070c]/20 to-[#07070c]/80" />
    </div>
  );
}
