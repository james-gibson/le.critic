---
title: OWASP ASI, scoped to this build
description: The OWASP Agentic Security Initiative risks, each marked for what it was checked against — this build pipeline, or a running service. The service column is open for every row.
order: 9
updated: 2026-12-02
tags: owasp, asi, scope, pipeline, status
---

# OWASP ASI, scoped to this build

This page maps the OWASP ASI Top 10 onto the controls that exist here. It is scoped, and the scope is
the point. Every row has two columns. The **pipeline** column says what the build chain does against that
risk. The **service** column is about a running system, and it is **not measured** for any row, because
this repository does not run a service that an agent can reach.

A pipeline result does not transfer to a service. A build that refuses a bad snapshot says nothing about
whether a live tool surface can be driven by an attacker.

| risk | pipeline (this build) | service (a running system) |
| --- | --- | --- |
| ASI-01 Prompt injection | **pass, for the pipeline**: it takes no runtime input. The corpus and scans are SHA-256 checked before the build reads them. | not measured |
| ASI-02 Insecure tool use | **pass, for the pipeline**: the rotation refuses unknown verbs by name, and the only process call is `git rev-parse --short HEAD` with fixed arguments in two scripts. There is no `eval` and no shell string. | not measured |
| ASI-03 Excessive agency | **pass, for the pipeline**: the steps are a fixed chain of build, gates and publish. Nothing in the chain acts on its own output. | not measured |
| ASI-04 Unauthorized escalation | **partial**: publish needs a rotation with the commit as its subject, and the gates are named in the ledger. The ledger records the gate names, not their exit codes. A claim is not a completed requirement until the gates run. | not measured |
| ASI-05 Trust boundary | **partial**: upstream rules arrive as a vendored commit, never a network read in the build. Identity is the ledger and the hashes, not a signature. | not measured |
| ASI-06 Logging and audit | **pass, for the pipeline**: the rotation ledger is append-only, ids are allocated when the line is written, and a gap refuses the cycle. | not measured |
| ASI-07 Insecure identity | **partial**: identities are derived from commits and hashes, not from keys. | not measured |
| ASI-08 Policy bypass | **partial**: each gate is a deterministic check and no model sits in the publish path. The gates have no seeded-fault tests yet, so a gate that stopped refusing would not be noticed. | not measured |
| ASI-09 Supply chain | **pass, for the pipeline**: frozen data carries per-file hashes and a manifest, the lockfile is pinned, and the rules are vendored at a pinned commit. | not measured |
| ASI-10 Behavioral anomaly | **not measured**: the rotation ledger counts this site's own publish departures. It observes no service and no agent. | not measured |

## Summary

For the pipeline: five rows pass (ASI-01, -02, -03, -06, -09), four are partial (ASI-04, -05, -07, -08), and
ASI-10 is not measured. For services: no row is measured. The two partials a reviewer should read first are
ASI-04 and ASI-08, because both bear on whether a gate that refuses is actually run.

## What would change a row

- **ASI-04:** record each gate's exit code from its own run, and refuse a rotation whose subject is not the commit being built.
- **ASI-08:** add seeded-fault tests that plant one fault per gate and assert the named refusal.
- **ASI-10:** a behaviour measurement from a running system, against a known-answer sequence. The model harness is not one.

Each open row is a status line, not a reproduction. The reproduction for any service-level gap waits for its fix.
