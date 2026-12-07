"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { DOCUMENTARY_CHAPTERS } from "@/content/chapters";

type HeroProps = {
  activeChapterIndex: number;
  onOpenChapters: () => void;
  onSelectChapter: (slug: string) => void;
};

export function Hero({
  activeChapterIndex,
  onOpenChapters,
  onSelectChapter,
}: HeroProps) {
  const activeChapter =
    DOCUMENTARY_CHAPTERS[activeChapterIndex] ?? DOCUMENTARY_CHAPTERS[0];

  return (
    <section
      id="top"
      aria-label="Opening title sequence"
      className="hero-section relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-bg-primary"
    >
      {/* Background atmospheric photography with Ken Burns ambient drift + GSAP scroll scrub */}
      <div className="hero-bg-media pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-ken-burns relative size-full will-change-transform">
          <Image
            src="/images/hero-server-corridor.png"
            alt="Atmospheric reconstruction of a dark institutional server corridor"
            fill
            priority
            sizes="100vw"
            className="hero-bg-img object-cover object-center will-change-transform"
          />
        </div>
      </div>

      {/* Exact Figma dual cinematic shadow gradient + subtle crimson edge ambiance */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(circle at 18% 42%, rgba(179, 38, 45, 0.14) 0%, rgba(8, 8, 8, 0) 48%), linear-gradient(180deg, rgba(8, 8, 8, 0.28) 0%, rgba(8, 8, 8, 0.1) 52%, rgb(8, 8, 8) 100%), linear-gradient(90deg, rgba(8, 8, 8, 0.78) 0%, rgba(8, 8, 8, 0.32) 48%, rgba(8, 8, 8, 0.08) 100%)",
        }}
      />

      {/* Top minimal navigation */}
      <header className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 pt-7 pb-6 md:px-16">
        <div className="flex items-center gap-4 sm:gap-5">
          <span className="font-display text-[27px] leading-[0.95] text-text-primary">
            A / B
          </span>
          <span className="hidden font-mono text-[11px] tracking-[1.5px] text-text-secondary sm:inline">
            AN INTERACTIVE DOCUMENTARY
          </span>
        </div>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-6 font-mono text-[11px] tracking-[1.5px] text-text-primary sm:gap-10"
        >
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
        </nav>
      </header>

      {/* Main title sequence */}
      <div className="hero-content relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center gap-6 px-6 py-16 sm:px-12 lg:px-[100px]">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-2.5 font-mono text-[11px] tracking-[1.5px] text-text-primary"
        >
          <span
            aria-hidden="true"
            className="animate-pulse-dot inline-block size-2 rounded-full bg-accent-red-soft"
          />
          <span>THE PHILHEALTH FILES / 2023</span>
        </motion.p>

        <div className="hero-title-lockup flex flex-col gap-4 will-change-transform">
          <div className="overflow-hidden">
            <motion.h1
              initial={{ opacity: 0, y: "100%" }}
              animate={{ opacity: 1, y: "0%" }}
              transition={{
                duration: 0.85,
                delay: 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="font-display text-[76px] leading-[0.84] text-text-primary sm:text-[116px] md:text-[148px] lg:text-[172px]"
            >
              AFTER THE
              <br />
              BREACH
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, letterSpacing: "10px" }}
            animate={{ opacity: 1, letterSpacing: "5px" }}
            transition={{
              duration: 0.9,
              delay: 0.25,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="font-display text-[26px] leading-[0.95] text-text-primary sm:text-[34px] md:text-[39px]"
          >
            THE MEDUSA INCIDENT
          </motion.p>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[510px] text-base leading-[1.55] text-text-primary sm:text-[18px]"
        >
          A nation&apos;s health records. A ransom demand.
          <br />A question of who protects us.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start gap-5 pt-2 sm:flex-row sm:items-center sm:gap-7"
        >
          <motion.button
            type="button"
            whileHover={{ x: 3 }}
            whileTap={{ scale: 0.985 }}
            onClick={() => onSelectChapter("chapter-01")}
            className="group flex w-full cursor-pointer items-center justify-between bg-accent-red px-6 py-[18px] font-mono text-[11px] tracking-[1.4px] text-text-primary transition-colors hover:bg-[#991f25] sm:w-[273px]"
          >
            <span>BEGIN INVESTIGATION</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-1"
            >
              →
            </span>
          </motion.button>
          <p className="font-mono text-[11px] tracking-[1.5px] text-text-secondary">
            8 CHAPTERS / SCROLL TO EXPLORE
          </p>
        </motion.div>
      </div>

      {/* Bottom 8-chapter progress bar */}
      <div className="relative z-10 border-t border-border-subtle bg-bg-primary/50 backdrop-blur-[3px]">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-4 px-6 pt-5 pb-7 md:flex-row md:items-center md:justify-between md:px-16">
          <p className="font-mono text-[11px] tracking-[1.5px] text-text-primary">
            {activeChapter.number} / 08 &nbsp;&nbsp;
            {activeChapter.subtitle ?? activeChapter.title.toUpperCase()}
          </p>

          <div
            role="navigation"
            aria-label="Chapter quick jump"
            className="flex items-center gap-2 sm:gap-3"
          >
            {DOCUMENTARY_CHAPTERS.map((chapter, index) => {
              const isActive = index === activeChapterIndex;
              return (
                <button
                  key={chapter.slug}
                  type="button"
                  onClick={() => onSelectChapter(chapter.slug)}
                  aria-label={`Jump to chapter ${chapter.number}: ${chapter.title}`}
                  className="group flex h-6 w-8 cursor-pointer items-center sm:w-12"
                >
                  <span
                    className={`block h-[2px] w-full transition-all duration-300 ${
                      isActive
                        ? "bg-accent-red"
                        : "bg-border-muted group-hover:bg-text-primary"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onSelectChapter("chapter-01")}
            className="hidden cursor-pointer font-mono text-[11px] tracking-[1.5px] text-text-primary transition-colors hover:text-accent-red-soft lg:inline"
          >
            SCROLL TO UNCOVER ↓
          </button>
        </div>
      </div>
    </section>
  );
}
