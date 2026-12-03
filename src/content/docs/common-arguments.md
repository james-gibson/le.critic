---
title: The common arguments
description: Three criticisms this critic hears, the answer to each, and what the answer can and cannot show. Each answer names the check it rests on, or says it has none.
order: 11
updated: 2026-12-02
tags: arguments, criticisms, scope, checks
---

# The common arguments

Three criticisms come up for a system like this. The answer to each is given here with its scope, because an
answer without its check is a position.

## 1. "It's too complicated"

Partly true. The model is one file of about 260 lines (`scripts/critic-model.mjs`). The pages around it are
longer than the model, and the gates are more than the model needs. The complexity is the cost of the refusal
list and the evidence: each page exists so that a claim can be checked, and a claim that has no check says so.
The [claim](/docs/overview) page is the entry point. Read it first and stop when it is enough.

## 2. "You reinvented the internet"

The standards cited in the cluster design (OAuth, proof-of-possession, mutual TLS, DNS discovery, hash-named
content) are references for that design. This site implements none of them. It serves static files, runs no
authorisation server, and holds no credentials. Where the cluster design relies on a standard, the
[vantages](/docs/vantages) page says whether the vantage is built here, and the answer is mostly no.

## 3. "Why not use a paid service?"

Use one if it does what you need. This critic does not claim to be better than a vendor. It claims only that
its own verdicts are checkable: each one names its inputs, its snapshot, and the test that could fail. The
ledger is public. At the time of writing it records 14 publish rotations, the head is `r000014`, the distance
is 0/80, and it lists no departures. That is a record of this site's publishing, not evidence that any service
is safe. The [counter story](/docs/counter-story) page compares what a price on verified answers can and cannot
see.

## What these answers do not cover

- The criticisms above are about the critic's own claims. They do not test a running system.
- A check that exists is not the same as a check that can fail. The [refusals](/docs/refusals) page marks which
  checks are untested.
- An absence of a criticism here is not an answer to it.

## The house rule

An argument you cannot reproduce is a position. Each answer above names the file, the command or the page where
its claim can be checked. Where none exists, the answer says so.
