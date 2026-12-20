# Kovra: Landing Page Motion Spec

Scene-by-scene plan for how the landing page moves. `STYLE.md` still owns colors, type and layout. This file owns timing, order and behavior.

## Where this came from
A video reference of a fintech landing page was analyzed and described in a motion spec. We take the **techniques and pacing** from it (alternating light and dark surfaces, a guided product tour on a dark stage, counters that tick, a curtain wipe, a glowing horizon closing section). We do **not** reuse its name, logo, headlines, copy, numbers, currencies or exact layouts. Every word and visual below is Kovra's own. Do not paste anything from the reference into the code.

## The big idea
The page alternates between two surfaces, like turning pages:

| Surface | Look | Used for |
|---|---|---|
| Dark stage | deep navy, blue glow | hero, product tour, cards, closing |
| Light sheet | warm off-white, white cards | balance card, dashboard preview, how it works |

Moving between them is the page's signature transition (a cross-fade or a curtain wipe). Everything else stays quiet.

## Scenes, in order
Durations are targets to tune on a real phone. Copy is placeholder and editable.

### Scene 0: Splash (optional, first visit only)
- Soft blue-violet mesh wash with a slow organic drift. Logo mark draws itself with an SVG stroke, then settles.
- Max 900ms. Page content is already rendered underneath, so this never blocks load or the largest paint.
- Shown once per session (`sessionStorage`), skippable by tap, skipped entirely with reduced motion.

### Scene 1: Hero (dark)
- Content: nav, headline "Banking that keeps up with you.", one supporting line, two buttons, angled card visual, four-stat strip.
- Sequence: headline lines rise 24px and fade in (stagger 80ms) → subcopy and buttons (+100ms) → card arrives from slightly below with a smooth 3D tilt settle → stat strip fades up last (+120ms).
- Card idle: slow float ±8px over 6s and a very subtle tilt. Pointer tilt on desktop only.
- Stat strip: count-up once, 800ms. Figures are `TODO-LEGAL` placeholders until verified.

### Scene 2: Switch to light, balance card
- Theme cross-fade dark → off-white (400ms).
- Headline "All your money, one place." appears first, then a white balance card settles up and in, trailing the headline by about 200ms.
- Card shows an example balance (₦ 2,450,320.00) with three actions: Send, Save, Request.

### Scene 3: Product tour on the dark stage (the showpiece)
- A rounded dark stage opens inside the light page. Headline "Send. Save. Spend. Track." sits above a glowing horizontal progress rule.
- The stage steps through four moments. Each holds 1 to 1.5s so it can be read:
  1. **Send**: ₦ 150,000.00 to a saved contact
  2. **Save**: ₦ 50,000.00 moves into a goal ("Rent")
  3. **Spend**: a card payment appears in a list
  4. **Track**: a mini chart draws and the balance updates
- A left rail (Send, Save, Spend, Track) lights up in step. Active item gains brightness and weight, low overshoot.
- Numbers tick in place with tabular figures, no layout jitter.
- **Desktop:** section pins and the steps are driven by scroll (scrubbed timeline).
- **Mobile:** no pinning. Steps play one-shot as the section enters, then rest on the final step.

### Scene 4: Counter beat
- Large readout over a horizon glow. Headline "One flow, start to finish."
- A big naira figure rolls from one value to another with cross-faded digits and a gentle horizontal sheen. 300 to 500ms between headline and numbers.

### Scene 5: From sent to settled (guided journey)
- A pointer glides along a curved path: amount sent → transfer network node → radial gauge showing transfer time in seconds → Settled screen.
- Gauge pulses once with a soft bloom at its peak. Pauses 400ms at each node, like a guided tour.
- Ends on a confirmation card: "Settled." with **Send another** and **View receipt** buttons.
- The "pointer" is a drawn element, not the user's real cursor. On touch devices it still plays.

### Scene 6: Light dashboard preview
- Surface wipes back to light. Headline "See every naira."
- Widgets lift in with 60 to 120ms stagger: balance, card previews, cash-flow bars, recent activity rows.
- Bars grow from the baseline, balance counts up.

