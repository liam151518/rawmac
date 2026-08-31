# Design

<!-- impeccable:design-schema 1 -->

## World

**Optical Compound.** Engineering polymer as a luxury industrial material: light through acrylic, pellets as architecture. Dark graphite studio, not a factory handshake. The old RapidWeaver site is anti-reference.

## Color

Restrained: graphite field, steel-dust type, logo rust as jewelry (~5%).

| Token | Hex | Role |
|---|---|---|
| graphite | `#12151A` | Page ground |
| graphite-lift | `#1A1E26` | Raised panels |
| steel | `#E6E9ED` | Primary type on dark |
| ice | `#F7F8FA` | Light sections |
| ink | `#12151A` | Type on ice |
| amber | `#C24F32` | Accent from live RAWMAC wordmark, CTA fill |
| amber-deep | `#9A3A26` | CTA press |
| hairline | `rgba(255,255,255,0.08)` | Structure on dark |
| hairline-ink | `rgba(18,21,26,0.12)` | Structure on ice |

Dark first: a converter at a desk after shift, warehouse-adjacent light.

## Type

- Display: **Archivo** extra-condensed / 700–800. Tracking −0.03em. Max ~5.5rem.
- Body: **Source Sans 3**. Measure 65–75ch. `text-wrap: pretty`.
- Data: **IBM Plex Mono** for grades, years, phones only.

Headings: `text-wrap: balance`. Tabular nums on 1980 / 600+.

## Layout

Mobile-first one-scroll. First viewport: slab as darkened ground, type and sticky CTA at the bottom. Desktop: two-column hero with the optical slab. Tight vertical rhythm on phone. Horizontal snap chips for grades and cities. No icon-card grids. No section numbers. No eyebrows. More space above a heading than below it.

## Signature

Scroll-scrubbed optical slab: translucent polymer mass whose light tracks scroll (`useScroll` + `useSpring` + `useTransform`). Reduced motion: static.

## Motion

One orchestra. Load: wordmark then hero, stagger ~100ms once. Slab parallax. Grade ticker (CSS/Motion loop; Motion+ Ticker not available). City panel `AnimatePresence`. CTA `scale(0.96)`. `MotionConfig reducedMotion="user"`. No `transition: all`. Import `motion/react` only.

## Components

- Nav: live `logo.png` only (mix-blend so the black plate drops out). Desktop anchors plus rust CTA. Mobile sticky bar: Call JHB / Request a grade.
- CTA: amber fill, graphite type, concentric radius, interruptible hover.
- Form: hairline fields, amber focus, no fake CRM success.
- City: typographic four-city row; panel replaces, does not stack cards.

## Anti-references

Warm cream + terracotta serif. Black + neon SaaS. Broadsheet hairlines. Generic industrial stock with competitor bags. Fake social icons.
