"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Check,
  CheckSquare,
  Copy,
  Download,
  ExternalLink,
  Languages,
  Play,
  ShieldAlert,
  Sparkles,
  Square,
} from "lucide-react";
import {
  BREACH_TUNNEL_BEATS,
  CHECK_PROTECT_REPORT_PILLARS,
  DPO_INTERVIEW_VIDEO,
  EMERGENCY_RESPONSE_STEPS,
  PH_REPORTING_CHANNELS,
  RA10173_DATA_RIGHTS,
  SAFETY_HABITS_BILINGUAL,
  SHAREABLE_FAMILY_MESSAGE,
  type AdvocacyLang,
} from "@/content/advocacy";
import { SpotTheScamWidget } from "@/components/advocacy/SpotTheScamWidget";
import { BrandMark } from "@/components/ui/BrandMark";
import {
  EditorialFade,
  MaskedHeadline,
} from "@/components/ui/EditorialReveal";

interface SimpleAdvocacyViewProps {
  lang: AdvocacyLang;
  onToggleLang: () => void;
  onSwitchTo3D: () => void;
  onOpenEmergency: () => void;
}

export function SimpleAdvocacyView({
  lang,
  onToggleLang,
  onSwitchTo3D,
  onOpenEmergency,
}: SimpleAdvocacyViewProps) {
  const [checkedHabits, setCheckedHabits] = useState<Record<string, boolean>>(
    {}
  );
  const [copied, setCopied] = useState(false);

  const committedCount = Object.values(checkedHabits).filter(Boolean).length;

  const toggleHabit = (id: string) => {
    setCheckedHabits((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopyFamilyTip = async () => {
    try {
      await navigator.clipboard.writeText(SHAREABLE_FAMILY_MESSAGE[lang]);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadChecklist = () => {
    const blob = new Blob([SHAREABLE_FAMILY_MESSAGE[lang]], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download =
      lang === "tl"
        ? "before-you-click-paalala-sa-pamilya.txt"
        : "before-you-click-family-safety-checklist.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  const heroLines =
    lang === "tl"
      ? ["Isang breach, damay", "ang buhay ng pamilya."]
      : ["One breach affects more than", "a database. It affects lives."];

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-[#f5f5f7] antialiased">
      {/* STICKY ACCESSIBLE HEADER */}
      <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#0a0a0c]/90 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-[980px] flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8">
          <div className="flex items-center gap-2.5">
            <BrandMark className="size-4 text-[#f5f5f7]" />
            <span className="text-[15px] font-semibold tracking-[-0.02em] text-[#f5f5f7]">
              Before You Click
            </span>
            <span className="hidden rounded-full border border-white/[0.1] bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-[#86868b] sm:inline">
              Simple / Family Mode
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onOpenEmergency}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#e5484d]/35 bg-[#e5484d]/12 px-3 py-1.5 text-[12px] font-medium text-[#f28b82] transition-colors hover:bg-[#e5484d] hover:text-white"
            >
              <ShieldAlert className="size-3.5" />
              <span>{lang === "tl" ? "Na-scam? (1326)" : "Need Help? (1326)"}</span>
            </button>

            <button
              type="button"
              onClick={onToggleLang}
              aria-label="Switch language between English and Taglish"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.04] px-3 py-1.5 text-[12px] font-medium text-[#f5f5f7] transition-colors hover:bg-white/[0.1]"
            >
              <Languages className="size-3.5 text-[#86868b]" />
              <span>{lang === "en" ? "Taglish" : "English"}</span>
            </button>

            <button
              type="button"
              onClick={onSwitchTo3D}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/[0.12] bg-white/[0.04] px-3 py-1.5 text-[12px] font-medium text-[#a1a1a6] transition-colors hover:bg-white/[0.1] hover:text-[#f5f5f7]"
            >
              <Sparkles className="size-3.5" />
              <span className="hidden sm:inline">3D Mode</span>
            </button>

            <Link
              href="/sources"
              className="text-[12.5px] font-medium text-[#86868b] transition-colors hover:text-[#f5f5f7]"
            >
              Sources
            </Link>
            <Link
              href="/about"
              className="text-[12.5px] font-medium text-[#86868b] transition-colors hover:text-[#f5f5f7]"
            >
              About
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-[980px] flex-col gap-20 px-5 py-14 sm:px-8 sm:py-20">
        {/* 1. HERO WITH MASKED LINE REVEAL */}
        <section className="space-y-6">
          <EditorialFade delay={0.04}>
            <p className="text-[11.5px] font-medium tracking-[0.1em] text-[#e5484d] uppercase">
              Check · Protect · Report — Philippine Cybersecurity &amp; Data Privacy Advocacy
            </p>
          </EditorialFade>

          <MaskedHeadline
            key={lang}
            lines={heroLines}
            className="max-w-3xl text-[38px] leading-[1.06] font-semibold tracking-[-0.035em] text-[#f5f5f7] sm:text-[54px]"
          />

          <EditorialFade delay={0.32} className="space-y-6">
            <p className="max-w-2xl text-[16px] leading-[1.65] text-[#a1a1a6] sm:text-[17.5px]">
              {lang === "tl"
                ? "Gamit ang 2023 PhilHealth Medusa ransomware breach (~42M Pilipino ang apektado), matutong mag-Check, mag-Protect, at mag-Report—at alamin ang iyong mga karapatan sa RA 10173."
                : "Using the 2023 PhilHealth Medusa ransomware breach (~42 million Filipinos affected), this guide helps everyday Filipinos Check, Protect, and Report—while knowing their rights under RA 10173 & RA 10175."}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#check-protect-report"
                className="inline-flex items-center gap-2 rounded-full bg-[#f5f5f7] px-5 py-2.5 text-[13.5px] font-semibold text-black transition-opacity hover:opacity-90"
              >
                <span>Check · Protect · Report</span>
              </a>
              <a
                href="#dpo-interview"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.04] px-5 py-2.5 text-[13.5px] font-medium text-[#f5f5f7] transition-colors hover:bg-white/[0.1]"
              >
                <Play className="size-3.5 text-[#a1a1a6]" />
                <span>
                  {lang === "tl" ? "Panoorin: DPO Interview" : "Watch DPO Interview"}
                </span>
              </a>
              <a
                href="#scam-drill"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-transparent px-5 py-2.5 text-[13.5px] font-medium text-[#a1a1a6] transition-colors hover:border-white/[0.28] hover:text-[#f5f5f7]"
              >
                <span>
                  {lang === "tl" ? "Spot the Scam Drill" : "Try Scam Drill"}
                </span>
              </a>
            </div>
          </EditorialFade>
        </section>

        {/* 2. CHECK. PROTECT. REPORT. (IMMEDIATE ACTION FIRST FOR READABILITY) */}
        <section
          id="check-protect-report"
          className="space-y-6 border-t border-white/[0.08] pt-14"
        >
          <div className="space-y-2">
            <p className="text-[11px] font-medium tracking-[0.09em] text-[#86868b] uppercase">
              01 · Start Here
            </p>
            <h2 className="text-[28px] leading-tight font-semibold tracking-[-0.03em] sm:text-[34px]">
              Check. Protect. Report.
            </h2>
            <p className="max-w-2xl text-[15px] leading-relaxed text-[#a1a1a6]">
              {lang === "tl"
                ? "Tatlong malinaw na hakbang para sa mga miyembro ng PhilHealth at bawat pamilyang Pilipino."
                : "Three clear steps for PhilHealth members and every Filipino household responding to data exposure."}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {CHECK_PROTECT_REPORT_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.09] bg-[#121214] p-5"
              >
                <div className="space-y-2">
                  <span className="text-[11px] font-semibold tracking-[0.08em] text-[#e5484d] uppercase">
                    {pillar.step} · {pillar.label}
                  </span>
                  <h3 className="text-[17px] leading-snug font-semibold text-[#f5f5f7]">
                    {pillar.title[lang]}
                  </h3>
                  <p className="text-[13.5px] leading-[1.6] text-[#a1a1a6]">
                    {pillar.detail[lang]}
                  </p>
                </div>
                {pillar.actionHref && pillar.actionLabel ? (
                  <a
                    href={pillar.actionHref}
                    target={
                      pillar.actionHref.startsWith("http") ? "_blank" : undefined
                    }
                    rel={
                      pillar.actionHref.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#f5f5f7] underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
                  >
                    <span>{pillar.actionLabel[lang]}</span>
                    <ExternalLink className="size-3.5 text-[#86868b]" />
                  </a>
                ) : null}
              </div>
            ))}
          </div>
        </section>

        {/* 3. REAL PHILIPPINE CONTEXT & PHILHEALTH CASE STUDY */}
        <section
          id="case-study"
          className="space-y-10 border-t border-white/[0.08] pt-14"
        >
          <div className="space-y-2">
            <p className="text-[11px] font-medium tracking-[0.09em] text-[#86868b] uppercase">
              02 · Verified Case Study · CICC &amp; NPC
            </p>
            <h2 className="text-[28px] leading-tight font-semibold tracking-[-0.03em] sm:text-[34px]">
              {lang === "tl"
                ? "Ang 2023 PhilHealth Medusa Ransomware Breach."
                : "What happened in the 2023 PhilHealth breach."}
            </h2>
          </div>

          {/* CLEAN MONOCHROME STAT STRIP */}
          <div className="grid grid-cols-2 rounded-2xl border border-white/[0.09] bg-[#121214] sm:grid-cols-4">
            {[
              {
                stat: "10,004",
                label: "Cybercrime complaints (2024)",
                sub: "Nearly 3× vs 2023 · CICC",
                accent: false,
              },
              {
                stat: "₱198M",
                label: "Reported victim losses",
                sub: "₱76.49M via e-wallets · CICC",
                accent: false,
              },
              {
                stat: "~42M",
                label: "Filipinos affected",
                sub: "Confirmed by NPC · Jul 2024",
                accent: true,
              },
              {
                stat: "734 GB",
                label: "Extracted data analyzed",
                sub: "From ~650 GB compressed · NPC",
                accent: true,
              },
            ].map((item, idx) => (
              <div
                key={item.label}
                className={`p-4 sm:p-5 ${
                  idx % 2 === 1 ? "border-l border-white/[0.08]" : ""
                } ${idx >= 2 ? "border-t border-white/[0.08] sm:border-t-0 sm:border-l" : ""}`}
              >
                <p
                  className={`text-[30px] leading-none font-semibold tracking-[-0.03em] sm:text-[34px] ${
                    item.accent ? "text-[#e5484d]" : "text-[#f5f5f7]"
                  }`}
                >
                  {item.stat}
                </p>
                <p className="mt-2 text-[13px] font-medium text-[#f5f5f7]">
                  {item.label}
                </p>
                <p className="mt-0.5 text-[11.5px] text-[#86868b]">
                  {item.sub}
                </p>
              </div>
            ))}
          </div>

          {/* TIMELINE-STYLE CASE STUDY LIST (EASIER TO READ THAN HEAVY CARDS) */}
          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {BREACH_TUNNEL_BEATS.slice(0, 4).map((beat) => (
              <article
                key={beat.id}
                className="grid grid-cols-1 gap-4 py-6 md:grid-cols-12 md:gap-8"
              >
                <div className="space-y-1.5 md:col-span-4">
                  <span className="inline-block rounded-full border border-white/[0.12] bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-medium tracking-[0.05em] text-[#d2d2d7] uppercase">
                    {beat.evidence}
                  </span>
                  <p className="text-[11.5px] font-medium text-[#86868b]">
                    {beat.kicker}
                  </p>
                  <h3 className="text-[18px] font-semibold text-[#f5f5f7]">
                    {beat.headline}
                  </h3>
                </div>
                <div className="space-y-3 md:col-span-8">
                  <p className="text-[14.5px] leading-[1.65] text-[#c7c7cc]">
                    {beat.detail}
                  </p>
                  <p className="border-l-2 border-white/[0.2] pl-3.5 text-[13px] leading-relaxed text-[#a1a1a6]">
                    <span className="font-medium text-[#f5f5f7]">
                      Family takeaway:{" "}
                    </span>
                    {beat.familyTakeaway}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div>
            <Link
              href="/sources"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#f5f5f7] underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
            >
              <span>Inspect all official PhilHealth, NPC, and CICC sources</span>
              <ExternalLink className="size-3.5 text-[#86868b]" />
            </Link>
          </div>
        </section>

        {/* 4. INTERACTIVE SCAM DRILL */}
        <section
          id="scam-drill"
          className="space-y-6 border-t border-white/[0.08] pt-14"
        >
          <div className="space-y-2">
            <p className="text-[11px] font-medium tracking-[0.09em] text-[#86868b] uppercase">
              03 · Hands-On Practice
            </p>
            <h2 className="text-[28px] leading-tight font-semibold tracking-[-0.03em] sm:text-[34px]">
              {lang === "tl"
                ? "Kaya mo bang makilala ang scam bago ka mag-click?"
                : "Can you spot a Philippine scam before you click?"}
            </h2>
            <p className="max-w-2xl text-[15px] leading-relaxed text-[#a1a1a6]">
              {lang === "tl"
                ? "Subukan itong 5 totoong halimbawa ng GCash text, parcel scam, Messenger emergency chat, at pekeng PhilHealth rebate."
                : "Test yourself on 5 real-world scenarios modeled after actual Philippine SMS, Messenger, and post-breach impersonation scams."}
            </p>
          </div>

          <div className="rounded-3xl border border-white/[0.09] bg-[#121214] p-5 sm:p-7">
            <SpotTheScamWidget />
          </div>
        </section>

        {/* 5. EXPERT VOICE: DPO INTERVIEW VIDEO */}
        <section
          id="dpo-interview"
          className="space-y-6 border-t border-white/[0.08] pt-14"
        >
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-2">
              <p className="text-[11px] font-medium tracking-[0.09em] text-[#86868b] uppercase">
                04 · {DPO_INTERVIEW_VIDEO.eyebrow}
              </p>
              <h2 className="text-[28px] leading-tight font-semibold tracking-[-0.03em] sm:text-[34px]">
                {DPO_INTERVIEW_VIDEO.title[lang]}
              </h2>
              <p className="max-w-2xl text-[15px] leading-relaxed text-[#a1a1a6]">
                {DPO_INTERVIEW_VIDEO.subtitle[lang]}
              </p>
            </div>
            <span className="rounded-full border border-white/[0.12] bg-white/[0.04] px-3.5 py-1.5 text-[12px] font-medium text-[#d2d2d7]">
              {DPO_INTERVIEW_VIDEO.roleLabel}
            </span>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-black">
            <div className="relative aspect-video w-full">
              <iframe
                src={DPO_INTERVIEW_VIDEO.embedUrl}
                title={DPO_INTERVIEW_VIDEO.title.en}
                allow="autoplay; fullscreen"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 text-[12.5px]">
            <p className="text-[#86868b]">
              {DPO_INTERVIEW_VIDEO.privacyNote[lang]}
            </p>
            <a
              href={DPO_INTERVIEW_VIDEO.watchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-[#f5f5f7] underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
            >
              <span>Open video in Google Drive</span>
              <ExternalLink className="size-3.5 text-[#86868b]" />
            </a>
          </div>
        </section>

        {/* 6. YOUR DATA PRIVACY RIGHTS (RA 10173) */}
        <section
          id="your-rights"
          className="space-y-6 border-t border-white/[0.08] pt-14"
        >
          <div className="space-y-2">
            <p className="text-[11px] font-medium tracking-[0.09em] text-[#86868b] uppercase">
              05 · Shared Responsibility · RA 10173
            </p>
            <h2 className="text-[28px] leading-tight font-semibold tracking-[-0.03em] sm:text-[34px]">
              {lang === "tl"
                ? "Hindi lang ikaw ang may pananagutan—alamin ang karapatan mo."
                : "Cybersecurity is shared. Know your Data Privacy Rights."}
            </h2>
            <p className="max-w-2xl text-[15px] leading-relaxed text-[#a1a1a6]">
              {lang === "tl"
                ? "Sa ilalim ng Data Privacy Act of 2012 (RA 10173), may legal na tungkulin ang mga ahensya at kumpanya na ingatan ang personal at health records mo."
                : "Under the Data Privacy Act of 2012 (RA 10173), government agencies and private companies have a legal duty to safeguard your personal and health information."}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {RA10173_DATA_RIGHTS.map((right) => (
              <div
                key={right.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-white/[0.09] bg-[#121214] p-5"
              >
                <div className="space-y-1.5">
                  <span className="text-[11px] font-medium text-[#86868b]">
                    RIGHT {right.number}
                  </span>
                  <h3 className="text-[16px] font-semibold text-[#f5f5f7]">
                    {right.title[lang]}
                  </h3>
                  <p className="text-[13.5px] leading-[1.6] text-[#a1a1a6]">
                    {right.summary[lang]}
                  </p>
                </div>
                <p className="border-t border-white/[0.07] pt-3 text-[12.5px] text-[#c7c7cc]">
                  {right.howToUse[lang]}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 7. SIX FAMILY SAFETY HABITS + SHAREABLE PLEDGE */}
        <section
          id="family-checklist"
          className="space-y-6 border-t border-white/[0.08] pt-14"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-[11px] font-medium tracking-[0.09em] text-[#86868b] uppercase">
                06 · Action Plan · {committedCount}/
                {SAFETY_HABITS_BILINGUAL.length} Committed
              </p>
              <h2 className="text-[28px] leading-tight font-semibold tracking-[-0.03em] sm:text-[34px]">
                {lang === "tl"
                  ? "6 Simpleng Gawi Para Ligtas ang Pamilya"
                  : "Six simple habits to protect your family."}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleCopyFamilyTip}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#f5f5f7] px-4 py-2.5 text-[12.5px] font-semibold text-black transition-opacity hover:opacity-90"
              >
                {copied ? (
                  <>
                    <Check className="size-3.5" />
                    <span>
                      {lang === "tl"
                        ? "Na-copy! I-paste sa Family GC"
                        : "Copied for Family Chat ✓"}
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5" />
                    <span>
                      {lang === "tl"
                        ? "Copy Para sa Family GC"
                        : "Copy for Family Group Chat"}
                    </span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleDownloadChecklist}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/[0.14] bg-white/[0.04] px-4 py-2.5 text-[12.5px] font-medium text-[#f5f5f7] transition-colors hover:bg-white/[0.1]"
              >
                <Download className="size-3.5" />
                <span>
                  {lang === "tl" ? "I-download Checklist" : "Save Checklist"}
                </span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {SAFETY_HABITS_BILINGUAL.map((habit) => {
              const checked = Boolean(checkedHabits[habit.id]);
              return (
                <button
                  key={habit.id}
                  type="button"
                  onClick={() => toggleHabit(habit.id)}
                  className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 text-left transition-colors ${
                    checked
                      ? "border-white/[0.32] bg-white/[0.07]"
                      : "border-white/[0.09] bg-[#121214] hover:border-white/[0.2]"
                  }`}
                >
                  {checked ? (
                    <CheckSquare className="mt-0.5 size-5 shrink-0 text-[#f5f5f7]" />
                  ) : (
                    <Square className="mt-0.5 size-5 shrink-0 text-[#6e6e73]" />
                  )}
                  <div>
                    <p
                      className={`text-[14.5px] font-semibold ${
                        checked ? "text-white" : "text-[#f5f5f7]"
                      }`}
                    >
                      {habit.title[lang]}
                    </p>
                    <p className="mt-1 text-[13px] leading-relaxed text-[#a1a1a6]">
                      {habit.detail[lang]}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 8. EMERGENCY RESPONSE + OFFICIAL PH HOTLINES */}
        <section
          id="emergency-help"
          className="space-y-6 rounded-3xl border border-[#e5484d]/25 bg-[#141011] p-6 sm:p-8"
        >
          <div className="space-y-2">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.09em] text-[#e5484d] uppercase">
              <AlertTriangle className="size-3.5" />
              <span>
                {lang === "tl"
                  ? "Emergency Guide · Na-click mo ba ang link?"
                  : "Emergency Guide · Clicked a Scam Link?"}
              </span>
            </p>
            <h2 className="text-[26px] leading-tight font-semibold tracking-[-0.03em] sm:text-[32px]">
              {lang === "tl"
                ? "5 Hakbang na Dapat Gawin sa Susunod na 10 Minuto"
                : "5 calm steps to take in the next 10 minutes."}
            </h2>
          </div>

          <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {EMERGENCY_RESPONSE_STEPS.map((item) => (
              <li
                key={item.step}
                className="rounded-2xl border border-white/[0.08] bg-black/45 p-4"
              >
                <span className="text-[11px] font-semibold text-[#e5484d]">
                  STEP {item.step}
                </span>
                <h3 className="mt-1 text-[15px] font-semibold text-[#f5f5f7]">
                  {item.title[lang]}
                </h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#a1a1a6]">
                  {item.detail[lang]}
                </p>
              </li>
            ))}
          </ol>

          <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2 lg:grid-cols-4">
            {PH_REPORTING_CHANNELS.map((ch) => (
              <a
                key={ch.id}
                href={ch.id === "cicc" ? "tel:1326" : ch.url}
                target={ch.id === "cicc" ? undefined : "_blank"}
                rel={ch.id === "cicc" ? undefined : "noopener noreferrer"}
                className="flex flex-col justify-between gap-2 rounded-2xl border border-white/[0.1] bg-black/55 p-4 transition-colors hover:border-white/[0.28]"
              >
                <div>
                  <p className="text-[11px] font-medium text-[#86868b] uppercase">
                    {ch.shortName}
                  </p>
                  <p className="mt-1 text-[16px] font-semibold text-[#f5f5f7]">
                    {ch.hotlineOrPortal}
                  </p>
                </div>
                <p className="text-[12px] leading-snug text-[#a1a1a6]">
                  {ch.whenToContact}
                </p>
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-white/[0.08] px-5 py-8 text-center text-[12px] text-[#86868b]">
        Independent academic advocacy project (BSIT 4-1 — Group 2). Not an
        official PhilHealth, DICT, or NPC website. Zero personal data collected.
      </footer>
    </div>
  );
}
