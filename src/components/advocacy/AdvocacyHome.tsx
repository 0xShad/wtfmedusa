"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  CalendarCheck,
  CheckSquare,
  ExternalLink,
  Gamepad2,
  Monitor,
  Newspaper,
  PhoneCall,
  Shield,
  Smartphone,
  Square,
} from "lucide-react";
import {
  CYBER_THREATS,
  FAMILY_SAFETY_CHECKLIST,
  PH_REPORTING_CHANNELS,
} from "@/content/advocacy";
import { BreachTunnelGallery } from "@/components/advocacy/BreachTunnelGallery";
import { SpotTheScamWidget } from "@/components/advocacy/SpotTheScamWidget";

gsap.registerPlugin(ScrollTrigger);

function HeroCounter({
  target,
  prefix = "",
  suffix = "",
}: {
  target: number;
  prefix?: string;
  suffix?: string;
}) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    const state = { n: 0 };
    const tween = gsap.to(state, {
      n: target,
      duration: 1.6,
      delay: 0.35,
      ease: "power3.out",
      onUpdate: () => setVal(Math.round(state.n)),
    });
    return () => {
      tween.kill();
    };
  }, [target]);

  return (
    <span className="tabular-nums">
      {prefix}
      {val.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

const REVEAL_VIEWPORT = { once: true, amount: 0.2 } as const;

export function AdvocacyHome() {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [activeThreatId, setActiveThreatId] = useState<string>(
    CYBER_THREATS[0].id
  );

  const heroRef = useRef<HTMLElement>(null);
  const heroBgRef = useRef<HTMLImageElement>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const hero = heroRef.current;
    const bg = heroBgRef.current;
    if (!hero || !bg) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bg,
        { scale: 1.03, y: 0 },
        {
          scale: 1.16,
          y: 72,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, hero);

    return () => ctx.revert();
  }, []);

  const completedCount = Object.values(checkedItems).filter(Boolean).length;
  const completionPct = Math.round(
    (completedCount / FAMILY_SAFETY_CHECKLIST.length) * 100
  );

  const toggleChecklist = (id: string) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const activeThreat =
    CYBER_THREATS.find((t) => t.id === activeThreatId) ?? CYBER_THREATS[0];

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      {/* Top Kinetic Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="fixed top-0 right-0 left-0 z-50 h-[3px] origin-left bg-gradient-to-r from-accent-red via-accent-red-soft to-evidence-gold"
      />

      {/* Sticky Glass Navbar */}
      <header className="sticky top-0 z-40 border-b border-border-subtle/80 bg-bg-primary/80 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <Link
            href="/"
            className="flex items-center gap-2.5 transition-colors hover:text-accent-red-soft"
          >
            <Shield className="size-5 text-accent-red-soft" />
            <span className="font-display text-2xl leading-none tracking-[1.5px]">
              BEFORE YOU CLICK
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 font-mono text-[11px] tracking-[1.2px] text-text-secondary md:flex"
          >
            <a href="#case-study" className="hover:text-text-primary">
              BREACH TUNNEL
            </a>
            <a href="#spot-the-scam" className="hover:text-text-primary">
              SPOT THE SCAM
            </a>
            <a href="#threats" className="hover:text-text-primary">
              THREATS
            </a>
            <a href="#checklist" className="hover:text-text-primary">
              CHECKLIST
            </a>
            <Link href="/sources" className="hover:text-text-primary">
              SOURCES
            </Link>
            <Link href="/about" className="hover:text-text-primary">
              ABOUT
            </Link>
          </nav>

          <Link
            href="/simulation"
            className="inline-flex items-center gap-1.5 rounded-md bg-accent-red px-3.5 py-2 font-mono text-[11px] font-medium tracking-[1px] text-white transition-all hover:scale-[1.03] hover:bg-accent-red-soft"
          >
            <Gamepad2 className="size-3.5" />
            <span>SIMULATION</span>
          </Link>
        </div>
      </header>

      {/* FULL-BLEED CINEMATIC HERO WITH PERSON.PNG */}
      <section
        ref={heroRef}
        className="relative flex min-h-[92vh] w-full flex-col justify-between overflow-hidden border-b border-border-subtle"
      >
        {/* Parallax person.png Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={heroBgRef}
            src="/person.png"
            alt=""
            className="h-full w-full object-cover object-center opacity-55 will-change-transform"
          />
          {/* Cinematic Gradient + Subtle Red Scanline Atmosphere */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(8,8,8,0.94) 0%, rgba(8,8,8,0.72) 48%, rgba(8,8,8,0.45) 100%), linear-gradient(180deg, rgba(8,8,8,0.4) 0%, rgba(8,8,8,0.18) 45%, #080808 100%)",
            }}
          />
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, rgba(223,87,92,0.12) 0px, rgba(223,87,92,0.12) 1px, transparent 1px, transparent 4px)",
            }}
          />
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-1 flex-col justify-center px-5 py-16 sm:px-8 sm:py-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl space-y-5"
          >
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-accent-red-soft/50 bg-bg-tint-crimson/85 px-3.5 py-1.5 font-mono text-[11px] tracking-[1.5px] text-accent-red-soft uppercase backdrop-blur-sm">
              <span className="size-1.5 rounded-full bg-accent-red-soft animate-pulse-dot" />
              PH CYBERSECURITY · CYBERCRIME · DATA PRIVACY ADVOCACY
            </p>

            <h1 className="font-display text-[72px] leading-[0.86] tracking-[1.5px] text-text-primary drop-shadow-[0_10px_32px_rgba(0,0,0,0.85)] sm:text-[108px]">
              BEFORE YOU CLICK.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-text-primary/85 sm:text-lg">
              One fake text, one shared OTP, or one institutional breach puts
              everyday Filipinos—especially our non-tech parents and seniors—at
              risk. Scroll through the data leak, then test your eye.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#case-study"
                className="inline-flex items-center gap-2 rounded-md bg-accent-red px-5 py-3.5 font-mono text-xs font-medium tracking-[1.2px] text-white shadow-[0_0_30px_rgba(179,38,45,0.45)] transition-all hover:scale-[1.03] hover:bg-accent-red-soft"
              >
                <span>ENTER THE BREACH TUNNEL</span>
                <ArrowDown className="size-4" />
              </a>

              <a
                href="#spot-the-scam"
                className="inline-flex items-center gap-2 rounded-md border border-white/25 bg-black/55 px-5 py-3.5 font-mono text-xs font-medium tracking-[1.1px] text-text-primary backdrop-blur-sm transition-all hover:border-evidence-gold hover:text-evidence-gold"
              >
                <span>SPOT THE PH SCAM</span>
                <ArrowRight className="size-4" />
              </a>

              <Link
                href="/simulation"
                className="inline-flex items-center gap-2 rounded-md border border-border-muted bg-bg-elevated/80 px-4 py-3.5 font-mono text-xs font-medium tracking-[1.1px] text-text-secondary backdrop-blur-sm transition-colors hover:border-text-primary hover:text-text-primary"
              >
                <Gamepad2 className="size-4" />
                <span>DESK SIM</span>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Hero Bottom Running Numbers Bar */}
        <div className="relative z-10 border-t border-white/10 bg-black/65 backdrop-blur-md">
          <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 divide-y divide-white/10 px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8">
            <div className="py-4 sm:pr-6">
              <p className="font-mono text-[10px] tracking-[1.4px] text-accent-red-soft uppercase">
                REPORTED · PHILHEALTH MEDUSA LEAK
              </p>
              <p className="mt-0.5 font-display text-4xl tracking-[1px] text-text-primary">
                <HeroCounter target={734} suffix=" GB" />
              </p>
              <p className="text-xs text-text-secondary">
                Compressed files claimed stolen by ransomware operators
              </p>
            </div>

            <div className="py-4 sm:px-6">
              <p className="font-mono text-[10px] tracking-[1.4px] text-evidence-gold uppercase">
                REPORTED · EXTORTION DEMAND
              </p>
              <p className="mt-0.5 font-display text-4xl tracking-[1px] text-text-primary">
                <HeroCounter target={300000} prefix="$" />
              </p>
              <p className="text-xs text-text-secondary">
                Ransom demand rejected under Philippine no-ransom policy
              </p>
            </div>

            <div className="py-4 sm:pl-6">
              <p className="font-mono text-[10px] tracking-[1.4px] text-emerald-400 uppercase">
                OFFICIAL · ANTI-SCAM HOTLINE
              </p>
              <p className="mt-0.5 font-display text-4xl tracking-[1px] text-text-primary">
                <HeroCounter target={1326} />
              </p>
              <p className="text-xs text-text-secondary">
                CICC / DICT cybercrime reporting hotline for every Filipino
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3D GSAP SCROLL TUNNEL GALLERY — PHILHEALTH MEDUSA LEAKAGE */}
      <BreachTunnelGallery />

      {/* LOWER INTERACTIVE ADVOCACY SECTIONS */}
      <main className="mx-auto flex w-full max-w-[1200px] flex-col gap-24 px-5 py-20 sm:px-8 sm:py-24">
        {/* SECTION 1: INTERACTIVE SPOT THE SCAM */}
        <motion.section
          id="spot-the-scam"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="scroll-mt-24 space-y-5"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[11px] tracking-[1.4px] text-accent-red-soft uppercase">
                01 / INTERACTIVE SCAM CHECKER
              </p>
              <h2 className="mt-1 font-display text-4xl tracking-[1px] sm:text-5xl">
                NOW DEFEND YOURSELF: SPOT THE PH SCAM
              </h2>
            </div>
            <p className="max-w-md text-sm text-text-secondary">
              Leaked data fuels real-world phishing. Test your eye on 5 messages
              Filipinos receive every week.
            </p>
          </div>

          <SpotTheScamWidget />
        </motion.section>

        {/* SECTION 2: EVERYDAY THREATS (KINETIC INTERACTIVE EXPLORER) */}
        <motion.section
          id="threats"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="scroll-mt-24 space-y-5"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[11px] tracking-[1.4px] text-evidence-gold uppercase">
                02 / KNOW THE THREATS
              </p>
              <h2 className="mt-1 font-display text-4xl tracking-[1px] sm:text-5xl">
                4 COMMON CYBER THREATS IN PH
              </h2>
            </div>
            <p className="max-w-md text-sm text-text-secondary">
              Tap a threat to see a relatable Philippine example and the 1-line
              habit that stops it.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Threat Selector Buttons */}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {CYBER_THREATS.map((threat) => {
                const isActive = threat.id === activeThreat.id;
                return (
                  <motion.button
                    key={threat.id}
                    type="button"
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() => setActiveThreatId(threat.id)}
                    className={`flex cursor-pointer items-center justify-between rounded-xl border p-4 text-left transition-colors ${
                      isActive
                        ? "border-accent-red-soft bg-bg-tint-crimson shadow-[0_0_24px_rgba(179,38,45,0.2)]"
                        : "border-border-subtle bg-bg-panel hover:border-border-muted"
                    }`}
                  >
                    <div>
                      <span className="font-mono text-[10px] tracking-[1.3px] text-text-secondary">
                        {threat.number} · {threat.tag}
                      </span>
                      <p className="mt-1 font-display text-2xl tracking-[0.6px] text-text-primary">
                        {threat.title}
                      </p>
                    </div>
                    <ArrowRight
                      className={`size-4 shrink-0 transition-transform ${
                        isActive
                          ? "translate-x-1 text-accent-red-soft"
                          : "text-text-secondary"
                      }`}
                    />
                  </motion.button>
                );
              })}
            </div>

            {/* Active Threat Detail Card with Spring Switch */}
            <div className="overflow-hidden rounded-xl border border-border-subtle bg-bg-panel p-6 sm:p-8 lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeThreat.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    <span className="inline-block rounded-full border border-evidence-gold/40 bg-evidence-gold/10 px-3 py-1 font-mono text-[10px] tracking-[1.3px] text-evidence-gold uppercase">
                      {activeThreat.tag}
                    </span>
                    <h3 className="mt-3 font-display text-4xl tracking-[1px] text-text-primary">
                      {activeThreat.title}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-text-secondary">
                      {activeThreat.summary}
                    </p>

                    <div className="mt-6 rounded-lg border border-border-subtle bg-bg-elevated p-4">
                      <p className="font-mono text-[10px] tracking-[1.3px] text-accent-red-soft uppercase">
                        RELATABLE PH EXAMPLE
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-text-primary">
                        {activeThreat.phExample}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex items-start gap-3 rounded-lg border border-emerald-500/30 bg-emerald-950/20 p-4">
                    <Shield className="mt-0.5 size-5 shrink-0 text-emerald-400" />
                    <div>
                      <p className="font-mono text-[10px] tracking-[1.3px] text-emerald-400 uppercase">
                        1-LINE DEFENSE
                      </p>
                      <p className="mt-0.5 text-sm font-medium text-text-primary">
                        {activeThreat.goldenRule}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.section>

        {/* SECTION 3: INTERACTIVE POV DESK SIMULATION BANNER */}
        <motion.section
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden rounded-2xl border border-accent-red/40 bg-gradient-to-br from-bg-tint-crimson via-bg-panel to-bg-elevated p-6 sm:p-10"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <p className="font-mono text-[11px] tracking-[1.5px] text-accent-red-soft uppercase">
                03 / HANDS-ON SIMULATION
              </p>
              <h2 className="font-display text-4xl leading-[0.95] tracking-[1px] sm:text-6xl">
                STEP INSIDE AN EVERYDAY FILIPINO DESK
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-text-secondary sm:text-base">
                Enter our interactive room to handle a live phishing phone,
                inspect breach files on the PC, read the broadsheet, and review
                daily cyber hygiene habits.
              </p>
              <div className="pt-1">
                <Link
                  href="/simulation"
                  className="inline-flex items-center gap-2 rounded-md bg-accent-red px-6 py-3.5 font-mono text-xs font-medium tracking-[1.2px] text-white shadow-[0_0_28px_rgba(179,38,45,0.4)] transition-all hover:scale-[1.03] hover:bg-accent-red-soft"
                >
                  <Gamepad2 className="size-4" />
                  <span>LAUNCH INTERACTIVE DESK SIMULATION</span>
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 lg:col-span-5">
              {[
                {
                  icon: Smartphone,
                  color: "text-accent-red-soft",
                  title: "PHISHING PHONE",
                  desc: "Spot fake SMS traps in real time.",
                },
                {
                  icon: Monitor,
                  color: "text-evidence-gold",
                  title: "DESKTOP BROWSER",
                  desc: "Inspect cyber risks & safe habits.",
                },
                {
                  icon: Newspaper,
                  color: "text-text-primary",
                  title: "NEWS BROADSHEET",
                  desc: "Read the PhilHealth Medusa case.",
                },
                {
                  icon: CalendarCheck,
                  color: "text-emerald-400",
                  title: "TIMELINE & HABITS",
                  desc: "Track key dates & privacy steps.",
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={card.title}
                    whileHover={{ y: -4 }}
                    className="rounded-xl border border-border-subtle bg-bg-primary/75 p-4 transition-colors hover:border-border-muted"
                  >
                    <Icon className={`size-5 ${card.color}`} />
                    <p className="mt-2 font-mono text-xs text-text-primary">
                      {card.title}
                    </p>
                    <p className="mt-1 text-xs text-text-secondary">
                      {card.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.section>

        {/* SECTION 4: INTERACTIVE FAMILY CHECKLIST + PH REPORTING CHANNELS */}
        <motion.section
          id="checklist"
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="scroll-mt-24 space-y-6"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[11px] tracking-[1.4px] text-emerald-400 uppercase">
                04 / ACTION PLAN FOR EVERY HOME
              </p>
              <h2 className="mt-1 font-display text-4xl tracking-[1px] sm:text-5xl">
                PROTECT YOUR FAMILY CHECKLIST
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <div className="h-2.5 w-36 overflow-hidden rounded-full bg-bg-elevated">
                <motion.div
                  className="h-full bg-emerald-400"
                  initial={false}
                  animate={{ width: `${completionPct}%` }}
                  transition={{ type: "spring", stiffness: 220, damping: 24 }}
                />
              </div>
              <span className="font-mono text-xs text-emerald-400 tabular-nums">
                {completedCount}/{FAMILY_SAFETY_CHECKLIST.length} DONE
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {FAMILY_SAFETY_CHECKLIST.map((item) => {
              const checked = Boolean(checkedItems[item.id]);
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => toggleChecklist(item.id)}
                  className={`flex cursor-pointer items-start gap-3.5 rounded-xl border p-4 text-left transition-colors ${
                    checked
                      ? "border-emerald-500/50 bg-emerald-950/25"
                      : "border-border-subtle bg-bg-panel hover:border-border-muted"
                  }`}
                >
                  {checked ? (
                    <CheckSquare className="mt-0.5 size-5 shrink-0 text-emerald-400" />
                  ) : (
                    <Square className="mt-0.5 size-5 shrink-0 text-text-secondary" />
                  )}
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p
                        className={`text-sm font-medium ${
                          checked
                            ? "text-emerald-300 line-through"
                            : "text-text-primary"
                        }`}
                      >
                        {item.title}
                      </p>
                      <span className="rounded bg-bg-elevated px-2 py-0.5 font-mono text-[10px] text-text-secondary">
                        {item.forWhom}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                      {item.tip}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Where to Report in the Philippines */}
          <div className="rounded-xl border border-border-subtle bg-bg-panel p-6">
            <div className="mb-4 flex items-center gap-2">
              <PhoneCall className="size-4 text-evidence-gold" />
              <h3 className="font-mono text-xs tracking-[1.4px] text-evidence-gold uppercase">
                VICTIM OF A SCAM OR DATA BREACH? REPORT OFFICIALLY IN THE PH
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {PH_REPORTING_CHANNELS.map((ch) => (
                <motion.a
                  key={ch.id}
                  href={ch.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3 }}
                  className="group rounded-lg border border-border-subtle bg-bg-elevated p-4 transition-colors hover:border-evidence-gold/60"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-medium text-text-primary">
                      {ch.shortName}
                    </span>
                    <ExternalLink className="size-3.5 text-text-secondary group-hover:text-evidence-gold" />
                  </div>
                  <p className="mt-1 font-display text-xl tracking-[0.6px] text-evidence-gold">
                    {ch.hotlineOrPortal}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-text-secondary">
                    {ch.whenToContact}
                  </p>
                </motion.a>
              ))}
            </div>
          </div>
        </motion.section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border-subtle bg-bg-secondary">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col justify-between gap-6 px-5 py-10 sm:flex-row sm:items-center sm:px-8">
          <div>
            <p className="font-display text-2xl tracking-[1.2px] text-text-primary">
              BEFORE YOU CLICK
            </p>
            <p className="mt-1 text-xs text-text-secondary">
              BSIT 4-1 — Group 2 Digital Advocacy · Cybersecurity, Cybercrime &
              Data Privacy. Independent academic project; not affiliated with
              PhilHealth, NPC, or any government agency.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 font-mono text-[11px] tracking-[1.2px] text-text-secondary">
            <Link href="/simulation" className="hover:text-text-primary">
              SIMULATION
            </Link>
            <Link href="/sources" className="hover:text-text-primary">
              SOURCES
            </Link>
            <Link href="/about" className="hover:text-text-primary">
              ABOUT
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
