"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Volume2 } from "lucide-react";
import { playNetflixIntroSound } from "@/lib/sound";

type NetflixTitleIntroProps = {
  visible: boolean;
  soundEnabled: boolean;
  onFinish: () => void;
};

/**
 * Full-screen Netflix-documentary-style Framer Motion title intro with
 * synthesized sub-bass "tu-dum" audio swell. Auto-completes after 3.2s
 * and supports instant skip or tap-to-play audio when browsers restrict autoplay.
 */
export function NetflixTitleIntro({
  visible,
  soundEnabled,
  onFinish,
}: NetflixTitleIntroProps) {
  const playedRef = useRef(false);

  useEffect(() => {
    if (!visible) return;

    // Attempt immediate playback (works if user gesture already occurred or browser permits)
    if (!playedRef.current && soundEnabled) {
      playedRef.current = true;
      playNetflixIntroSound(true);
    }

    const timer = window.setTimeout(() => {
      onFinish();
    }, 3300);

    return () => window.clearTimeout(timer);
  }, [visible, soundEnabled, onFinish]);

  const handleTapReplaySound = () => {
    playNetflixIntroSound(soundEnabled);
  };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          role="presentation"
          onClick={handleTapReplaySound}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center overflow-hidden bg-[#060608] px-6 text-center select-none"
        >
          {/* Ambient crimson bloom behind title */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: [0, 0.75, 0.45], scale: [0.6, 1.15, 1] }}
            transition={{ duration: 2.2, ease: "easeOut" }}
            className="pointer-events-none absolute h-[420px] w-[680px] rounded-full blur-[110px]"
            style={{
              background:
                "radial-gradient(circle, rgba(179, 38, 45, 0.52) 0%, rgba(179, 38, 45, 0) 70%)",
            }}
          />

          {/* Crimson horizontal light streak */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: [0, 1, 0.85], opacity: [0, 1, 0] }}
            transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute h-[2px] w-full max-w-3xl bg-gradient-to-r from-transparent via-[#df575c] to-transparent"
          />

          {/* Documentary Kicker */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="relative z-10 font-mono text-[10px] tracking-[4px] text-[#df575c] uppercase sm:text-xs"
          >
            BSIT 4-1 · GROUP 2 ADVOCACY SIMULATION
          </motion.p>

          {/* Main Netflix-style Zoom & Tracking Compression Title */}
          <motion.h1
            initial={{ opacity: 0, scale: 1.24, letterSpacing: "18px" }}
            animate={{ opacity: 1, scale: 1, letterSpacing: "4px" }}
            transition={{
              duration: 1.45,
              delay: 0.3,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative z-10 mt-3 font-display text-[64px] leading-[0.88] text-[#f1efe9] drop-shadow-[0_10px_40px_rgba(179,38,45,0.45)] sm:text-[108px] md:text-[138px]"
          >
            BEFORE YOU CLICK
          </motion.h1>

          {/* Subtitle Reveal */}
          <motion.p
            initial={{ opacity: 0, y: 14, letterSpacing: "10px" }}
            animate={{ opacity: 1, y: 0, letterSpacing: "5px" }}
            transition={{ duration: 0.85, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 mt-3 font-display text-2xl text-[#df575c] sm:text-4xl"
          >
            INTERACTIVE CYBERSECURITY SIMULATION
          </motion.p>

          {/* Subtle Audio Tap / Skip Controls */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.4 }}
            className="relative z-10 mt-10 flex items-center gap-4 font-mono text-[10px] tracking-[1.5px] text-[#a4a29e]"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                playNetflixIntroSound(true);
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#343331] px-3.5 py-1.5 text-[#f1efe9] transition-colors hover:border-[#df575c]"
            >
              <Volume2 className="size-3.5 text-[#df575c]" />
              <span>TAP FOR SOUND</span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onFinish();
              }}
              className="cursor-pointer px-3 py-1.5 text-[#a4a29e] transition-colors hover:text-[#f1efe9]"
            >
              SKIP INTRO →
            </button>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
