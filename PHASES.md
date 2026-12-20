# PHASES.md: Build plan with review gates

Rule: **one phase = one branch = one PR = one squash merge = one tag.** Nothing in a phase may depend on unmerged work from a later one. If a phase goes wrong, revert to the previous tag.

Status key: `[ ]` not started · `[~]` in progress · `[x]` merged

Branch and tag names
| Phase | Branch | Tag after merge |
|---|---|---|
| 0 | `phase/0-setup` | `phase-0-done` |
| 1 | `phase/1-foundation` | `phase-1-done` |
| 2 | `phase/2-landing-static` | `phase-2-done` |
| 3 | `phase/3-landing-motion` | `phase-3-done` |
| 4 | `phase/4-auth` | `phase-4-done` |
| 5 | `phase/5-dashboard` | `phase-5-done` |
| 6 | `phase/6-transactions-cards` | `phase-6-done` |
| 7 | `phase/7-polish-qa` | `phase-7-done` |
| 8 | `phase/8-launch-prep` | `phase-8-done` |

---

## Phase 0: Setup `[ ]`
**Goal:** an empty app that builds, lints and deploys a preview.

Build
- Create Next.js + TypeScript + Tailwind project with pnpm
- ESLint, Prettier, Vitest, Playwright configured
- Folder structure from `AGENTS.md`
- `src/config/brand.ts` (name, tagline, support email placeholder)
- `.env.example`, `.gitignore`, `README.md` (how to run)
- CI: lint + typecheck + test + build on every PR
- Connect Vercel preview deployments

Do NOT build: any real page, tokens, or components.

Review gate
- [ ] `pnpm dev` shows a blank placeholder page
- [ ] CI is green on the PR
- [ ] Preview URL works

Rollback: delete branch, nothing depends on it.

---

## Phase 1: Foundation (tokens, type, UI kit) `[ ]`
**Goal:** the design system exists and is visible on one internal page.

Build
- `tokens.css` with every color, spacing, radius and motion token from `STYLE.md`
- Fonts (Sora, Inter) via `next/font`
- Tailwind mapped to tokens
- `formatNaira`, `formatDate` helpers with unit tests
- UI components: Button, Input, OTP input, Badge, Card, Accordion, Toast, Skeleton, Modal/Bottom sheet
- Hidden `/kit` route showing every component in every state (not linked anywhere, removed or protected before launch)

Do NOT build: landing sections, auth, dashboard.

Review gate
- [ ] `/kit` shows all states: hover, focus, active, disabled, loading, error
- [ ] Token values match `STYLE.md`
- [ ] Money helper tests pass (including 0, large values, kobo rounding)
- [ ] Works at 360px

Rollback: revert to `phase-0-done`.

---

## Phase 2: Landing page, static `[ ]`
**Goal:** the full landing page, complete and responsive, no animation yet.

Build
- Nav (with mobile menu), Hero (card visual as static CSS/SVG), light balance-card section, product tour stage (final step shown, static), journey/settled card, dashboard preview, cards showcase, transfer-pill demo widget (static), Products, How it works, Security, Rates, FAQ, closing CTA with horizon arc, Footer
- Alternating dark and light surfaces exactly as laid out in `MOTION.md` (static, no transitions yet)
- Real copy following `STYLE.md` copy rules, `TODO-LEGAL` markers where needed
- SEO basics: title, description, Open Graph image placeholder, `robots.txt`, sitemap
- Favicon placeholder

Do NOT build: motion beyond hover/focus, auth, dashboard.

Review gate
- [ ] Every section from `STYLE.md` §5 present, in order
- [ ] 360 / 768 / 1280 screenshots attached to the PR
- [ ] Lighthouse mobile: Performance 85+, Accessibility 95+
- [ ] No horizontal scroll, no clipped text

Rollback: revert to `phase-1-done`.

---

## Phase 3: Landing motion `[ ]`
**Goal:** the landing page feels alive without hurting speed.

Build
- Build in two PRs-worth of commits, but one phase: (a) Scenes 0 to 2 and 6 to 10, (b) the product tour and journey (Scenes 3 to 5), which are the hardest
- Hero load sequence, card float and tilt, stats count-up, splash, theme cross-fades, curtain wipe, transfer-pill press (all per `MOTION.md`)
- Product tour: pinned and scrubbed on desktop, one-shot steps on mobile
- GSAP + ScrollTrigger loaded only for the tour section
- Scroll reveals (content visible by default, no stuck-hidden elements)
- Nav scroll state, FAQ accordion animation
- `prefers-reduced-motion` handling for everything above

Do NOT build: auth, dashboard, extra animation libraries.

Review gate
- [ ] Screen recording attached showing the full load sequence
- [ ] Reduced-motion verified (recording or note)
- [ ] Only `transform` and `opacity` animated
- [ ] Lighthouse mobile Performance still 85+
- [ ] Page is fully readable with JS disabled (static fallback)

Rollback: revert to `phase-2-done`. The static page still stands on its own.

---

## Phase 4: Auth screens (mock) `[ ]`
**Goal:** a believable sign-up and sign-in flow with fake backend.

