---
title: Current state and projection
description: Every score this site quotes, with the status that decides whether it is a measurement, a projection or history — and why a projection is never promoted by repetition.
order: 7
updated: 2026-12-03
tags: status, projection, measurement, scores, current-state
---

# Current state and projection

A number on this site is three things: a value, a **status**, and the **assumption** it rests on.
Drop the status and a projection reads as a measurement, which is the defect every receipt here
exists to prevent.

| status | what it means |
| --- | --- |
| **measured** | read from the frozen receipt under `data/`, dated, and the build refuses a hand-edited file. |
| **projection** | derived from a measured row by changing one input, with no run against that configuration. |
| **history** | a measurement that no longer reproduces, kept because the record is the record. |

## The rows

| surface | ERI | status | the assumption, or why it is history |
| --- | --- | --- | --- |
| raw wildcard edge | **78** | measured, 2026-11-27 | the fleet as deployed: the raw adhd and the registry still wildcard |
| uvx fetch | 44 | measured, 2026-11-27 | through the red-team harness, sandboxed `HOME`, resolved `PATH` |
| uvx git | 41 | measured, 2026-11-27 | same harness; the read/write server |
| npx filesystem | 44 | measured, 2026-11-27 | npm resolves at launch and runs lifecycle scripts |
| wildcards-closed projection | 44 | **projection** | the same fleet on loopback, exec surface kept; not a deployment |
| stacked edge, loopback | **19** | measured, 2026-11-27 | the ingress front plus the read-only MCP, loopback only |
| stacked edge, WAN-widened | 25 | **projection** | the same stack with the bind changed; no TLS, rate or attribution, so 25 is a floor, not a WAN risk |
| read-only MCP alone | 13 | measured, 2026-11-27 | the destination half without the front |
| wildcard `:7777` offence | — | **history** | measured 2026-11-15; nothing listens there today, so it does not reproduce |

The status column is not decoration. It is the difference between "the stack scores 19" and "the
stack scores 19 when the ingress is used". Both are true, they are about different surfaces, and
they are never averaged.

## What current state means here

Two surfaces are live at once, and the site reports both:

- **The fleet** is 78 today. The raw listeners have not closed, so the headline exposure has not
  moved, and the stacked edge does not lower it by existing.
- **The ingress** is 19 today, on loopback, for a caller that goes through it. The 25 row is what
  the same stack would score with the bind widened, which is a configuration no receipt covers.

The stacked edge is therefore realised, not universal. [The stacked defence](/guides/stacked-defence)
makes the architectural comparison; this page keeps its numbers in the right column.

## The progression, and where it reconciles

The research conversation states a progression: **81** for the original proxy, **60–73** for MCP
servers launched directly on the host, **19** with the ingress engaged. One endpoint reconciles with
the receipt and two do not.

- **19 agrees.** The receipt's stacked-loopback row is ERI 19, measured 2026-11-27. The ingress
  figure and the measured figure are the same number on the same surface, and that is the only
  endpoint that can be checked against a file.
- **81 and 60–73 appear in no receipt here.** The receipt carries 78 for the raw fleet and 41–44
  for the launchers. The launcher rows were revised on 2026-11-01, when `npx` moved from projected
  to measured; the earlier figures are most likely a previous rubric vintage, but this site cannot
  prove that provenance from the files it holds.
- **The baseline is approximate by its own account** ("I think 81"), so it is a projection even
  before the rubric question.
- **The direction survives either way:** every launcher row sits below the raw fleet, and the
  stacked edge sits below every launcher.

When a receipt produces 81 or 60–73 under the same eight dimensions, the row changes status. Until
then the progression is quoted as the argument it is — the direction, with its numbers labelled.

## The drop, decomposed — projected

The conversation splits the 62-point drop into bands and names the mechanism for each. It is a
projection: no receipt carries the intermediate rows, the bands are approximate, and they are not
additive quantities to be read off this table.

| stage | what changes | projected share | status |
| --- | --- | --- | --- |
| 81 → ~65 | process lifecycle: ephemeral execution instead of a persistent proxy | about 16 points | projection |
| ~65 → ~35 | privilege separation: cross-UID execution and witness | about 30 points | projection |
| ~35 → 19 | closure auditing: quantised action deltas and sliding rebuilds | about 16 points | projection |

The decomposition is useful for one thing: it says which mechanism is supposed to buy which part of
the drop, so a later measurement can fail a specific claim instead of the whole story. It is not
evidence that any band exists.

## What would change a row

- a WAN bind measured with TLS, rate and attribution on — then 25 becomes a measurement, and
  probably a different number;
- a re-run of the wildcard offence while a listener exists — then the `:7777` row leaves history;
- a receipt for 81 or 60–73 on the current rubric — then the progression gains its endpoints.

The rule for every row is the same as for every verdict: reproduce, then argue. A projection that
starts being repeated is still a projection.
