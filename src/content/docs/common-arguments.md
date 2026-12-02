---
title: The common arguments
description: The three criticisms the system hears most — too complicated, you reinvented the internet, why not use a paid service — and the answer to each, with the dependency record that settles the second one.
order: 11
updated: 2026-12-02
tags: arguments, critics, seeds, rfc, dependencies, offer
seeds: maintainer
---

# The common arguments

Every system this shape attracts the same three criticisms. The critic records them with the answer,
because an unanswered criticism is a position, and the seed's only product is arguments you can check.

## 1. "It's too complicated"

It was. The answer is **le.gume seeds**: the argument is composable. One seed carries one argument —
the FM carrier model, the rotation ledger, the corpus, the cluster security arguments — each
self-contained, with a stated audience, a stated assumption, and an entrance. The system is not a
monolith you must swallow; it is a shelf you can lift from one seed at a time, in any order.

## 2. "You reinvented the internet"

No — the dependency record settles this one, and the lab keeps it the way it vendors rules: as a
citation, with the obsoletions honoured. The stack the system stands on is the same stack everyone
else builds on:

| what the system uses | the RFC | its status, tracked |
| --- | --- | --- |
| OAuth 2.0 core | RFC 6749 | updated by 8252, 8996, 9700 (BCP 240); OAuth 2.1 is the planned fold-in |
| proof-of-possession | RFC 9449 (DPoP), RFC 7636 (PKCE) | current |
| mutual-TLS, resource indicators | RFC 8705, RFC 8707 | current |
| TLS floor | BCP 195 — RFC 8996, RFC 9325 | current; RFC 5246 obsoleted by RFC 8446 |
| discovery | RFC 8414, RFC 8615 (well-known), RFC 2782 (SRV) | current; RFC 5785 obsoleted by 8615 |
| **naming things with hashes** | RFC 6920 | current — the isotope address is the internet's own idea, not the lab's |
| JSON, HTTP semantics | STD 90 (RFC 8259), STD 97 (RFC 9110) | RFC 4627/7159 and RFC 2616 obsoleted, and the replacements are what the lab cites |

The updates table is the discipline: RFC 2616 → RFC 9110, RFC 5246 → RFC 8446, RFC 6125 → RFC 9525,
RFC 7525 → RFC 9325, RFC 5785 → RFC 8615, RFC 4627 → RFC 8259. Nothing was invented; everything is
cited, and the citations track the obsoletions the same way `sync-upstream.mjs` tracks the vendored
rules — as commits, never as a network read.

## 3. "Why not use a paid service?"

**Use whatever you want.** The system is not arguing against paid services; it is making an offer.
If a paid service offers reproducible feedback, checkable trust math, and arguments that survive
contact with the arena, take it — the offer is what matters, not the vendor. The system's only claim
is that the offer it makes is better, and "better" here is not a slogan: it is **quantified, scoped,
and the ledger is where**. Six rotations verified of six opened, zero departures, since 2026-11-22;
five of those rotations landed on 2026-12-01 alone; and the guard refused a publish exactly once in
that span — the twelve-factor page's own broken link, stopped before its rotation opened. The scope
is the honest part, including the correction: **the check is not universal.** A crawl on 2026-12-01
found two dead links the guard misses — the nojs/bare "why" links, since fixed — and one
self-inflicted finding: an over-eager ai-catalog fix that pointed the rel link at the root instead
of `.well-known`, where postbuild writes the file, and was reverted the same day (r000009). A wider
scan then walked fifteen seeds' built output locally and found zero dead links. A build that refuses
a broken link, a rotation that refuses a gap, and a critic that reports its own failures as drift
rather than opinion — each claim scoped to the seed that runs it, and to the guard's actual reach. A
better offer is the one you can check; the check is the difference.

## 4. "The seeds are too verbose"

Foreseen, and the answer has two halves. **le.gume has to be verbose** — it is a school: each lesson
carries the idea, a picture, what it buys, what it costs, and *skip it when*, because a rule taught
without its costs and its skip-conditions teaches cargo-culting. Verbosity there is the role, not the
defect. **The other seeds are the proof the system does not require it.** This seed's pages are one
argument each, terse, and the gates check them instead of the prose selling them. A verbose school
and terse tools is not a contradiction; it is two audiences — the person who must learn, and the
person who must check.

## The critic's stance — the checklists cut both ways

le.critic will be quick to apply the OWASP and twelve-factor arguments **in either direction**: the
same ten rows that defend this seed can be turned on the cluster's claims and will find their gaps —
the ASI page's two partials are the seed's own, stated first, because a critic that spares itself has
no standing to spare anyone else. Speed comes from the arguments being composable and checked: the
checklists are already run, the evidence is already cited, so tearing apart and defending are the
same page read twice. That symmetry is the critic's only product — reproducible feedback, not
advocacy.

## The house rule, restated

An argument you cannot reproduce is a position. The seeds exist so each argument can be lifted,
built, and challenged on its own — which is what "composable" buys: the system stops being too
complicated the moment you only have to argue with one seed at a time.
