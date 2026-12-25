# Kovra: Style Guide

This file is the single source of truth for look and motion. If a design decision is not here, ask before inventing one. Do not copy any existing Dribbble shot. The references (a dark card-led fintech landing page and a light overview dashboard) set the *direction*, the execution is original.

## 1. Direction in one paragraph
The landing page **alternates between a dark, deep-navy stage and a light off-white sheet** (see `MOTION.md`), opening on dark with a glowing blue-violet payment card as the hero object, calm and confident. The signed-in dashboard is a **light, airy workspace** with soft green-lime highlights so numbers are easy to read for long sessions. One boldness lives in the landing hero (the 3D-feeling card and the headline). Everything else stays quiet.

## 2. Color tokens
Define all as CSS variables on `:root`. Components use tokens only, never raw hex.

### Landing (dark)
| Token | Value | Use |
|---|---|---|
| `--ink-950` | `#070B1A` | page background |
| `--ink-900` | `#0C1228` | section background |
| `--ink-800` | `#141C3A` | raised surface |
| `--line` | `rgba(255,255,255,0.08)` | hairlines |
| `--text-hi` | `#F2F5FF` | headings |
| `--text-mid` | `#A9B3D6` | body |
| `--text-lo` | `#6B7599` | captions |
| `--blue-500` | `#3B5BFF` | primary accent |
| `--violet-500` | `#7A5CFF` | card gradient end |
| `--glow` | `rgba(59,91,255,0.35)` | soft glow behind card |

### Dashboard (light)
| Token | Value | Use |
|---|---|---|
| `--bg` | `#F4F6FB` | app background |
| `--surface` | `#FFFFFF` | cards |
| `--surface-2` | `#EEF1F8` | inset areas |
| `--border` | `#E2E6F0` | borders |
| `--ink` | `#0E1530` | primary text |
| `--ink-mid` | `#4B5578` | secondary text |
| `--ink-lo` | `#8089A8` | captions |
| `--accent` | `#3B5BFF` | links, active nav, chart line |
| `--lime-300` | `#D6F26B` | balance card highlight |
| `--lime-500` | `#B7DB2E` | positive accents |

### Semantic (both)
| Token | Value |
|---|---|
| `--success` | `#17A673` |
| `--warning` | `#E8A317` |
| `--danger` | `#E5484D` |

Rules
- Money in = `--success`, money out = `--ink` (not red, red is for errors and failed transactions).
- Contrast: body text 4.5:1 minimum, large text 3:1.
- Dark mode for the dashboard is a Phase 7 stretch. Build with tokens so it is easy later.

## 3. Typography
| Role | Font | Notes |
|---|---|---|
| Display | **Sora** 600/700 | hero and section headlines, tight tracking `-0.02em` |
| Body / UI | **Inter** 400/500/600 | all UI text |
| Figures | Inter with `font-variant-numeric: tabular-nums` | every amount, account number, table column |

Load via `next/font` (or Google Fonts `display=swap`) with system fallbacks: `ui-sans-serif, system-ui, sans-serif`.

Scale (mobile → desktop)
- Hero H1: 40px → 72px, line-height 1.05, `text-wrap: balance`
- H2: 28px → 44px
- H3: 20px → 24px
- Body: 16px (never below 16px on mobile inputs)
- Caption/label: 12–13px, uppercase labels get `letter-spacing: 0.08em`
- Balance figure: 36px → 48px, Sora 600

Keep running text under ~65 characters per line.

## 4. Layout
- 4px spacing base. Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96.
- Side gutter 16px on mobile, 24px tablet, container max 1200px desktop.
- Radius: 12px inputs and small cards, 20px large cards, 999px pills and buttons. Do not put the same radius and shadow on everything. Cards that hold the main task are raised, the rest are flat with a border.
- Dashboard: bottom tab bar on mobile (Overview, Transactions, Cards, Profile). Left sidebar on desktop (≥1024px).
- Grid: 12 columns desktop, 4 columns mobile.

## 5. Landing page sections (in order)
1. **Nav**: logo, Accounts, Payments, Cards, Business, Log in, **Open an account** (pill). Becomes a menu sheet on mobile.
2. **Hero**: headline, one supporting line, two buttons (Open an account, See how it works), the floating card visual, a four-stat strip underneath (e.g. 24/7 support, 0 hidden fees, instant transfers, deposits insured). Stats marked `TODO-LEGAL` until verified.
3. **Products**: Accounts, Payments, Cards, Savings (4 items, icon + one line each).
4. **How it works**: a real sequence of three steps (Sign up with your phone → Verify → Start sending). Numbering is allowed here because the order matters.
5. **Security and trust**: what the bank does to protect money, licence and insurance lines, 2FA explanation.
6. **Rates and fees**: simple table, plain language.
7. **FAQ**: 6–8 questions, accordion.
8. **Final call to action**
9. **Footer**: licence statement, address, support contacts, legal links, social links.

