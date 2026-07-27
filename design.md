# Design — Nye.Today

A locked design system for the New Year countdown. Every page belongs to the
same quiet, nocturnal timekeeping instrument.

## Genre

Midnight atmospheric: astronomical instruments, precise timekeeping and restrained motion.

## Macrostructure family

- Marketing/home: centered clock face with concentric progress dials.
- App/timeline: refined airport departures board; sparse dividers and live data carry the page.
- Content: Long Document with editorial rules and marginal labels.

## Theme

Deep midnight blue with cold cyan reserved for active progress. The experience
remains nocturnal in both modes; theme switching only changes its depth.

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

- Status is quiet and persistent; the moving second arc is the only continuous signal.
- Underlines communicate navigation state.
- Controls use borders rather than glass or floating shadows.

## CTA voice

- Primary: typographic link with an emerald rule and directional arrow.
- Secondary: circular outlined utility controls.

## What pages MUST share

- `Nye.Today` wordmark and live signal.
- Cyan progress placement, display/body/mono pairing, fine astronomical rules.
- Top broadcast navigation and compact status language.

## What pages MAY differ on

- The home uses the progress clock itself as its only enrichment.
- Data views may increase mono usage and density.
- Timeline rows avoid full-width bands; status is carried by type, opacity and one short accent marker.
- Content pages may omit motion entirely.
