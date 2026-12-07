---
description: GitHub Flow branching, Conventional Commits, and pre-commit verification rules.
---

# Git & GitHub Workflow Rules

## Branching (GitHub Flow)

- Keep `main` always buildable and deployable.
- Perform feature, fix, docs, refactor, and chore work on short-lived branches created from `main`:
  - `feat/<kebab-name>`
  - `fix/<kebab-name>`
  - `docs/<kebab-name>`
  - `refactor/<kebab-name>`
  - `chore/<kebab-name>`

## Commit Messages (Conventional Commits)

All commits are validated by **Husky** + **commitlint** (`commitlint.config.mjs`):

```text
<type>(<optional-scope>): <imperative lowercase subject>
```

- Allowed types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
- Keep header length <= 100 characters.
- Do not bypass hooks (`--no-verify`) unless explicitly instructed by the user.

## Before Committing / Opening a PR

1. Run `npm run lint` and `npm run build` to verify zero TypeScript, ESLint, or build regressions.
2. Fill out `.github/pull_request_template.md` when opening a PR.
3. Keep commits atomic and scoped to a single logical change.
