import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Volume2, VolumeX } from 'lucide-react';

const LYRICS_DATA = [
  { id: 1, topText: "Tu chahiye,", accentText: "tu chahiye", time: 0.3 },
  { id: 2, topText: "Shaam o subah", accentText: "tu chahiye", time: 3.2 },
  { id: 3, topText: "Tu chahiye,", accentText: "tu chahiye", time: 6.8 },
  { id: 4, topText: "Har martaba", accentText: "tu chahiye", time: 10.5 },
];

export function Screen3_Lyrics({ currentTime, duration, isMuted, onToggleMute }) {
  const activeIndex = LYRICS_DATA.reduce((acc, item, idx) => {
    if (currentTime >= item.time) return idx;
    return acc;
  }, 0);

  const activeLine = LYRICS_DATA[activeIndex] || LYRICS_DATA[0];
  const progressRatio = Math.min(1, Math.max(0, duration > 0 ? currentTime / duration : 0));
  const eqBars = [14, 26, 18, 34, 16, 30, 22, 12, 24, 15, 28, 16];

  return (
    <motion.section
      key="screen3"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.65, ease: [0.25, 0.1, 0.25, 1] }}
      className="flex flex-col items-center justify-between min-h-screen w-full max-w-5xl mx-auto px-6 py-10 sm:py-14 text-center"
    >
      {/* Top Playing Bar (Equalizer + Butter-Smooth GPU Progress Line) */}
      <div className="w-full max-w-md flex flex-col items-center gap-4">
        <div className="w-full flex items-center justify-between">
          <Heart className="w-4 h-4 text-[#FF8CA7]/80 fill-[#FF8CA7]/25" />

          {/* Animated Soundwave Equalizer */}
          <div className="flex items-center justify-center gap-1.5 h-9">
            {eqBars.map((height, i) => (
              <motion.span
                key={i}
                animate={{
                  height: [height * 0.35, height, height * 0.45, height * 0.85, height * 0.35],
                }}
                transition={{
                  duration: 1.1 + (i % 3) * 0.25,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.07,
                }}
                className="w-[3px] rounded-full bg-[#FF8CA7]"
              />
            ))}
          </div>

          <button
            onClick={onToggleMute}
            aria-label={isMuted ? "Unmute audio" : "Mute audio"}
            className="text-[#F9E8E8]/60 hover:text-[#FF8CA7] transition-colors cursor-pointer p-2 rounded-full hover:bg-[#281725]/60"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>

        {/* Minimalist Top Progress Bar (Uses transform scaleX at 60fps with zero stutter) */}
        <div className="w-full h-1 bg-[#281725] rounded-full overflow-hidden">
          <div
            style={{
              transform: `scaleX(${progressRatio})`,
              transformOrigin: "left center",
            }}
            className="h-full w-full bg-[#FF8CA7] rounded-full shadow-[0_0_12px_rgba(255,140,167,0.75)] will-change-transform"
          />
        </div>
      </div>

      <div className="relative my-auto w-full min-h-[240px] flex items-center justify-center px-4 sm:px-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeLine.id}
            initial={{ opacity: 0, y: 24, scale: 0.94, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -24, scale: 0.96, filter: "blur(6px)" }}
            transition={{
              duration: 0.6,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="w-full flex flex-col items-center justify-center gap-1 sm:gap-2 will-change-transform"
          >
            <p className="font-lyrics font-semibold text-5xl sm:text-6xl md:text-7xl tracking-tight leading-[1.15] text-[#F9E8E8] drop-shadow-[0_4px_24px_rgba(249,232,232,0.18)]">
              {activeLine.topText}
            </p>
            <motion.p
              initial={{ opacity: 0.7, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-lyrics font-semibold text-5xl sm:text-6xl md:text-7xl tracking-tight leading-[1.15] text-[#FF8CA7] drop-shadow-[0_0_32px_rgba(255,140,167,0.48)]"
            >
              {activeLine.accentText}
            </motion.p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Subtle Bottom Indicator */}
      <div className="flex items-center gap-2 text-xs font-semibold text-[#F9E8E8]/40 tracking-[0.22em] uppercase">
        <span>Playing for you</span>
      </div>
    </motion.section>
  );
}
