---
title: The unplanned session, audited
description: One session, recorded before it had a plan. What it cost, what the log found, the rule it produced, and what the report cannot prove.
order: 17
updated: 2026-12-08
tags: process, audit, cost, plan-review, receipt
---

# The unplanned session, audited

This is a report about the **process**, not the result. The session had no plan when it started. It
was recorded, then read back with a plan-review pass. The review is a finding about where effort
went, not a claim that the result was wrong.

## The log

The session record reports:

| Measure | Recorded value |
| --- | ---: |
| Session charge | **$0.770724** |
| Wall span | **3h18m** |
| Turns | **24** |
| Input tokens | 1,070,706 |
| Output tokens | 133,889 |
| Reasoning tokens | 302,621 |
| Cache reads | 116,080,384 |
| Cache writes | 0 |
| Reasoning ÷ output | **2.26×** |
| Cache reads ÷ input | **108×** |

The charge is a **recorded session charge**, not an invoice. The wall span is wall time, not active
human time. The token fields are the recorded token fields, not a reconstruction.

## The finding

The expensive thing was not the subject of the session. It was the absence of scope.

- **108× cache reads against input** means the same context was re-ingested on every pass. The
  session did not converge; it re-read.
- **2.26 reasoning tokens per output token** is what a dig looks like when the shape of the problem
  is still being discovered. That is not automatically waste, but the ratio is a diagnosis: it names
  where the effort went.
- The review identified the redundant steps and the missing scope. It did **not** invent a dollar
  value for the savings; an unpriced finding is a finding, not a result.

## The rule

> A probe should cost less than the re-searching it removes.

The rule is now the test for whether a tool or a pass is worth building. A probe that costs more
than the search it replaces is a second search with better branding.

## The price

The measured price is **$0.770724** for the recorded session. That is the receipt.

**The net savings are unknown.** The original session and the review were both already paid for.
There is no measured counterfactual, no invoice, and no claim that a different plan would have
produced a different result. This report records the cost and the finding; it does not sell the
savings.

## What this report does not show

- It is not a proof that planning would have saved money.
- It is not a ranking of the session's output.
- It is not a claim about the formal proof attempt that the session was about.
- It does not include the raw transcript, a session identifier, or a local path. Those are the
  receipt's source, not a public payload.

The useful claim is narrower and checkable: **a session that had no plan can be read back, its
redundancy named, and a rule extracted from the cost.** The rest is what a reviewer should ask for.
