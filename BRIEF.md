# Kovra: Product Brief

> "Kovra" is a placeholder name. It must live in ONE config file (`src/config/brand.ts`) so it can be renamed in one edit. Other name candidates: Zenra, Tavo, Naro, Vyra. Check CAC, domain and trademark before committing.

## What it is
A website for a new bank in Nigeria. It has two parts:

1. **Public landing site**: introduces the bank, its products, trust and security, and gets people to open an account.
2. **Customer portal**: after sign-in, a customer sees their own accounts, balance, transactions, cards and payments in an overview dashboard.

## Who it is for
- Young professionals, freelancers and small-business owners in Nigeria.
- Mostly on phones. Mobile is the primary layout, desktop is the second.
- People who have been burned by failed transfers and slow support. They want speed, clarity and proof the bank is safe.

## The single job of each part
- Landing page: get a visitor to tap **Open an account**.
- Dashboard: let a customer see where their money is and what happened to it in under five seconds.

## Scope for this build (v1)
**In scope**
- Animated landing page (hero, products, security, rates, FAQ, footer)
- Sign up, sign in, OTP step (mocked)
- Dashboard overview: balance, quick actions, money in/out chart, recent transactions, cards, savings goals
- Transactions page with search and filters
- Cards page (freeze/unfreeze, show/hide number)
- Responsive, dark and light handling, reduced-motion support

**Out of scope for v1**
- Real money movement, real authentication, real KYC (BVN/NIN)
- Real core banking integration
- Admin back office
- Native mobile app

All data is **mock data** served from a local mock API. Nothing in v1 touches real money or real personal data.

## Product principles
1. Balance first. The most important number is always the largest thing on screen.
2. Naira first. Currency is NGN (₦), formatted `₦1,250,000.00`, with tabular figures so columns line up.
3. Trust is visible: licence line, NDIC line, security explanation, clear fees. No claim is shown unless it is true, so placeholder claims are marked `TODO-LEGAL` until verified.
4. Fast and calm. Motion explains, it does not decorate.

## Nigeria-specific details to reflect
- Currency ₦, amounts in kobo internally (integers), displayed in naira.
- Bank names, NIBSS-style transfer references, 10-digit NUBAN account numbers.
- Transaction types: transfer, airtime, data, electricity, bills, POS, card, salary.
- Dates as `20 Dec 2026`, time in WAT (UTC+1).
- Phone-number-first sign up (+234), OTP by SMS.

## Compliance notes (not built in v1, must be planned before launch)
- CBN licence for the correct bank category.
- NDPA data-protection compliance and a privacy policy.
- NDIC deposit insurance wording approved by legal.
- BVN/NIN verification through a licensed provider.
- Security audit and penetration test before any real customer data.

## Success criteria for v1
- Landing page loads and is usable on a mid-range Android phone over 4G.
- Lighthouse performance 85+ on mobile for the landing page.
- Every screen works at 360px width with no sideways scroll.
- Demo flow works end to end: landing → sign up → OTP → dashboard → transactions → sign out.
