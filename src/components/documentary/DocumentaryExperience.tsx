"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";

import { DOCUMENTARY_CHAPTERS } from "@/content/chapters";
import { OFFICIAL_SOURCES } from "@/content/sources";
import { TIMELINE_EVENTS } from "@/content/timeline";
import { RISK_CATEGORIES, type RiskCategoryId } from "@/content/risks";
import { playUiSound } from "@/lib/sound";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { ChapterIndexModal } from "@/components/documentary/ChapterIndexModal";
import {
  InteractiveCaseRoom,
  type CaseClueId,
} from "@/components/interactive/InteractiveCaseRoom";
import { InteractiveNewspaperBeat } from "@/components/interactive/InteractiveNewspaperBeat";
import { TimelineEvidenceModal } from "@/components/interactive/TimelineEvidenceModal";
import { MedusaTerminalModal } from "@/components/interactive/MedusaTerminalModal";
import { RiskExplorerModal } from "@/components/interactive/RiskExplorerModal";
import { SafetyChallengeModal } from "@/components/interactive/SafetyChallengeModal";

gsap.registerPlugin(ScrollTrigger);

const OPENING_LINES = [
  ["WHAT", "HAPPENS", "WHEN"],
  ["THE", "INFORMATION", "THAT", "PROTECTS", "US"],
  ["BECOMES", "WHAT", "EXPOSES", "US?"],
];

const RANSOMWARE_STAGES = [
  {
    number: "01",
    title: "GAIN ACCESS",
    description:
      "Attackers may exploit a weakness or deceive a user to enter a system.",
  },
  {
    number: "02",
    title: "LOCK FILES",
    description:
      "Malware encrypts accessible files, disrupting normal operations.",
  },
  {
    number: "03",
    title: "APPLY PRESSURE",
    description:
      "A ransom demand may be paired with a threat to publish stolen data.",
  },
];

const HUMAN_IMPACT_RISKS = [
  {
    number: "01",
    title: "THE BELIEVABLE SCAM",
    description: "A message that knows your name can feel official.",
  },
  {
    number: "02",
    title: "THE BORROWED IDENTITY",
    description: "Personal details may be reused to impersonate you.",
  },
  {
    number: "03",
    title: "THE LASTING UNCERTAINTY",
    description: "Not knowing where your information will appear next.",
  },
];

const ACCOUNTABILITY_PILLARS = [
  {
    number: "01",
    title: "COLLECT LESS",
    description: "Keep only what is needed, for only as long as necessary.",
  },
  {
    number: "02",
    title: "PROTECT ACCESS",
    description:
      "Maintain systems, restrict permissions, and secure identities.",
  },
  {
    number: "03",
    title: "PREPARE TO RESPOND",
    description:
      "Monitor threats, test recovery, and rehearse incident response.",
  },
  {
    number: "04",
    title: "BE TRANSPARENT",
    description: "Notify responsibly and give people clear, practical guidance.",
  },
];

const SAFETY_HABITS = [
  {
    id: "habit-01",
    number: "01",
    title: "SECURE YOUR ACCOUNTS",
    description:
      "Use unique passwords and a password manager. Enable multi-factor authentication wherever it is available.",
  },
  {
    id: "habit-02",
    number: "02",
    title: "PAUSE. VERIFY. THEN ACT.",
    description:
      "Treat urgent requests for money, passwords, or one-time codes with caution. Contact the institution through its official website or number.",
  },
  {
    id: "habit-03",
    number: "03",
    title: "WATCH AND REPORT",
    description:
      "Monitor accounts for unusual activity. Preserve suspicious messages and report concerns to the relevant institution or the National Privacy Commission.",
  },
];

