"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ShieldAlert,
  ShieldCheck,
  Ban,
  ExternalLink,
  AlertTriangle,
  ChevronRight,
  Signal,
  Wifi,
  Battery,
} from "lucide-react";
import { playUiSound } from "@/lib/sound";

type PhonePhishingModalProps = {
  open: boolean;
  soundEnabled: boolean;
  onPhoneHandled: () => void;
  onClose: () => void;
};

type PhishingScenario = {
  id: string;
  sender: string;
  number: string;
  time: string;
  message: string;
  fakeLink: string;
  redFlags: string[];
  safeExplanation: string;
};

const PHISHING_SCENARIOS: PhishingScenario[] = [
  {
    id: "sms-1",
    sender: "PhilHealth-Verify",
    number: "+63 917-000-0192 (Unknown)",
    time: "JUST NOW",
    message:
      "URGENT NOTICE: Your PhilHealth account was affected by the 2023 Medusa breach. Verify your Member PIN & password within 2 HOURS or your coverage will be suspended:",
    fakeLink: "http://philhealth-verify-now.example/pin-check",
    redFlags: [
      "Fake lookalike domain (.example instead of official philhealth.gov.ph).",
      "Artificial 2-hour panic deadline designed to stop you from thinking.",
      "Asks for your Member PIN and password via an unsolicited SMS link.",
    ],
    safeExplanation:
      "Official agencies do not ask you to verify passwords through random SMS links. Always close the message and visit philhealth.gov.ph independently.",
  },
  {
    id: "sms-2",
    sender: "DATA-CLAIM-PH",
    number: "+63 998-000-4410 (Unknown)",
    time: "2m AGO",
    message:
      "You are eligible for a Php 15,000 PhilHealth Data Breach Compensation! Claim immediately by logging into your e-wallet & entering your OTP here:",
    fakeLink: "http://ph-breach-claim-payout.example/wallet",
    redFlags: [
      "Too-good-to-be-true cash payout lure exploiting breach anxiety.",
      "Requests e-wallet login and One-Time Password (OTP) — classic account takeover.",
      "Unverified sender using a personal mobile number.",
    ],
    safeExplanation:
      "Never enter e-wallet credentials or OTP codes from a text link. Report suspicious breach-compensation scams to the institution or the NPC.",
  },
  {
    id: "sms-3",
    sender: "Support Desk",
    number: "+63 905-000-7731 (Unknown)",
    time: "5m AGO",
    message:
      "Hi [Your Name], we found your details in the Medusa leak. Reply with the 6-digit OTP we just sent to lock your account right now.",
    fakeLink: "No link — direct OTP theft attempt",
    redFlags: [
      "Knowing your name does NOT prove the sender is legitimate — names are often reused from leaks.",
      "Anyone asking you to read back a 6-digit OTP is trying to hijack your account.",
    ],
    safeExplanation:
      "An OTP is a private key for YOU alone. Block the number, never share the code, and check your account security settings directly.",
  },
];