### Scene 7: Cards showcase (dark)
- Left-aligned headline "One card. Your rules." Three stacked feature rows: spend anywhere without surprise fees (`TODO-LEGAL`), virtual and physical cards, instant freeze and limits.
- Rows enter with 120 to 180ms stagger. Floating angled card on the right with a radial halo and gentle parallax.

### Scene 8: Try it (transfer pill)
- A centered dark widget shows a sample transfer. A drawn pointer arrives, hovers, then presses the "Send ₦ 24,000" pill.
- Press feedback: scale to 0.97 for 120ms. Then the widget collapses and a status line updates to "Sent. Settled in 2 seconds." (demo copy).
- Visitors can also click it themselves. Nothing real is sent, label it a demo.

### Scene 9: Curtain wipe
- A dark curtain sweeps upward over the light section (500 to 600ms, ease-in-out) into the closing section.

### Scene 10: Closing call to action (dark)
- Headline "Ready when you are." above a curved glowing horizon arc, with a pill button "Open an account".
- Soft radial light behind the horizon. Button gets a subtle scale and glow on hover/focus.

### After the closing
Normal static footer. Unlike a showcase reel, the real page does **not** loop or replay.

## Motion tokens
```
--ease-out:     cubic-bezier(0.22, 1, 0.36, 1)
--ease-in-out:  cubic-bezier(0.65, 0, 0.35, 1)
--dur-micro:    140ms   hover, press
--dur-ui:       280ms   cards, sheets
--dur-scene:    500ms   surface changes
--stagger-copy: 80ms
--stagger-ui:   90ms    (range 60 to 120)
--hold-step:    1200ms  tour steps (range 1000 to 1500)
--press-scale:  0.97
```
No springs or overshoot on anything that shows money.

## Visual effects and how to build them
| Effect | Build with |
|---|---|
| Mesh wash (splash) | layered blurred radial gradients, slow transform drift |
| Glow behind cards, gauge, horizon | wide low-opacity radial gradient, never animated by blur radius |
| Card sheen | gradient overlay moved with `transform`, not `background-position` |
| Rim light on dark cards | 1px inset highlight on the top edge |
| Frosted widgets | `backdrop-filter: blur()` on small areas only |
| Horizon arc, journey path, gauge | inline SVG, stroke animated with `stroke-dashoffset` |
| Counters | one `Counter` component with tabular figures and fixed width |
| Hero card tilt | CSS 3D transform, pointer on desktop only |

## Libraries
- **Framer Motion**: component entrances, hover, press, counters.
- **GSAP + ScrollTrigger**: allowed for one thing only, the pinned product tour (Scene 3) and the scroll-linked parts of Scene 5. Load it only on this section. CSS `animation-timeline` can replace it later once support is solid across phones.
- No other animation libraries.

## Rules that never bend
1. Animate only `transform` and `opacity` (SVG `stroke-dashoffset` allowed).
2. Content must be readable with JavaScript off and before animation starts. No element may sit at `opacity: 0` waiting for a trigger that may never fire.
3. `prefers-reduced-motion: reduce`: no pinning, no parallax, no float loops, no curtain wipe. Replace with simple fades of 120ms or less and show each scene in its final state.
4. Every scene works on a mid-range Android phone over 4G. If a scene drops below about 50fps there, simplify it (fewer blurs, no backdrop filter) before shipping.
5. Idle loops pause when the tab is hidden or the element is off screen.
6. Never autoplay sound. No video backgrounds in v1.
7. Anything that implies a real regulated claim (speed, fees, insurance) is placeholder text marked `TODO-LEGAL`.

## Test checklist per scene
- [ ] Plays once, in order, on first view
- [ ] Final resting state is complete and readable (this is what screenshots and slow connections see)
- [ ] Works at 360px and 1280px
- [ ] Reduced-motion version checked
- [ ] No layout shift (CLS under 0.1)
- [ ] Screen recording attached to the PR
