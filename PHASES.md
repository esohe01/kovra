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
| 4b | `phase/4b-currency-locale` | `phase-4b-done` |
| 5 | `phase/5-dashboard` | `phase-5-done` |
| 5b | `phase/5b-real-backend` | `phase-5b-done` |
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
- `formatMoney`, `formatDate` helpers with unit tests (built as `formatNaira` originally, refactored in Phase 4b)
- UI components: Button, Input, OTP input, Badge, Card, Accordion, Toast, Skeleton, Modal/Bottom sheet
- Hidden `/kit` route showing every component in every state (not linked anywhere, removed or protected before launch)

Do NOT build: landing sections, auth, dashboard.

Review gate
- [ ] `/kit` shows all states: hover, focus, active, disabled, loading, error
- [ ] Token values match `STYLE.md`
- [ ] Money helper tests pass (including 0, large values, minor-unit rounding)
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
- Sign up (phone number, name), Verify (OTP, `123456` in dev), Create passcode, Sign in, Sign out (built with Nigerian number rules, generalized in Phase 4b)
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

## Phase 4b: Currency and locale refactor `[ ]`
**Goal:** the app speaks US dollars and any country's phone numbers, from one config. Small phase, no new features.

Why: the client deals in US dollars, not naira. Phases 1 to 4 were built for naira and Nigerian phone numbers.

Build
- `src/config/brand.ts` gets `currency` ("USD"), `locale` ("en-US") and `timeZone` ("UTC")
- Rename `formatNaira` to `formatMoney(minorUnits, currency?)`, read defaults from config, integer minor units (cents) only. Update unit tests (0, large, negative, rounding, and a second currency to prove it is not hard-coded)
- Dates and times through `formatDate` using the configured time zone
- Phone numbers: E.164 storage, a country-code selector, validation per country. Keep Nigerian formats working as one of the supported countries. Update the sign-up, sign-in and their tests
- Replace every naira amount, symbol and word in the landing page, product tour, dashboard preview, transfer demo and metadata with dollars (see `MOTION.md` for the new example amounts)
- Remove Nigeria-specific copy and placeholders (CBN, NDIC, NUBAN and similar). Keep `TODO-LEGAL` markers with neutral wording such as "Licensed by [regulator]"
- Search the repo for leftovers: `naira`, `₦`, `kobo`, `NGN`, `+234`, `Nigeria`, `CBN`, `NDIC`, `BVN`, `NUBAN`

Do NOT build: dashboard, backend, new pages.

Review gate
- [ ] The repo search above finds nothing outside `PHASES.md`, `BRIEF.md` and tests that deliberately use Nigerian numbers
- [ ] Changing `currency` in config to another code changes every amount on the site
- [ ] Phone input accepts a US, UK and Nigerian number and rejects nonsense
- [ ] Landing page looks the same as before, only the amounts and copy changed
- [ ] Lighthouse mobile Performance within 5 points of the last result

Rollback: revert to `phase-4-done`.

---

## Phase 5: Dashboard overview `[ ]`
**Goal:** the signed-in overview screen from `STYLE.md` §6.

Build
- App shell: bottom tab bar (mobile), sidebar (desktop), top bar
- Mock data layer and API routes: account, balance, transactions, cards, goals (USD sample data in integer cents, clearly labelled as sample data). The API shape must stay stable so Phase 5b can swap the data source without touching the screens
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

## Phase 5b: Real backend, working app with test money `[ ]`
**Goal:** replace mock data and mock auth with a real database, real authentication and a real ledger. Balances are test money.

