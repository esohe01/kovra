# Kovra: Product Brief

> "Kovra" is a placeholder name. It must live in ONE config file (`src/config/brand.ts`) so it can be renamed in one edit. Other name candidates: Zenra, Tavo, Naro, Vyra. Check company registry, domain and trademark in the client's country before committing.

## What it is
A website for a new digital bank. It has two parts:

1. **Public landing site**: introduces the bank, its products, trust and security, and gets people to open an account.
2. **Customer portal**: after sign-in, a customer sees their own accounts, balance, transactions, cards and payments in an overview dashboard.

## Who it is for
- Young professionals, freelancers and small-business owners who earn, hold and spend in **US dollars**.
- Mostly on phones. Mobile is the primary layout, desktop is the second.
- People who have been burned by failed transfers, hidden fees and slow support. They want speed, clarity and proof the bank is safe.

## Open questions for the client (answer before Phase 8, they do not block Phase 4b to 7)
- Which country is the bank based in, and which regulator oversees it?
- Is it US dollars only, or several currencies later?
- Which countries are customers in (decides phone formats, ID checks, languages)?
- Does the client already have a licensed partner bank or banking-as-a-service provider?

Until answered, build with the safe defaults in "Locale and currency" below.

## The single job of each part
- Landing page: get a visitor to tap **Open an account**.
- Dashboard: let a customer see where their money is and what happened to it in under five seconds.

## Scope for this build

**Level 1 (what we are building): a working app with test money.**
- Animated landing page (hero, products, security, rates, FAQ, footer)
- Real sign up and sign in: a real database, a stored passcode (hashed), real sessions, and a real OTP sent by a provider
- Dashboard overview: balance, quick actions, money in/out chart, recent transactions, cards, savings goals, all read from the database
- A ledger with double-entry records. Transfers between users on the platform move **test balances** correctly and fail safely
- Transactions page with search and filters
- Cards page (freeze/unfreeze, show/hide number), as database state
- Responsive, dark and light handling, reduced-motion support

**Level 2 (NOT built here): real money.**
Real money needs a banking licence or a licensed partner, identity verification (KYC), data-protection compliance and a security audit. None of that can come from code alone. When a licensed partner exists, their sandbox is the bridge from Level 1 to Level 2 (see Phase 8).

**Out of scope**
- Real money movement of any kind
- Real core banking or card issuing integration
- Admin back office
- Native mobile app

**All balances are test money.** The "Demo only" notice stays visible everywhere until a licensed partner is in place. Do not collect real personal data from anyone outside the team until the privacy and security steps in Phase 5b are done.

## Product principles
1. Balance first. The most important number is always the largest thing on screen.
2. Dollar first. Default currency is USD, formatted `$1,250.00`, with tabular figures so columns line up.
3. Trust is visible: licence line, deposit-insurance line, security explanation, clear fees. No claim is shown unless it is true, so placeholder claims are marked `TODO-LEGAL` until verified.
4. Fast and calm. Motion explains, it does not decorate.

## Locale and currency (configurable, safe defaults)
All of these live in `src/config/brand.ts` so they change in one place:
- `currency: "USD"` and `locale: "en-US"`
- Amounts stored as **integers in the minor unit (cents)**, never floats
- Formatted by one helper, `formatMoney(minorUnits, currency?)`
- Timezone and date format come from config (default `UTC`, display like `20 Dec 2026`)
- Phone numbers stored in E.164 (`+14155550123`) with a country-code selector, any country allowed
- Account numbers and reference formats are generic, not tied to one country's scheme
- Transaction types: transfer, card, bill payment, salary, subscription, cash-out, fee. Local-only types (airtime, local bank rails) are not assumed.

## Compliance notes (not built here, must be planned before real money)
- Banking licence or licensed partner for the client's jurisdiction
- Data-protection law for every country customers live in, and a privacy policy
- Deposit-insurance wording approved by legal (only if it applies)
- Identity verification (KYC/AML) through a licensed provider
- Card scheme rules if cards are issued
- Security audit and penetration test before any real customer data or money

## Success criteria
- Landing page loads and is usable on a mid-range Android phone over 4G.
- Lighthouse performance 85+ on mobile for the landing page.
- Every screen works at 360px width with no sideways scroll.
- Working flow end to end on the real backend: landing → sign up → OTP → dashboard → send test money to another user → see it in both accounts → sign out.
