# Design — Nye.Today

A locked design system for the New Year broadcast app. Every page should feel
like part of one live international desk, not a generic dashboard.

## Genre

Editorial atmospheric: newspaper hierarchy, broadcast utility, restrained motion.

## Macrostructure family

- Marketing/home: Marquee Hero with a single diagrammatic signal.
- App/timeline: Workbench; function and live data carry the page.
- Content: Long Document with editorial rules and marginal labels.

## Theme

Warm paper and deep green-black ink. Emerald is a live signal and must occupy no
more than 5% of any viewport. Light and dark values live in `tokens.css`.

## Typography

- Display: Playfair Display, weight 600–700, roman only.
- Body: Inter, weight 400–700.
- Mono: JetBrains Mono for time, status and metadata.
- Display tracking: tight (`-0.065em` at marquee scale).

## Spacing

Named 4-point-derived scale in `tokens.css`. New CSS uses `var(--space-*)`.

## Motion

- Reveal: one short fade-and-rise per major region, never per text line.
- Interaction easing: `--ease-out`.
- Reduced motion: effectively instant, preserving opacity and layout.

## Microinteractions stance

- Status is quiet and persistent; no celebratory toast loops.
- Underlines communicate navigation state.
- Controls use borders rather than glass or floating shadows.

## CTA voice

- Primary: typographic link with an emerald rule and directional arrow.
- Secondary: circular outlined utility controls.

## What pages MUST share

- `Nye.Today` wordmark and live signal.
- Emerald accent placement, display/body/mono pairing, editorial rules.
- Top broadcast navigation and compact status language.

## What pages MAY differ on

- The home may use diagrammatic enrichment.
- Data views may increase mono usage and density.
- Content pages may omit motion entirely.
