---
title: How the charts are built
description: A build-time summary derived from the model, hand-drawn SVG, and no chart library at runtime.
order: 3
updated: 2026-11-19
tags: charts, svg, build
---

# How the charts are built

The charts page has no chart library. The model runs once at build time, writes a committed JSON
summary, and the page draws that summary as SVG. What ships is exactly what the model produced,
with no hydration step in between.

## The summary

`scripts/chart-data.mjs` runs `critic-model.mjs` with seed 42 and writes `src/data/charts.json`.
The summary carries three "model vs observed" series, in the shape of a clear-day residual —
a declared curve, a measured curve, and the gap:

- **Drift** — imaginary distance over ticks, with and without a decay term. The ceiling (220) is
  the declared curve; the no-decay series crosses it, the decay series saturates below it. That
  gap is the jitter-vs-tampering finding.
- **Threshold** — drift at increasing jitter magnitudes. The first magnitude whose drift crosses
  the ceiling is the demodulation threshold.
- **Bleed** — resolution and the primary metric over dose. The primary stays flat while resolution
  falls; the gap is the silent bleed.

The verdict table is the eight outcomes, and the canary is the strip/forward/fresh triple.

## Why the score never approaches 360

A reader who comes to the complex plane expects a phase angle in degrees, and a phase angle wraps
at 360. The charts do not plot that quantity, and the difference is the point.

| quantity | unit | what bounds it |
| --- | --- | --- |
| phase θ | degrees, radians internally | **wraps at 360°** (2π) |
| cadence | 22.5° per tick | fixed: 2π/16 |
| acceptance window | ±8.6° (±0.15 rad) | declared in the demodulator |
| drift d | imaginary distance | **no wrap**; a rung ceiling of 220 |

The first two charts draw `d`, the accumulated imaginary distance — the magnitude the rungs are
counted in — and not θ. θ does complete turns: this run advances it 22.5° per tick, about 4,500°
(or twelve and a half turns) over 200 ticks. The chart never plots it, because a sawtooth of turns
carries none of the accumulation the report is about.

360 is therefore a **period, not a ceiling**. Wrapping `d` at a full turn would be the aliasing
failure [the failing postulates](/docs/postulates) names as P4: a burst whose deltas sum to 2π
renders as zero drift, and the tamper disappears into a clean sum. So the model leaves `d`
unbounded and declares a rung ceiling instead. The no-decay run crosses 220 at tick 145 and ends at
297.55; that end is a property of 200 ticks at this jitter, not of any angular limit.

## Why no library

A chart library is a second copy of the numbers, and it drifts. A build-time summary plus SVG is
one copy, and the freshness gate can check it. See the [cornichon isotope](/isotopes/cornichon)
for the lifted form.
