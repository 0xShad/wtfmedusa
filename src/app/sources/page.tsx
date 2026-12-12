import type { Metadata } from "next";
import Link from "next/link";
import { OFFICIAL_SOURCES } from "@/content/sources";

export const metadata: Metadata = {
  title: "Sources & Evidence Archive — BEFORE YOU CLICK",
  description:
    "Traceable official statements, government advisories, and Philippine privacy laws supporting BEFORE YOU CLICK.",
};

const EVIDENCE_LABELS = [
  {
    label: "CONFIRMED",
    tone: "text-evidence-gold border-evidence-gold/40",
    description:
      "Supported by an official primary source (NPC, PhilHealth, or Philippine statute) or multiple reliable sources.",
  },
  {
    label: "REPORTED",
    tone: "text-text-primary border-border-subtle",
    description:
      "Published by a credible news organization or attributed source, not independently confirmed as primary fact.",
  },
  {
    label: "GENERAL EXPLANATION",
    tone: "text-text-secondary border-border-subtle",
    description:
      "High-level description of a cybersecurity concept (such as ransomware mechanics), not a reconstruction of the PhilHealth attack.",
  },
  {
    label: "HYPOTHETICAL RISK",
    tone: "text-accent-red-soft border-accent-red/40",
    description:
      "Illustrative example of potential misuse after a breach, never presented as proof of what happened to an identified individual.",
  },
];

export default function SourcesPage() {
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
            <Link href="/about" className="text-text-secondary hover:text-text-primary">
              ABOUT
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-[1240px] flex-col gap-16 px-6 py-16 md:px-16 md:py-24">
        <section className="flex flex-col gap-5">
          <p className="font-mono text-[11px] tracking-[1.5px] text-accent-red-soft">
            THE PUBLIC RECORD / VERIFIED ARCHIVE
          </p>
          <h1 className="font-display text-[56px] leading-none sm:text-[78px]">
            SOURCES, NOT SPECULATION.
          </h1>
          <p className="max-w-2xl text-base leading-[1.6] text-text-secondary sm:text-[18px]">
            Every incident-specific date, figure, and statement in this
            advocacy campaign is tied to an official primary source. Early
            statements are preserved in chronological order alongside later
            updates so readers can see how public understanding evolved.
          </p>
        </section>

        <section aria-label="Primary sources list" className="flex flex-col">
          {OFFICIAL_SOURCES.map((source, index) => (
            <article
              key={source.id}
              className="flex flex-col gap-4 border-t border-border-subtle py-8 md:flex-row md:items-start md:gap-12"
            >
              <div className="flex shrink-0 items-center gap-4 md:w-[180px] md:flex-col md:items-start md:gap-2">
                <span className="font-mono text-[11px] tracking-[1.4px] text-accent-red-soft">
                  SOURCE {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-mono text-[11px] tracking-[1.3px] text-text-secondary">
                  {source.publishedAt}
                </span>
                <span className="border border-border-subtle px-2 py-0.5 font-mono text-[10px] uppercase tracking-[1.2px] text-evidence-gold">
                  {source.sourceType}
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-3">
                <h2 className="font-display text-[32px] leading-none text-text-primary">
                  {source.title}
                </h2>
                <p className="font-mono text-[11px] tracking-[1.2px] text-text-secondary">
                  {source.publisher}
                </p>
                {source.supports ? (
                  <p className="text-base leading-[1.55] text-text-secondary">
                    {source.supports}
                  </p>
                ) : null}
              </div>

              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-between gap-4 bg-bg-button-muted px-5 py-4 font-mono text-[11px] tracking-[1.3px] text-text-primary transition-colors hover:bg-accent-red"
              >
                <span>OPEN SOURCE</span>
                <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </section>

        <section
          aria-label="Evidence classification guide"
          className="flex flex-col gap-8 border-t border-border-subtle pt-14"
        >
          <div className="flex flex-col gap-3">
            <p className="font-mono text-[11px] tracking-[1.4px] text-evidence-gold">
              METHODOLOGY
            </p>
            <h2 className="font-display text-[42px] leading-none">
              HOW EVIDENCE IS LABELED
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {EVIDENCE_LABELS.map((item) => (
              <div
                key={item.label}
                className="flex flex-col gap-3 border border-border-subtle bg-bg-panel p-6"
              >
                <span
                  className={`w-fit border px-2.5 py-1 font-mono text-[10px] tracking-[1.3px] ${item.tone}`}
                >
                  {item.label}
                </span>
                <p className="text-sm leading-[1.6] text-text-secondary">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
