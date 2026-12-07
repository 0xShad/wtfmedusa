import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About — AFTER THE BREACH",
  description:
    "Academic purpose, creators, and official disclaimer for AFTER THE BREACH: The Medusa Incident.",
};

export default function AboutPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl flex-col justify-center gap-6 px-6 py-20">
      <p className="font-mono text-[11px] tracking-[1.5px] text-accent-red-soft">
        PROJECT CONTEXT / SCAFFOLD
      </p>
      <h1 className="font-display text-6xl leading-none text-text-primary">
        ABOUT THIS PROJECT
      </h1>
      <p className="max-w-xl text-base leading-relaxed text-text-secondary">
        BSIT 4-1 — Group 2 digital advocacy project on cybersecurity,
        cybercrime, and data privacy. Not an official PhilHealth, DICT, or NPC
        platform.
      </p>
      <div>
        <Link
          href="/"
          className="font-mono text-[11px] tracking-[1.5px] text-text-primary underline underline-offset-4 hover:text-accent-red-soft"
        >
          ← BACK TO OPENING
        </Link>
      </div>
    </main>
  );
}
