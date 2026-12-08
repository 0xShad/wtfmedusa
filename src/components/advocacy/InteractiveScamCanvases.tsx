"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  BatteryFull,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  LockOpen,
  Mail,
  MessageCircle,
  Plus,
  RotateCw,
  ShieldAlert,
  ShieldCheck,
  Wifi,
} from "lucide-react";

type Pick = "scam" | "safe" | null;

function VerdictFooter({
  pick,
  onPick,
  scamLabel = "Report Scam",
  correctHeadline,
  wrongHeadline,
  redFlags,
  rule,
}: {
  pick: Pick;
  onPick: (choice: "scam" | "safe") => void;
  scamLabel?: string;
  correctHeadline: string;
  wrongHeadline: string;
  redFlags: string[];
  rule: string;
}) {
  if (!pick) {
    return (
      <div className="grid grid-cols-2 gap-2 pt-2">
        <button
          type="button"
          onClick={() => onPick("scam")}
          className="flex cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#ff453a]/18 py-2 text-[12px] font-semibold text-[#ff6961] transition-colors hover:bg-[#ff453a] hover:text-white"
        >
          <ShieldAlert className="size-3.5" />
          <span>{scamLabel}</span>
        </button>
        <button
          type="button"
          onClick={() => onPick("safe")}
          className="flex cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#30d158]/18 py-2 text-[12px] font-semibold text-[#30d158] transition-colors hover:bg-[#30d158] hover:text-black"
        >
          <ShieldCheck className="size-3.5" />
          <span>Looks Safe</span>
        </button>
      </div>
    );
  }

  const isCorrect = pick === "scam";
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className={`mt-2 rounded-2xl border p-3 ${
        isCorrect
          ? "border-[#30d158]/35 bg-[#30d158]/12"
          : "border-[#ff453a]/35 bg-[#ff453a]/12"
      }`}
    >
      <div className="flex items-center gap-1.5">
        {isCorrect ? (
          <CheckCircle2 className="size-4 shrink-0 text-[#30d158]" />
        ) : (
          <AlertTriangle className="size-4 shrink-0 text-[#ff6961]" />
        )}
        <span
          className={`text-[12px] font-semibold ${
            isCorrect ? "text-[#30d158]" : "text-[#ff6961]"
          }`}
        >
          {isCorrect ? correctHeadline : wrongHeadline}
        </span>
      </div>
      <ul className="mt-1.5 space-y-1 text-[11px] leading-snug text-[#d2d2d7]">
        {redFlags.map((flag) => (
          <li key={flag}>• {flag}</li>
        ))}
      </ul>
      <p className="mt-1.5 text-[11px] font-medium text-[#f5f5f7]">{rule}</p>
    </motion.div>
  );
}