Build
- Sign up (phone number, name), Verify (OTP, `123456` in dev), Create passcode, Sign in, Sign out
- Mock session cookie, route protection for `(app)` routes, redirect rules
- Form validation with clear error text, loading and error states
- Rate-limit style message after 3 wrong OTP attempts (UI only)
- Dev-only banner "Mock authentication"

Do NOT build: real SMS, real identity checks, dashboard content.

Review gate
- [ ] Unauthenticated user visiting `/dashboard` is redirected to sign in
- [ ] OTP paste and auto-advance work, `autocomplete="one-time-code"` set
- [ ] Wrong code, expired code and empty field states shown
- [ ] Playwright test covers sign up → verify → arrive at dashboard placeholder

Rollback: revert to `phase-3-done`. Landing page is unaffected.

---

## Phase 5: Dashboard overview `[ ]`
**Goal:** the signed-in overview screen from `STYLE.md` §6.

Build
- App shell: bottom tab bar (mobile), sidebar (desktop), top bar
- Mock data layer and API routes: account, balance, transactions, cards, goals
- Balance card with hide/show and copy account number
- Quick actions row (buttons open a "coming soon" sheet)
- Money in/out chart with 7D / 30D / 90D toggle
- Spending by category
- Recent transactions (5 rows)
- Cards strip, savings goals, security tip banner
- Loading skeletons, empty state, error state
- Motion per `STYLE.md` §8 (count-up, chart draw, row stagger)

Do NOT build: full transactions page, cards page, real transfers.

Review gate
- [ ] All blocks from §6 Overview present
- [ ] Skeletons appear on slow network (throttled test)
- [ ] Chart has a text or table alternative
- [ ] Hiding balance hides it everywhere on the screen
- [ ] 360 / 768 / 1280 screenshots attached

Rollback: revert to `phase-4-done`. Auth still works, dashboard returns to placeholder.

---

## Phase 6: Transactions and Cards `[ ]`
**Goal:** the two main secondary screens.

Build
- Transactions: search, filter chips, grouped by day, infinite or paged list, detail sheet with reference, status, fee, receipt view
- Cards: card visual, freeze/unfreeze (mock state), show/hide number with a re-confirm step (mock), limits display
- Status badges (successful, pending, failed) with icon plus label
- Mock "Send money" flow stub: pick recipient → amount → confirm → success screen (no real effect, clearly labelled as demo)

Review gate
- [ ] Filters and search combine correctly (unit tests)
- [ ] Failed transactions never shown as money-out totals in the chart
- [ ] Freeze state persists across refresh (mock store)
- [ ] Playwright test: filter, open detail sheet, freeze card

Rollback: revert to `phase-5-done`.

---

## Phase 7: Polish and QA `[ ]`
**Goal:** production-quality finish on what exists.

Build
- Accessibility pass (keyboard, screen reader labels, contrast, focus order)
- Performance pass (bundle, images, fonts, LCP)
- Cross-browser check: Chrome Android, Safari iOS, Chrome and Safari desktop
- 404 and error pages, empty states, offline message
- Optional stretch: dark mode for the dashboard
- Remove or protect `/kit`
- Review every `TODO-LEGAL` and list them in `LEGAL-TODO.md`

Review gate
- [ ] Lighthouse mobile: Performance 85+, Accessibility 95+, Best Practices 95+
- [ ] Full Playwright demo flow passes
- [ ] No console errors on any screen
- [ ] `LEGAL-TODO.md` lists every placeholder claim

Rollback: revert to `phase-6-done`.

---

## Phase 8: Launch prep (planning only, no real banking yet) `[ ]`
**Goal:** the plan to go from demo to a real product.

Deliver (documents, not features)
- `ARCHITECTURE.md`: real backend options, core banking or banking-as-a-service integration, identity verification provider, SMS/OTP provider, hosting, monitoring
- `SECURITY.md`: threat model, session handling, secrets, audit logging, incident response outline
- `COMPLIANCE.md`: CBN licence requirements, NDPA, NDIC wording, KYC tiers, card scheme rules if cards are issued
- Analytics and error tracking plan, privacy-safe
- Content: real copy approved by legal, real licence numbers replacing placeholders

Review gate
- [ ] Human and legal/compliance owner sign off on documents
- [ ] Every `TODO-LEGAL` resolved or consciously deferred

Rollback: documents only, nothing to roll back.

---

## Fast path for "finish tomorrow"
If time is short, ship in this order and stop when time runs out. Each step still goes through its own PR and review:
1. Phase 0 + 1 (short)
2. Phase 2 + 3 (landing page with motion): **this alone is a presentable demo**
3. Phase 4 (sign-in flow)
4. Phase 5 (dashboard overview)
5. Phases 6 and 7 later

## Review checklist the human runs at every gate
- Open the Vercel preview on a real phone, not just desktop
- Click every button on the screens in this phase
- Check the PR's screenshots against `STYLE.md`
- Read the diff for hard-coded brand names, raw hex colors, float money
- Merge (squash), tag, then tell the agent to start the next phase
