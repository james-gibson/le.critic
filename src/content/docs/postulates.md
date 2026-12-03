---
title: The failing postulates
description: The prior-art impossibility each claim rests on, the curve it predicts, and the tier the design reaches. Every row is projected until a test can print a verdict.
order: 5
updated: 2026-12-03
tags: postulates, prior-art, failure-modes, projection, quint, scaling
---

# The failing postulates

A system that names the theorems it cannot beat is easier to trust than one that claims they do
not apply. These are the failing postulates: each names a prior-art impossibility, the curve it
predicts, the boundary the design enforces, and what this repository actually does about it.

Two rules sit above the table.

- **A verdict is a position on a curve, not an assurance.** A postulate is that curve before
  anyone has measured it, so every row is **projected** until a test can print `pass`, `drift` or
  `violation`.
- **The shorthand is not the citation.** "42i" is this lab's own term for the design. No row below
  rests on it; the prior art is named in its own column.

## The scope the postulates price

One physical host, with triplets spread across OS privilege boundaries — separate UIDs, or root
with capability restrictions — using mDNS for discovery and JSON-RPC for transport. The kernel and
root are **out of scope** unless a TPM or enclave anchors the witness key. That scope is not a
footnote: it is P1, and it is the first thing a reviewer should push on.

## P1–P10

| id | the impossibility | prior art | the predicted curve | the boundary the design enforces | current state here |
| --- | --- | --- | --- | --- | --- |
| **P1** Single-host TCB collapse | In one privilege domain an environment cannot audit its own integrity; root or same-UID compromise invalidates every local angle | Thompson, *Reflections on Trusting Trust* (1984) | step function: detection falls to zero the moment the domain is breached | root excluded absent a TPM; triplets pinned to distinct UIDs | **not modelled.** The critic's model has no privilege or UID dimension |
| **P2** Single-triangle attribution blindness | A broken closure sum proves that something is wrong, not which vertex lied | Jennison, closure phase (1958); Dwork–Lynch–Stockmeyer (1988) | detection tends to one; attribution stays at chance, 1/3 on one triangle | an isolated triplet is a fail-stop tripwire; overlapping triplets across UIDs localise | **measured as a gap.** The protection board scores attribution `gap`; no attribution model exists |
| **P3** Partial-synchrony grace race | Bounded skew plus a one-tick grace window lets a fast local link hold a packet at the boundary and release it inside | Lamport (1978); Dwork–Lynch–Stockmeyer (1988) | ROC / Neyman–Pearson: tightening the radius drives false burns up; widening raises missed delays | the radius is a measured tail percentile (p99.9), not a guess | **not modelled.** The drift ceiling is a shape, not a ROC curve |
| **P4** Modulo-unwrapping aliasing | Burst actions inside one grace tick that sum to a multiple of the ring leave the wrapped sum undisturbed | InSAR / VLBI phase unwrapping | periodic aliasing spikes at exact harmonic burst counts | non-commensurate steps (golden-angle or prime-root) and a hard cap on actions per tick | **not modelled.** The model's phase is continuous, so it cannot alias |
| **P5** Zero-latency passive observation | A passive tap copies the stream without perturbing timing, so closure sees nothing | Dolev–Yao (1983) | flat zero recoil, whatever the sampling rate | confidentiality is delegated to PQC or OTP on the data link; closure never claims to stop passive reads | **stated as a limit.** [The claim](/docs/overview) concedes that a failure which announces nothing costs zero |
| **P6** Fractional-rebuild exposure seam | A fractional rebuild cadence leaves fresh material provisioned across a tick seam | moving-target defence; quorum reconfiguration | sawtooth: exposure spikes while progress is between zero and one, and drops only on integer closure | two-phase cold rebuild; ammo arms only after integer triangle closure | **not modelled.** The rotation ledger counts publishes, not rebuild tiers |
| **P7** Serialization collapse at scale | Hundreds of coupled angles over loopback multicast and JSON-RPC are CPU-bound inside one tick | queuing theory applied to the transport | hockey stick once serialisation passes roughly a third of the tick; false burns follow | cap active angle evaluations, or batch one UID's angles into a single signed frame per tick | **not modelled.** One surface, not K angles |
| **P8** Correlated host-wide jitter | One CPU, one kernel and one interface mean a stall delays every participant at once | common-mode noise rejection | a correlation floor: averaging stops falling as the count rises | subtract the cluster median drift before scoring a triplet | **not modelled.** The decay term is a shape, not a rejection filter |
| **P9** Phase-unwrapping ambiguity | Dense graphs plus noise make unwrapping intractable, and errors cascade across adjacent triangles | the 2-D InSAR unwrapping bottleneck | a phase-slip cliff above a critical action density per tick | per-UID action rate limits so displacement never approaches ±π between audits | **not modelled.** No graph, no unwrapping |
| **P10** UID-to-angle starvation | K angles over M UIDs give each UID K/M vertices, so one compromised UID owns enough to satisfy closure | quorum arithmetic, `M ≥ 3f + 1` | a step cliff at 1/M: resilience scales with distinct UIDs, not with angles | a hard cap on angles per UID, and `M ≥ 3f + 1` | **not modelled.** The site has no UID or quorum concept |