/** 1. SMS PHISHING (SMISHING) — Single focused tall Apple iMessage iPhone */
export function SmsPhishingCanvas() {
  const [pick, setPick] = useState<Pick>(null);

  return (
    <div className="w-full max-w-[288px] overflow-hidden rounded-[44px] border-[3px] border-white/22 bg-[#0b0b0d] shadow-[0_32px_90px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(255,255,255,0.22)]">
      <div className="relative flex items-center justify-between px-6 pt-3 pb-2 text-[11px] font-semibold text-[#f5f5f7]">
        <span>9:41</span>
        <div className="h-[22px] w-[86px] rounded-full bg-black ring-1 ring-white/10" />
        <div className="flex items-center gap-1.5">
          <Wifi className="size-3" />
          <BatteryFull className="size-4" />
        </div>
      </div>

      <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#161618]/90 px-3.5 py-2">
        <ChevronLeft className="size-5 text-[#2997ff]" />
        <div className="flex flex-col items-center">
          <div className="flex size-8 items-center justify-center rounded-full bg-[#2c2c2e] text-[12px] font-semibold text-[#f5f5f7]">
            PH
          </div>
          <div className="mt-0.5 flex items-center gap-0.5 text-[11px] font-medium text-[#f5f5f7]">
            <span>+63 917 804 2219</span>
            <ChevronRight className="size-3 text-[#86868b]" />
          </div>
        </div>
        <span className="rounded-full bg-[#ff453a]/15 px-2 py-0.5 text-[9px] font-semibold text-[#ff6961] uppercase">
          SMS
        </span>
      </div>

      <div className="flex min-h-[360px] flex-col justify-between bg-black px-3.5 py-5">
        <div className="space-y-3">
          <p className="text-center text-[10px] font-medium text-[#86868b]">
            Text Message · SMS
            <br />
            Today 2:38 PM
          </p>
          <div className="max-w-[92%] rounded-[18px] rounded-bl-[5px] bg-[#262629] px-3.5 py-2.5 text-[13px] leading-[1.42] text-[#f5f5f7]">
            PH-Delivery: Your parcel #PH8821 failed delivery due to incomplete
            address. Pay ₱25 redelivery fee:{" "}
            <span className="text-[#2997ff] underline decoration-[#2997ff]/70 underline-offset-2">
              ph-parcel-claim.top
            </span>
          </div>
        </div>

        <VerdictFooter
          pick={pick}
          onPick={setPick}
          scamLabel="Report Smishing"
          correctHeadline="Spot on — SMS Phishing (Smishing)"
          wrongHeadline="Trap! That's a fake parcel SMS."
          redFlags={[
            "Sent from a random personal mobile number.",
            "Tiny ₱25 fee steals your card & OTP on a fake .top link.",
          ]}
          rule="Rule: Track parcels only inside Shopee, Lazada, or courier apps."
        />
      </div>

      <div className="border-t border-white/[0.08] bg-[#161618] px-3 pt-2.5 pb-2">
        <div className="flex items-center gap-2">
          <div className="flex size-7 items-center justify-center rounded-full bg-[#2c2c2e] text-[#a1a1a6]">
            <Plus className="size-4" />
          </div>
          <div className="flex-1 rounded-full border border-white/[0.12] bg-black/50 px-3 py-1 text-[12px] text-[#636366]">
            Text Message · SMS
          </div>
        </div>
        <div className="mx-auto mt-2.5 h-1 w-24 rounded-full bg-white/30" />
      </div>
    </div>
  );
}

/** 2. EMAIL PHISHING — Clean Apple Mail Window */
export function EmailPhishingCanvas() {
  const [pick, setPick] = useState<Pick>(null);

  return (
    <div className="w-full max-w-[470px] overflow-hidden rounded-[24px] border border-white/[0.14] bg-[#161618]/92 shadow-[0_32px_90px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-2xl">
      {/* macOS Window Chrome */}
      <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#1c1c1e] px-4 py-3">
        <div className="flex items-center gap-1.5">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#a1a1a6]">
          <Mail className="size-3.5" />
          <span>Mail — Inbox</span>
        </div>
        <span className="rounded-full bg-[#ff453a]/15 px-2 py-0.5 text-[9px] font-semibold text-[#ff6961] uppercase">
          Email Phishing
        </span>
      </div>

      {/* Email Header */}
      <div className="space-y-1.5 border-b border-white/[0.08] px-5 py-3.5 text-[12px]">
        <div className="flex items-center justify-between">
          <p className="font-semibold text-[#f5f5f7]">
            PhilHealth Benefits Desk
          </p>
          <span className="text-[11px] text-[#86868b]">Today, 10:12 AM</span>
        </div>
        <p className="text-[11px] text-[#ff6961]">
          From: support@philhealth-rebate-claim.net
        </p>
        <p className="text-[13px] font-semibold text-[#f5f5f7]">
          Subject: ACTION REQUIRED — Claim Your ₱5,000 Health Rebate Today
        </p>
      </div>

      {/* Email Body */}
      <div className="space-y-3.5 px-5 py-4">
        <p className="text-[13px] leading-relaxed text-[#d2d2d7]">
          Dear Valued Member, due to our recent system upgrade, your account is
          eligible for a ₱5,000 rebate. Confirm your PhilHealth ID and bank
          details within 24 hours or forfeit your claim.
        </p>

        <div className="rounded-xl border border-white/[0.1] bg-black/45 p-3 text-center">
          <span className="inline-block rounded-full bg-[#2997ff] px-5 py-1.5 text-[12px] font-semibold text-white">
            Verify &amp; Claim ₱5,000 Now
          </span>
          <p className="mt-1.5 font-mono text-[10px] text-[#86868b]">
            https://philhealth-rebate-claim.net/form.php
          </p>
        </div>

        <VerdictFooter
          pick={pick}
          onPick={setPick}
          scamLabel="Report Phishing"
          correctHeadline="Good catch — Email Phishing"
          wrongHeadline="Careful — Look at the sender domain!"
          redFlags={[
            "Fake .net domain instead of an official .gov.ph address.",
            "Uses a ₱5,000 cash bait and a 24-hour deadline to rush you.",
          ]}
          rule="Rule: Always inspect the sender's email domain before clicking."
        />
      </div>
    </div>
  );
}

