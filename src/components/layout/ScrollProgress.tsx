"use client";

import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { DOCUMENTARY_CHAPTERS } from "@/content/chapters";

type ScrollProgressProps = {
  activeChapterIndex: number;
  showFloatingNav: boolean;
  onOpenChapters: () => void;
};

export function ScrollProgress({
  activeChapterIndex,
  showFloatingNav,
  onOpenChapters,
}: ScrollProgressProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const activeChapter =
    DOCUMENTARY_CHAPTERS[activeChapterIndex] ?? DOCUMENTARY_CHAPTERS[0];

  return (
    <>
      {/* Top 2px crimson hairline progress bar */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-40 h-[2px] origin-left bg-accent-red"
        style={{ scaleX }}
      />

      {/* Sticky floating documentary bar once past the Hero */}
      <motion.header
        aria-label="Documentary floating navigation"
        initial={false}
        animate={{
          y: showFloatingNav ? 0 : -80,
          opacity: showFloatingNav ? 1 : 0,
        }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-[2px] left-0 right-0 z-30 border-b border-border-subtle/80 bg-bg-primary/90 backdrop-blur-md"
      >
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 py-3.5 md:px-16">
          <div className="flex items-center gap-4">
            <a
              href="#top"
              className="font-display text-2xl leading-none text-text-primary transition-colors hover:text-accent-red-soft"
            >
              A / B
            </a>
            <span className="hidden font-mono text-[11px] tracking-[1.4px] text-text-secondary sm:inline">
              {activeChapter.number} / 08 ·{" "}
              <span className="text-text-primary">
                {activeChapter.title.toUpperCase()}
              </span>
            </span>
          </div>

          <div className="flex items-center gap-6 font-mono text-[11px] tracking-[1.4px] text-text-primary sm:gap-8">
            <button
              type="button"
              onClick={onOpenChapters}
              className="cursor-pointer transition-colors hover:text-accent-red-soft"
            >
              CHAPTERS 08
            </button>
            <Link
              href="/sources"
              className="transition-colors hover:text-accent-red-soft"
            >
              SOURCES ↗
            </Link>
            <Link
              href="/about"
              className="hidden transition-colors hover:text-accent-red-soft sm:inline"
            >
              ABOUT
            </Link>
          </div>
        </div>
      </motion.header>
    </>
  );
}