export function PhonePhishingModal({
  open,
  soundEnabled,
  onPhoneHandled,
  onClose,
}: PhonePhishingModalProps) {
  const [index, setIndex] = useState(0);
  const [decision, setDecision] = useState<"none" | "accepted" | "blocked">(
    "none",
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const scenario = PHISHING_SCENARIOS[index] ?? PHISHING_SCENARIOS[0];

  const handleAccept = () => {
    playUiSound("open", soundEnabled);
    setDecision("accepted");
    onPhoneHandled();
  };

  const handleBlock = () => {
    playUiSound("check", soundEnabled);
    setDecision("blocked");
    onPhoneHandled();
  };

  const handleNext = () => {
    playUiSound("hover", soundEnabled);
    setDecision("none");
    setIndex((prev) => (prev + 1) % PHISHING_SCENARIOS.length);
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Smartphone — Incoming Phishing Message Simulation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        >
          {/* Realistic Bold-Outlined Smartphone Frame */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-[400px] flex-col overflow-hidden rounded-[34px] border-[4px] border-[#111218] bg-[#141722] text-text-primary shadow-[0_28px_90px_rgba(0,0,0,0.9)]"
          >
            {/* Phone Status Bar */}
            <div className="flex items-center justify-between bg-[#0e1018] px-6 pt-3.5 pb-2.5 font-mono text-[10px] text-text-secondary">
              <span>9:41 PM</span>
              <span className="h-4 w-20 rounded-full bg-[#1d202d]" />
              <div className="flex items-center gap-1.5">
                <Signal className="size-3" />
                <Wifi className="size-3" />
                <Battery className="size-3.5" />
              </div>
            </div>

            {/* App Header */}
            <div className="flex items-center justify-between border-b border-[#262b3d] bg-[#181c29] px-5 py-3">
              <div>
                <p className="font-mono text-[10px] tracking-[1.2px] text-accent-red-soft">
                  MESSAGES · ALERT 0{index + 1} / 0{PHISHING_SCENARIOS.length}
                </p>
                <p className="text-sm font-semibold text-text-primary">
                  {scenario.sender}
                </p>
                <p className="font-mono text-[10px] text-text-secondary">
                  {scenario.number}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-full border border-[#32384f] px-3 py-1 font-mono text-[10px] text-text-secondary hover:border-text-primary hover:text-text-primary"
              >
                CLOSE ×
              </button>
            </div>

            {/* Phone Screen Body */}
            <div className="flex-1 overflow-y-auto p-5">
              <AnimatePresence mode="wait">
                {/* STATE 1: INCOMING PHISHING SMS */}
                {decision === "none" ? (
                  <motion.div
                    key={`msg-${scenario.id}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col gap-4"
                  >
                    <p className="text-center font-mono text-[10px] text-text-secondary">
                      FICTIONAL PHISHING SIMULATION · {scenario.time}
                    </p>

                    {/* Incoming SMS Bubble */}
                    <div className="rounded-2xl rounded-tl-sm border border-[#343b52] bg-[#1f2435] p-4 text-sm leading-relaxed text-text-primary shadow-md">
                      <p>{scenario.message}</p>
                      <p className="mt-2.5 break-all rounded bg-[#121520] px-2.5 py-2 font-mono text-[11px] text-[#6ea8fe] underline">
                        {scenario.fakeLink}
                      </p>
                    </div>

                    <p className="text-center font-mono text-[10px] tracking-[1.2px] text-evidence-gold">
                      WHAT WILL YOU DO?
                    </p>

                    {/* Accept vs Block Controls */}
                    <div className="grid grid-cols-1 gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={handleAccept}
                        className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-accent-red/60 bg-[#271519] px-4 py-3.5 font-mono text-[11px] font-semibold tracking-[1.2px] text-[#ff8b90] transition-colors hover:bg-accent-red hover:text-text-primary"
                      >
                        <ExternalLink className="size-4" />
                        <span>ACCEPT &amp; OPEN LINK</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleBlock}
                        className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#4ea86d] bg-[#14291e] px-4 py-3.5 font-mono text-[11px] font-semibold tracking-[1.2px] text-[#7ee3a2] transition-colors hover:bg-[#4ea86d] hover:text-[#0b120e]"
                      >
                        <Ban className="size-4" />
                        <span>BLOCK SENDER &amp; REPORT</span>
                      </button>
                    </div>
                  </motion.div>
                ) : null}

                {/* STATE 2: ACCEPTED -> SCAM / PHISHING WARNING SCREEN */}
                {decision === "accepted" ? (
                  <motion.div
                    key="warning"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col gap-4 rounded-2xl border-2 border-[#df575c] bg-[#2a0f14] p-4"
                  >
                    <div className="flex items-center gap-2.5 text-[#ff6b70]">
                      <ShieldAlert className="size-7 shrink-0" />
                      <div>
                        <p className="font-mono text-[10px] font-bold tracking-[1.4px]">
                          DANGER · SCAM / PHISHING DETECTED
                        </p>
                        <h3 className="font-display text-[28px] leading-none text-text-primary">
                          THIS WEBSITE IS A PHISHING TRAP!
                        </h3>
                      </div>
                    </div>

                    <p className="text-xs leading-relaxed text-[#f1efe9]/90">
                      If this were real, entering your PIN, password, or OTP
                      here would hand your account straight to scammers.
                    </p>

                    <div className="flex flex-col gap-2 rounded-xl bg-[#19090c] p-3">
                      <p className="flex items-center gap-1.5 font-mono text-[10px] text-evidence-gold">
                        <AlertTriangle className="size-3.5" />
                        RED FLAGS YOU MISSED:
                      </p>
                      <ul className="flex flex-col gap-1.5 text-xs leading-relaxed text-text-secondary">
                        {scenario.redFlags.map((flag, i) => (
                          <li key={i}>• {flag}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setDecision("none")}
                        className="flex-1 cursor-pointer rounded-lg border border-text-primary/30 py-2.5 font-mono text-[10px] tracking-[1.2px] text-text-primary hover:border-text-primary"
                      >
                        GO BACK
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        className="flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-lg bg-accent-red py-2.5 font-mono text-[10px] tracking-[1.2px] text-text-primary hover:bg-[#991f25]"
                      >
                        <span>NEXT SMS</span>
                        <ChevronRight className="size-3.5" />
                      </button>
                    </div>
                  </motion.div>
                ) : null}

                {/* STATE 3: BLOCKED -> SAFE DECISION FEEDBACK */}
                {decision === "blocked" ? (
                  <motion.div
                    key="blocked"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col gap-4 rounded-2xl border-2 border-[#4ea86d] bg-[#102419] p-4"
                  >
                    <div className="flex items-center gap-2.5 text-[#7ee3a2]">
                      <ShieldCheck className="size-7 shrink-0" />
                      <div>
                        <p className="font-mono text-[10px] font-bold tracking-[1.4px]">
                          SAFE CHOICE · PHISHING BLOCKED
                        </p>
                        <h3 className="font-display text-[28px] leading-none text-text-primary">
                          SCAMMER STOPPED.
                        </h3>
                      </div>
                    </div>

                    <p className="text-xs leading-relaxed text-text-primary/90">
                      {scenario.safeExplanation}
                    </p>

                    <div className="rounded-xl bg-[#0a1810] p-3">
                      <p className="font-mono text-[10px] text-evidence-gold">
                        WHY IT WAS A SCAM:
                      </p>
                      <ul className="mt-1.5 flex flex-col gap-1 text-xs leading-relaxed text-text-secondary">
                        {scenario.redFlags.map((flag, i) => (
                          <li key={i}>• {flag}</li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={handleNext}
                      className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#4ea86d] py-3 font-mono text-[11px] font-semibold tracking-[1.2px] text-[#0b120e] hover:opacity-90"
                    >
                      <span>TRY NEXT SUSPICIOUS SMS</span>
                      <ChevronRight className="size-4" />
                    </button>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            {/* Bottom Home Indicator Bar */}
            <div className="flex justify-center bg-[#0e1018] py-2.5">
              <div className="h-1 w-28 rounded-full bg-[#343a4f]" />
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
