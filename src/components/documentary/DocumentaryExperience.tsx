"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";

import { OFFICIAL_SOURCES } from "@/content/sources";
import { TIMELINE_EVENTS } from "@/content/timeline";
import { RISK_CATEGORIES, type RiskCategoryId } from "@/content/risks";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { Hero } from "@/components/documentary/Hero";
import { ChapterIndexModal } from "@/components/documentary/ChapterIndexModal";
import { TimelineEvidenceModal } from "@/components/interactive/TimelineEvidenceModal";
import { RiskExplorerModal } from "@/components/interactive/RiskExplorerModal";
import { SafetyChallengeModal } from "@/components/interactive/SafetyChallengeModal";

gsap.registerPlugin(ScrollTrigger);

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
    title: "THE BELIEVABLE SCAM",
    description: "A message that knows your name can feel official.",
  },
  {
    title: "THE BORROWED IDENTITY",
    description: "Personal details may be reused to impersonate you.",
  },
  {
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

  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [showFloatingNav, setShowFloatingNav] = useState(false);

  const [chaptersOpen, setChaptersOpen] = useState(false);
  const [activeTimelineModal, setActiveTimelineModal] = useState<number | null>(
    null,
  );
  const [selectedRisk, setSelectedRisk] = useState<RiskCategoryId>("identity");
  const [riskModalOpen, setRiskModalOpen] = useState(false);
  const [challengeOpen, setChallengeOpen] = useState(false);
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

  const toggleHabit = (id: string) => {
    setCheckedHabits((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    // Always track active chapter & floating nav regardless of reduced motion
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
    }, root);

    // Rich Apple/Netflix GSAP ScrollTrigger choreography for motion-enabled users
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Hero scrubbed cinematic zoom & content lift
      gsap.to(".hero-bg-media img", {
        scale: 1.12,
        y: 72,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.to(".hero-content", {
        y: -42,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Editorial section heading & copy reveals
      gsap.utils.toArray<HTMLElement>(".reveal-up").forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
        });
      });

      // Staggered card / pillar / timeline row reveals
      gsap.utils.toArray<HTMLElement>(".stagger-group").forEach((group) => {
        const items = group.querySelectorAll(".stagger-item");
        if (!items.length) return;
        gsap.from(items, {
          y: 28,
          opacity: 0,
          duration: 0.7,
          stagger: 0.11,
          ease: "power3.out",
          scrollTrigger: {
            trigger: group,
            start: "top 82%",
            once: true,
          },
        });
      });

      // Scrubbed documentary photo parallax
      gsap.utils.toArray<HTMLElement>(".parallax-photo").forEach((img) => {
        gsap.fromTo(
          img,
          { scale: 1.09, yPercent: -5 },
          {
            scale: 1.02,
            yPercent: 5,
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
    });

    return () => {
      mm.revert();
      trackingCtx.revert();
    };
  }, []);

  const completedHabitsCount =
    Object.values(checkedHabits).filter(Boolean).length;

  return (
    <div ref={containerRef} className="relative min-h-screen bg-bg-primary">
      <ScrollProgress
        activeChapterIndex={activeChapterIndex}
        showFloatingNav={showFloatingNav}
        onOpenChapters={() => setChaptersOpen(true)}
      />

      <Hero
        activeChapterIndex={activeChapterIndex}
        onOpenChapters={() => setChaptersOpen(true)}
        onSelectChapter={scrollToSection}
      />

      <main>
        {/* 01 — OPENING */}
        <section
          id="chapter-01"
          data-chapter-index={0}
          className="scroll-mt-16 bg-bg-primary px-6 py-20 sm:px-12 lg:px-[100px] lg:py-[110px]"
        >
          <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-9">
            <button
              type="button"
              onClick={() => setChaptersOpen(true)}
              className="w-fit cursor-pointer font-mono text-[11px] tracking-[1.4px] text-accent-red-soft transition-opacity hover:opacity-80"
            >
              01 / OPENING
            </button>

            <h2 className="reveal-up font-display text-[48px] leading-none text-text-primary sm:text-[64px] lg:text-[78px]">
              WHAT HAPPENS WHEN
              <br />
              THE INFORMATION THAT PROTECTS US
              <br />
              BECOMES WHAT EXPOSES US?
            </h2>

            <div className="reveal-up flex flex-col gap-8 pt-2 lg:flex-row lg:gap-[100px]">
              <div className="flex shrink-0 flex-col gap-1 lg:w-[300px]">
                <p className="font-mono text-[11px] tracking-[1.4px] text-text-secondary">
                  22 SEPTEMBER 2023
                </p>
                <p className="text-2xl text-text-primary">The breach begins.</p>
              </div>

              <div className="flex flex-1 flex-col gap-6 text-text-secondary">
                <p className="text-base leading-[1.55] sm:text-[18px]">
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
          className="scroll-mt-16 bg-bg-secondary px-6 py-20 sm:px-12 lg:p-[100px]"
        >
          <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-9">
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
              <div className="reveal-up flex flex-col gap-3.5 lg:col-span-6">
                <div className="relative aspect-[620/410] w-full overflow-hidden bg-bg-panel">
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

        {/* 03 — TIMELINE */}
        <section
          id="chapter-03"
          data-chapter-index={2}
          className="scroll-mt-16 bg-bg-primary px-6 py-20 sm:px-12 lg:p-[100px]"
        >
          <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-9">
            <button
              type="button"
              onClick={() => setChaptersOpen(true)}
              className="w-fit cursor-pointer font-mono text-[11px] tracking-[1.4px] text-accent-red-soft transition-opacity hover:opacity-80"
            >
              03 / TIMELINE
            </button>

            <div className="reveal-up flex flex-col gap-6 lg:flex-row lg:items-end lg:gap-[100px]">
              <h2 className="font-display text-[56px] leading-none text-text-primary sm:text-[72px] lg:w-[650px] lg:shrink-0 lg:text-[84px]">
                A BREACH,
                <br />
                DAY BY DAY.
              </h2>
              <div className="flex flex-1 flex-col gap-5 text-text-secondary">
                <p className="text-base leading-[1.55] sm:text-[18px]">
                  From the first disruption to the confirmation of exposed
                  information. Follow the public record.
                </p>
                <p className="font-mono text-[11px] tracking-[1.4px]">
                  SELECT AN EVENT TO OPEN THE EVIDENCE +
                </p>
              </div>
            </div>

            <div className="stagger-group flex flex-col">
              {TIMELINE_EVENTS.map((event, index) => {
                const isFirst = index === 0;
                return (
                  <div
                    key={event.id}
                    className="stagger-item group flex flex-col gap-5 border-t border-border-subtle py-7 transition-colors hover:bg-bg-secondary/50 md:flex-row md:items-start md:gap-12"
                  >
                    <div className="flex shrink-0 flex-col md:w-[230px]">
                      <p
                        className={`font-display text-[42px] leading-none sm:text-[48px] ${
                          isFirst
                            ? "text-text-primary"
                            : "text-text-secondary group-hover:text-text-primary"
                        } transition-colors`}
                      >
                        {event.shortDate}
                      </p>
                      <p className="font-mono text-[11px] tracking-[1.4px] text-text-secondary">
                        {event.year}
                      </p>
                    </div>

                    <div className="flex flex-1 flex-col gap-3">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="font-display text-[29px] leading-none text-text-primary">
                          {event.title}
                        </h3>
                        <span className="border border-evidence-gold/40 px-2 py-0.5 font-mono text-[10px] tracking-[1.2px] text-evidence-gold">
                          CONFIRMED
                        </span>
                      </div>
                      <p className="text-base leading-[1.55] text-text-secondary sm:text-[17px]">
                        {event.summary}
                      </p>
                      <p className="font-mono text-[11px] tracking-[1.4px] text-text-secondary">
                        {event.sourceBadge}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveTimelineModal(index)}
                      aria-label={`Open evidence for ${event.fullDate}: ${event.title}`}
                      className={`flex size-12 shrink-0 cursor-pointer items-center justify-center text-2xl text-text-primary transition-colors ${
                        isFirst
                          ? "bg-accent-red hover:bg-[#991f25]"
                          : "bg-bg-elevated hover:bg-accent-red"
                      }`}
                    >
                      +
                    </button>
                  </div>
                );
              })}
            </div>

            <p className="font-mono text-[11px] tracking-[1.4px] text-text-secondary">
              SOURCE NOTE / DATES FOLLOW OFFICIAL STATEMENTS. EARLY ASSURANCES
              ARE NOT FINAL FINDINGS.
            </p>
          </div>
        </section>

        {/* 04 — THE ATTACK */}
        <section
          id="chapter-04"
          data-chapter-index={3}
          className="scroll-mt-16 bg-bg-panel px-6 py-20 sm:px-12 lg:p-[100px]"
        >
          <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-9">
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

            <div className="stagger-group grid grid-cols-1 gap-8 md:grid-cols-3">
              {RANSOMWARE_STAGES.map((stage) => (
                <div
                  key={stage.number}
                  className="stagger-item flex flex-col gap-5 border-t border-border-subtle pt-7"
                >
                  <p className="font-mono text-[11px] tracking-[1.4px] text-accent-red-soft">
                    {stage.number}
                  </p>
                  <h4 className="font-display text-[34px] leading-none text-text-primary">
                    {stage.title}
                  </h4>
                  <p className="text-base leading-[1.55] text-text-secondary sm:text-[17px]">
                    {stage.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="reveal-up flex flex-col gap-3 bg-bg-tint-crimson px-7 py-6 sm:flex-row sm:items-start sm:gap-10">
              <p className="shrink-0 font-mono text-[11px] tracking-[1.4px] text-accent-red-soft">
                THE DOUBLE THREAT
              </p>
              <p className="text-base leading-[1.55] text-text-primary">
                Restoring a system does not undo a data leak. Availability and
                confidentiality are different risks.
              </p>
            </div>
          </div>
        </section>

        {/* 05 — EXPOSED DATA (PRIVACY RISK EXPLORER) */}
        <section
          id="chapter-05"
          data-chapter-index={4}
          className="scroll-mt-16 bg-bg-primary px-6 py-20 sm:px-12 lg:p-[100px]"
        >
          <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-9">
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
              {/* Category selector list */}
              <div className="flex w-full shrink-0 flex-col lg:w-[340px]">
                <p className="pb-3 font-mono text-[11px] tracking-[1.4px] text-text-secondary">
                  SELECT A CATEGORY
                </p>
                {RISK_CATEGORIES.map((category) => {
                  const isActive = category.id === selectedRisk;
                  return (
                    <button
                      key={category.id}
                      type="button"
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
                    </button>
                  );
                })}
              </div>

              {/* Active risk detail card */}
              <div className="flex flex-1 flex-col gap-6 bg-bg-elevated px-7 py-8 sm:px-10 sm:py-9">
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
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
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

        {/* 06 — HUMAN IMPACT */}
        <section
          id="chapter-06"
          data-chapter-index={5}
          className="scroll-mt-16 bg-bg-secondary px-6 py-20 sm:px-12 lg:p-[100px]"
        >
          <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-9">
            <button
              type="button"
              onClick={() => setChaptersOpen(true)}
              className="w-fit cursor-pointer font-mono text-[11px] tracking-[1.4px] text-accent-red-soft transition-opacity hover:opacity-80"
            >
              06 / HUMAN IMPACT
            </button>

            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-20">
              <div className="flex flex-col gap-6 lg:col-span-6">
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

                <div className="stagger-group flex flex-col gap-5 pt-2">
                  {HUMAN_IMPACT_RISKS.map((risk) => (
                    <div
                      key={risk.title}
                      className="stagger-item flex flex-col gap-2 border-t border-border-subtle pt-5"
                    >
                      <h3 className="font-display text-[25px] leading-none text-text-primary">
                        {risk.title}
                      </h3>
                      <p className="text-base leading-[1.55] text-text-secondary">
                        {risk.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="reveal-up flex flex-col gap-3.5 lg:sticky lg:top-24 lg:col-span-6">
                <div className="relative aspect-[570/650] w-full overflow-hidden bg-bg-panel">
                  <Image
                    src="/images/anonymous-commuter.png"
                    alt="Illustrative silhouette of an anonymous commuter representing everyday people affected by privacy risks"
                    fill
                    sizes="(max-width: 1024px) 100vw, 570px"
                    className="parallax-photo object-cover"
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
          className="scroll-mt-16 bg-bg-primary px-6 py-20 sm:px-12 lg:p-[100px]"
        >
          <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-9">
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
                  className="stagger-item flex flex-col gap-5 border-t border-border-subtle pt-6"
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
          className="scroll-mt-16 bg-bg-tint-dark px-6 py-20 sm:px-12 lg:p-[100px]"
        >
          <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-9">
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

            <p className="reveal-up text-lg leading-[1.55] text-text-secondary sm:text-[20px]">
              You cannot undo an exposure. You can make the next attempt harder.
            </p>

            {/* Practical digital safety checklist */}
            <div className="stagger-group grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
              {SAFETY_HABITS.map((habit) => {
                const isChecked = Boolean(checkedHabits[habit.id]);
                return (
                  <div
                    key={habit.id}
                    className="stagger-item flex flex-col justify-between gap-6 border-t border-border-subtle pt-6"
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
            <div className="reveal-up flex flex-col gap-6 bg-bg-surface-warm px-7 py-8 lg:flex-row lg:items-center lg:gap-20 lg:px-9">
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

              <button
                type="button"
                onClick={() => setChallengeOpen(true)}
                className="flex w-full shrink-0 cursor-pointer items-center justify-between bg-accent-red px-6 py-5 font-mono text-[12px] tracking-[1.3px] text-text-primary transition-colors hover:bg-[#991f25] lg:w-[360px]"
              >
                <span>TAKE THE 3-QUESTION CHALLENGE</span>
                <span aria-hidden="true">→</span>
              </button>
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