Headline direction (editable): "Banking that keeps up with you." Scene headlines and copy are listed in `MOTION.md`. Never reuse wording from the reference designs.

Landing sections now sit on alternating surfaces: Hero (dark), Balance card and dashboard preview (light), Product tour, Cards and Closing (dark), Security, Rates and FAQ (light). `MOTION.md` has the full scene order.

## 6. Dashboard screens
**Overview**
- Greeting + date
- Balance card (lime highlight): available balance, hide/show eye toggle, account number with copy, last updated
- Quick actions row: Send, Receive, Pay bills, Airtime, Save, More
- Money in / money out chart (7D, 30D, 90D toggle)
- Spending by category (donut or stacked bar)
- Recent transactions (5 rows, link to full list)
- Cards strip (frozen/active state visible)
- Savings goals (progress bars)
- Security tip banner (dismissible)

**Transactions**: search, filter chips (All, In, Out, Bills, Transfers), grouped by day, detail sheet on tap showing reference, status, fee, receipt.

**Cards**: card visual, freeze toggle, show/hide number, limits (display only).

**Sign in / Sign up**: phone number → OTP → create passcode. Large inputs, one action per screen, clear error text.

## 7. Components
Button (primary, secondary, ghost, destructive), Input (with inline error), OTP input (6 boxes, auto advance, paste support), Card, Pill/Badge (status), Table/List row, Tab bar, Sidebar, Modal/Bottom sheet, Toast, Skeleton, Accordion, Tooltip, Chart wrapper.

Every interactive element needs visible hover, focus-visible (2px `--accent` ring, 2px offset), active, disabled and loading states.

## 8. Motion
**Landing page motion is specified scene by scene in `MOTION.md`, which wins over this section for the landing page.** This section covers general rules and the dashboard. Principle: small purposeful motion, one showpiece (the product tour). Less is better.

Timing tokens
- `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`
- Micro (hover, press): 120–180ms
- Standard (sheets, cards in): 240–320ms
- Hero sequence: 900–1200ms total

Landing
1. **Hero load**: headline lines rise and fade in with 80ms stagger, then the card drifts in from slightly below with a soft glow fade. Stats strip fades up last.
2. **Card idle**: slow float (±8px, 6s loop) and subtle tilt following pointer on desktop. On touch devices, tilt follows device scroll position, or is static.
3. **Scroll reveals**: sections fade up 16px once, only after the page has loaded. Content must be visible without JS and must never be stuck at `opacity: 0`.
4. **Number count-up** on the stat strip, once, when it enters view (800ms).
5. **Nav**: becomes solid with a hairline border after 24px scroll.
6. **FAQ**: height animation 240ms.

Dashboard
- Route change: 160ms fade, no slide.
- Balance: count-up from previous value on load (600ms). Hide/show uses a quick blur crossfade.
- Chart: line draws in over 700ms once.
- List rows: 40ms stagger on first render only.
- Skeleton shimmer while loading, 1.2s loop.
- Toasts slide from the top, auto dismiss 4s.

Rules
- Animate only `transform` and `opacity`.
- Respect `prefers-reduced-motion: reduce`: remove movement, keep opacity fades under 120ms, stop idle loops.
- No auto-playing sound. No parallax that causes motion sickness.
- Framer Motion for component motion, plain CSS for simple hovers. Avoid adding a second animation library unless the hero needs it.

## 9. Iconography and imagery
- One icon set only: Lucide, 1.75px stroke, 20px default.
- No emoji as icons or section markers.
- The hero card is built in CSS/SVG/Canvas, no stock photos of cards. Use abstract gradients and noise, not people photos in v1.
- All images have alt text. Decorative ones use `alt=""`.

## 10. Copy rules
- Plain, short sentences. Say what a button does ("Send money", "Open an account").
- Errors say what went wrong and how to fix it. No apologies, no jargon.
- No invented regulatory claims. Anything legal, licence, insurance or rate related is marked `TODO-LEGAL` in a code comment and shown with obviously fake placeholder text such as "Licensed by [regulator] (licence no. pending)".
- No lorem ipsum anywhere.

## 11. Accessibility baseline
- Semantic HTML, one `h1` per page, landmarks for nav, main, footer.
- Keyboard reachable everything, visible focus.
- Touch targets 44×44px minimum.
- Forms: labels always visible, `inputmode` and `autocomplete` set (e.g. `inputmode="numeric"`, `autocomplete="one-time-code"` on OTP).
- Charts have a text or table alternative.
- Never rely on color alone for status, pair with an icon or label.

## 12. Performance budget
- Landing JS under 150KB gzipped on first load.
- Fonts: max 2 families, `display=swap`, subset to Latin.
- Hero card must not block text paint.
- Images in WebP/AVIF through `next/image`.