/** 3. FAKE E-WALLET ALERTS — Tall iPhone Alert Popup */
export function FakeEwalletAlertCanvas() {
  const [pick, setPick] = useState<Pick>(null);

  return (
    <div className="w-full max-w-[288px] overflow-hidden rounded-[44px] border-[3px] border-white/22 bg-[#0b0b0d] shadow-[0_32px_90px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(255,255,255,0.22)]">
      <div className="relative flex items-center justify-between px-6 pt-3 pb-2 text-[11px] font-semibold text-[#f5f5f7]">
        <span>9:41</span>
        <div className="h-[22px] w-[86px] rounded-full bg-black ring-1 ring-white/10" />
        <div className="flex items-center gap-1.5">
          <Wifi className="size-3" />
          <BatteryFull className="size-4" />
        </div>
      </div>

      <div className="flex min-h-[410px] flex-col justify-between bg-gradient-to-b from-[#0b132b] via-[#090b12] to-black px-4 py-6">
        <div className="space-y-4">
          <div className="text-center">
            <p className="text-[44px] leading-none font-light tracking-[-0.03em] text-[#f5f5f7]">
              9:41
            </p>
            <p className="mt-1 text-[11px] text-[#a1a1a6]">
              Tuesday, December 8
            </p>
          </div>

          {/* Spoofed E-Wallet Push Notification */}
          <div className="rounded-2xl border border-[#ff453a]/40 bg-[#1c1c1e]/95 p-3.5 shadow-xl backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/gcash.webp"
                  alt="GCash logo"
                  className="size-6 rounded-md object-cover"
                />
                <span className="text-[11px] font-semibold text-[#f5f5f7]">
                  GCash-Security Alert
                </span>
              </div>
              <span className="text-[10px] text-[#86868b]">now</span>
            </div>
            <p className="mt-2 text-[12px] font-semibold text-[#ff6961]">
              Wallet Suspended in 2 Hours!
            </p>
            <p className="mt-1 text-[12px] leading-snug text-[#d2d2d7]">
              Unusual login detected. Tap here to verify your MPIN &amp; keep
              your ₱14,250 balance: gcash-unlock-ph.xyz
            </p>
          </div>
        </div>

        <VerdictFooter
          pick={pick}
          onPick={setPick}
          scamLabel="Fake Alert"
          correctHeadline="Correct — Fake E-Wallet Alert"
          wrongHeadline="Trap! Never tap urgent wallet links."
          redFlags={[
            "Fear tactics ('suspended in 2 hours') stop you from checking.",
            "Real e-wallets never ask for your MPIN via links or popups.",
          ]}
          rule="Rule: Close the alert and open your real GCash/Maya app directly."
        />
      </div>

      <div className="bg-black py-2">
        <div className="mx-auto h-1 w-24 rounded-full bg-white/30" />
      </div>
    </div>
  );
}

