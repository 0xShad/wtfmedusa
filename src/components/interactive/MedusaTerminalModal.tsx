"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Lock, ShieldAlert, HardDrive } from "lucide-react";
import { DocumentaryModal } from "@/components/ui/DocumentaryModal";

type MedusaTerminalModalProps = {
  open: boolean;
  onClose: () => void;
};

type SimulationPhase = "normal" | "encrypted" | "exfiltrated";

const PHASE_COPY: Record<
  SimulationPhase,
  {
    badge: string;
    headline: string;
    summary: string;
    availability: string;
    confidentiality: string;
    lesson: string;
  }
> = {
  normal: {
    badge: "STATE 01 / NORMAL OPERATIONS",
    headline: "SYSTEMS ACCESSIBLE. DATA PROTECTED.",
    summary:
      "Under normal institutional operations, authorized staff can access records to process claims while security controls protect personal information from unauthorized disclosure.",
    availability: "ONLINE",
    confidentiality: "CONTAINED",
    lesson:
      "Click the next states to see why ransomware creates two separate problems — not just one.",
  },
  encrypted: {
    badge: "STATE 02 / ENCRYPTION (GENERAL EXPLANATION)",
    headline: "FILES LOCKED. SERVICES INTERRUPTED.",
    summary:
      "Ransomware encrypts accessible files so staff cannot open them. Online portals and claims processing may be taken offline to contain the spread.",
    availability: "DISRUPTED",
    confidentiality: "AT RISK",
    lesson:
      "Tested offline backups can help restore system availability — but only if no data was copied beforehand.",
  },
  exfiltrated: {
    badge: "STATE 03 / DOUBLE EXTORTION (GENERAL EXPLANATION)",
    headline: "RESTORING BACKUPS DOES NOT UNDO A LEAK.",
    summary:
      "In double-extortion ransomware, attackers copy files before locking systems and threaten to publish them. Even after systems come back online, exposed personal information cannot be pulled back.",
    availability: "RECOVERABLE",
    confidentiality: "COMPROMISED",
    lesson:
      "This is why prevention, least-privilege access, and fast public guidance matter alongside backups.",
  },
};

const FICTIONAL_SLOTS = [
  "CLAIMS_QUEUE_DEMO.DAT",
  "PORTAL_SERVICE_NODE.CFG",
  "WORKSTATION_ARCHIVE.DOC",
  "REPORTING_SUMMARY.XLS",
];

export function MedusaTerminalModal({
  open,
  onClose,
}: MedusaTerminalModalProps) {
  const [phase, setPhase] = useState<SimulationPhase>("normal");
  const current = PHASE_COPY[phase];

  return (
    <DocumentaryModal
      open={open}
      onClose={onClose}
      ariaLabel="Interactive Medusa ransomware concept visualizer"
    >
      <div className="flex flex-col gap-6">
        <div className="flex items-start justify-between gap-4 font-mono text-[11px] tracking-[1.3px]">
          <p className="text-accent-red-soft">
            MEDUSA CONCEPT TERMINAL / GENERAL EXPLANATION
          </p>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer whitespace-nowrap text-text-primary transition-colors hover:text-accent-red-soft"
          >
            CLOSE ×
          </button>
        </div>

        {/* Phase selector buttons */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {(
            [
              { id: "normal", label: "01 NORMAL STATE", icon: HardDrive },
              { id: "encrypted", label: "02 LOCKED FILES", icon: Lock },
              {
                id: "exfiltrated",
                label: "03 DOUBLE THREAT",
                icon: ShieldAlert,
              },
            ] as const
          ).map(({ id, label, icon: Icon }) => {
            const active = phase === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setPhase(id)}
                className={`flex cursor-pointer items-center gap-2.5 px-4 py-3.5 font-mono text-[11px] tracking-[1.2px] transition-colors ${
                  active
                    ? "bg-accent-red text-text-primary"
                    : "bg-bg-button-muted text-text-secondary hover:bg-border-subtle hover:text-text-primary"
                }`}
              >
                <Icon className="size-3.5 shrink-0" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Simulated non-operational terminal readout */}
        <div className="border border-border-subtle bg-bg-primary p-5 font-mono">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-3 text-[10px] tracking-[1.3px]">
            <span className="text-text-secondary">
              ILLUSTRATIVE SYSTEM MODEL · NO REAL RECORDS OR EXPLOIT CODE
            </span>
            <span className="text-accent-red-soft">{current.badge}</span>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {FICTIONAL_SLOTS.map((slot) => {
              const isLocked = phase === "encrypted" || phase === "exfiltrated";
              return (
                <div
                  key={slot}
                  className={`flex items-center justify-between border px-3 py-2.5 text-[11px] transition-colors duration-300 ${
                    phase === "exfiltrated"
                      ? "border-accent-red/70 bg-bg-tint-crimson/80 text-text-primary"
                      : phase === "encrypted"
                        ? "border-evidence-gold/50 bg-bg-panel text-evidence-gold"
                        : "border-border-subtle bg-bg-secondary text-text-secondary"
                  }`}
                >
                  <span className="truncate">
                    {isLocked ? `${slot}.LOCKED` : slot}
                  </span>
                  <span className="ml-2 shrink-0 text-[10px]">
                    {phase === "normal"
                      ? "OK"
                      : phase === "encrypted"
                        ? "ENCRYPTED"
                        : "COPIED + LOCKED"}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 border-t border-border-subtle pt-4 text-[11px]">
            <div className="flex flex-col gap-1">
              <span className="text-text-secondary">AVAILABILITY</span>
              <span
                className={
                  phase === "encrypted"
                    ? "text-accent-red-soft"
                    : "text-text-primary"
                }
              >
                {current.availability}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-text-secondary">CONFIDENTIALITY</span>
              <span
                className={
                  phase === "exfiltrated"
                    ? "text-accent-red-soft"
                    : "text-text-primary"
                }
              >
                {current.confidentiality}
              </span>
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={phase}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col gap-3"
          >
            <h2 className="font-display text-[40px] leading-none text-text-primary sm:text-[48px]">
              {current.headline}
            </h2>
            <p className="text-base leading-[1.55] text-text-secondary">
              {current.summary}
            </p>
            <div className="border-l-2 border-accent-red pl-4">
              <p className="text-sm leading-[1.55] text-text-primary">
                {current.lesson}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </DocumentaryModal>
  );
}
