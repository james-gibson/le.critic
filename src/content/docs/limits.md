---
title: Limits prod will not enforce
description: Where the battleship arena is a fair illustration of a limit, and where it is not evidence. A limit the arena sets is a limit production does not have to share.
order: 5
updated: 2026-12-02
tags: limits, battleship, illustration, scope
seeds: reader, maintainer, packager
---

# Limits prod will not enforce

The battleship arena is a game the critic uses to illustrate limits. It is **an illustration, not evidence**.
Read it for the limit it shows, not for any result it reports.

## The limit it shows

In the arena, the two ships point right at each other and cannot miss. That is a limit of the game: nothing
in the arena stops a shot from landing, because the arena fixes the geometry. Production does not fix
geometry for an attacker, and it does not guarantee that a shot can't miss. A measured result that depends on
the arena's geometry is a result about the arena.

Other limits in the same spirit:

- The arena's rules make every move a fact about someone's position. Production has moves nobody records.
- The arena's scoring counts shots and ticks. Production has costs the counts leave out.
- The arena's referee refuses duplicates and stale roles, and it cannot refuse a silence. Production silences are common.

## Why it is not evidence

The arena was chosen as a search surrogate: a game with clean weights and a defined space, so an optimiser
could tell one candidate from another. That choice has three consequences for this critic:

- **Its weights are hand-chosen.** They have not been mapped to the lattice, so a score is not a measurement.
- **It has no held-out run yet.** A result that depends on the configuration it was selected on is overfitted.
- **It scores what the optimiser was tuned to score.** Citing the same score as independent evidence makes the
  optimiser's objective the verifier.

Any use of the arena on this site is labelled as an illustration, and no verdict in the [charts](/charts) or
[scans](/scans) depends on it.

## What would make it usable

The arena's scenarios could serve as known-answer inputs for the critic's model, if the arena is run on a held-out
configuration and the critic's verdicts are compared with the expected answers. Until then, it stays a way to
show a limit. The [claim](/docs/overview) page states the premise it would test.
