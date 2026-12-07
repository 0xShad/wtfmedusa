# Contributing & Git Workflow

This repository follows **GitHub Flow** and **Conventional Commits**.

## Branching Strategy (GitHub Flow)

- `main` is always deployable. Do not commit directly to `main` for feature work once initial scaffolding is complete.
- Create short-lived branches from `main` using one of these prefixes:
  - `feat/<short-kebab-description>` — new features, sections, or interactive components
  - `fix/<short-kebab-description>` — bug fixes or accessibility/layout corrections
  - `docs/<short-kebab-description>` — PRD, README, or agent documentation updates
  - `refactor/<short-kebab-description>` — internal refactoring
  - `chore/<short-kebab-description>` — dependencies, tooling, or CI updates

Examples:
- `feat/hero-and-chapter-nav`
- `feat/incident-timeline`
- `fix/timeline-mobile-overflow`
- `docs/update-sources-archive`

## Commit Message Standard (Conventional Commits)

Commit messages are enforced automatically by **Husky** + **commitlint** on the `commit-msg` hook.

Format:
```text
<type>(<optional-scope>): <imperative lowercase description>
```

Allowed types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.

Examples:
- `feat(timeline): add expandable incident evidence panels`
- `fix(a11y): restore keyboard focus ring on chapter drawer`
- `docs(prd): move product requirements into docs/prd`
- `chore(git): configure husky and commitlint hooks`

## Pull Requests

1. Rebase or merge latest `main` before opening a PR.
2. Fill out `.github/pull_request_template.md`.
3. Ensure `npm run lint` and `npm run build` pass cleanly.
4. Squash-merge PRs into `main` with a valid Conventional Commit title.
