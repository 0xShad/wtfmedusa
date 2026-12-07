"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ShieldAlert,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Signal,
  Wifi,
  Battery,
  User,
  Plus,
  ArrowUp,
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
    number: "+63 917-000-0192",
    time: "Today 9:41 PM",
    message:
      "URGENT NOTICE: Your PhilHealth account was affected by the Medusa breach. Verify your Member PIN & password within 2 HOURS or your coverage will be suspended:",
    fakeLink: "http://philhealth-verify-now.example/pin-check",
    redFlags: [
      "Fake lookalike domain (.example instead of official philhealth.gov.ph).",
      "Artificial 2-hour panic deadline designed to rush you.",
      "Requests Member PIN & password through an unsolicited text link.",
    ],
    safeExplanation:
      "Official agencies never ask you to verify passwords through random SMS links. Report junk, block the sender, and visit philhealth.gov.ph independently.",
  },
  {
    id: "sms-2",
    sender: "DATA-CLAIM-PH",
    number: "+63 998-000-4410",
    time: "Today 9:39 PM",
    message:
      "You are eligible for a Php 15,000 PhilHealth Data Breach Compensation! Claim now by logging into your e-wallet & entering your 6-digit OTP:",
    fakeLink: "http://ph-breach-claim-payout.example/wallet",
    redFlags: [
      "Too-good-to-be-true cash payout lure exploiting breach news.",
      "Asks for e-wallet login and OTP — classic account takeover scam.",
      "Sent from an unknown personal mobile number.",
    ],
    safeExplanation:
      "Never enter e-wallet credentials or OTP codes from a text link. Block the sender and report breach-payout scams to the institution or the NPC.",
  },
  {
    id: "sms-3",
    sender: "Unknown Support",
    number: "+63 905-000-7731",
    time: "Today 9:35 PM",
    message:
      "Hi [Your Name], we found your details in the Medusa leak. Reply with the 6-digit verification code we just sent so we can secure your account right now.",
    fakeLink: "Direct OTP theft attempt (no link)",
    redFlags: [
      "Knowing your name does NOT prove legitimacy — names are reused from leaks.",
      "Anyone asking you to share a 6-digit OTP is trying to hijack your account.",
    ],
    safeExplanation:
      "An OTP is a private key for YOU alone. Report junk, never share the code, and check your official account settings directly.",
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
          aria-label="Apple iMessage Phishing Simulation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        >
          {/* Authentic Apple iPhone Frame with Light iOS iMessage UI */}
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.92 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-[390px] flex-col overflow-hidden rounded-[44px] border-[6px] border-[#111218] bg-white text-[#111827] shadow-[0_28px_90px_rgba(0,0,0,0.9)]"
          >
            {/* iOS Status Bar + Dynamic Island */}
            <div className="flex items-center justify-between bg-[#f5f5f7] px-6 pt-3 pb-2 text-[11px] font-semibold text-[#111827]">
              <span>9:41</span>
              <span className="h-5 w-24 rounded-full bg-[#111218]" />
              <div className="flex items-center gap-1.5">
                <Signal className="size-3.5" />
                <Wifi className="size-3.5" />
                <Battery className="size-4" />
              </div>
            </div>

            {/* Apple iMessage Navigation Header */}
            <div className="flex items-center justify-between border-b border-[#e5e5ea] bg-[#f5f5f7] px-4 pt-1 pb-3">
              <button
                type="button"
                onClick={onClose}
                className="flex cursor-pointer items-center gap-0.5 text-sm font-medium text-[#007aff] hover:opacity-75"
              >
                <ChevronLeft className="size-5" />
                <span>Messages</span>
              </button>

              <div className="flex flex-col items-center">
                <div className="flex size-10 items-center justify-center rounded-full bg-[#aeb3bc] text-white">
                  <User className="size-5" />
                </div>
                <span className="mt-1 text-xs font-semibold text-[#111827]">
                  {scenario.sender}
                </span>
                <span className="text-[10px] text-[#6b7280]">
                  {scenario.number}
                </span>
              </div>

              <span className="w-16 text-right font-mono text-[10px] text-[#6b7280]">
                {index + 1}/{PHISHING_SCENARIOS.length}
              </span>
            </div>

            {/* iMessage Conversation Area */}
            <div className="flex-1 overflow-y-auto bg-white px-4 py-4">
              <AnimatePresence mode="wait">
                {/* STATE 1: INCOMING APPLE IMESSAGE BUBBLE */}
                {decision === "none" ? (
                  <motion.div
                    key={`ios-${scenario.id}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col gap-3"
                  >
                    <p className="text-center text-[11px] font-medium text-[#8e8e93]">
                      Text Message · SMS
                      <br />
                      {scenario.time}
                    </p>

                    {/* Classic Gray Apple iMessage Incoming Bubble */}
                    <div className="max-w-[88%] self-start rounded-[20px] rounded-bl-[6px] bg-[#e9e9eb] px-4 py-3 text-[14px] leading-snug text-[#111827]">
                      <p>{scenario.message}</p>
                      <button
                        type="button"
                        onClick={handleAccept}
                        className="mt-2 block cursor-pointer break-all text-left text-[13px] font-medium text-[#007aff] underline hover:opacity-80"
                      >
                        {scenario.fakeLink}
                      </button>
                    </div>

                    {/* iOS Unknown Sender Prompt */}
                    <div className="mt-3 rounded-2xl bg-[#f5f5f7] p-3.5 text-center">
                      <p className="text-xs text-[#6b7280]">
                        The sender is not in your contact list.
                      </p>
                      <div className="mt-3 flex flex-col gap-2">
                        <button
                          type="button"
                          onClick={handleBlock}
                          className="w-full cursor-pointer rounded-xl bg-[#007aff] py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                        >
                          Report Junk &amp; Block Sender
                        </button>
                        <button
                          type="button"
                          onClick={handleAccept}
                          className="w-full cursor-pointer rounded-xl border border-[#d1d5db] bg-white py-2.5 text-xs font-semibold text-[#dc2626] transition-colors hover:bg-[#fef2f2]"
                        >
                          Accept &amp; Open Link Anyway
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ) : null}

                {/* STATE 2: TAPPED LINK -> iOS SAFARI RED DECEPTIVE WEBSITE WARNING */}
                {decision === "accepted" ? (
                  <motion.div
                    key="safari-warning"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col gap-3.5 rounded-2xl bg-[#c92a2a] p-4 text-white shadow-lg"
                  >
                    <div className="flex items-center gap-2.5">
                      <ShieldAlert className="size-7 shrink-0" />
                      <div>
                        <p className="text-[10px] font-bold tracking-wider uppercase opacity-90">
                          DECEPTIVE WEBSITE WARNING
                        </p>
                        <h3 className="text-lg font-bold leading-tight">
                          This website is a Phishing Scam!
                        </h3>
                      </div>
                    </div>

                    <p className="text-xs leading-relaxed text-white/90">
                      This simulated site was designed to steal your PhilHealth
                      PIN, password, or OTP. Never enter personal info after
                      clicking an SMS link.
                    </p>

                    <div className="rounded-xl bg-black/25 p-3">
                      <p className="text-[10px] font-bold tracking-wider uppercase text-[#ffd8a8]">
                        RED FLAGS IN THAT MESSAGE:
                      </p>
                      <ul className="mt-1.5 flex flex-col gap-1 text-xs leading-relaxed">
                        {scenario.redFlags.map((flag, i) => (
                          <li key={i}>• {flag}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setDecision("none")}
                        className="flex-1 cursor-pointer rounded-xl bg-white py-2.5 text-xs font-semibold text-[#c92a2a]"
                      >
                        Go Back Safely
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        className="flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-xl bg-black/35 py-2.5 text-xs font-semibold text-white"
                      >
                        <span>Next SMS</span>
                        <ChevronRight className="size-3.5" />
                      </button>
                    </div>
                  </motion.div>
                ) : null}

                {/* STATE 3: BLOCKED -> SAFE DECISION FEEDBACK */}
                {decision === "blocked" ? (
                  <motion.div
                    key="ios-blocked"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col gap-3.5 rounded-2xl border border-[#86efac] bg-[#f0fdf4] p-4 text-[#14532d]"
                  >
                    <div className="flex items-center gap-2.5">
                      <ShieldCheck className="size-7 shrink-0 text-[#16a34a]" />
                      <div>
                        <p className="text-[10px] font-bold tracking-wider uppercase text-[#16a34a]">
                          SENDER BLOCKED · SAFE CHOICE
                        </p>
                        <h3 className="text-lg font-bold leading-tight">
                          Phishing Attempt Stopped!
                        </h3>
                      </div>
                    </div>

                    <p className="text-xs leading-relaxed">
                      {scenario.safeExplanation}
                    </p>

                    <div className="rounded-xl bg-white p-3 text-[#334155]">
                      <p className="text-[10px] font-bold tracking-wider uppercase text-[#b3262d]">
                        RED FLAGS SPOTTED:
                      </p>
                      <ul className="mt-1 flex flex-col gap-1 text-xs leading-relaxed">
                        {scenario.redFlags.map((flag, i) => (
                          <li key={i}>• {flag}</li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={handleNext}
                      className="flex w-full cursor-pointer items-center justify-center gap-1 rounded-xl bg-[#16a34a] py-2.5 text-xs font-semibold text-white"
                    >
                      <span>Check Next Suspicious SMS</span>
                      <ChevronRight className="size-4" />
                    </button>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            {/* Apple iMessage Bottom Input Bar */}
            <div className="flex items-center gap-2 border-t border-[#e5e5ea] bg-[#f5f5f7] px-3 py-2.5">
              <span className="flex size-7 items-center justify-center rounded-full bg-[#e5e5ea] text-[#6b7280]">
                <Plus className="size-4" />
              </span>
              <div className="flex flex-1 items-center justify-between rounded-full border border-[#d1d5db] bg-white px-3.5 py-1.5 text-xs text-[#9ca3af]">
                <span>iMessage</span>
                <span className="flex size-5 items-center justify-center rounded-full bg-[#007aff] text-white">
                  <ArrowUp className="size-3" />
                </span>
              </div>
            </div>

            {/* Home Indicator */}
            <div className="flex justify-center bg-[#f5f5f7] pb-2">
              <div className="h-1 w-28 rounded-full bg-[#111218]/80" />
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
