---
title: The claim
description: What the critic argues, the premise it tests, and what it does not show. A verdict is a position on a curve, not an assurance.
order: 1
updated: 2026-12-03
tags: critic, claim, premise, scope
---

# The claim

`le.critic` makes one argument and tests it. The argument is about a protection, not about a
product: **a protection is only worth what it refuses, and it is only visible when it refuses.**

## The premise under test

An unauthorised act produces a **refusal**. The refusal is **recorded**. The record is **observed**,
and the route **closes** (a wobble in the cluster's terms). Each step is a place the argument can
fail, and the site tests each one separately rather than assuming the chain.

- Where a refusal exists and is recorded, the premise can fire. That is the gated tier.
- Where a refusal never happens, there is nothing to record, and the premise cannot fire. That is the open tier.
- Where an attack looks like valid traffic, the premise never sees it. That is the Heartbleed case.

[The vantages](/docs/vantages) show what a watcher sees in each tier. [The dirty cases](/docs/dirty-cases)
are the failures where the premise did not hold.

## A verdict is a position

The model reports `pass`, `drift` or `violation`. A verdict is a position on a curve set by its inputs,
not a guarantee. Two things follow:

- **The inputs are declared.** Each verdict names the authored constant it depends on, and where it flips.
- **Each verdict is scored twice.** The undefended stream and the same stream under a declared control
  both come out of the model, and the [charts](/charts) show the pair. One mode has no control, so it
  stays a violation rather than being explained away.

## A number carries its status

A measurement, a projection, and the history of one are three different claims. Every score row on
this site says which it is, and a projection names the one input it changed. [Current state and
projection](/docs/progression) keeps them in one table, including the one number that is quoted
without a receipt. [The failing postulates](/docs/postulates) applies the same discipline before a
test exists: the curve a claim predicts, marked projected until the model can print a verdict.

## What the critic does not show

- It does not show that a live service is safe. It models a stream, and the only live-surface measurement is one probe.
- It does not price a failure that announces nothing. A silent failure costs zero in a model built on refusals, and that is a limit of the model, not a result.
- It does not credit rotation with a result. The model takes a rotation period, and the published run
  sets it to zero: with a period of five ticks the same seed peaks at 12.1 instead of crossing the
  ceiling, which is capacity shown, not a defence claimed. That period is not the publish rotation in
  this repository, which only governs publishing.

Each of these is listed with its status on the [refusals](/docs/refusals) page, next to what is covered.

## Where the evidence is

The measured inputs are frozen, hashed, and dated: the [corpus](/corpus) of real agent sessions, the
[scan receipt](/scans), and the [charts](/charts) drawn from the model. Their snapshots are shown on each
page, and the build refuses a number that changed without its source changing.