/** 4. FAKE ACCOUNT VERIFICATION — Spoofed KYC / OTP Form */
export function FakeVerificationCanvas() {
  const [pick, setPick] = useState<Pick>(null);

  return (
    <div className="w-full max-w-[420px] overflow-hidden rounded-[26px] border border-white/[0.14] bg-[#161618]/92 p-6 shadow-[0_32px_90px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-2xl">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-semibold tracking-[0.05em] text-[#ffd60a] uppercase">
          Fake Account Verification
        </span>
        <span className="rounded-full bg-[#ff453a]/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#ff6961]">
          KYC Trap
        </span>
      </div>

      <h3 className="mt-2 text-[20px] font-semibold tracking-[-0.02em] text-[#f5f5f7]">
        Urgent Account Re-Verification
      </h3>
      <p className="mt-1 text-[12px] text-[#a1a1a6]">
        Enter all details below to prevent permanent account deactivation.
      </p>

      {/* Suspicious Over-Collecting Form Preview */}
      <div className="mt-4 space-y-2.5 rounded-2xl border border-white/[0.08] bg-black/50 p-4">
        <div className="rounded-xl border border-white/[0.1] bg-[#1c1c1e] px-3 py-2 text-[12px] text-[#86868b]">
          Full Name &amp; Mobile Number
        </div>
        <div className="rounded-xl border border-[#ff453a]/35 bg-[#1c1c1e] px-3 py-2 text-[12px] text-[#ff6961]">
          4-Digit MPIN / ATM PIN
        </div>
        <div className="rounded-xl border border-[#ff453a]/35 bg-[#1c1c1e] px-3 py-2 text-[12px] text-[#ff6961]">
          6-Digit One-Time PIN (OTP) sent to your phone
        </div>
        <div className="rounded-full bg-[#2997ff]/85 py-2 text-center text-[12px] font-semibold text-white">
          Submit &amp; Verify Account
        </div>
      </div>

      <VerdictFooter
        pick={pick}
        onPick={setPick}
        scamLabel="Fake Verification"
        correctHeadline="Spot on — Credential & OTP Harvesting"
        wrongHeadline="Danger! Never enter MPIN + OTP on web forms."
        redFlags={[
          "Asks for both your MPIN and your 6-digit OTP at the same time.",
          "Legitimate KYC verification happens only inside the verified app.",
        ]}
        rule="Rule: Any web form asking for your OTP + MPIN is a takeover scam."
      />
    </div>
  );
}

/** 5. SOCIAL ENGINEERING — Tall iPhone Messenger Impersonation Chat */
export function SocialEngineeringCanvas() {
  const [pick, setPick] = useState<Pick>(null);

  return (
    <div className="w-full max-w-[288px] overflow-hidden rounded-[44px] border-[3px] border-white/22 bg-[#0b0b0d] shadow-[0_32px_90px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(255,255,255,0.22)]">
      <div className="relative flex items-center justify-between px-6 pt-3 pb-2 text-[11px] font-semibold text-[#f5f5f7]">
        <span>9:41</span>
        <div className="h-[22px] w-[86px] rounded-full bg-black ring-1 ring-white/10" />
        <div className="flex items-center gap-1.5">
          <Wifi className="size-3" />
          <BatteryFull className="size-4" />
        </div>
      </div>

      <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#161618]/90 px-3.5 py-2">
        <ChevronLeft className="size-5 text-[#2997ff]" />
        <div className="flex flex-col items-center">
          <div className="flex size-8 items-center justify-center rounded-full bg-[#2997ff]/25 text-[#2997ff]">
            <MessageCircle className="size-4" />
          </div>
          <span className="mt-0.5 text-[11px] font-medium text-[#f5f5f7]">
            &ldquo;Kuya Mark&rdquo; (New Acct)
          </span>
        </div>
        <span className="rounded-full bg-[#ffd60a]/15 px-2 py-0.5 text-[9px] font-semibold text-[#ffd60a] uppercase">
          Chat
        </span>
      </div>

      <div className="flex min-h-[360px] flex-col justify-between bg-black px-3.5 py-5">
        <div className="space-y-2.5">
          <p className="text-center text-[10px] font-medium text-[#86868b]">
            Messenger · Active now
          </p>
          <div className="max-w-[92%] rounded-[18px] rounded-bl-[5px] bg-[#262629] px-3.5 py-2.5 text-[13px] leading-[1.42] text-[#f5f5f7]">
            Tita! Na-ospital si Kuya, need ₱8,500 deposit NOW!
          </div>
          <div className="max-w-[92%] rounded-[18px] rounded-bl-[5px] bg-[#262629] px-3.5 py-2.5 text-[13px] leading-[1.42] text-[#f5f5f7]">
            Lowbat phone ko kaya ibang number gamit ko. Pa-GCash sa
            0995-XXX-XXXX,{" "}
            <span className="font-semibold text-[#ff6961]">
              wag ka muna tumawag!
            </span>
          </div>
        </div>

        <VerdictFooter
          pick={pick}
          onPick={setPick}
          scamLabel="Social Engineering"
          correctHeadline="Correct — Emotional Manipulation Scam"
          wrongHeadline="Stop! That's classic social engineering."
          redFlags={[
            "Uses a medical panic to stop you from thinking clearly.",
            "Asks for a different account & tells you NOT to call.",
          ]}
          rule="Rule: Always call your relative's saved number before sending money."
        />
      </div>

      <div className="bg-[#161618] py-2.5">
        <div className="mx-auto h-1 w-24 rounded-full bg-white/30" />
      </div>
    </div>
  );
}

/** 6. FAKE LOGIN PAGES — Safari Browser with Spoofed URL */
export function FakeLoginPageCanvas() {
  const [pick, setPick] = useState<Pick>(null);

  return (
    <div className="w-full max-w-[470px] overflow-hidden rounded-[24px] border border-white/[0.14] bg-[#161618]/92 shadow-[0_32px_90px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-2xl">
      {/* Safari Address Bar */}
      <div className="flex items-center gap-2.5 border-b border-white/[0.08] bg-[#1c1c1e] px-4 py-3">
        <div className="flex items-center gap-1.5">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex flex-1 items-center justify-between rounded-lg border border-[#ff453a]/40 bg-black/60 px-3 py-1.5 text-[11px]">
          <span className="flex items-center gap-1.5 truncate font-mono text-[#ff6961]">
            <LockOpen className="size-3 shrink-0" />
            http://bdo-online-secure-ph.xyz/login
          </span>
          <RotateCw className="size-3 shrink-0 text-[#86868b]" />
        </div>
      </div>

      {/* Spoofed Bank Login Mockup */}
      <div className="space-y-4 p-6">
        <div className="text-center">
          <span className="rounded-full bg-[#ff453a]/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#ff6961] uppercase">
            Fake Login Page
          </span>
          <h3 className="mt-2 text-[20px] font-semibold text-[#f5f5f7]">
            Online Banking Sign In
          </h3>
          <p className="text-[12px] text-[#86868b]">
            Looks identical to your real bank—except the URL above.
          </p>
        </div>

        <div className="mx-auto max-w-[320px] space-y-2.5 rounded-2xl border border-white/[0.08] bg-black/45 p-4">
          <div className="rounded-xl border border-white/[0.1] bg-[#1c1c1e] px-3 py-2 text-[12px] text-[#86868b]">
            Username
          </div>
          <div className="rounded-xl border border-white/[0.1] bg-[#1c1c1e] px-3 py-2 text-[12px] text-[#86868b]">
            Password
          </div>
          <div className="rounded-full bg-[#2997ff] py-2 text-center text-[12px] font-semibold text-white">
            Log In
          </div>
        </div>

        <VerdictFooter
          pick={pick}
          onPick={setPick}
          scamLabel="Report Fake Site"
          correctHeadline="Good eye — Spoofed Login Page"
          wrongHeadline="Trap! Check the URL bar first."
          redFlags={[
            "Uses unsecured http:// and a fake .xyz domain.",
            "Cloned branding tricks users into handing over bank passwords.",
          ]}
          rule="Rule: Type your bank's official URL yourself or use the official app."
        />
      </div>
    </div>
  );
}
