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
} from "lucide-react";
import { OFFICIAL_SOURCES } from "@/content/sources";
import { CHALLENGE_QUESTIONS, type ChallengeOption } from "@/content/challenge";
import { playUiSound } from "@/lib/sound";

type PcBrowserModalProps = {
  open: boolean;
  soundEnabled: boolean;
  checkedTips: Record<string, boolean>;
  onToggleTip: (id: string) => void;
  onClose: () => void;
};

type BrowserTabId = "tips" | "scam" | "medusa" | "links";

export const PROTECTION_TIPS = [
  {
    id: "tip-passwords",
    number: "01",
    title: "Use a unique, strong password for every account",
    why: "If one service leaks your password, attackers automatically test that exact password on your email, banking, and social accounts.",
    how: "Use a trusted password manager or a unique 14+ character passphrase for every important account.",
  },
  {
    id: "tip-mfa",
    number: "02",
    title: "Turn on Multi-Factor Authentication (MFA)",
    why: "Even if someone steals your password, MFA blocks login without your second verification factor.",
    how: "Enable an authenticator app (preferred) or SMS MFA on your email, banking, government, and social accounts.",
  },
  {
    id: "tip-verify",
    number: "03",
    title: "Verify urgent messages independently",
    why: "After a public breach, scammers send fake 'verify your PhilHealth account' texts and links using real names to create panic.",
    how: "Never click links in unexpected SMS/emails. Type the official website address yourself or call an official hotline you already trust.",
  },
  {
    id: "tip-otp",
    number: "04",
    title: "Never share OTPs, passwords, or leaked records",
    why: "A caller who knows your name or address is NOT automatically legitimate. Downloading or forwarding leaked files also harms other victims.",
    how: "Refuse and hang up if anyone asks for a one-time code. Never download, store, or share leaked datasets.",
  },
  {
    id: "tip-updates",
    number: "05",
    title: "Keep devices, browsers, and apps updated",
    why: "Many attacks exploit known software flaws that manufacturers have already patched.",
    how: "Turn on automatic updates for your phone OS, laptop, and web browser.",
  },
  {
    id: "tip-report",
    number: "06",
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

export function PcBrowserModal({
  open,
  soundEnabled,
  checkedTips,
  onToggleTip,
  onClose,
}: PcBrowserModalProps) {
  const [activeTab, setActiveTab] = useState<BrowserTabId>("tips");
  const [simStage, setSimStage] = useState<"normal" | "locked" | "leaked">(
    "normal",
  );

  // Embedded 3-question scam quiz inside Tab 2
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
  const checkedCount = Object.values(checkedTips).filter(Boolean).length;
  const currentQ = CHALLENGE_QUESTIONS[qIndex];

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
          aria-label="PC Browser — Cyber Protection Tips and Guides"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-md sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-[1040px] flex-col overflow-hidden rounded-xl border-[3px] border-[#111218] bg-[#13151d] text-text-primary shadow-[0_28px_90px_rgba(0,0,0,0.9)]"
          >
            {/* Browser Top Window Chrome & Tabs */}
            <div className="flex flex-col border-b-2 border-[#262a38] bg-[#1a1d28]">
              <div className="flex items-center justify-between gap-4 px-4 pt-3 pb-2">
                {/* Traffic light dots */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close browser window"
                    className="size-3.5 cursor-pointer rounded-full bg-[#df575c] transition-opacity hover:opacity-80"
                  />
                  <span className="size-3.5 rounded-full bg-[#d5a34a]" />
                  <span className="size-3.5 rounded-full bg-[#4ea86d]" />
                </div>

                {/* Tabs */}
                <div
                  role="tablist"
                  aria-label="Browser tabs"
                  className="flex flex-1 items-center gap-1.5 overflow-x-auto"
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
                        className={`flex shrink-0 cursor-pointer items-center gap-2 rounded-t-lg px-3.5 py-2 font-mono text-[11px] transition-colors ${
                          active
                            ? "bg-[#13151d] text-text-primary"
                            : "bg-[#141720]/60 text-text-secondary hover:bg-[#232736] hover:text-text-primary"
                        }`}
                      >
                        <Icon className="size-3.5 text-accent-red-soft" />
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="cursor-pointer font-mono text-[11px] tracking-[1.2px] text-text-secondary hover:text-text-primary"
                >
                  CLOSE ×
                </button>
              </div>

              {/* Address Bar */}
              <div className="flex items-center gap-3 border-t border-[#262a38] bg-[#13151d] px-4 py-2.5">
                <div className="flex flex-1 items-center gap-2 rounded-md border border-[#2c3142] bg-[#0d0f15] px-3 py-1.5 font-mono text-[11px] text-text-secondary">
                  <Lock className="size-3 text-[#4ea86d]" />
                  <span className="truncate text-text-primary">
                    {currentTabMeta.url}
                  </span>
                </div>
                <span className="hidden font-mono text-[10px] tracking-[1.2px] text-evidence-gold sm:inline">
                  SAFE GUIDE · {checkedCount}/{PROTECTION_TIPS.length} APPLIED
                </span>
              </div>
            </div>

            {/* Browser Viewport Content */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-8">
              <AnimatePresence mode="wait">
                {/* TAB 1: PROTECTION TIPS */}
                {activeTab === "tips" ? (
                  <motion.div
                    key="tab-tips"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-6"
                  >
                    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#262a38] pb-5">
                      <div>
                        <p className="font-mono text-[11px] tracking-[1.4px] text-accent-red-soft">
                          DIGITAL SAFETY PLAYBOOK / HOW TO PROTECT YOURSELF
                        </p>
                        <h2 className="mt-1 font-display text-[44px] leading-none text-text-primary sm:text-[56px]">
                          6 WAYS TO AVOID POST-BREACH ATTACKS
                        </h2>
                      </div>
                      <div className="rounded-lg border border-evidence-gold/40 bg-evidence-gold/10 px-4 py-2 font-mono text-[11px] text-evidence-gold">
                        CHECKLIST: {checkedCount} / {PROTECTION_TIPS.length}{" "}
                        DONE
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      {PROTECTION_TIPS.map((tip) => {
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
                            className={`flex cursor-pointer flex-col gap-3 rounded-lg border p-5 text-left transition-all ${
                              done
                                ? "border-[#4ea86d] bg-[#14231c]"
                                : "border-[#2a2f40] bg-[#191c26] hover:border-accent-red-soft"
                            }`}
                          >
                            <div className="flex items-start justify-between gap-3">
                              <span className="font-mono text-[11px] tracking-[1.3px] text-accent-red-soft">
                                TIP {tip.number}
                              </span>
                              <span
                                className={`flex size-5 shrink-0 items-center justify-center rounded border ${
                                  done
                                    ? "border-[#4ea86d] bg-[#4ea86d] text-[#0b120e]"
                                    : "border-[#4d546b]"
                                }`}
                              >
                                {done ? <Check className="size-3.5" /> : null}
                              </span>
                            </div>

                            <h3 className="font-display text-[26px] leading-tight text-text-primary">
                              {tip.title}
                            </h3>
                            <p className="text-xs leading-relaxed text-text-secondary">
                              <strong className="text-text-primary">
                                Why:{" "}
                              </strong>
                              {tip.why}
                            </p>
                            <p className="border-l-2 border-accent-red pl-3 text-xs leading-relaxed text-text-primary">
                              <strong>Do this: </strong>
                              {tip.how}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                ) : null}

                {/* TAB 2: SPOT THE SCAM + 3-QUESTION QUIZ */}
                {activeTab === "scam" ? (
                  <motion.div
                    key="tab-scam"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="grid grid-cols-1 gap-8 lg:grid-cols-12"
                  >
                    {/* Left: Red flags cheat sheet */}
                    <div className="flex flex-col gap-4 lg:col-span-5">
                      <p className="font-mono text-[11px] tracking-[1.4px] text-accent-red-soft">
                        SCAM RED FLAGS
                      </p>
                      <h2 className="font-display text-[42px] leading-none">
                        HOW PHISHING TRICKS YOU
                      </h2>
                      <div className="rounded-lg border border-accent-red/50 bg-[#211316] p-4 font-mono text-xs leading-relaxed text-text-primary">
                        <p className="text-[10px] text-accent-red-soft">
                          EXAMPLE FAKE SMS (FICTIONAL)
                        </p>
                        <p className="mt-2">
                          &ldquo;URGENT: Your PhilHealth PIN will be deactivated
                          in 2 hours. Verify immediately at
                          http://philhealth-verify-now.example&rdquo;
                        </p>
                      </div>
                      <ul className="flex flex-col gap-2.5 text-sm text-text-secondary">
                        <li>
                          • <strong className="text-text-primary">Fake urgency:</strong>{" "}
                          &ldquo;Act in 2 hours or lose benefits.&rdquo;
                        </li>
                        <li>
                          • <strong className="text-text-primary">Lookalike links:</strong>{" "}
                          Never trust shortened or misspelled URLs.
                        </li>
                        <li>
                          • <strong className="text-text-primary">Asking for OTPs:</strong>{" "}
                          Real agencies never ask for your password or OTP.
                        </li>
                      </ul>
                    </div>

                    {/* Right: Interactive 3-Question Challenge */}
                    <div className="flex flex-col justify-between rounded-lg border border-[#2a2f40] bg-[#191c26] p-6 lg:col-span-7">
                      {!finished ? (
                        <div className="flex flex-col gap-4">
                          <div className="flex items-center justify-between font-mono text-[10px] tracking-[1.3px]">
                            <span className="text-accent-red-soft">
                              PRACTICE TEST / {currentQ.indexLabel}
                            </span>
                            <span className="text-text-secondary">
                              ZERO PERSONAL DATA COLLECTED
                            </span>
                          </div>
                          <h3 className="font-display text-[32px] leading-none">
                            {currentQ.headlineLines[0]}{" "}
                            {currentQ.headlineLines[1]}
                          </h3>
                          <p className="text-sm text-text-secondary">
                            {currentQ.prompt}
                          </p>
                          <div className="flex flex-col gap-2.5">
                            {currentQ.options.map((opt) => {
                              const picked = pickedOpt?.letter === opt.letter;
                              const style = pickedOpt
                                ? opt.isSafe
                                  ? "border-[#4ea86d] bg-[#14231c]"
                                  : picked
                                    ? "border-accent-red bg-[#261416]"
                                    : "border-[#2a2f40] opacity-50"
                                : "border-[#2a2f40] bg-[#13151d] hover:border-text-primary";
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
                                  className={`flex cursor-pointer items-start gap-3 rounded border px-4 py-3 text-left text-sm transition-all ${style}`}
                                >
                                  <span className="font-mono text-xs text-accent-red-soft">
                                    {opt.letter}
                                  </span>
                                  <span>{opt.text}</span>
                                </button>
                              );
                            })}
                          </div>
                          {pickedOpt ? (
                            <div className="mt-2 flex flex-col gap-2 border-l-2 border-accent-red bg-[#13151d] p-4">
                              <p className="font-mono text-[10px] text-accent-red-soft">
                                {pickedOpt.isSafe
                                  ? "● SAFE CHOICE"
                                  : "● SAFER CHOICE AVAILABLE"}
                              </p>
                              <p className="text-xs leading-relaxed text-text-secondary">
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
                                className="mt-1 w-fit cursor-pointer bg-accent-red px-4 py-2 font-mono text-[10px] tracking-[1.2px] text-text-primary"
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
                          <p className="font-mono text-xs text-evidence-gold">
                            SCORE: 0{score} / 03 SAFE DECISIONS
                          </p>
                          <h3 className="font-display text-[48px] leading-none">
                            PAUSE. VERIFY. PROTECT.
                          </h3>
                          <p className="text-sm leading-relaxed text-text-secondary">
                            You now have the core instincts to spot post-breach
                            phishing and protect your accounts.
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              setQIndex(0);
                              setPickedOpt(null);
                              setScore(0);
                              setFinished(false);
                            }}
                            className="inline-flex w-fit cursor-pointer items-center gap-2 border border-[#3a4054] px-4 py-2 font-mono text-[10px] tracking-[1.2px]"
                          >
                            <RotateCcw className="size-3.5" />
                            <span>TRY AGAIN</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ) : null}

                {/* TAB 3: HOW MEDUSA WORKS (GENERAL EXPLANATION) */}
                {activeTab === "medusa" ? (
                  <motion.div
                    key="tab-medusa"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-6"
                  >
                    <div>
                      <p className="font-mono text-[11px] tracking-[1.4px] text-accent-red-soft">
                        GENERAL EXPLANATION · NON-OPERATIONAL MODEL
                      </p>
                      <h2 className="mt-1 font-display text-[48px] leading-none">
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
                          className={`flex cursor-pointer items-center gap-2.5 rounded-lg border px-4 py-3.5 font-mono text-[11px] transition-colors ${
                            simStage === id
                              ? "border-accent-red bg-accent-red text-text-primary"
                              : "border-[#2a2f40] bg-[#191c26] text-text-secondary hover:text-text-primary"
                          }`}
                        >
                          <Icon className="size-4 shrink-0" />
                          <span>{label}</span>
                        </button>
                      ))}
                    </div>

                    <div className="rounded-lg border border-[#2a2f40] bg-[#0d0f15] p-6">
                      <p className="font-mono text-xs text-accent-red-soft">
                        {simStage === "normal"
                          ? "AVAILABILITY: ONLINE · CONFIDENTIALITY: PROTECTED"
                          : simStage === "locked"
                            ? "AVAILABILITY: DISRUPTED · SERVICES TAKEN OFFLINE"
                            : "CONFIDENTIALITY: COMPROMISED · BACKUPS CANNOT UNDO A LEAK"}
                      </p>
                      <p className="mt-3 text-base leading-relaxed text-text-secondary">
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
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col gap-5"
                  >
                    <div>
                      <p className="font-mono text-[11px] tracking-[1.4px] text-evidence-gold">
                        VERIFIED GOVERNMENT &amp; PRIVACY CHANNELS
                      </p>
                      <h2 className="mt-1 font-display text-[48px] leading-none">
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
                          className="flex items-center justify-between gap-4 rounded-lg border border-[#2a2f40] bg-[#191c26] px-5 py-4 transition-colors hover:border-accent-red-soft"
                        >
                          <div>
                            <p className="font-mono text-[10px] text-accent-red-soft">
                              0{idx + 1} · {src.publishedAt}
                            </p>
                            <p className="mt-0.5 text-sm font-medium text-text-primary">
                              {src.title}
                            </p>
                          </div>
                          <ExternalLink className="size-4 shrink-0 text-text-secondary" />
                        </a>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-5 pt-2 font-mono text-[11px]">
                      <Link
                        href="/sources"
                        className="text-text-primary underline underline-offset-4 hover:text-accent-red-soft"
                      >
                        OPEN FULL /SOURCES ARCHIVE ↗
                      </Link>
                      <Link
                        href="/about"
                        className="text-text-secondary underline underline-offset-4 hover:text-text-primary"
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
