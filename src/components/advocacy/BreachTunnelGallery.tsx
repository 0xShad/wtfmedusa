"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ExternalLink,
  MousePointerClick,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  X,
} from "lucide-react";
import Link from "next/link";
import { BREACH_TUNNEL_BEATS, type TunnelBeat } from "@/content/advocacy";

gsap.registerPlugin(ScrollTrigger);

function RunningNumber({
  value,
  prefix = "",
  suffix = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const obj = { current: 0 };
    const tween = gsap.to(obj, {
      current: value,
      duration: 1.05,
      ease: "power3.out",
      onUpdate: () => {
        setDisplay(Math.round(obj.current));
      },
    });
    return () => {
      tween.kill();
    };
  }, [value]);

  return (
    <span className="tabular-nums">
      {prefix}
      {display.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

const EVIDENCE_STYLES: Record<string, string> = {
  CONFIRMED: "border-evidence-gold/50 bg-evidence-gold/10 text-evidence-gold",
  REPORTED: "border-accent-red-soft/50 bg-accent-red/15 text-accent-red-soft",
  "GENERAL EXPLANATION":
    "border-emerald-400/40 bg-emerald-500/10 text-emerald-300",
};

export function BreachTunnelGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const ringRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeBeatIndex, setActiveBeatIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [inspectedBeat, setInspectedBeat] = useState<TunnelBeat | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setInspectedBeat(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const total = BREACH_TUNNEL_BEATS.length;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.65,
        onUpdate: (self) => {
          const p = self.progress;
          setScrollProgress(p);

          const idx = Math.min(total - 1, Math.floor(p * total));
          setActiveBeatIndex(idx);

          ringRefs.current.forEach((ring, rIdx) => {
            if (!ring) return;
            const cycle = (p * 4 + rIdx * 0.25) % 1;
            const scale = 0.25 + cycle * 2.15;
            const opacity =
              cycle < 0.2 ? cycle / 0.2 : cycle > 0.78 ? (1 - cycle) / 0.22 : 1;
            gsap.set(ring, {
              scale,
              opacity: opacity * 0.28,
            });
          });

          frameRefs.current.forEach((el, i) => {
            if (!el) return;
            const segment = 1 / total;
            const center = (i + 0.5) * segment;
            const dist = (p - center) / segment;

            const xBase = i % 2 === 0 ? -42 : 42;
            const rotYBase = i % 2 === 0 ? 7 : -7;

            if (dist < -1.35 || dist > 1.15) {
              gsap.set(el, { opacity: 0, pointerEvents: "none" });
              return;
            }

            const scale = gsap.utils.clamp(0.28, 2.15, 1 + dist * 0.72);
            const z = dist * 460;
            const x = xBase * (1 - Math.abs(dist) * 0.35);
            const y = dist * -24;
            const rotY = rotYBase * (1 - Math.min(1, Math.abs(dist)));

            let opacity = 1;
            if (dist < -0.35) {
              opacity = gsap.utils.mapRange(-1.35, -0.35, 0, 0.94, dist);
            } else if (dist > 0.32) {
              opacity = gsap.utils.mapRange(0.32, 1.05, 0.94, 0, dist);
            }
            opacity = gsap.utils.clamp(0, 1, opacity);

            const blurPx =
              Math.abs(dist) < 0.32
                ? 0
                : gsap.utils.clamp(0, 8, (Math.abs(dist) - 0.32) * 7);

            const isInteractive = Math.abs(dist) < 0.45;

            gsap.set(el, {
              scale,
              z,
              x,
              y,
              rotateY: rotY,
              opacity,
              filter: `blur(${blurPx.toFixed(1)}px)`,
              zIndex: Math.round(50 - Math.abs(dist) * 20),
              pointerEvents: isInteractive ? "auto" : "none",
            });
          });
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const activeBeat = BREACH_TUNNEL_BEATS[activeBeatIndex];

  return (
    <section
      id="case-study"
      ref={sectionRef}
      className="relative h-[420vh] w-full bg-[#060608]"
    >
      {/* Sticky 100vh 3D Spatial Tunnel Viewport */}
      <div
        ref={stageRef}
        className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden border-y border-border-subtle px-5 py-6 sm:px-8 sm:py-8"
        style={{ perspective: "1200px" }}
      >
        {/* Radial Crimson Tunnel Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 46%, rgba(179, 38, 45, 0.24) 0%, rgba(8, 8, 10, 0.92) 64%, #060608 100%)",
          }}
        />

        {/* 3D Perspective Tunnel Rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          {[0, 1, 2, 3].map((rIdx) => (
            <div
              key={rIdx}
              ref={(el) => {
                ringRefs.current[rIdx] = el;
              }}
              className="absolute h-[58vh] w-[78vw] max-w-[980px] rounded-2xl border border-accent-red-soft/35"
              style={{ opacity: 0.14 }}
            />
          ))}
        </div>

        {/* Top HUD Bar */}
        <div className="relative z-30 mx-auto flex w-full max-w-[1200px] items-center justify-between gap-4 pt-12 sm:pt-10">
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="size-4 text-accent-red-soft" />
            <span className="font-mono text-[11px] tracking-[1.5px] text-accent-red-soft uppercase">
              INTERACTIVE SPATIAL TUNNEL · PHILHEALTH BREACH (2023)
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden font-mono text-[11px] tracking-[1.2px] text-text-secondary sm:inline">
              {activeBeat.index}
            </span>
            <Link
              href="/sources"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[1px] text-evidence-gold hover:underline"
            >
              <span>SOURCES</span>
              <ExternalLink className="size-3" />
            </Link>
          </div>
        </div>

        {/* Center 3D Spatial Interactive Cards (Image + Embedded Live UI Component) */}
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          style={{ transformStyle: "preserve-3d" }}
        >
          {BREACH_TUNNEL_BEATS.map((beat, idx) => (
            <button
              key={beat.id}
              type="button"
              ref={(el) => {
                frameRefs.current[idx] = el;
              }}
              onClick={() => setInspectedBeat(beat)}
              aria-label={`Inspect ${beat.headline} details`}
              className="group absolute aspect-[16/10] w-[88vw] max-w-[760px] cursor-pointer overflow-hidden rounded-2xl border border-border-muted/70 bg-bg-panel text-left shadow-[0_30px_90px_rgba(0,0,0,0.85)] transition-colors hover:border-accent-red-soft will-change-transform"
              style={{
                opacity: idx === 0 ? 0.94 : 0,
                pointerEvents: idx === 0 ? "auto" : "none",
              }}
            >
              {/* Background Scene */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={beat.image}
                alt={beat.imageAlt}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060608]/95 via-[#060608]/45 to-[#060608]/25" />

              {/* Top Row: Spatial Tag + Click-to-Inspect Pill */}
              <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
                <span className="rounded border border-white/15 bg-black/75 px-2.5 py-1 font-mono text-[10px] tracking-[1.3px] text-text-primary backdrop-blur-sm">
                  {beat.spatialTag}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-red-soft/70 bg-accent-red/85 px-3 py-1 font-mono text-[10px] font-medium tracking-[1px] text-white shadow-lg transition-transform group-hover:scale-105">
                  <MousePointerClick className="size-3" />
                  <span>CLICK TO INSPECT</span>
                </span>
              </div>

              {/* Embedded Interactive-Style Spatial UI Overlay (Not just a plain image!) */}
              <div className="absolute right-4 bottom-4 left-4 hidden rounded-xl border border-white/15 bg-black/75 p-3.5 backdrop-blur-md sm:block">
                <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-1.5">
                  <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-[1.2px] text-evidence-gold">
                    <Terminal className="size-3" />
                    <span>CASE FILE // {beat.index}</span>
                  </div>
                  <span className="font-mono text-[10px] text-accent-red-soft">
                    TAP CARD FOR FULL BRIEF →
                  </span>
                </div>
                <div className="space-y-1 font-mono text-[11px] text-text-primary/90">
                  {beat.widgetLines.map((line) => (
                    <p key={line} className="truncate">
                      <span className="mr-2 text-accent-red-soft">&gt;</span>
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Bottom Synchronized Popup Dossier Card + Running Number */}
        <div className="relative z-30 mx-auto w-full max-w-[1200px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeBeat.id}
              initial={{ opacity: 0, y: 26, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              className="grid grid-cols-1 gap-5 rounded-2xl border border-border-muted/70 bg-[#0d0d10]/92 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.75)] backdrop-blur-md sm:p-6 lg:grid-cols-12 lg:items-center"
            >
              {/* Left: Running Animated Metric */}
              <div className="border-b border-border-subtle pb-4 lg:col-span-5 lg:border-r lg:border-b-0 lg:pr-6 lg:pb-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded border px-2 py-0.5 font-mono text-[10px] tracking-[1.2px] ${
                      EVIDENCE_STYLES[activeBeat.evidence]
                    }`}
                  >
                    {activeBeat.evidence}
                  </span>
                  <span className="font-mono text-[10px] tracking-[1.2px] text-text-secondary uppercase">
                    {activeBeat.kicker}
                  </span>
                </div>

                <p className="mt-2 font-display text-[52px] leading-[0.92] tracking-[1.5px] text-text-primary sm:text-[68px]">
                  <RunningNumber
                    value={activeBeat.metricValue}
                    prefix={activeBeat.metricPrefix}
                    suffix={activeBeat.metricSuffix}
                  />
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-evidence-gold">
                  {activeBeat.metricLabel}
                </p>
              </div>

              {/* Right: Concise Popup Details + Open Full Dossier Button */}
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h3 className="font-display text-3xl tracking-[0.8px] text-text-primary sm:text-4xl">
                    {activeBeat.headline}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setInspectedBeat(activeBeat)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-accent-red-soft/60 bg-bg-tint-crimson px-3 py-1.5 font-mono text-[10px] font-medium tracking-[1px] text-accent-red-soft transition-colors hover:bg-accent-red hover:text-white"
                  >
                    <MousePointerClick className="size-3.5" />
                    <span>OPEN DETAILS</span>
                  </button>
                </div>

                <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                  {activeBeat.detail}
                </p>

                {activeBeat.exposedChips ? (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {activeBeat.exposedChips.map((chip) => (
                      <span
                        key={chip}
                        className="rounded-md border border-border-subtle bg-bg-elevated px-2.5 py-1 font-mono text-[10px] tracking-[0.8px] text-text-primary"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Bottom Scroll Progress Strip */}
          <div className="mt-3 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-[1.4px] text-text-secondary">
              <ArrowDown className="size-3.5 animate-bounce text-accent-red-soft" />
              <span>SCROLL TO FLY THROUGH · CLICK ANY CARD TO INSPECT</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-1.5 w-28 overflow-hidden rounded-full bg-bg-elevated sm:w-40">
                <div
                  className="h-full bg-accent-red-soft transition-all duration-100"
                  style={{ width: `${Math.round(scrollProgress * 100)}%` }}
                />
              </div>
              <span className="font-mono text-[10px] text-text-secondary tabular-nums">
                {Math.round(scrollProgress * 100)}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* CLICK-TO-INSPECT SPATIAL DOSSIER MODAL */}
      <AnimatePresence>
        {inspectedBeat ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="spatial-dossier-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setInspectedBeat(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ type: "spring", stiffness: 280, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border-muted bg-bg-panel shadow-[0_28px_90px_rgba(0,0,0,0.9)]"
            >
              {/* Modal Banner Image */}
              <div className="relative h-44 w-full overflow-hidden border-b border-border-subtle sm:h-52">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={inspectedBeat.image}
                  alt={inspectedBeat.imageAlt}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg-panel via-bg-panel/40 to-transparent" />
                <button
                  type="button"
                  onClick={() => setInspectedBeat(null)}
                  aria-label="Close dossier"
                  className="absolute top-3 right-3 inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/75 text-text-primary transition-colors hover:border-accent-red-soft hover:text-accent-red-soft"
                >
                  <X className="size-4" />
                </button>
                <div className="absolute bottom-3 left-5 flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded border px-2 py-0.5 font-mono text-[10px] tracking-[1.2px] ${
                      EVIDENCE_STYLES[inspectedBeat.evidence]
                    }`}
                  >
                    {inspectedBeat.evidence}
                  </span>
                  <span className="font-mono text-[10px] tracking-[1.2px] text-text-secondary">
                    {inspectedBeat.kicker}
                  </span>
                </div>
              </div>

              {/* Modal Body */}
              <div className="space-y-5 p-6">
                <div>
                  <h3
                    id="spatial-dossier-title"
                    className="font-display text-4xl tracking-[1px] text-text-primary"
                  >
                    {inspectedBeat.headline}
                  </h3>
                  <p className="mt-1 font-display text-2xl text-evidence-gold">
                    {inspectedBeat.metricPrefix ?? ""}
                    {inspectedBeat.metricValue.toLocaleString("en-US")}
                    {inspectedBeat.metricSuffix} —{" "}
                    <span className="font-sans text-xs font-normal text-text-secondary">
                      {inspectedBeat.metricLabel}
                    </span>
                  </p>
                </div>

                {/* Key Verified / Reported Points */}
                <div className="space-y-2.5 rounded-xl border border-border-subtle bg-bg-elevated p-4">
                  <p className="font-mono text-[10px] tracking-[1.4px] text-accent-red-soft uppercase">
                    WHAT HAPPENED · KEY FACTS
                  </p>
                  <ul className="space-y-2 text-sm leading-relaxed text-text-secondary">
                    {inspectedBeat.modalFacts.map((fact) => (
                      <li key={fact} className="flex items-start gap-2.5">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent-red-soft" />
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Everyday Filipino Family Takeaway */}
                <div className="flex items-start gap-3 rounded-xl border border-emerald-500/35 bg-emerald-950/25 p-4">
                  <ShieldCheck className="mt-0.5 size-5 shrink-0 text-emerald-400" />
                  <div>
                    <p className="font-mono text-[10px] tracking-[1.4px] text-emerald-400 uppercase">
                      PROTECT YOUR FAMILY · TAKEAWAY
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-text-primary">
                      {inspectedBeat.familyTakeaway}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
                  <Link
                    href="/sources"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-evidence-gold hover:underline"
                  >
                    <span>VIEW FULL SOURCES ARCHIVE</span>
                    <ExternalLink className="size-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setInspectedBeat(null)}
                    className="cursor-pointer rounded-md bg-text-primary px-4 py-2 font-mono text-xs font-medium tracking-[1px] text-bg-primary transition-opacity hover:opacity-90"
                  >
                    BACK TO TUNNEL
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