export function DocumentaryExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const timelinePinRef = useRef<HTMLElement>(null);
  const timelineTrackRef = useRef<HTMLDivElement>(null);

  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [showFloatingNav, setShowFloatingNav] = useState(false);
  const [activeTimelineSlide, setActiveTimelineSlide] = useState(0);
  const [activeImpactBeat, setActiveImpactBeat] = useState(0);

  const [chaptersOpen, setChaptersOpen] = useState(false);
  const [activeTimelineModal, setActiveTimelineModal] = useState<number | null>(
    null,
  );
  const [medusaModalOpen, setMedusaModalOpen] = useState(false);
  const [selectedRisk, setSelectedRisk] = useState<RiskCategoryId>("identity");
  const [riskModalOpen, setRiskModalOpen] = useState(false);
  const [challengeOpen, setChallengeOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [discoveredClues, setDiscoveredClues] = useState<
    Record<CaseClueId, boolean>
  >({
    newspaper: false,
    timeline: false,
    medusa: false,
    risks: false,
    safety: false,
  });
  const [checkedHabits, setCheckedHabits] = useState<Record<string, boolean>>(
    {},
  );

  const currentRisk =
    RISK_CATEGORIES.find((item) => item.id === selectedRisk) ??
    RISK_CATEGORIES[0];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const markClue = (clue: CaseClueId) => {
    setDiscoveredClues((prev) => ({ ...prev, [clue]: true }));
  };

  const handleInspectClue = (clue: CaseClueId) => {
    markClue(clue);
    switch (clue) {
      case "newspaper":
        scrollToSection("newspaper-story");
        break;
      case "timeline":
        setActiveTimelineModal(0);
        break;
      case "medusa":
        setMedusaModalOpen(true);
        break;
      case "risks":
        setRiskModalOpen(true);
        break;
      case "safety":
        setChallengeOpen(true);
        break;
    }
  };

  const toggleHabit = (id: string) => {
    playUiSound("check", soundEnabled);
    setCheckedHabits((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    // Always track active chapter & floating nav
    const trackingCtx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: ".hero-section",
        start: "bottom 20%",
        onEnter: () => setShowFloatingNav(true),
        onLeaveBack: () => setShowFloatingNav(false),
      });

      const chapterEls = gsap.utils.toArray<HTMLElement>("[data-chapter-index]");
      chapterEls.forEach((section) => {
        const idx = Number(section.dataset.chapterIndex ?? 0);
        ScrollTrigger.create({
          trigger: section,
          start: "top 48%",
          end: "bottom 48%",
          onEnter: () => setActiveChapterIndex(idx),
          onEnterBack: () => setActiveChapterIndex(idx),
        });
      });

      // Track Human Impact beat spotlight
      gsap.utils.toArray<HTMLElement>(".impact-beat").forEach((beat, idx) => {
        ScrollTrigger.create({
          trigger: beat,
          start: "top 60%",
          end: "bottom 45%",
          onEnter: () => setActiveImpactBeat(idx),
          onEnterBack: () => setActiveImpactBeat(idx),
        });
      });
    }, root);

    // Full Apple/Netflix GSAP ScrollTrigger choreography (respects reduced motion)
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // 1. Chapter 01 — Apple-style scrubbed word-by-word illumination
      const scrubWords = gsap.utils.toArray<HTMLElement>(".scrub-word");
      if (scrubWords.length) {
        gsap.fromTo(
          scrubWords,
          { opacity: 0.16, y: 12 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: {
              trigger: "#chapter-01",
              start: "top 75%",
              end: "center 42%",
              scrub: 0.6,
            },
          },
        );
      }

      // 3. Chapter 02 — Cinema frame aperture reveal + scrubbed parallax
      gsap.fromTo(
        ".bg-photo-frame",
        { clipPath: "inset(10% 4% 10% 4%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          ease: "none",
          scrollTrigger: {
            trigger: ".bg-photo-frame",
            start: "top 85%",
            end: "center 50%",
            scrub: 0.6,
          },
        },
      );

      // 4. Chapter 04 — Scrubbed crimson attack progression bar + stage highlights
      gsap.fromTo(
        ".attack-progress-fill",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".attack-stages-wrap",
            start: "top 78%",
            end: "bottom 55%",
            scrub: 0.6,
          },
        },
      );

      gsap.utils.toArray<HTMLElement>(".attack-stage-card").forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0.25, y: 36 },
          {
            opacity: 1,
            y: 0,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              end: "top 58%",
              scrub: 0.5,
            },
          },
        );
      });

      // 5. General scrubbed documentary photography parallax
      gsap.utils.toArray<HTMLElement>(".parallax-photo").forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.12, yPercent: -6 },
          {
            scale: 1.02,
            yPercent: 6,
            ease: "none",
            scrollTrigger: {
              trigger: img.parentElement ?? img,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });

      // 6. Editorial reveals & staggers
      gsap.utils.toArray<HTMLElement>(".reveal-up").forEach((el) => {
        gsap.from(el, {
          y: 36,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>(".stagger-group").forEach((group) => {
        const items = group.querySelectorAll(".stagger-item");
        if (!items.length) return;
        gsap.from(items, {
          y: 30,
          opacity: 0,
          duration: 0.72,
          stagger: 0.11,
          ease: "power3.out",
          scrollTrigger: {
            trigger: group,
            start: "top 84%",
            once: true,
          },
        });
      });
    });

    // Desktop-only: Pinned Horizontal Timeline Slideshow (Netflix/Apple filmstrip)
    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const pinSection = timelinePinRef.current;
        const track = timelineTrackRef.current;
        if (!pinSection || !track) return;

        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - window.innerWidth + 160);

        const horizontalTween = gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: pinSection,
            start: "top top",
            end: () => `+=${Math.max(1200, getScrollDistance() * 1.15)}`,
            pin: true,
            scrub: 0.9,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const slideIdx = Math.min(
                TIMELINE_EVENTS.length - 1,
                Math.floor(self.progress * TIMELINE_EVENTS.length),
              );
              setActiveTimelineSlide(slideIdx);
            },
          },
        });

        gsap.fromTo(
          ".timeline-progress-fill",
          { scaleX: 0.08 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: pinSection,
              start: "top top",
              end: () => `+=${Math.max(1200, getScrollDistance() * 1.15)}`,
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          },
        );

        return () => {
          horizontalTween.kill();
        };
      },
    );

    return () => {
      mm.revert();
      trackingCtx.revert();
    };
  }, []);

  const completedHabitsCount =
    Object.values(checkedHabits).filter(Boolean).length;

  return (
    <div ref={containerRef} className="relative min-h-screen bg-bg-primary">
      {/* Subtle cinematic film-grain texture */}
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none fixed inset-0 z-20 opacity-45"
      />

      <ScrollProgress
        activeChapterIndex={activeChapterIndex}
        showFloatingNav={showFloatingNav}
        onOpenChapters={() => setChaptersOpen(true)}
      />

      {/* Right-edge floating chapter scrubber rail (desktop) */}
      <aside
        aria-label="Chapter progress scrubber"
        className={`fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 transition-opacity duration-300 xl:flex ${
          showFloatingNav ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {DOCUMENTARY_CHAPTERS.map((chapter, index) => {
          const isActive = index === activeChapterIndex;
          return (
            <button
              key={chapter.slug}
              type="button"
              onClick={() => scrollToSection(chapter.slug)}
              aria-label={`Jump to chapter ${chapter.number}: ${chapter.title}`}
              className="group flex cursor-pointer items-center gap-2.5"
            >
              <span
                className={`font-mono text-[10px] tracking-[1.3px] transition-all duration-200 ${
                  isActive
                    ? "translate-x-0 text-accent-red-soft opacity-100"
                    : "translate-x-2 text-text-secondary opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                }`}
              >
                {chapter.number}
              </span>
              <span
                className={`block h-[2px] transition-all duration-300 ${
                  isActive
                    ? "w-7 bg-accent-red"
                    : "w-3 bg-border-muted group-hover:w-5 group-hover:bg-text-primary"
                }`}
              />
            </button>
          );
        })}
      </aside>

      <InteractiveCaseRoom
        discoveredClues={discoveredClues}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled((prev) => !prev)}
        onOpenChapters={() => setChaptersOpen(true)}
        onInspectClue={handleInspectClue}
        onScrollToStory={() => scrollToSection("newspaper-story")}
      />

      <main>
        {/* INTERACTIVE NEWSPAPER STORY BEAT — Part 01 of 02 */}
        <InteractiveNewspaperBeat
          soundEnabled={soundEnabled}
          onOpenFullEvidence={(idx) => {
            markClue("timeline");
            setActiveTimelineModal(idx);
          }}
          onJumpToSafety={() => scrollToSection("chapter-08")}
        />
        {/* 01 — OPENING (Apple-style scrubbed word-by-word reveal) */}
        <section
          id="chapter-01"
          data-chapter-index={0}
          className="scroll-mt-16 bg-bg-primary px-6 py-24 sm:px-12 lg:px-[100px] lg:py-[140px]"
        >
          <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-10">
            <button
              type="button"
              onClick={() => setChaptersOpen(true)}
              className="w-fit cursor-pointer font-mono text-[11px] tracking-[1.4px] text-accent-red-soft transition-opacity hover:opacity-80"
            >
              01 / OPENING
            </button>

            <h2 className="font-display text-[48px] leading-[0.95] text-text-primary sm:text-[66px] lg:text-[84px]">
              {OPENING_LINES.map((line, lineIdx) => (
                <span key={lineIdx} className="block">
                  {line.map((word, wordIdx) => {
                    const isAccent =
                      lineIdx === 2 && (word === "EXPOSES" || word === "US?");
                    return (
                      <span
                        key={`${lineIdx}-${wordIdx}`}
                        className={`scrub-word mr-[0.22em] inline-block will-change-transform ${
                          isAccent ? "text-accent-red-soft" : "text-text-primary"
                        }`}
                      >
                        {word}
                      </span>
                    );
                  })}
                </span>
              ))}
            </h2>

            <div className="reveal-up flex flex-col gap-8 border-t border-border-subtle/70 pt-8 lg:flex-row lg:gap-[100px]">
              <div className="flex shrink-0 flex-col gap-1 lg:w-[300px]">
                <p className="font-mono text-[11px] tracking-[1.4px] text-accent-red-soft">
                  22 SEPTEMBER 2023
                </p>
                <p className="text-2xl text-text-primary">The breach begins.</p>
              </div>

              <div className="flex flex-1 flex-col gap-6 text-text-secondary">
                <p className="text-base leading-[1.6] sm:text-[18px]">
                  In September 2023, a ransomware attack disrupted the
                  Philippine Health Insurance Corporation. What followed was
                  more than a system outage. It was a crisis of privacy, public
                  trust, and responsibility.
                </p>
                <p className="font-mono text-[11px] tracking-[1.4px]">
                  THIS IS THE STORY BEHIND THE HEADLINES.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 02 — BACKGROUND */}
        <section
          id="chapter-02"
          data-chapter-index={1}
          className="scroll-mt-16 bg-bg-secondary px-6 py-24 sm:px-12 lg:p-[100px]"
        >
          <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-10">
            <button
              type="button"
              onClick={() => setChaptersOpen(true)}
              className="w-fit cursor-pointer font-mono text-[11px] tracking-[1.4px] text-accent-red-soft transition-opacity hover:opacity-80"
            >
              02 / BACKGROUND
            </button>

            <div className="reveal-up flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-20">
              <h2 className="font-display text-[52px] leading-none text-text-primary sm:text-[68px] lg:w-[650px] lg:shrink-0 lg:text-[76px]">
                A PUBLIC PROMISE.
                <br />A PERSONAL RECORD.
              </h2>
              <p className="flex-1 text-base leading-[1.55] text-text-secondary sm:text-[18px]">
                To understand what was at stake, start with the institution
                people rely on.
              </p>
            </div>

            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="flex flex-col gap-3.5 lg:col-span-6">
                <div className="bg-photo-frame relative aspect-[620/410] w-full overflow-hidden bg-bg-panel">
                  <Image
                    src="/images/institutional-exterior.png"
                    alt="Illustrative reconstruction of an institutional building exterior"
                    fill
                    sizes="(max-width: 1024px) 100vw, 620px"
                    className="parallax-photo object-cover"
                  />
                </div>
                <p className="font-mono text-[11px] tracking-[1.4px] text-text-secondary">
                  ILLUSTRATIVE RECONSTRUCTION / NOT AN INCIDENT PHOTOGRAPH
                </p>
              </div>

              <div className="reveal-up flex flex-col gap-6 lg:col-span-6">
                <h3 className="font-display text-[34px] leading-none text-text-primary">
                  WHAT IS PHILHEALTH?
                </h3>
                <p className="text-base leading-[1.55] text-text-secondary sm:text-[18px]">
                  PhilHealth administers the Philippines&apos; national health
                  insurance program, helping members access financial protection
                  for healthcare.
                </p>

                <div className="h-px w-full bg-border-subtle" />

                <p className="font-mono text-[11px] tracking-[1.4px] text-text-primary">
                  THE INFORMATION BEHIND THE SERVICE
                </p>
                <p className="text-base leading-[1.55] text-text-secondary sm:text-[17px]">
                  Membership records can involve names, contact details,
                  identifiers, contributions, and information connected to
                  healthcare claims.
                </p>

                <div className="border-l-2 border-accent-red py-1 pl-5">
                  <p className="text-sm leading-[1.55] text-text-primary">
                    What an agency holds is not the same as what was confirmed
                    exposed. This documentary keeps that distinction clear.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 03 — TIMELINE (Pinned Horizontal Filmstrip Slideshow on Desktop) */}
        <section
          ref={timelinePinRef}
          id="chapter-03"
          data-chapter-index={2}
          className="scroll-mt-16 overflow-hidden bg-bg-primary px-6 py-20 sm:px-12 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:px-[100px] lg:py-16"
        >
          <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setChaptersOpen(true)}
                className="cursor-pointer font-mono text-[11px] tracking-[1.4px] text-accent-red-soft transition-opacity hover:opacity-80"
              >
                03 / TIMELINE
              </button>
              <div className="flex items-center gap-4 font-mono text-[11px] tracking-[1.4px] text-text-secondary">
                <span className="hidden lg:inline">
                  SCROLL TO ADVANCE DOSSIER ·{" "}
                  <span className="text-text-primary">
                    0{activeTimelineSlide + 1} / 0{TIMELINE_EVENTS.length}
                  </span>
                </span>
                <span className="lg:hidden">SELECT AN EVENT TO INSPECT +</span>
              </div>
            </div>

            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <h2 className="font-display text-[52px] leading-none text-text-primary sm:text-[68px] lg:text-[78px]">
                A BREACH, DAY BY DAY.
              </h2>
              <p className="max-w-md text-sm leading-[1.55] text-text-secondary sm:text-base">
                From the first disruption to the confirmation of exposed
                information. Follow the public record.
              </p>
            </div>

            {/* Scrubbed timeline progress rail */}
            <div className="relative h-[2px] w-full bg-border-subtle">
              <div className="timeline-progress-fill h-full w-full origin-left bg-accent-red" />
            </div>
          </div>

          {/* Horizontal track on lg+, clean vertical stack on mobile */}
          <div
            ref={timelineTrackRef}
            className="mx-auto mt-10 flex w-full max-w-[1240px] flex-col gap-6 will-change-transform lg:mx-0 lg:max-w-none lg:flex-row lg:gap-8 lg:pl-[max(0px,calc((100vw-1440px)/2))]"
          >
            {TIMELINE_EVENTS.map((event, index) => {
              const isHighlighted = index === activeTimelineSlide;
              return (
                <article
                  key={event.id}
                  className={`group relative flex flex-col justify-between gap-6 border p-7 transition-colors duration-300 sm:p-9 lg:w-[540px] lg:shrink-0 ${
                    isHighlighted
                      ? "border-accent-red/70 bg-bg-panel"
                      : "border-border-subtle bg-bg-secondary/80 hover:border-border-muted"
                  }`}
                >
                  {/* Subtle giant watermark date */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-4 right-6 font-display text-[96px] leading-none text-text-primary/[0.035] select-none"
                  >
                    0{index + 1}
                  </span>

                  <div className="relative z-10 flex flex-col gap-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[11px] tracking-[1.4px] text-accent-red-soft">
                        EVIDENCE / {event.indexLabel}
                      </span>
                      <span className="border border-evidence-gold/40 px-2 py-0.5 font-mono text-[10px] tracking-[1.2px] text-evidence-gold">
                        CONFIRMED
                      </span>
                    </div>

                    <div className="flex items-baseline gap-3">
                      <p className="font-display text-[56px] leading-none text-text-primary">
                        {event.shortDate}
                      </p>
                      <p className="font-mono text-[12px] tracking-[1.4px] text-text-secondary">
                        {event.year}
                      </p>
                    </div>

                    <h3 className="font-display text-[32px] leading-none text-text-primary">
                      {event.title}
                    </h3>

                    <p className="text-base leading-[1.6] text-text-secondary">
                      {event.summary}
                    </p>
                  </div>

                  <div className="relative z-10 flex flex-col gap-4 border-t border-border-subtle pt-5">
                    <p className="font-mono text-[11px] tracking-[1.3px] text-text-secondary">
                      {event.sourceBadge}
                    </p>

                    <button
                      type="button"
                      onClick={() => setActiveTimelineModal(index)}
                      className={`flex w-full cursor-pointer items-center justify-between px-5 py-4 font-mono text-[11px] tracking-[1.3px] text-text-primary transition-colors ${
                        isHighlighted
                          ? "bg-accent-red hover:bg-[#991f25]"
                          : "bg-bg-elevated hover:bg-accent-red"
                      }`}
                    >
                      <span>OPEN EVIDENCE DOSSIER</span>
                      <span aria-hidden="true">+</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mx-auto mt-8 w-full max-w-[1240px]">
            <p className="font-mono text-[11px] tracking-[1.4px] text-text-secondary">
              SOURCE NOTE / DATES FOLLOW OFFICIAL STATEMENTS. EARLY ASSURANCES
              ARE NOT FINAL FINDINGS.
            </p>
          </div>
        </section>

        {/* 04 — THE ATTACK (Scrubbed 3-stage progression) */}
        <section
          id="chapter-04"
          data-chapter-index={3}
          className="scroll-mt-16 bg-bg-panel px-6 py-24 sm:px-12 lg:p-[100px]"
        >
          <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setChaptersOpen(true)}
                className="cursor-pointer font-mono text-[11px] tracking-[1.4px] text-accent-red-soft transition-opacity hover:opacity-80"
              >
                04 / THE ATTACK
              </button>
              <span className="border border-border-subtle px-2.5 py-1 font-mono text-[10px] tracking-[1.3px] text-text-secondary">
                GENERAL EXPLANATION · NON-OPERATIONAL
              </span>
            </div>

            <div className="reveal-up flex flex-col gap-8 lg:flex-row lg:gap-[100px]">
              <div className="flex shrink-0 flex-col gap-4 lg:w-[530px]">
                <h2 className="font-display text-[60px] leading-none text-text-primary sm:text-[78px] lg:text-[90px]">
                  THE NAME
                  <br />
                  WAS MEDUSA.
                </h2>
                <p className="font-mono text-[11px] tracking-[1.4px] text-text-secondary">
                  RANSOMWARE / A TOOL OF EXTORTION
                </p>
              </div>

              <div className="flex flex-1 flex-col gap-6">
                <h3 className="font-display text-[31px] leading-none text-text-primary">
                  A digital hostage situation.
                </h3>
                <p className="text-base leading-[1.55] text-text-secondary sm:text-[18px]">
                  Ransomware is malicious software that can lock or encrypt
                  files. Attackers demand payment to restore access and may also
                  threaten to publish stolen information.
                </p>
                <p className="text-base leading-[1.55] text-text-secondary">
                  PhilHealth identified the malware involved as Medusa. The
                  sequence below explains a common ransomware pattern, not a
                  verified reconstruction of how this attack began.
                </p>
              </div>
            </div>

            {/* Scrubbed 3-stage ransomware timeline */}
            <div className="attack-stages-wrap flex flex-col gap-6">
              <div className="relative h-[2px] w-full bg-border-subtle">
                <div className="attack-progress-fill h-full w-full origin-left bg-accent-red" />
              </div>

              <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                {RANSOMWARE_STAGES.map((stage) => (
                  <div
                    key={stage.number}
                    className="attack-stage-card flex flex-col gap-5 border border-border-subtle/70 bg-bg-secondary/60 p-7"
                  >
                    <div className="flex items-center justify-between">
                      <p className="font-mono text-[11px] tracking-[1.4px] text-accent-red-soft">
                        STAGE {stage.number}
                      </p>
                      <span className="size-2 rounded-full bg-accent-red" />
                    </div>
                    <h4 className="font-display text-[36px] leading-none text-text-primary">
                      {stage.title}
                    </h4>
                    <p className="text-base leading-[1.55] text-text-secondary sm:text-[17px]">
                      {stage.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="reveal-up flex flex-col gap-3 border-l-2 border-accent-red bg-bg-tint-crimson px-7 py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:gap-10">
                <p className="shrink-0 font-mono text-[11px] tracking-[1.4px] text-accent-red-soft">
                  THE DOUBLE THREAT
                </p>
                <p className="text-base leading-[1.55] text-text-primary">
                  Restoring a system does not undo a data leak. Availability and
                  confidentiality are different risks.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  markClue("medusa");
                  playUiSound("open", soundEnabled);
                  setMedusaModalOpen(true);
                }}
                className="shrink-0 cursor-pointer bg-accent-red px-4 py-3 font-mono text-[11px] tracking-[1.3px] text-text-primary transition-colors hover:bg-[#991f25]"
              >
                LAUNCH TERMINAL DEMO →
              </button>
            </div>
          </div>
        </section>

        {/* 05 — EXPOSED DATA (PRIVACY RISK EXPLORER) */}
        <section
          id="chapter-05"
          data-chapter-index={4}
          className="scroll-mt-16 bg-bg-primary px-6 py-24 sm:px-12 lg:p-[100px]"
        >
          <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-10">
            <button
              type="button"
              onClick={() => setChaptersOpen(true)}
              className="w-fit cursor-pointer font-mono text-[11px] tracking-[1.4px] text-accent-red-soft transition-opacity hover:opacity-80"
            >
              05 / EXPOSED DATA
            </button>

            <div className="reveal-up flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-20">
              <h2 className="font-display text-[54px] leading-none text-text-primary sm:text-[70px] lg:w-[650px] lg:shrink-0 lg:text-[80px]">
                NOT JUST DATA.
                <br />
                PIECES OF A LIFE.
              </h2>
              <p className="flex-1 text-base leading-[1.55] text-text-secondary sm:text-[18px]">
                The risk is what someone can do with information. Explore
                potential misuse, and the steps that reduce harm.
              </p>
            </div>

            <div className="reveal-up flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-12">
              <div className="flex w-full shrink-0 flex-col lg:w-[340px]">
                <p className="pb-3 font-mono text-[11px] tracking-[1.4px] text-text-secondary">
                  SELECT A CATEGORY
                </p>
                {RISK_CATEGORIES.map((category) => {
                  const isActive = category.id === selectedRisk;
                  return (
                    <motion.button
                      key={category.id}
                      type="button"
                      whileHover={{ x: 4 }}
                      onClick={() => setSelectedRisk(category.id)}
                      className={`flex w-full cursor-pointer items-center gap-4 border-t border-border-subtle px-5 py-7 text-left transition-colors ${
                        isActive
                          ? "bg-accent-red text-text-primary"
                          : "bg-transparent text-text-primary hover:bg-bg-elevated"
                      }`}
                    >
                      <span
                        className={`font-mono text-[11px] tracking-[1.4px] ${
                          isActive ? "text-text-primary" : "text-text-secondary"
                        }`}
                      >
                        {category.number}
                      </span>
                      <span className="flex-1 text-[17px]">
                        {category.listLabel}
                      </span>
                      <span aria-hidden="true" className="text-lg">
                        ↗
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              <div className="flex flex-1 flex-col gap-6 border border-border-subtle/70 bg-bg-elevated px-7 py-8 sm:px-10 sm:py-9">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[1.4px]">
                  <span className="text-accent-red-soft">
                    RISK FILE / {currentRisk.number}
                  </span>
                  <span className="text-text-secondary">
                    NO PERSONAL DATA DISPLAYED
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentRisk.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col gap-6"
                  >
                    <h3 className="font-display text-[44px] leading-none text-text-primary sm:text-[58px]">
                      {currentRisk.headlineLines[0]}
                      <br />
                      {currentRisk.headlineLines[1]}
                    </h3>

                    <p className="text-base leading-[1.55] text-text-secondary sm:text-[17px]">
                      {currentRisk.summary}
                    </p>

                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10">
                      <div className="flex flex-col gap-3">
                        <p className="font-mono text-[11px] tracking-[1.4px] text-accent-red-soft">
                          POTENTIAL MISUSE
                        </p>
                        <p className="text-base leading-[1.55] text-text-primary">
                          {currentRisk.misuse}
                        </p>
                      </div>
                      <div className="flex flex-col gap-3">
                        <p className="font-mono text-[11px] tracking-[1.4px] text-accent-red-soft">
                          PROTECTIVE ACTION
                        </p>
                        <p className="text-base leading-[1.55] text-text-primary">
                          {currentRisk.action}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="border-t border-border-subtle pt-5">
                  <button
                    type="button"
                    onClick={() => setRiskModalOpen(true)}
                    className="cursor-pointer font-mono text-[11px] tracking-[1.4px] text-text-primary transition-colors hover:text-accent-red-soft"
                  >
                    OPEN FULL RISK EXPLORER PANEL ↗
                  </button>
                </div>
              </div>
            </div>

            <p className="font-mono text-[11px] tracking-[1.4px] text-text-secondary">
              EDUCATIONAL RISK CATEGORIES / NOT A RECORD-BY-RECORD INVENTORY OF
              THE LEAK
            </p>
          </div>
        </section>

        {/* 06 — HUMAN IMPACT (Beat-by-beat scroll spotlight + sticky portrait) */}
        <section
          id="chapter-06"
          data-chapter-index={5}
          className="scroll-mt-16 bg-bg-secondary px-6 py-24 sm:px-12 lg:p-[100px]"
        >
          <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-10">
            <button
              type="button"
              onClick={() => setChaptersOpen(true)}
              className="w-fit cursor-pointer font-mono text-[11px] tracking-[1.4px] text-accent-red-soft transition-opacity hover:opacity-80"
            >
              06 / HUMAN IMPACT
            </button>

            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-20">
              <div className="flex flex-col gap-7 lg:col-span-6">
                <h2 className="reveal-up font-display text-[54px] leading-none text-text-primary sm:text-[68px] lg:text-[76px]">
                  BEHIND EVERY
                  <br />
                  RECORD, A PERSON.
                </h2>

                <p className="reveal-up text-xl leading-[1.55] text-text-primary sm:text-[23px]">
                  A breach can outlast the outage.
                </p>

                <p className="reveal-up text-base leading-[1.55] text-text-secondary sm:text-[17px]">
                  Exposure may create consequences long after systems return.
                  These are potential harms, not accounts of identified victims.
                </p>

                <div className="flex flex-col gap-5 pt-4">
                  {HUMAN_IMPACT_RISKS.map((risk, idx) => {
                    const isFocused = idx === activeImpactBeat;
                    return (
                      <div
                        key={risk.title}
                        className={`impact-beat flex flex-col gap-2.5 border-l-2 py-5 pl-6 transition-all duration-300 ${
                          isFocused
                            ? "border-accent-red bg-bg-panel/90 opacity-100"
                            : "border-border-subtle bg-transparent opacity-55 hover:opacity-90"
                        }`}
                      >
                        <p className="font-mono text-[10px] tracking-[1.4px] text-accent-red-soft">
                          HYPOTHETICAL RISK / {risk.number}
                        </p>
                        <h3 className="font-display text-[28px] leading-none text-text-primary">
                          {risk.title}
                        </h3>
                        <p className="text-base leading-[1.55] text-text-secondary">
                          {risk.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-3.5 lg:sticky lg:top-24 lg:col-span-6">
                <div className="relative aspect-[570/650] w-full overflow-hidden bg-bg-panel">
                  <Image
                    src="/images/anonymous-commuter.png"
                    alt="Illustrative silhouette of an anonymous commuter representing everyday people affected by privacy risks"
                    fill
                    sizes="(max-width: 1024px) 100vw, 570px"
                    className="parallax-photo object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg-secondary/70 via-transparent to-transparent"
                  />
                </div>
                <p className="font-mono text-[11px] tracking-[1.4px] text-text-secondary">
                  ILLUSTRATIVE IMAGE / NO VICTIM IS DEPICTED
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 07 — ACCOUNTABILITY */}
        <section
          id="chapter-07"
          data-chapter-index={6}
          className="scroll-mt-16 bg-bg-primary px-6 py-24 sm:px-12 lg:p-[100px]"
        >
          <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-10">
            <button
              type="button"
              onClick={() => setChaptersOpen(true)}
              className="w-fit cursor-pointer font-mono text-[11px] tracking-[1.4px] text-accent-red-soft transition-opacity hover:opacity-80"
            >
              07 / ACCOUNTABILITY
            </button>

            <div className="reveal-up flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-[100px]">
              <h2 className="font-display text-[54px] leading-none text-text-primary sm:text-[68px] lg:w-[650px] lg:shrink-0 lg:text-[78px]">
                TRUST IS NOT
                <br />A SECURITY CONTROL.
              </h2>

              <div className="flex flex-1 flex-col gap-6">
                <p className="text-lg leading-[1.55] text-text-primary sm:text-[21px]">
                  Privacy is an institutional responsibility, not a burden
                  people should carry alone.
                </p>
                <p className="text-base leading-[1.55] text-text-secondary">
                  The Data Privacy Act requires appropriate safeguards. The NPC
                  announced an investigation following the breach. An
                  investigation is not itself a finding of liability.
                </p>
              </div>
            </div>

            <div className="stagger-group grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {ACCOUNTABILITY_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="stagger-item group flex flex-col gap-5 border-t border-border-subtle pt-6 transition-colors hover:border-accent-red"
                >
                  <p className="font-mono text-[11px] tracking-[1.4px] text-accent-red-soft">
                    {pillar.number}
                  </p>
                  <h3 className="font-display text-[30px] leading-none text-text-primary">
                    {pillar.title}
                  </h3>
                  <p className="text-base leading-[1.55] text-text-secondary">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <p className="font-mono text-[11px] tracking-[1.4px] text-text-secondary">
              FRAMEWORK / DATA PRIVACY ACT OF 2012 · NPC PUBLIC STATEMENTS [02,
              04, 05]
            </p>
          </div>
        </section>

        {/* 08 — MOVING FORWARD */}
        <section
          id="chapter-08"
          data-chapter-index={7}
          className="scroll-mt-16 bg-bg-tint-dark px-6 py-24 sm:px-12 lg:p-[100px]"
        >
          <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => setChaptersOpen(true)}
                className="cursor-pointer font-mono text-[11px] tracking-[1.4px] text-accent-red-soft transition-opacity hover:opacity-80"
              >
                08 / MOVING FORWARD
              </button>
              <span className="font-mono text-[11px] tracking-[1.3px] text-text-secondary">
                CHECKLIST PROGRESS · {completedHabitsCount} /{" "}
                {SAFETY_HABITS.length}
              </span>
            </div>

            <h2 className="reveal-up font-display text-[56px] leading-none text-text-primary sm:text-[74px] lg:text-[88px]">
              THE BREACH IS HISTORY.
              <br />
              PRIVACY IS STILL AT STAKE.
            </h2>

            {/* Story Thread Part 02 of 02 — The Boy Practicing Safe Digital Habits */}
            <div className="reveal-up grid grid-cols-1 items-center gap-8 border border-border-subtle bg-bg-panel/90 p-6 sm:p-8 lg:grid-cols-12">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-bg-primary lg:col-span-5">
                <Image
                  src="/images/boy-safe-habits.jpg"
                  alt="Illustrative artwork of a Filipino student practicing digital safety with multi-factor authentication and a checklist"
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="parallax-photo object-cover"
                />
              </div>
              <div className="flex flex-col gap-4 lg:col-span-7">
                <p className="font-mono text-[10px] tracking-[1.4px] text-evidence-gold">
                  STORY THREAD · PART 02 OF 02 · WHAT HE CAN DO NOW
                </p>
                <h3 className="font-display text-[36px] leading-none text-text-primary sm:text-[46px]">
                  FROM READING THE NEWS TO PROTECTING HIS OWN ACCOUNTS.
                </h3>
                <p className="text-base leading-[1.6] text-text-secondary">
                  You cannot undo an exposure — but you can make the next
                  phishing attempt, impersonation call, or password reuse attack
                  far harder. Mark each habit below to build his protection
                  plan.
                </p>
                <div className="flex flex-col gap-2 pt-2">
                  <div className="flex items-center justify-between font-mono text-[11px] tracking-[1.3px]">
                    <span className="text-text-secondary">
                      PERSONAL SAFETY READINESS
                    </span>
                    <span className="text-evidence-gold">
                      {completedHabitsCount === SAFETY_HABITS.length
                        ? "ALL 3 HABITS ACTIVE"
                        : `${completedHabitsCount} OF ${SAFETY_HABITS.length} HABITS ACTIVE`}
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden bg-border-subtle">
                    <div
                      className="h-full bg-evidence-gold transition-all duration-300"
                      style={{
                        width: `${(completedHabitsCount / SAFETY_HABITS.length) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Practical digital safety checklist */}
            <div className="stagger-group grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
              {SAFETY_HABITS.map((habit) => {
                const isChecked = Boolean(checkedHabits[habit.id]);
                return (
                  <div
                    key={habit.id}
                    className={`stagger-item flex flex-col justify-between gap-6 border-t pt-6 transition-colors ${
                      isChecked ? "border-accent-red" : "border-border-subtle"
                    }`}
                  >
                    <div className="flex flex-col gap-5">
                      <p className="font-mono text-[11px] tracking-[1.4px] text-accent-red-soft">
                        {habit.number}
                      </p>
                      <h3 className="font-display text-[32px] leading-none text-text-primary">
                        {habit.title}
                      </h3>
                      <p className="text-base leading-[1.55] text-text-secondary">
                        {habit.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={isChecked}
                      onClick={() => toggleHabit(habit.id)}
                      className={`inline-flex w-fit cursor-pointer items-center gap-2.5 border px-3.5 py-2 font-mono text-[11px] tracking-[1.2px] transition-colors ${
                        isChecked
                          ? "border-accent-red bg-accent-red/20 text-text-primary"
                          : "border-border-subtle text-text-secondary hover:border-text-primary hover:text-text-primary"
                      }`}
                    >
                      <span
                        className={`flex size-4 items-center justify-center border ${
                          isChecked
                            ? "border-accent-red bg-accent-red text-text-primary"
                            : "border-border-muted"
                        }`}
                      >
                        {isChecked ? <Check className="size-3" /> : null}
                      </span>
                      <span>
                        {isChecked ? "HABIT COMMITTED" : "MARK AS PRACTICED"}
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* 3-Question Challenge CTA */}
            <div className="reveal-up flex flex-col gap-6 border border-border-subtle/70 bg-bg-surface-warm px-7 py-8 lg:flex-row lg:items-center lg:gap-20 lg:px-9">
              <div className="flex flex-1 flex-col gap-2.5">
                <p className="font-mono text-[11px] tracking-[1.4px] text-accent-red-soft">
                  PUT YOUR INSTINCTS TO THE TEST
                </p>
                <h3 className="font-display text-[34px] leading-none text-text-primary sm:text-[38px]">
                  WOULD YOU SPOT THE NEXT THREAT?
                </h3>
                <p className="text-base leading-[1.55] text-text-secondary">
                  Three questions. Everyday decisions. No personal data
                  collected.
                </p>
              </div>

              <motion.button
                type="button"
                whileHover={{ x: 3 }}
                whileTap={{ scale: 0.985 }}
                onClick={() => setChallengeOpen(true)}
                className="flex w-full shrink-0 cursor-pointer items-center justify-between bg-accent-red px-6 py-5 font-mono text-[12px] tracking-[1.3px] text-text-primary transition-colors hover:bg-[#991f25] lg:w-[360px]"
              >
                <span>TAKE THE 3-QUESTION CHALLENGE</span>
                <span aria-hidden="true">→</span>
              </motion.button>
            </div>

            {/* Closing advocacy statement */}
            <div className="reveal-up flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
              <p className="font-display text-[26px] leading-none text-text-primary sm:text-[30px]">
                PROTECT YOUR INFORMATION. EXPECT BETTER PROTECTION.
              </p>
              <a
                href="https://privacy.gov.ph/"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 py-3 font-mono text-[11px] tracking-[1.4px] text-text-primary transition-colors hover:text-accent-red-soft"
              >
                PRIVACY RESOURCES ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* SOURCES & CREDITS FOOTER */}
      <footer className="border-t border-border-subtle bg-bg-primary px-6 pt-16 pb-10 sm:px-12 lg:px-[100px] lg:pt-[70px]">
        <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-8">
          <div className="flex flex-col gap-12 lg:flex-row lg:gap-20">
            <div className="flex shrink-0 flex-col gap-4 lg:w-[340px]">
              <p className="font-mono text-[11px] tracking-[1.4px] text-accent-red-soft">
                THE PUBLIC RECORD
              </p>
              <h2 className="font-display text-[44px] leading-none text-text-primary sm:text-[49px]">
                SOURCES,
                <br />
                NOT SPECULATION.
              </h2>
              <p className="text-sm leading-[1.55] text-text-secondary">
                A retrospective educational experience. Official statements are
                dated and attributed; general risks are identified as such.
              </p>
              <div className="flex items-center gap-6 pt-2 font-mono text-[11px] tracking-[1.3px]">
                <Link
                  href="/sources"
                  className="text-text-primary underline underline-offset-4 hover:text-accent-red-soft"
                >
                  FULL ARCHIVE ↗
                </Link>
                <Link
                  href="/about"
                  className="text-text-secondary underline underline-offset-4 hover:text-text-primary"
                >
                  ABOUT PROJECT
                </Link>
              </div>
            </div>

            <div className="flex flex-1 flex-col">
              {OFFICIAL_SOURCES.map((source, index) => (
                <a
                  key={source.id}
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-5 border-t border-border-subtle py-4 transition-colors hover:bg-bg-secondary/60"
                >
                  <span className="font-mono text-[11px] tracking-[1.4px] text-accent-red-soft">
                    0{index + 1}
                  </span>
                  <span className="flex-1 text-sm leading-[1.55] text-text-primary transition-colors group-hover:text-accent-red-soft">
                    {source.title}
                  </span>
                  <span className="shrink-0 font-mono text-[11px] tracking-[1.4px] text-text-secondary">
                    {source.publishedAt} ↗
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-6 border-t border-border-subtle pt-7 lg:flex-row lg:gap-20">
            <p className="shrink-0 font-display text-[26px] leading-none text-text-primary lg:w-[340px]">
              AFTER THE BREACH
            </p>
            <div className="flex flex-1 flex-col gap-3">
              <p className="text-xs leading-[1.55] text-text-secondary">
                Independent educational concept (BSIT 4-1 — Group 2). Not
                affiliated with PhilHealth, DICT, or the NPC. No leaked records
                are displayed, hosted, or linked. Photographs are illustrative
                reconstructions, not evidence of the incident.
              </p>
              <button
                type="button"
                onClick={() => scrollToSection("top")}
                className="w-fit cursor-pointer font-mono text-[11px] tracking-[1.4px] text-text-primary transition-colors hover:text-accent-red-soft"
              >
                RETURN TO THE BEGINNING ↑
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Interactive Framer Motion Panels */}
      <ChapterIndexModal
        open={chaptersOpen}
        activeChapterIndex={activeChapterIndex}
        onClose={() => setChaptersOpen(false)}
        onSelectChapter={scrollToSection}
      />

      <TimelineEvidenceModal
        eventIndex={activeTimelineModal}
        onClose={() => setActiveTimelineModal(null)}
        onSelectIndex={(index) => setActiveTimelineModal(index)}
      />

      <MedusaTerminalModal
        open={medusaModalOpen}
        onClose={() => setMedusaModalOpen(false)}
      />

      <RiskExplorerModal
        open={riskModalOpen}
        activeCategory={selectedRisk}
        onSelectCategory={setSelectedRisk}
        onClose={() => setRiskModalOpen(false)}
      />

      <SafetyChallengeModal
        open={challengeOpen}
        onClose={() => setChallengeOpen(false)}
      />
    </div>
  );
}
