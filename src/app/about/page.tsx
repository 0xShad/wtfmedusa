import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About — BEFORE YOU CLICK",
  description:
    "Academic purpose, advocacy mission, and official non-affiliation disclaimer for BEFORE YOU CLICK — Philippine Cybersecurity, Cybercrime & Data Privacy Advocacy.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary">
      <header className="border-b border-border-subtle px-6 py-6 md:px-16">
        <div className="mx-auto flex w-full max-w-[1240px] items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-4 transition-colors hover:text-accent-red-soft"
          >
            <span className="font-display text-2xl leading-none">
              BEFORE YOU CLICK
            </span>
            <span className="hidden font-mono text-[11px] tracking-[1.4px] text-text-secondary sm:inline">
              RETURN TO ADVOCACY HOME
            </span>
          </Link>
          <nav
            aria-label="Secondary navigation"
            className="flex items-center gap-6 font-mono text-[11px] tracking-[1.4px]"
          >
            <Link href="/" className="hover:text-accent-red-soft">
              HOME
            </Link>
            <Link
              href="/sources"
              className="text-text-secondary hover:text-text-primary"
            >
              SOURCES ↗
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-[1000px] flex-col gap-14 px-6 py-16 md:px-16 md:py-24">
        <section className="flex flex-col gap-5">
          <p className="font-mono text-[11px] tracking-[1.5px] text-accent-red-soft">
            BSIT 4-1 — GROUP 2 / DIGITAL ADVOCACY
          </p>
          <h1 className="font-display text-[56px] leading-none sm:text-[78px]">
            ABOUT THIS PROJECT.
          </h1>
          <p className="text-lg leading-[1.6] text-text-secondary">
            BEFORE YOU CLICK is an interactive digital advocacy website built to
            help everyday Filipinos—especially non-tech parents and family
            members—spot phishing, SMS scams, social engineering, ransomware,
            and data privacy risks, anchored by real-world Philippine context
            including the 2023 PhilHealth Medusa incident.
          </p>
        </section>

        <section className="grid grid-cols-1 gap-8 border-t border-border-subtle pt-10 md:grid-cols-2">
          <div className="flex flex-col gap-3">
            <p className="font-mono text-[11px] tracking-[1.4px] text-accent-red-soft">
              CORE MESSAGE
            </p>
            <p className="font-display text-[32px] leading-tight">
              ONE BREACH CAN AFFECT MORE THAN A DATABASE. IT CAN AFFECT
              PEOPLE&apos;S LIVES.
            </p>
          </div>
          <div className="flex flex-col gap-4 text-sm leading-[1.65] text-text-secondary">
            <p>
              This project translates official statements and privacy principles
              into an accessible narrative for students, young adults, and
              everyday internet users.
            </p>
            <p>
              All incident-specific claims rely on verifiable public records
              from the National Privacy Commission (NPC), PhilHealth, and
              Philippine statutes including Republic Act No. 10173 (Data Privacy
              Act of 2012).
            </p>
          </div>
        </section>

        <section className="flex flex-col gap-4 border-l-2 border-accent-red bg-bg-panel p-7">
          <p className="font-mono text-[11px] tracking-[1.4px] text-accent-red-soft">
            ACADEMIC &amp; PRIVACY DISCLAIMER
          </p>
          <ul className="flex flex-col gap-2.5 text-sm leading-[1.6] text-text-secondary">
            <li>
              • Independent academic advocacy project — not an official
              PhilHealth, DICT, or National Privacy Commission platform.
            </li>
            <li>
              • Zero personal data collection: this website does not request
              PhilHealth PINs, passwords, health details, or visitor identities.
            </li>
            <li>
              • No leaked records, patient details, or sensitive screenshots are
              displayed, stored, or linked anywhere on this site.
            </li>
            <li>
              • All photographs are illustrative reconstructions and do not
              depict real victims or actual incident evidence.
            </li>
          </ul>
        </section>

        <div className="flex flex-wrap gap-4">
          <Link
            href="/"
            className="bg-accent-red px-6 py-4 font-mono text-[11px] tracking-[1.4px] text-text-primary transition-colors hover:bg-[#991f25]"
          >
            START ADVOCACY GUIDE →
          </Link>
          <Link
            href="/sources"
            className="bg-bg-button-muted px-6 py-4 font-mono text-[11px] tracking-[1.4px] text-text-primary transition-colors hover:bg-border-subtle"
          >
            VIEW SOURCES ARCHIVE ↗
          </Link>
        </div>
      </main>
    </div>
  );
}
