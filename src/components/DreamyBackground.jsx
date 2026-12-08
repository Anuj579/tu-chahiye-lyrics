import { motion } from 'framer-motion';

export function DreamyBackground() {
  const starDots = [
    { left: "8%", top: "16%", size: 2, delay: 0.2 },
    { left: "18%", top: "34%", size: 2.5, delay: 1.1 },
    { left: "12%", top: "68%", size: 2, delay: 0.6 },
    { left: "26%", top: "82%", size: 2.5, delay: 1.8 },
    { left: "42%", top: "12%", size: 2, delay: 0.9 },
    { left: "64%", top: "18%", size: 2, delay: 1.5 },
    { left: "78%", top: "36%", size: 2.5, delay: 0.4 },
    { left: "86%", top: "64%", size: 2, delay: 1.3 },
    { left: "72%", top: "84%", size: 2.5, delay: 0.7 },
    { left: "52%", top: "88%", size: 2, delay: 2.0 },
  ];

  const fourPointStars = [
    { left: "14%", top: "24%", size: 12, delay: 0.4 },
    { left: "84%", top: "28%", size: 10, delay: 1.4 },
    { left: "19%", top: "76%", size: 11, delay: 0.9 },
    { left: "80%", top: "74%", size: 12, delay: 1.9 },
  ];

  return (
    <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.3, delay: 0.1 }}
     className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Ambient Soft Moonlit Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(40, 23, 37, 0.78) 0%, rgba(22, 15, 28, 1) 74%)",
        }}
      />

      {/* Glowing Fuller Crescent Moon in Top Right */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-8 right-8 sm:top-12 sm:right-16"
      >
        <div className="relative flex items-center justify-center">
          <div className="absolute -inset-4 bg-[#FF8CA7]/30 blur-2xl rounded-full" />
          <svg viewBox="0 0 64 64" fill="none" className="overflow-visible w-17 h-17 sm:w-22 sm:h-22">
            <defs>
              <filter id="moonGlow" x="-40%" y="-40%" width="180%" height="180%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <linearGradient id="moonGrad" x1="18" y1="12" x2="48" y2="52" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFE8EC" />
                <stop offset="55%" stopColor="#FFC2D1" />
                <stop offset="100%" stopColor="#FFA3B8" />
              </linearGradient>
            </defs>

            <g transform="translate(64, 0) scale(-1, 1)">
              {/* Moon */}
              <path
                d="M32 10A22 22 0 1 1 12 41A18.5 18.5 0 1 0 32 10Z"
                fill="url(#moonGrad)"
                filter="url(#moonGlow)"
              />
            </g>

            <motion.path
              animate={{ opacity: [0.45, 0.95, 0.45], scale: [0.85, 1, 0.85] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
              style={{ originX: "56px", originY: "52px" }}
              d="M56 48L57.1 50.9L60 52L57.1 53.1L56 56L54.9 53.1L52 52L54.9 50.9L56 48Z"
              fill="#FFD6E0"
            />
          </svg>
        </div>
      </motion.div>

      {/* Soft Blurred Botanical Silhouettes on Corners */}
      <svg
        className="absolute top-0 left-0 w-64 h-64 sm:w-80 sm:h-80 opacity-20 blur-[3px]"
        viewBox="0 0 200 200"
        fill="none"
      >
        <path d="M-10 10 Q 50 20, 80 70 Q 30 60, -10 10 Z" fill="#4E2C46" />
        <path d="M10 -10 Q 70 10, 110 45 Q 55 45, 10 -10 Z" fill="#3D2136" />
        <path d="M-15 45 Q 35 60, 55 110 Q 15 95, -15 45 Z" fill="#3D2136" />
      </svg>

      <svg
        className="absolute bottom-0 right-0 w-64 h-64 sm:w-80 sm:h-80 opacity-20 blur-[3px] rotate-180"
        viewBox="0 0 200 200"
        fill="none"
      >
        <path d="M-10 10 Q 50 20, 80 70 Q 30 60, -10 10 Z" fill="#4E2C46" />
        <path d="M10 -10 Q 70 10, 110 45 Q 55 45, 10 -10 Z" fill="#3D2136" />
      </svg>

      {/* Subtle Twinkling Star Dots */}
      {starDots.map((dot, idx) => (
        <motion.span
          key={idx}
          style={{
            left: dot.left,
            top: dot.top,
            width: dot.size,
            height: dot.size,
          }}
          animate={{ opacity: [0.2, 0.8, 0.2] }}
          transition={{ duration: 3.2, repeat: Infinity, delay: dot.delay, ease: "easeInOut" }}
          className="absolute rounded-full bg-[#F9E8E8]"
        />
      ))}

      {/* 4 Delicate Minimal 4-Point Star Glints */}
      {fourPointStars.map((star, idx) => (
        <motion.svg
          key={idx}
          style={{ left: star.left, top: star.top, width: star.size, height: star.size }}
          viewBox="0 0 24 24"
          fill="none"
          animate={{ opacity: [0.25, 0.85, 0.25], scale: [0.9, 1.1, 0.9] }}
          transition={{ duration: 4, repeat: Infinity, delay: star.delay, ease: "easeInOut" }}
          className="absolute"
        >
          <path
            d="M12 2L13.8 10.2L22 12L13.8 13.8L12 22L10.2 13.8L2 12L10.2 10.2L12 2Z"
            fill="#F9E8E8"
          />
        </motion.svg>
      ))}
    </motion.div>
  );
}