## The node-count boundary

The design is deployed at **one physical host** and stacks triplets across UIDs to buy the higher
tiers. Which tier a stack actually reaches is a claim this repository does not measure, so the
capability column is projected and the status column says why.

| nodes | what the design should achieve | the bound it rests on | status here |
| --- | --- | --- | --- |
| **1** single machine | nothing: one trust boundary can rewrite the state and the validation angles together | Thompson (1984) | **the current deployment.** The critic measures nothing above this tier |
| **2** point-to-point | fail-stop only — drift and link-down, with no tie-breaker when the peers disagree | Two Generals (Akkoyunlu et al., 1975) | projected |
| **3** single triangle | tamper detection without attribution: a broken sum forces halt and burn, and cannot name the liar | Jennison (1958); Dwork–Lynch–Stockmeyer (1988) | projected; the design claims this tier as a tripwire |
| **4 or more** tetrahedral mesh | localisation: overlapping triangles isolate one faulty vertex while the opposite triangle stays intact | Lamport–Shostak–Pease (1982); multi-triangle unwrapping | projected; no mesh is run here |

Two statements make the boundary checkable rather than rhetorical:

> **P2, formal.** For any three-node cluster, a single edge perturbation produces a non-zero
> closure sum — necessary and sufficient to trigger zeroisation, and insufficient to identify the
> faulty vertex.

> **P10, formal.** For `M = 3f + 1` host-diverse nodes forming overlapping closure triangles, any
> `f` faulty vertices leave intact triangles from which the fault can be attributed.

## The counter-argument this page prices

The comparison is **running MCP servers directly on the host**. That configuration is measured
here: the launchers score **41–44** on the exposure rubric and the raw fleet scores **78**, while
the stacked edge scores **19** with the ingress engaged. The research conversation puts the same
progression at 81 / 60–73 / 19; [current state and projection](/docs/progression) reconciles the
two and marks which figures are receipted.

The claim the postulates support is narrow: the postulates are the failure curves a direct-on-host
deployment does not even name, and a stack that names them can be argued about. It is not a claim
that the stack has been measured against any of them.

## How a postulate becomes measured

A row changes when the critic can run it and print a verdict from a seeded input, with the
threshold declared in the model rather than in the prose. The design's executable surface is
Quint, and the names the invariants would carry are already known:

- `inv_within_tick_budget` — P3 / P7
- `inv_uid_quorum_holds` — P1 / P10
- `inv_no_phase_aliasing` — P4 / P9
- `inv_no_fractional_ammo` — P6
- `inv_liveness_ammo_available` — rebuild starvation

This repository contains no Quint module and no probabilistic model, so none of those invariants
is checked anywhere. Until one is:

- the postulate stays on this page as **projected**;
- any page that cites it cites it as a projection;
- the committed model summary is unchanged by it, so the charts do not move.

Two rows have a partial counterpart already. P2 is visible as the attribution `gap` on the
protection board, and P5 is the stated limit of a model built on refusals. Neither is a curve, and
neither is on the charts.

## What this page is not

It is not a proof that the cluster is safe, and it is not evidence that the postulates apply to
this site's own build. It is the list of refusals the design would have to make before a reviewer
should believe a stronger claim. [The refusal list](/docs/refusals) is the same discipline applied
to the critic's own data; [the limits](/docs/limits) says why the arena's numbers do not transfer.
