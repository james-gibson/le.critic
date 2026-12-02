---
title: ASI compliance — would an OWASP reviewer spot it?
description: The seed's controls mapped to the OWASP ASI Top 10, each row naming the actual artifact that implements it — so a reviewer can spot what was previously only inferable.
order: 9
updated: 2026-12-02
tags: owasp, asi, compliance, security, gates
seeds: maintainer
---

# ASI compliance — would an OWASP reviewer spot it?

The seed throws a lot of evidence at once — SHA-frozen snapshots, a rotation ledger, deterministic
gates, rung-based drift. A reviewer familiar with the OWASP Agentic Security Initiative would
**recognize** most of the controls, but nothing here names them, so compliance is inferable rather
than spottable. This page makes it spottable: each control, the artifact that implements it, and the
gap that remains.

| risk | status | the artifact that implements it |
| --- | --- | --- |
| ASI-01 Prompt injection | PASS | the seed takes no runtime input; every ingested corpus and scan is SHA-256 verified **before** the build consumes it — `ocd-data.mjs` and `scan-data.mjs` refuse a file that does not match its manifest |
| ASI-02 Insecure tool use | PASS | the tools are the fixed `package.json` scripts; the rotation refuses unknown verbs by name; no `eval`/`exec`/`shell` anywhere in the pipeline |
| ASI-03 Excessive agency | PASS | capability is bounded by construction: build → gates → publish guard; there is no open-ended action the pipeline can take |
| ASI-04 Unauthorized escalation | PASS | publish requires the rotation to verify against gates `build,smoke,guard` with the commit as subject; the seed cannot promote its own rung — departures accumulate, and `DEGRADED` refuses the cycle. *A claim authorizes nothing; a completed requirement authorizes* |
| ASI-05 Trust boundary | PARTIAL | upstream rules arrive as a vendored commit, never a network read (`sync-upstream.mjs`); snapshots are SHA-pinned. The gap: identity is the ledger and the hashes, not a cross-agent signature — fine for one seed, unproven for many |
| ASI-06 Logging & audit | PASS | the rotation ledger is append-only, ids are allocated at write time, and a gap refuses the cycle; freshness stamps every snapshot; the guard reports the file set it checked |
| ASI-07 Insecure identity | PARTIAL | identity is derived, never typed: commit subjects, SHA receipts, contiguous rotation ids. Not DIDs — but the same principle the cluster's rules are written in |
| ASI-08 Policy bypass | PASS | every gate is a deterministic predicate — rotation gate, doomlint, a11y, contrast, freshness, overflow; no LLM sits in the publish path, and a failing check refuses rather than warns |
| ASI-09 Supply chain integrity | PASS | `data/ocd` and `data/scans` are frozen with per-file SHA-256 and a manifest that refuses mismatch; upstream is vendored at a pinned commit; `package-lock.json` is pinned; the build stops on any drift |
| ASI-10 Behavioral anomaly | PASS | the rung ladder is the drift detector: departures accumulate by 8, distance resets only on a rotation, `DEGRADED` stops the cycle, and `abandon` closes a cycle that will not verify — the gates are the circuit breakers |

## Summary: 8 pass, 2 partial, 0 fail

The two partials are the same gap in two costumes: the seed's trust boundary and identity are
**content-addressed rather than signed** — hashes and ledgers, not keys. That is the right trade for
one seed publishing a static site; it is the wrong trade the moment two seeds delegate to each other.

## The arena connection

The cluster security arguments are the set-theoretic forms of these controls, so the two pages read
as one:

- ASI-04 *no self-promotion* is the arena's *self-promotion is safe because output is not trusted*.
- ASI-05 *trust boundary* is the gate's `verify` against `derive` — a supplied set is a filtered
  stream, and a filtered stream rebuilds a history that never happened.
- ASI-10 *behavioural anomaly* is `le.critic`'s own FM reading — wobble detected as static.

The seed's compliance is the cluster's compliance, one level down: deterministic gates, derived
identity, and a rung that moves on departures.
