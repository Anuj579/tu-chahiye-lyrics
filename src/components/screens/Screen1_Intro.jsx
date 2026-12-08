import { motion } from 'framer-motion';
import { Heart, MoveRight } from 'lucide-react';

const CuteGiftIllustration = () => (
  <motion.div
    initial={{ scale: 0.9, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
    className="relative flex items-center justify-center w-44 h-44 sm:w-48 sm:h-48 mx-auto"
  >
    {/* Soft ambient glow behind gift */}
    <div className="absolute inset-6 rounded-full bg-[#FF8CA7]/20 blur-3xl" />

    {/* Floating mini hearts */}
    <motion.div
      animate={{ y: [-4, -13, -4], opacity: [0.45, 0.95, 0.45], rotate: [0, 8, 0] }}
      transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
      className="absolute top-4 right-7 text-[#FF8CA7]"
    >
      <Heart className="w-4 h-4 fill-[#FF8CA7]/30" />
    </motion.div>
    <motion.div
      animate={{ y: [-2, -10, -2], opacity: [0.3, 0.85, 0.3], rotate: [0, -10, 0] }}
      transition={{ duration: 2.9, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
      className="absolute top-10 right-2 text-[#FF8CA7]"
    >
      <Heart className="w-3.5 h-3.5" />
    </motion.div>

    {/* Animated Gift Box SVG */}
    <motion.svg
      animate={{ y: [0, -6, 0], rotate: [-1.5, 1.5, -1.5] }}
      transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
      viewBox="0 0 120 120"
      className="w-36 h-36 sm:w-40 sm:h-40 drop-shadow-[0_14px_28px_rgba(255,140,167,0.28)]"
      fill="none"
    >
      <ellipse cx="60" cy="106" rx="34" ry="6" fill="#0D0811" opacity="0.65" />
      <rect x="28" y="54" width="64" height="46" rx="9" fill="#F9E8E8" />
      <rect x="28" y="54" width="64" height="46" rx="9" fill="url(#boxShade)" />
      <rect x="53" y="54" width="14" height="46" fill="#FF8CA7" />
      <motion.g
        animate={{ y: [0, -3.5, 0], rotate: [0, -2, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        style={{ originX: "60px", originY: "48px" }}
      >
        <rect x="24" y="42" width="72" height="15" rx="5" fill="#FFF3F3" />
        <rect x="53" y="42" width="14" height="15" fill="#FF8CA7" />
        <path
          d="M60 42C52 26 34 26 38 38C40 43 52 42 60 42Z"
          stroke="#FF8CA7"
          strokeWidth="5"
          fill="#FF8CA7"
          fillOpacity="0.35"
        />
        <path
          d="M60 42C68 26 86 26 82 38C80 43 68 42 60 42Z"
          stroke="#FF8CA7"
          strokeWidth="5"
          fill="#FF8CA7"
          fillOpacity="0.35"
        />
        <circle cx="60" cy="42" r="4.5" fill="#FF6B8B" />
      </motion.g>
      <path d="M16 64L10 61M15 72L9 74" stroke="#F9E8E8" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
      <defs>
        <linearGradient id="boxShade" x1="28" y1="54" x2="92" y2="100" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" stopOpacity="0.2" />
          <stop offset="1" stopColor="#D8B4BE" stopOpacity="0.45" />
        </linearGradient>
      </defs>
    </motion.svg>
  </motion.div>
);

export function Screen1_Intro({ onNext }) {
  return (
    <motion.section
      key="screen1"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      className="flex flex-col items-center justify-center min-h-screen w-full max-w-xl mx-auto px-6 py-12 text-center"
    >
      <CuteGiftIllustration />

      {/* Fixed height text wrapper for consistent visual alignment */}
      <div className="min-h-[120px] sm:min-h-[140px] flex flex-col items-center justify-center">
        <h1 className="font-cute text-3xl sm:text-5xl font-bold tracking-tight leading-[1.28] text-[#F9E8E8]">
          Wanna know
          <br />
          what gift I{" "}
          <span className="text-[#FF8CA7]">really want?</span>
        </h1>
      </div>

      <motion.button
        whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(255, 140, 167, 0.45)" }}
        whileTap={{ scale: 0.97 }}
        transition={{ duration: 0.2 }}
        onClick={onNext}
        className="mt-8 inline-flex items-center justify-center gap-3 px-10 py-4 rounded-full bg-[#FF8CA7] text-[#160F1C] font-bold text-base sm:text-lg tracking-wide shadow-[0_10px_28px_rgba(255,140,167,0.3)] cursor-pointer"
      >
        <span>Tell me!</span>
        <MoveRight className="w-5 h-5 stroke-[2.5]" />
      </motion.button>
    </motion.section>
  );
}
