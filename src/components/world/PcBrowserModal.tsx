"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ShieldCheck,
  AlertTriangle,
  Lock,
  ExternalLink,
  Check,
  RotateCcw,
  Globe,
  HardDrive,
  ShieldAlert,
  Search,
  ArrowLeft,
  ArrowRight,
  RefreshCw,
  PlayCircle,
  Play,
} from "lucide-react";
import { OFFICIAL_SOURCES } from "@/content/sources";
import { CHALLENGE_QUESTIONS, type ChallengeOption } from "@/content/challenge";
import { WATCHTUBE_VIDEOS } from "@/content/videos";
import { playUiSound } from "@/lib/sound";

type PcBrowserModalProps = {
  open: boolean;
  soundEnabled: boolean;
  checkedTips: Record<string, boolean>;
  onToggleTip: (id: string) => void;
  onClose: () => void;
};

type BrowserTabId = "tips" | "videos" | "scam" | "medusa" | "links";

export const PROTECTION_TIPS = [
  {
    id: "tip-passwords",
    number: "01",
    keywords: "password manager unique strong account",
    title: "Use a unique, strong password for every account",
    why: "If one service leaks your password, attackers automatically test that exact password on your email, banking, and social accounts.",
    how: "Use a trusted password manager or a unique 14+ character passphrase for every important account.",
  },
  {
    id: "tip-mfa",
    number: "02",
    keywords: "mfa 2fa multi factor authentication otp login",
    title: "Turn on Multi-Factor Authentication (MFA)",
    why: "Even if someone steals your password, MFA blocks login without your second verification factor.",
    how: "Enable an authenticator app (preferred) or SMS MFA on your email, banking, government, and social accounts.",
  },
  {
    id: "tip-verify",
    number: "03",
    keywords: "phishing sms link urgent verify scam official",
    title: "Verify urgent messages independently",
    why: "After a public breach, scammers send fake 'verify your PhilHealth account' texts and links using real names to create panic.",
    how: "Never click links in unexpected SMS/emails. Type the official website address yourself or call an official hotline you already trust.",
  },
  {
    id: "tip-otp",
    number: "04",
    keywords: "otp code caller scammer leaked files share",
    title: "Never share OTPs, passwords, or leaked records",
    why: "A caller who knows your name or address is NOT automatically legitimate. Downloading or forwarding leaked files also harms other victims.",
    how: "Refuse and hang up if anyone asks for a one-time code. Never download, store, or share leaked datasets.",
  },
  {
    id: "tip-updates",
    number: "05",
    keywords: "update device browser software patch security",
    title: "Keep devices, browsers, and apps updated",
    why: "Many attacks exploit known software flaws that manufacturers have already patched.",
    how: "Turn on automatic updates for your phone OS, laptop, and web browser.",
  },
  {
    id: "tip-report",
    number: "06",
    keywords: "monitor report npc privacy suspicious activity",
    title: "Monitor accounts & report suspicious activity",
    why: "Early reporting helps institutions block fraudulent claims and helps regulators track post-breach scams.",
    how: "Save screenshots of suspicious messages and report concerns to the institution or the National Privacy Commission (privacy.gov.ph).",
  },
];

const BROWSER_TABS: Array<{
  id: BrowserTabId;
  label: string;
  url: string;
  icon: typeof ShieldCheck;
}> = [
  {
    id: "tips",
    label: "Protection Tips",
    url: "https://safe.afterthebreach.ph/protection-tips",
    icon: ShieldCheck,
  },
  {
    id: "videos",
    label: "WatchTube Videos",
    url: "https://watch.afterthebreach.ph/medusa-safety",
    icon: PlayCircle,
  },
  {
    id: "scam",
    label: "Spot the Scam",
    url: "https://safe.afterthebreach.ph/spot-the-scam",
    icon: AlertTriangle,
  },
  {
    id: "medusa",
    label: "How Medusa Works",
    url: "https://safe.afterthebreach.ph/medusa-explainer",
    icon: Lock,
  },
  {
    id: "links",
    label: "Official Links",
    url: "https://safe.afterthebreach.ph/official-resources",
    icon: Globe,
  },
];

