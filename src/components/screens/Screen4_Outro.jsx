import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

export function Screen4_Outro({ onReplay }) {
  return (
    <motion.section
      key="screen4"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
      className="flex flex-col items-center justify-center min-h-screen w-full max-w-xl mx-auto px-6 py-12 text-center"
    >
      <div className='min-h-46 sm:min-h-62'>
        <img src="couple.avif" alt="" className='w-55 sm:w-75' />
      </div>

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
        className="font-cute text-3xl sm:text-5xl font-bold tracking-tight leading-[1.28] text-[#F9E8E8] mt-3"
      >
        I just need you.
        <br />
        <span className="text-[#FF8CA7]">Always.</span>
      </motion.h2>

      <motion.svg
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ delay: 0.35, duration: 0.95, ease: "easeInOut" }}
        viewBox="0 0 140 34"
        className="w-36 sm:w-44 h-9 mt-4 overflow-visible"
        fill="none"
      >
        <path
          d="M10 25 C 42 15, 76 28, 108 24 C 117 22.5, 123 19, 127 14 C 131 9, 128 4, 123 6 C 120 7, 119 10, 119 12 C 118 9, 116 5, 113 5 C 109 5, 108 11, 112 16 C 115 20, 118 22, 119 22.5"
          stroke="#FF8CA7"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.svg>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        whileHover={{ opacity: 1, scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        transition={{ delay: 0.7 }}
        onClick={onReplay}
        className="mt-8 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#F9E8E8]/80 hover:text-[#FF8CA7] transition-colors cursor-pointer py-2.5 px-6 rounded-full border border-[#F9E8E8]/10 bg-[#281725]/70"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        <span>Watch again</span>
      </motion.button>
    </motion.section>
  );
}