Build, in this order, one commit per item
1. **Database and migrations**: Postgres (Neon or Supabase), a typed ORM (Drizzle or Prisma, state which and why), migrations checked in, a seed script for demo users. Connection strings only in env vars.
2. **Data model**: users, sessions, accounts, ledger entries, transfers, cards, savings goals, audit log. Money as integer minor units. Every account has a currency.
3. **Ledger**: double-entry. Every transfer writes balanced debit and credit entries inside one database transaction. Balances are derived from or reconciled against entries. No negative balance unless explicitly allowed. Idempotency keys so a retry cannot move money twice.
4. **Real authentication**: passcode hashed with argon2 or bcrypt, never stored in plain text. Sessions stored in the database, revocable, with expiry. Sign-out revokes the session. CSRF protection on state-changing routes.
5. **Real OTP**: a provider integration behind one interface (`sendOtp`, `verifyOtp`). Email OTP first (for example Resend), SMS provider optional later. OTP codes hashed, 6 digits, expire in 5 minutes, max 5 attempts, resend rate-limited. The fixed `123456` code exists only when `NODE_ENV` is not production and a `MOCK_OTP=true` flag is set.
6. **Rate limiting** on sign-up, sign-in, OTP and transfer routes, by IP and by account.
7. **Swap the data source**: the Phase 5 API routes now read the database. The dashboard screens must not need to change.
8. **Test-money transfers**: send test money to another user on the platform by phone or email. Fund an account with a clearly labelled "Add test funds" action (capped per day). Show a receipt.
9. **Security basics**: security headers, input validation on every route (schema validation), generic error messages on auth failures (do not reveal whether an account exists), audit log entries for sign-in, transfer and card changes.
10. **Privacy basics**: a privacy policy page (placeholder text marked `TODO-LEGAL`), a data-deletion route for a signed-in user, and a sign-up checkbox that links to it.

Do NOT build: real money, KYC, card issuing, admin back office.

Review gate
- [ ] Two accounts can send test money to each other and both balances and histories are correct
- [ ] A double-submitted transfer (same idempotency key) moves money once
- [ ] A transfer that fails halfway leaves both balances unchanged (test it)
- [ ] The ledger always balances: a test sums all entries per currency to zero
- [ ] Passcodes are not readable anywhere in the database
- [ ] Wrong OTP five times locks that attempt, and rate limits return a clear message
- [ ] Production build has no fixed OTP and no dev hints
- [ ] No secrets in git, `.env.example` has fake values only, Vercel env vars are set
- [ ] The "Demo only / test money" notice is still visible on every page
- [ ] Playwright: sign up, verify, add test funds, send to a second user, see both histories, sign out

Rollback: revert to `phase-5-done`. The mock backend still works. Database migrations are not rolled back automatically, so run migrations against a throwaway preview database first, and keep a backup before any production migration.

---

## Phase 6: Transactions and Cards `[ ]`
**Goal:** the two main secondary screens.

Build
- Transactions: search, filter chips, grouped by day, infinite or paged list, detail sheet with reference, status, fee, receipt view
- Cards: card visual, freeze/unfreeze (database state, writes an audit entry), show/hide number with a re-confirm step (test card numbers only, clearly labelled), limits display
- Status badges (successful, pending, failed) with icon plus label
- Full "Send money" flow on the real ledger from Phase 5b: pick recipient → amount → confirm with passcode → success screen with receipt. Test money only, clearly labelled

Review gate
- [ ] Filters and search combine correctly (unit tests)
- [ ] Failed transactions never shown as money-out totals in the chart
- [ ] Freeze state persists across refresh and across devices (database)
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
**Goal:** the plan to go from a working test-money app to a real product with a licensed partner.

Deliver (documents, not features)
- `ARCHITECTURE.md`: real backend options, core banking or banking-as-a-service integration, identity verification provider, SMS/OTP provider, hosting, monitoring
- `SECURITY.md`: threat model, session handling, secrets, audit logging, incident response outline
- `COMPLIANCE.md`: licence or licensed-partner requirements for the client's jurisdiction, data-protection law for each customer country, deposit-insurance wording if it applies, KYC/AML tiers, card scheme rules if cards are issued. Needs the client's answers to the open questions in `BRIEF.md`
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
4. Phase 4b (currency and locale), then Phase 5 (dashboard overview)
5. Phase 5b (real backend), then Phases 6 and 7 later

## Review checklist the human runs at every gate
- Open the Vercel preview on a real phone, not just desktop
- Click every button on the screens in this phase
- Check the PR's screenshots against `STYLE.md`
- Read the diff for hard-coded brand names, raw hex colors, float money
- Merge (squash), tag, then tell the agent to start the next phase
