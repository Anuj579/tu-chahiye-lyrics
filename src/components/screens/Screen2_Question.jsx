import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MoveRight, Music } from 'lucide-react';

const CuteDoubleHeartsIllustration = () => (
  <motion.div
    initial={{ scale: 0.9, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
    className="relative flex items-center justify-center w-44 h-44 sm:w-48 sm:h-48 mx-auto"
  >

    <div className="absolute inset-6 rounded-full bg-[#FF8CA7]/25 blur-3xl" />

    <svg viewBox="0 0 150 140" className="w-40 h-40 sm:w-44 sm:h-44 overflow-visible" fill="none">
      <defs>
        <filter id="neonHeartGlow" x="-45%" y="-45%" width="190%" height="190%">
          <feGaussianBlur stdDeviation="3.5" result="blur1" />
          <feGaussianBlur stdDeviation="7" result="blur2" />
          <feMerge>
            <feMergeNode in="blur2" />
            <feMergeNode in="blur1" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="leftHeartFill" x1="22" y1="28" x2="82" y2="104" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF8CA7" stopOpacity="0.22" />
          <stop offset="65%" stopColor="#FF8CA7" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#FF8CA7" stopOpacity="0.16" />
        </linearGradient>
        <linearGradient id="rightHeartFill" x1="72" y1="62" x2="118" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F9E8E8" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FF8CA7" stopOpacity="0.25" />
        </linearGradient>
      </defs>

      <motion.g
        animate={{ scale: [1, 1.045, 1] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        style={{ originX: "58px", originY: "68px" }}
      >
        <g transform="rotate(-8 58 68)">
          <path
            d="M58 106 L25 71 C14 59 16 37 31 29 C42 23 53 29 58 41 C63 29 74 23 85 29 C100 37 102 59 91 71 Z"
            fill="url(#leftHeartFill)"
            stroke="#FFA3B8"
            strokeWidth="3.8"
            strokeLinecap="round"
            strokeLinejoin="miter"
            strokeMiterlimit="4"
            filter="url(#neonHeartGlow)"
          />
        </g>
      </motion.g>

      <motion.g
        animate={{ scale: [1, 1.07, 1], y: [0, -1.5, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
        style={{ originX: "95px", originY: "88px" }}
      >
        <g transform="rotate(9 95 88)">
          <path
            d="M95 113 L75 91 C68 83 70 69 79 64 C86 60 92 64 95 72 C98 64 104 60 111 64 C120 69 122 83 115 91 Z"
            fill="url(#rightHeartFill)"
            stroke="#FFE5EC"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="miter"
            strokeMiterlimit="4"
            filter="url(#neonHeartGlow)"
          />
        </g>
      </motion.g>

      <motion.g
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        filter="url(#neonHeartGlow)"
      >
        <path d="M107 32L112 21" stroke="#FFD6E0" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M115 39L125 32" stroke="#FFD6E0" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M119 49L129 48" stroke="#FFD6E0" strokeWidth="2.6" strokeLinecap="round" />
      </motion.g>
    </svg>
  </motion.div>
);

export function Screen2_Question({ onStartLyrics }) {
  const [confirmed, setConfirmed] = useState(false);

  return (
    <motion.section
      key="screen2"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -14 }}
      transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
      className="flex flex-col items-center justify-center min-h-screen w-full max-w-xl mx-auto px-6 py-12 text-center"
    >
      <CuteDoubleHeartsIllustration />

      <div className="h-[155px] sm:h-[225px] w-full flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {!confirmed ? (
            <motion.div
              key="step-ask"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              className="space-y-3"
            >
              <h2 className="font-cute text-3xl sm:text-5xl font-bold tracking-tight leading-[1.25] text-[#F9E8E8]">
                Are you sure
                <br />
                you can give me{" "}
                <span className="text-[#FF8CA7]">what I want?</span>
              </h2>
              <p className="text-sm sm:text-base text-[#F9E8E8]/65 max-w-sm mx-auto font-medium">
                Promise you won&apos;t change your mind once you hear it...
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="step-ready"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              className="space-y-3"
            >
              <h2 className="font-cute text-3xl sm:text-5xl font-bold tracking-tight leading-[1.25] text-[#F9E8E8]">
                Okay, here&apos;s what
                <br />
                <span className="text-[#FF8CA7]">I really want...</span>
              </h2>
              <p className="text-sm sm:text-base text-[#F9E8E8]/65 max-w-sm mx-auto font-medium">
                Turn your volume up a little and listen closely
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-8 h-[60px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          {!confirmed ? (
            
            <motion.button
              key="btn-of-course"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(255, 140, 167, 0.45)" }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2 }}
              onClick={() => setConfirmed(true)}
              className="inline-flex items-center justify-center gap-3 px-10 py-4 rounded-full bg-[#FF8CA7] text-[#160F1C] font-bold text-base sm:text-lg tracking-wide shadow-[0_10px_28px_rgba(255,140,167,0.3)] cursor-pointer"
            >
              <span>Of course!</span>
              <MoveRight className="w-5 h-5 stroke-[2.5]" />
            </motion.button>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ delay: 0.5, duration: 0.5 }}>

              <motion.button
                key="btn-show-me"
                whileHover={{ scale: 1.03, boxShadow: "0 0 30px rgba(255, 140, 167, 0.45)" }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2 }}
                onClick={onStartLyrics}
                className="inline-flex items-center justify-center gap-3 px-10 py-4 rounded-full bg-[#FF8CA7] text-[#160F1C] font-bold text-base sm:text-lg tracking-wide shadow-[0_10px_28px_rgba(255,140,167,0.3)] cursor-pointer"
              >
                <span>Show me</span>
                <Music className="w-5 h-5 stroke-[2.5]" />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
}
