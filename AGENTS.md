<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

---

# AFTER THE BREACH — Project Agent Guide

## Project Overview

**AFTER THE BREACH: The Medusa Incident** is a cinematic, interactive documentary-style digital advocacy website (BSIT 4-1 — Group 2) examining the 2023 PhilHealth Medusa ransomware incident to educate Filipino audiences on cybersecurity, data privacy, institutional responsibility, and safer digital behavior.

- **Product Requirements Document:** `docs/prd/after-the-breach-prd.md`
- **Figma v1 Design:** `https://www.figma.com/design/hdzPKrFTzDBZ9G5Oc8XahB/medusa?node-id=0-1` (File Key: `hdzPKrFTzDBZ9G5Oc8XahB`)

## Source-of-Truth Precedence

1. **Visual tokens, layout & UI composition:** Figma v1 design takes precedence.
2. **Factual accuracy, evidence labeling, privacy, scope & non-functional standards:** `docs/prd/after-the-breach-prd.md` takes precedence.
3. **Next.js 16 APIs & conventions:** `node_modules/next/dist/docs/` takes precedence over prior training assumptions.

## Tech Stack & Scripts

- **Framework:** Next.js 16 (App Router, `src/` directory, TypeScript)
- **Styling:** Tailwind CSS v4 (`@theme inline` design tokens in `src/app/globals.css`)
- **Motion & Icons:** GSAP + ScrollTrigger, Framer Motion, Lucide React
- **Package Manager:** `npm`
- **Commands:**
  - `npm run dev` — start local development server
  - `npm run lint` — run ESLint
  - `npm run build` — verify TypeScript + production build

## Project Structure

```text
docs/prd/                  # Product Requirements Document
src/app/                   # App Router pages (/, /investigation, /sources, /about)
src/components/
  ├── layout/              # Navbar, Footer, ScrollProgress
  ├── documentary/         # Hero, ChapterSection, ChapterNavigation, ClosingStatement
  ├── interactive/         # IncidentTimeline, RansomwareExplainer, PrivacyRiskExplorer, SafetyQuiz, SafetyChecklist
  └── ui/                  # Reusable primitives (Button, EvidenceLabel, SourceLink)
src/content/               # Typed static documentary datasets & verified sources
src/lib/                   # Shared utilities & source-validation helpers
src/types/                 # Shared TypeScript content models
```

## Modular Workspace Rules

Detailed domain rules live in `.agents/rules/` and apply across this workspace:

- `.agents/rules/architecture.md` — Next.js 16 App Router, Server/Client boundaries, static-first architecture
- `.agents/rules/design-and-figma.md` — Figma v1 tokens, typography, motion restraint, and Figma MCP usage
- `.agents/rules/content-accuracy-and-privacy.md` — Evidence labels, source hierarchy, PII/leak prohibitions, and safety guardrails
- `.agents/rules/git-workflow.md` — GitHub Flow branching and Conventional Commits enforced via Husky + commitlint