const QUICK_SEARCHES: Array<{ label: string; tab: BrowserTabId; query: string }> = [
  { label: "how to avoid phishing", tab: "tips", query: "phishing" },
  { label: "watch incident videos", tab: "videos", query: "" },
  { label: "enable MFA", tab: "tips", query: "mfa" },
  { label: "spot fake SMS", tab: "scam", query: "" },
  { label: "official NPC links", tab: "links", query: "" },
];

export function PcBrowserModal({
  open,
  soundEnabled,
  checkedTips,
  onToggleTip,
  onClose,
}: PcBrowserModalProps) {
  const [activeTab, setActiveTab] = useState<BrowserTabId>("tips");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeVideoId, setActiveVideoId] = useState(WATCHTUBE_VIDEOS[0].id);
  const [simStage, setSimStage] = useState<"normal" | "locked" | "leaked">(
    "normal",
  );

  const [qIndex, setQIndex] = useState(0);
  const [pickedOpt, setPickedOpt] = useState<ChallengeOption | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const currentTabMeta =
    BROWSER_TABS.find((t) => t.id === activeTab) ?? BROWSER_TABS[0];
  const activeVideo =
    WATCHTUBE_VIDEOS.find((v) => v.id === activeVideoId) ?? WATCHTUBE_VIDEOS[0];
  const checkedCount = Object.values(checkedTips).filter(Boolean).length;
  const currentQ = CHALLENGE_QUESTIONS[qIndex];

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredTips = normalizedQuery
    ? PROTECTION_TIPS.filter(
        (tip) =>
          tip.title.toLowerCase().includes(normalizedQuery) ||
          tip.why.toLowerCase().includes(normalizedQuery) ||
          tip.how.toLowerCase().includes(normalizedQuery) ||
          tip.keywords.includes(normalizedQuery),
      )
    : PROTECTION_TIPS;

  const handleSelectTab = (id: BrowserTabId) => {
    playUiSound("hover", soundEnabled);
    setActiveTab(id);
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="White Desktop Web Browser — Cyber Protection Tips"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-6"
          onClick={onClose}
        >
          {/* Crisp WHITE Chrome/Safari Style Desktop Browser */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-[1040px] flex-col overflow-hidden rounded-xl border-[3px] border-[#111218] bg-white text-[#1e293b] shadow-[0_28px_90px_rgba(0,0,0,0.85)]"
          >
            {/* Browser Top Chrome + Tabs */}
            <div className="flex flex-col border-b border-[#e2e8f0] bg-[#e8eaed]">
              <div className="flex items-center justify-between gap-3 px-4 pt-2.5">
                {/* Traffic light buttons */}
                <div className="flex items-center gap-2 pb-2">
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close browser"
                    className="size-3.5 cursor-pointer rounded-full bg-[#ff5f56] hover:opacity-80"
                  />
                  <span className="size-3.5 rounded-full bg-[#ffbd2e]" />
                  <span className="size-3.5 rounded-full bg-[#27c93f]" />
                </div>

                {/* Browser Tabs */}
                <div
                  role="tablist"
                  aria-label="Browser tabs"
                  className="flex flex-1 items-center gap-1 overflow-x-auto"
                >
                  {BROWSER_TABS.map(({ id, label, icon: Icon }) => {
                    const active = id === activeTab;
                    return (
                      <button
                        key={id}
                        role="tab"
                        type="button"
                        aria-selected={active}
                        onClick={() => handleSelectTab(id)}
                        className={`flex shrink-0 cursor-pointer items-center gap-2 rounded-t-lg px-4 py-2 text-xs font-medium transition-colors ${
                          active
                            ? "bg-white text-[#0f172a] shadow-sm"
                            : "bg-transparent text-[#475569] hover:bg-white/50"
                        }`}
                      >
                        <Icon className="size-3.5 text-[#b3262d]" />
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="cursor-pointer pb-2 font-mono text-[11px] font-semibold text-[#475569] hover:text-[#0f172a]"
                >
                  CLOSE ×
                </button>
              </div>

              {/* White Navigation & URL Bar */}
              <div className="flex items-center gap-3 bg-white px-4 py-2.5">
                <div className="hidden items-center gap-2 text-[#64748b] sm:flex">
                  <ArrowLeft className="size-4" />
                  <ArrowRight className="size-4 opacity-40" />
                  <RefreshCw className="size-3.5" />
                </div>

                <div className="flex flex-1 items-center gap-2 rounded-full border border-[#cbd5e1] bg-[#f1f5f9] px-3.5 py-1.5 font-mono text-xs text-[#334155]">
                  <Lock className="size-3.5 shrink-0 text-[#16a34a]" />
                  <span className="truncate">{currentTabMeta.url}</span>
                </div>

                <span className="hidden rounded-full bg-[#fef2f2] px-3 py-1 font-mono text-[10px] font-semibold text-[#b3262d] sm:inline">
                  {checkedCount}/{PROTECTION_TIPS.length} TIPS DONE
                </span>
              </div>
            </div>

            {/* White Browser Page Body */}
            <div className="flex-1 overflow-y-auto bg-white p-5 sm:p-8">
              {/* Prominent Search Bar Header */}
              <div className="mb-7 flex flex-col items-center gap-3 border-b border-[#e2e8f0] pb-6">
                <div className="relative flex w-full max-w-2xl items-center">
                  <Search className="pointer-events-none absolute left-4 size-4 text-[#64748b]" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      if (activeTab !== "tips") setActiveTab("tips");
                    }}
                    placeholder="Search protection tips (e.g. phishing, MFA, passwords, OTP)..."
                    aria-label="Search cyber protection tips"
                    className="w-full rounded-full border border-[#cbd5e1] bg-[#f8fafc] py-3 pr-4 pl-11 text-sm text-[#0f172a] placeholder:text-[#64748b] focus:border-[#b3262d] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2">
                  {QUICK_SEARCHES.map((chip) => (
                    <button
                      key={chip.label}
                      type="button"
                      onClick={() => {
                        playUiSound("hover", soundEnabled);
                        setActiveTab(chip.tab);
                        setSearchQuery(chip.query);
                      }}
                      className="cursor-pointer rounded-full border border-[#cbd5e1] bg-[#f8fafc] px-3 py-1 text-xs text-[#334155] transition-colors hover:border-[#b3262d] hover:bg-[#fef2f2] hover:text-[#b3262d]"
                    >
                      {chip.label}
                    </button>
                  ))}
                  {searchQuery ? (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="cursor-pointer rounded-full bg-[#e2e8f0] px-3 py-1 text-xs font-medium text-[#0f172a]"
                    >
                      Clear search ×
                    </button>
                  ) : null}
                </div>
              </div>

              <AnimatePresence mode="wait">
                {/* TAB 1: PROTECTION TIPS */}
                {activeTab === "tips" ? (
                  <motion.div
                    key="tab-tips"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    className="flex flex-col gap-5"
                  >
                    <div className="flex flex-wrap items-end justify-between gap-2">
                      <div>
                        <p className="font-mono text-[11px] font-semibold tracking-wider text-[#b3262d]">
                          DIGITAL SAFETY PLAYBOOK
                        </p>
                        <h2 className="mt-1 font-display text-[40px] leading-none text-[#0f172a] sm:text-[50px]">
                          HOW TO PROTECT YOURSELF &amp; AVOID SCAMS
                        </h2>
                      </div>
                      <span className="font-mono text-xs text-[#64748b]">
                        Showing {filteredTips.length} of{" "}
                        {PROTECTION_TIPS.length} guides
                      </span>
                    </div>

                    {filteredTips.length === 0 ? (
                      <div className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-8 text-center text-sm text-[#475569]">
                        No protection tips matched &ldquo;{searchQuery}&rdquo;.
                        Try searching &ldquo;phishing&rdquo;, &ldquo;MFA&rdquo;,
                        or &ldquo;passwords&rdquo;.
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        {filteredTips.map((tip) => {
                          const done = Boolean(checkedTips[tip.id]);
                          return (
                            <button
                              key={tip.id}
                              type="button"
                              role="checkbox"
                              aria-checked={done}
                              onClick={() => {
                                playUiSound("check", soundEnabled);
                                onToggleTip(tip.id);
                              }}
                              className={`flex cursor-pointer flex-col gap-2.5 rounded-xl border p-5 text-left transition-all ${
                                done
                                  ? "border-[#16a34a] bg-[#f0fdf4]"
                                  : "border-[#e2e8f0] bg-[#f8fafc] hover:border-[#b3262d] hover:bg-white"
                              }`}
                            >
                              <div className="flex items-start justify-between gap-3">
                                <span className="font-mono text-[11px] font-bold text-[#b3262d]">
                                  TIP {tip.number}
                                </span>
                                <span
                                  className={`flex size-5 shrink-0 items-center justify-center rounded border ${
                                    done
                                      ? "border-[#16a34a] bg-[#16a34a] text-white"
                                      : "border-[#94a3b8] bg-white"
                                  }`}
                                >
                                  {done ? <Check className="size-3.5" /> : null}
                                </span>
                              </div>
                              <h3 className="text-base font-bold text-[#0f172a]">
                                {tip.title}
                              </h3>
                              <p className="text-xs leading-relaxed text-[#475569]">
                                <strong className="text-[#0f172a]">Why: </strong>
                                {tip.why}
                              </p>
                              <p className="border-l-2 border-[#b3262d] pl-3 text-xs leading-relaxed text-[#0f172a]">
                                <strong>Do this: </strong>
                                {tip.how}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </motion.div>
                ) : null}

                {/* TAB 2: WATCHTUBE — YOUTUBE-STYLE VIDEO BROWSER WITH PLACEHOLDER THUMBNAILS */}
                {activeTab === "videos" ? (
                  <motion.div
                    key="tab-videos"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    className="grid grid-cols-1 gap-6 lg:grid-cols-12"
                  >
                    {/* Main 16:9 Video Player Column */}
                    <div className="flex flex-col gap-4 lg:col-span-7">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1 rounded bg-[#b3262d] px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                          <Play className="size-3 fill-white" /> WATCHTUBE
                        </span>
                        <span className="font-mono text-[10px] text-[#64748b]">
                          EDUCATIONAL VIDEOS · PLACEHOLDER THUMBNAILS
                        </span>
                      </div>

                      {/* 16:9 Player Box (renders iframe automatically once embedUrl is added in src/content/videos.ts) */}
                      <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[#cbd5e1] bg-[#0f172a] text-white shadow-md">
                        {activeVideo.embedUrl ? (
                          <iframe
                            src={activeVideo.embedUrl}
                            title={activeVideo.title}
                            className="size-full border-0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                          />
                        ) : (
                          <div className="flex size-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#1e293b] via-[#0f172a] to-[#2a1216] p-6 text-center">
                            <div className="flex size-16 items-center justify-center rounded-full bg-[#b3262d] text-white shadow-lg">
                              <Play className="ml-1 size-7 fill-white" />
                            </div>
                            <p className="font-mono text-[10px] tracking-[1.4px] text-[#f5d76e] uppercase">
                              VIDEO THUMBNAIL PLACEHOLDER · {activeVideo.duration}
                            </p>
                            <p className="max-w-md font-display text-2xl leading-tight sm:text-3xl">
                              {activeVideo.title}
                            </p>
                            <p className="font-mono text-[10px] text-[#94a3b8]">
                              Add thumbnailUrl &amp; embedUrl in
                              src/content/videos.ts
                            </p>
                          </div>
                        )}
                      </div>

                      <div className="flex flex-col gap-2">
                        <span className="w-fit rounded-full bg-[#fef2f2] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#b3262d]">
                          {activeVideo.category}
                        </span>
                        <h3 className="text-lg font-bold leading-snug text-[#0f172a] sm:text-xl">
                          {activeVideo.title}
                        </h3>
                        <p className="text-xs font-semibold text-[#475569]">
                          {activeVideo.channel} · {activeVideo.publishedLabel}
                        </p>
                        <p className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4 text-xs leading-relaxed text-[#334155]">
                          {activeVideo.summary}
                        </p>
                      </div>
                    </div>

                    {/* Right Sidebar: Up Next Video Thumbnail List */}
                    <div className="flex flex-col gap-3 lg:col-span-5">
                      <p className="font-mono text-[11px] font-bold tracking-wider text-[#475569]">
                        UP NEXT · INCIDENT &amp; SAFETY PLAYLIST
                      </p>
                      <div className="flex flex-col gap-2.5">
                        {WATCHTUBE_VIDEOS.map((vid) => {
                          const isCurrent = vid.id === activeVideo.id;
                          return (
                            <button
                              key={vid.id}
                              type="button"
                              onClick={() => {
                                playUiSound("open", soundEnabled);
                                setActiveVideoId(vid.id);
                              }}
                              className={`flex cursor-pointer gap-3 rounded-xl border p-2.5 text-left transition-all ${
                                isCurrent
                                  ? "border-[#b3262d] bg-[#fef2f2]"
                                  : "border-[#e2e8f0] bg-[#f8fafc] hover:border-[#94a3b8] hover:bg-white"
                              }`}
                            >
                              {/* 16:9 Placeholder Thumbnail */}
                              <div className="relative flex aspect-video w-32 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#1e293b] text-white">
                                <Play className="size-5 fill-white/90" />
                                <span className="absolute right-1 bottom-1 rounded bg-black/80 px-1 py-0.5 font-mono text-[9px]">
                                  {vid.duration}
                                </span>
                              </div>
                              <div className="flex flex-1 flex-col justify-between gap-1">
                                <p className="line-clamp-2 text-xs font-bold leading-snug text-[#0f172a]">
                                  {vid.title}
                                </p>
                                <p className="text-[10px] text-[#64748b]">
                                  {vid.channel}
                                </p>
                                <span className="w-fit rounded bg-[#e2e8f0] px-1.5 py-0.5 font-mono text-[9px] text-[#334155]">
                                  {vid.category}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                ) : null}

                {/* TAB 3: SPOT THE SCAM + QUIZ */}
                {activeTab === "scam" ? (
                  <motion.div
                    key="tab-scam"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    className="grid grid-cols-1 gap-7 lg:grid-cols-12"
                  >
                    <div className="flex flex-col gap-4 lg:col-span-5">
                      <p className="font-mono text-[11px] font-bold text-[#b3262d]">
                        SCAM RED FLAGS
                      </p>
                      <h2 className="font-display text-[40px] leading-none text-[#0f172a]">
                        HOW PHISHING TRICKS YOU
                      </h2>
                      <div className="rounded-xl border border-[#fca5a5] bg-[#fef2f2] p-4 font-mono text-xs leading-relaxed text-[#7f1d1d]">
                        <p className="text-[10px] font-bold text-[#b3262d]">
                          EXAMPLE FAKE SMS (FICTIONAL)
                        </p>
                        <p className="mt-2">
                          &ldquo;URGENT: Your PhilHealth PIN will be deactivated
                          in 2 hours. Verify at
                          http://philhealth-verify-now.example&rdquo;
                        </p>
                      </div>
                      <ul className="flex flex-col gap-2 text-sm text-[#334155]">
                        <li>
                          • <strong>Fake urgency:</strong> Pressures you to act
                          before thinking.
                        </li>
                        <li>
                          • <strong>Lookalike links:</strong> Never click random
                          domains in texts.
                        </li>
                        <li>
                          • <strong>OTP requests:</strong> Real agencies never
                          ask for your password or OTP.
                        </li>
                      </ul>
                    </div>

                    <div className="flex flex-col justify-between rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-6 lg:col-span-7">
                      {!finished ? (
                        <div className="flex flex-col gap-4">
                          <span className="font-mono text-[10px] font-bold text-[#b3262d]">
                            PRACTICE TEST · {currentQ.indexLabel}
                          </span>
                          <h3 className="text-xl font-bold text-[#0f172a]">
                            {currentQ.headlineLines[0]}{" "}
                            {currentQ.headlineLines[1]}
                          </h3>
                          <p className="text-sm text-[#475569]">
                            {currentQ.prompt}
                          </p>
                          <div className="flex flex-col gap-2">
                            {currentQ.options.map((opt) => {
                              const picked = pickedOpt?.letter === opt.letter;
                              const style = pickedOpt
                                ? opt.isSafe
                                  ? "border-[#16a34a] bg-[#f0fdf4]"
                                  : picked
                                    ? "border-[#dc2626] bg-[#fef2f2]"
                                    : "border-[#e2e8f0] opacity-50"
                                : "border-[#cbd5e1] bg-white hover:border-[#0f172a]";
                              return (
                                <button
                                  key={opt.letter}
                                  type="button"
                                  disabled={Boolean(pickedOpt)}
                                  onClick={() => {
                                    playUiSound(
                                      opt.isSafe ? "check" : "open",
                                      soundEnabled,
                                    );
                                    setPickedOpt(opt);
                                    if (opt.isSafe) setScore((s) => s + 1);
                                  }}
                                  className={`flex cursor-pointer items-start gap-3 rounded-lg border px-4 py-3 text-left text-sm text-[#0f172a] transition-all ${style}`}
                                >
                                  <span className="font-mono font-bold text-[#b3262d]">
                                    {opt.letter}
                                  </span>
                                  <span>{opt.text}</span>
                                </button>
                              );
                            })}
                          </div>
                          {pickedOpt ? (
                            <div className="border-l-2 border-[#b3262d] bg-white p-4 text-xs text-[#334155]">
                              <p className="font-mono font-bold text-[#b3262d]">
                                {pickedOpt.isSafe
                                  ? "✓ SAFE CHOICE"
                                  : "✕ SAFER CHOICE AVAILABLE"}
                              </p>
                              <p className="mt-1">
                                {currentQ.feedbackExplanation}
                              </p>
                              <button
                                type="button"
                                onClick={() => {
                                  if (qIndex < CHALLENGE_QUESTIONS.length - 1) {
                                    setQIndex((i) => i + 1);
                                    setPickedOpt(null);
                                  } else {
                                    setFinished(true);
                                  }
                                }}
                                className="mt-2.5 cursor-pointer rounded bg-[#b3262d] px-4 py-2 font-mono text-[10px] font-semibold text-white"
                              >
                                {qIndex < CHALLENGE_QUESTIONS.length - 1
                                  ? "NEXT SCENARIO →"
                                  : "VIEW SCORE →"}
                              </button>
                            </div>
                          ) : null}
                        </div>
                      ) : (
                        <div className="flex flex-col gap-4 py-4">
                          <p className="font-mono text-xs font-bold text-[#16a34a]">
                            SCORE: 0{score} / 03 SAFE DECISIONS
                          </p>
                          <h3 className="font-display text-[44px] leading-none text-[#0f172a]">
                            PAUSE. VERIFY. PROTECT.
                          </h3>
                          <p className="text-sm text-[#475569]">
                            You now know how to spot post-breach phishing links
                            and protect your accounts.
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              setQIndex(0);
                              setPickedOpt(null);
                              setScore(0);
                              setFinished(false);
                            }}
                            className="inline-flex w-fit cursor-pointer items-center gap-2 rounded border border-[#cbd5e1] bg-white px-4 py-2 font-mono text-[10px] font-semibold text-[#0f172a]"
                          >
                            <RotateCcw className="size-3.5" />
                            <span>TRY AGAIN</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ) : null}

                {/* TAB 3: HOW MEDUSA WORKS */}
                {activeTab === "medusa" ? (
                  <motion.div
                    key="tab-medusa"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    className="flex flex-col gap-5"
                  >
                    <div>
                      <p className="font-mono text-[11px] font-bold text-[#b3262d]">
                        GENERAL EXPLANATION · NON-OPERATIONAL MODEL
                      </p>
                      <h2 className="mt-1 font-display text-[44px] leading-none text-[#0f172a]">
                        THE DOUBLE THREAT OF RANSOMWARE
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {(
                        [
                          {
                            id: "normal",
                            label: "01 NORMAL OPERATIONS",
                            icon: HardDrive,
                          },
                          {
                            id: "locked",
                            label: "02 FILES ENCRYPTED",
                            icon: Lock,
                          },
                          {
                            id: "leaked",
                            label: "03 DATA EXFILTRATED",
                            icon: ShieldAlert,
                          },
                        ] as const
                      ).map(({ id, label, icon: Icon }) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => {
                            playUiSound("open", soundEnabled);
                            setSimStage(id);
                          }}
                          className={`flex cursor-pointer items-center gap-2.5 rounded-lg border px-4 py-3.5 font-mono text-[11px] font-semibold transition-colors ${
                            simStage === id
                              ? "border-[#b3262d] bg-[#b3262d] text-white"
                              : "border-[#cbd5e1] bg-[#f8fafc] text-[#334155] hover:border-[#0f172a]"
                          }`}
                        >
                          <Icon className="size-4 shrink-0" />
                          <span>{label}</span>
                        </button>
                      ))}
                    </div>

                    <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-6">
                      <p className="font-mono text-xs font-bold text-[#b3262d]">
                        {simStage === "normal"
                          ? "AVAILABILITY: ONLINE · CONFIDENTIALITY: PROTECTED"
                          : simStage === "locked"
                            ? "AVAILABILITY: DISRUPTED · SERVICES TAKEN OFFLINE"
                            : "CONFIDENTIALITY: COMPROMISED · BACKUPS CANNOT UNDO A LEAK"}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                        {simStage === "normal"
                          ? "Authorized staff process member services while technical, physical, and organizational safeguards protect personal records under RA 10173."
                          : simStage === "locked"
                            ? "Ransomware locks accessible files and interrupts online portals. Organizations may shut down systems to contain the spread."
                            : "Double-extortion groups copy files before encrypting them and threaten publication. Restoring servers does not erase exposed data — which is why prevention and public alerts matter."}
                      </p>
                    </div>
                  </motion.div>
                ) : null}

                {/* TAB 4: OFFICIAL LINKS */}
                {activeTab === "links" ? (
                  <motion.div
                    key="tab-links"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.18 }}
                    className="flex flex-col gap-4"
                  >
                    <div>
                      <p className="font-mono text-[11px] font-bold text-[#b3262d]">
                        VERIFIED GOVERNMENT &amp; PRIVACY CHANNELS
                      </p>
                      <h2 className="mt-1 font-display text-[44px] leading-none text-[#0f172a]">
                        OFFICIAL RESOURCES &amp; SOURCES
                      </h2>
                    </div>

                    <div className="flex flex-col gap-2.5">
                      {OFFICIAL_SOURCES.map((src, idx) => (
                        <a
                          key={src.id}
                          href={src.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between gap-4 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] px-5 py-4 transition-colors hover:border-[#b3262d] hover:bg-white"
                        >
                          <div>
                            <p className="font-mono text-[10px] font-bold text-[#b3262d]">
                              0{idx + 1} · {src.publishedAt}
                            </p>
                            <p className="mt-0.5 text-sm font-semibold text-[#0f172a]">
                              {src.title}
                            </p>
                          </div>
                          <ExternalLink className="size-4 shrink-0 text-[#64748b]" />
                        </a>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-5 pt-2 font-mono text-[11px]">
                      <Link
                        href="/sources"
                        className="font-semibold text-[#b3262d] underline underline-offset-4"
                      >
                        OPEN FULL /SOURCES ARCHIVE ↗
                      </Link>
                      <Link
                        href="/about"
                        className="text-[#475569] underline underline-offset-4 hover:text-[#0f172a]"
                      >
                        ABOUT THIS ADVOCACY PROJECT
                      </Link>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
