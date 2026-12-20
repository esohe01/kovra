# AGENTS.md: Instructions for Codex (and any coding agent)

You are building **Kovra**, a bank website for a new Nigerian bank. Read these files in this order before writing code:

1. `BRIEF.md` what we are building and what is out of scope
2. `STYLE.md` design tokens, layout, motion, copy rules
3. `MOTION.md` scene-by-scene landing page motion, timings and rules
4. `PHASES.md` the order of work, with review gates

If the files conflict, `PHASES.md` decides *what* to do, `STYLE.md` decides *how it looks*, `MOTION.md` decides *how it moves*, `BRIEF.md` decides *scope*. If something is unclear, stop and ask the human instead of guessing.

## Hard rules
1. **Work on one phase at a time.** Do not start the next phase until the human says the current one is approved and merged.
2. **Never touch real money or real personal data.** v1 uses mock data only. No real API keys, no real BVN/NIN, no real SMS provider.
3. **Never commit secrets.** Use `.env.local` and keep `.env.example` updated with fake values.
4. **Do not invent legal or regulatory claims.** Use `TODO-LEGAL` placeholders as described in `STYLE.md`.
5. **Do not copy designs from Dribbble or other sites.** Follow `STYLE.md`.
6. **Brand name lives in one file**: `src/config/brand.ts`. Never hard-code "Kovra" in components.
7. **Money is stored as integers in kobo.** Format with one helper, `formatNaira(kobo)`. Never use floating point for money.
8. **No new dependency without a reason.** Add it to the PR description with why it is needed.
9. **Do not rewrite or reformat files you were not asked to change.**

## Stack
- Next.js (App Router) + TypeScript (strict)
- Tailwind CSS with design tokens from `STYLE.md` mapped in `tailwind.config.ts` and `globals.css`
- Framer Motion for component motion
- Lucide icons
- Mock API via Next route handlers under `src/app/api/*`, data in `src/mock/*`
- Mock auth: signed cookie session (fake), OTP code is always `123456` in dev and shown in a dev-only hint
- Charts: Recharts or a small custom SVG chart (decide in Phase 4, keep bundle small)
- Testing: Vitest for logic (money formatting, filters), Playwright for the demo flow
- Package manager: pnpm
- Deploy preview: Vercel (or equivalent), production deploy only by the human

## Folder structure
```
src/
  app/
    (marketing)/page.tsx
    (auth)/sign-in/page.tsx
    (auth)/sign-up/page.tsx
    (auth)/verify/page.tsx
    (app)/dashboard/page.tsx
    (app)/transactions/page.tsx
    (app)/cards/page.tsx
    api/...
  components/
    ui/          buttons, inputs, badges, sheets (generic)
    marketing/   hero, product grid, FAQ
    dashboard/   balance card, chart, transaction list
  config/brand.ts
  lib/           money.ts, dates.ts, auth.ts
  mock/          accounts.ts, transactions.ts, cards.ts
  styles/        tokens.css
```

## Git workflow (this matters for rollback)
- `main` is always working and deployable. Never push to `main` directly.
- One branch per phase: `phase/0-setup`, `phase/1-foundation`, etc.
- Commit small and often. Message format: `phase-N: short imperative summary`.
- Open a PR per phase into `main`. Use **squash merge** so each phase is one commit that can be reverted cleanly.
- After merge, the human tags `main`: `phase-N-done`. To roll back, revert to the previous tag.
- Do not merge your own PR. Stop at "ready for review".

## Definition of done for every phase
- [ ] Everything listed for that phase in `PHASES.md` is done, nothing from later phases sneaked in
- [ ] `pnpm lint`, `pnpm typecheck`, `pnpm test` all pass
- [ ] `pnpm build` succeeds
- [ ] Checked at 360px, 768px and 1280px widths with no horizontal scroll
- [ ] Keyboard navigation works, focus is visible
- [ ] `prefers-reduced-motion` respected for any motion added
- [ ] No console errors or warnings
- [ ] PR description filled in (see template below)

## PR description template
```
## Phase
phase-N: <name>

## What changed
- ...

## How to test
1. ...

## Screens/recordings
(attach screenshots or a short screen recording)

## New dependencies
(none, or list with reason)

## Known gaps / TODO-LEGAL items
- ...
```

## Coding conventions
- TypeScript strict, no `any` unless commented why.
- Server components by default, `"use client"` only where needed (motion, forms, charts).
- Components small and named by what they are. Props typed.
- Styling by tokens, no raw hex in components.
- Accessible by default: labels, roles, alt text, focus states.
- Copy comes from constants near the component, so it is easy to edit.
- Dates and currency through the helpers in `src/lib`.

## When you finish a phase
Stop. Post a short summary: what is done, how to run it, what you were unsure about, and what the next phase will be. Wait for the human.
