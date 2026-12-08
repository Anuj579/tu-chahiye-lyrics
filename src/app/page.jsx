"use client";

import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { DreamyBackground } from '../components/DreamyBackground';
import { Screen1_Intro } from '../components/screens/Screen1_Intro';
import { Screen2_Question } from '../components/screens/Screen2_Question';
import { Screen3_Lyrics } from '../components/screens/Screen3_Lyrics';
import { Screen4_Outro } from '../components/screens/Screen4_Outro';

const TOTAL_DURATION = 15;
const AUDIO_SRC = "/audio/bg.mp3";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(TOTAL_DURATION);
  const [isMuted, setIsMuted] = useState(false);

  const audioRef = useRef(null);
  const rafRef = useRef(null);

  const stopAnimationLoop = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  };

  const startSmoothSyncLoop = (useAudioElement = false) => {
    stopAnimationLoop();
    const startTimestamp = performance.now();

    const tick = (now) => {
      if (useAudioElement && audioRef.current) {
        const audioTime = audioRef.current.currentTime;
        setCurrentTime(audioTime);
        if (!audioRef.current.ended && !audioRef.current.paused) {
          rafRef.current = requestAnimationFrame(tick);
        }
      } else {
        const elapsed = (now - startTimestamp) / 1000;
        if (elapsed >= TOTAL_DURATION) {
          setCurrentTime(TOTAL_DURATION);
          setCurrentScreen(4);
          stopAnimationLoop();
        } else {
          setCurrentTime(elapsed);
          rafRef.current = requestAnimationFrame(tick);
        }
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  const handleStartLyrics = () => {
    setCurrentTime(0);
    setCurrentScreen(3);

    if (AUDIO_SRC && audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.muted = isMuted;
      audioRef.current
        .play()
        .then(() => {
          startSmoothSyncLoop(true);
        })
        .catch(() => {
          startSmoothSyncLoop(false);
        });
    } else {
      startSmoothSyncLoop(false);
    }
  };

  const handleToggleMute = () => {
    setIsMuted((prev) => {
      const next = !prev;
      if (audioRef.current) {
        audioRef.current.muted = next;
      }
      return next;
    });
  };

  const handleReplay = () => {
    stopAnimationLoop();
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setCurrentTime(0);
    setCurrentScreen(1);
  };

  useEffect(() => {
    return () => stopAnimationLoop();
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-[#160F1C] text-[#F9E8E8] overflow-hidden select-none">

      {AUDIO_SRC && (
        <audio
          ref={audioRef}
          src={AUDIO_SRC}
          preload="auto"
          onLoadedMetadata={(e) => {
            if (e.currentTarget.duration && !isNaN(e.currentTarget.duration)) {
              setDuration(e.currentTarget.duration);
            }
          }}
          onEnded={() => {
            stopAnimationLoop();
            setCurrentScreen(4);
          }}
        />
      )}

      <DreamyBackground />

      <main className="relative z-10 min-h-screen w-full flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {currentScreen === 1 && (
            <Screen1_Intro key="intro" onNext={() => setCurrentScreen(2)} />
          )}
          {currentScreen === 2 && (
            <Screen2_Question
              key="question"
              onStartLyrics={handleStartLyrics}
            />
          )}
          {currentScreen === 3 && (
            <Screen3_Lyrics
              key="lyrics"
              currentTime={currentTime}
              duration={duration}
              isMuted={isMuted}
              onToggleMute={handleToggleMute}
            />
          )}
          {currentScreen === 4 && (
            <Screen4_Outro key="outro" onReplay={handleReplay} />
          )}
        </AnimatePresence>
      </main>

      {/* Watermark */}
      <motion.a
        href="https://anujbuilds.in"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ x: 60, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="fixed bottom-4 right-4 max-sm:text-[13px] text-sm text-white/40
    hover:text-white/60 transition-colors z-50 font-light tracking-wide"
      >
        anujbuilds.in
      </motion.a>
    </div>
  );
}
