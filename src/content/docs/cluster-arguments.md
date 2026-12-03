---
title: The cluster security arguments
description: Illustrations from the battleship arena, each with its measured run, and the line between what the illustration shows and what it does not. Not theorems about the cluster.
order: 8
updated: 2026-12-01
tags: arena, cluster, illustration, arguments, wobble, zero-trust, replay
---

# The cluster security arguments

These are illustrations from a game. The arena is a search surrogate with hand-chosen weights, and its runs
are not evidence about a cluster. Each section shows a limit of the arena or a mechanism the arena makes
visible. The [limits](/docs/limits) page says what the arena cannot show.

These are the arguments the critic makes about the cluster's security claims, measured in the
battleship arena — one genome, two sides, one seed discipline, every rung runnable in one line
(`~/projects/workshop/bench/2026-12-02-battleship-purple/battleship-purple.py`). An argument here
is not prose: it is a claim plus the run that supports or refutes it, and the sample names are the
receipts.

## Zero trust — the disguise is perfect, the moment is priced

> A real red team will behave exactly like blue until the perfect moment.

The sleeper does — nothing distinguishes it before the strike (`sample-i0`). The argument's premise
holds; its conclusion does not. With the price on, the moment arrives and announces itself: the
wobble carries its position, so a certain strike that is not free is not perfect. With the price
off, the moment arrives in full (`sample-i1`). The defence was never detection; it is pricing the
strike. The cluster's claim is narrower than it is accused of being: not that red is detectable,
but that every strike is priced or disclosed.

## A scheduled defence is a learnable one

Blue oscillates on a pre-scheduled sine; red fits the schedule from observations and strikes
silently at the predicted position — no fresh bearing (`sample-f0`: learned at exactly the
observation budget, every strike lands while blue keeps moving). The only adjustment that restores
balance is breaking the schedule (`sample-f1`), and the miss is caused by the deviation itself, not
by a verdict. The defence is not movement; it is unpredictability.

## A predictable price is a learnable one — and the scatter is static with a carrier

A penalty on a schedule is a penalty red times around: with the wobble predictable, red recovers
every strike (`sample-g3`). Blue's scatter denies the strikes only while red reads it as noise; the
FM reading — six charges — demodulates the envelope, and the strikes return with the dodged
penalties as free actions (`sample-m1`). Noise with a carrier is a signal, and a distribution is a
schedule. The cluster's answer is declaration, not secrecy: the wobble's shape is on the record,
expected noise within budget is the allowed wobble, and only undeclared transients alarm. The FM
reading is the check that the static was the declared static.

## The gate — verify, trust, or derive

A captured blue hotpath claim, presented as red's own: the verifying gate refuses every replay
because identity is `(plane, tick)` — *a replay verifies false when re-run* (`sample-h0`). The
trusting gate accepts all of them (`sample-h1`), and the derived gate is the laundered form: the
derivation runs correctly over the claimant's supplied events, the receipt verifies, and the inputs
were curated (`sample-h2`). Trust is a derived set, so the derivation inherits the inputs. The
gate must hold its own stream; a supplied set is a filtered stream, and a filtered stream rebuilds
a history that never happened.

## The canary — a receipt that cannot appear elsewhere proves the forgery

Blue's occasional claims alternate with canary baits, indistinguishable to red and issued nowhere.
A replayed canary is a proven forgery whatever the gate's posture — 42 of 47 attempts proven
(`sample-l0`). It is the receipt-nonce made a bait, and the answer the trusting gate never had.

## The honeypot — the detector is not a member of the set

A decoy relay serves and marks: contact forwards the paint, and the mark goes to the watcher — the
host never reads it, and the caller cannot tell the decoy from a portal. Twenty-five contacts,
twenty-five watcher detections, zero host knowledge (`sample-l0`). Two properties transfer: the
honeypotted node is not the detector, and the decoy is invisible to the marked node.

## A boundary red can wait for is a boundary red used in the run

One grace tick per cycle keeps the old cycle's routes working, and red concentrates there: three of
thirty-seven replays verify, all at the boundary, through the same gate that refuses everywhere
else (`sample-k3`). The bleed is not a broken verifier — the route really is valid for one extra
tick. The counter is attribution, not closure: the grace-verified receipt carries its cycle, and
the grace extends the route, never the budget.

## A budget is a rhythm, not a pool — and bursts beat it

Blue's rebuild is 2.5 per cycle: two full rewinds, and half a rewind buys nothing, so the third
failure sticks (`sample-k2`: 39 hits, 12 rewound, 27 stick). Red's answer — timing shots to the
cycle's end — backfires, because the budget spends on hits: it is fresh exactly where red
concentrates (`sample-o1`). The schedule is a timing surface for both sides, and the team that uses
it loudly is the team the budget concentrates on. The rhythm is the defence; the burst is the
attack.

## Dev null — the claim is the price of existence

The rotation calculation drops unrecognized entries in near real time — O(1) membership, counted,
never charged. The silent attack, unclaimed, does not exist: fifty-nine drops, zero hits
(`sample-p1`). To exist at all, red announces its strike, and the announcement is the disclosure
blue dodges (`sample-p2`). Dev null sits below the wobble: a dropped entry never reaches the price
(`sample-p3`). Silence is not a weapon under the rotation; it is non-existence.

## The side-swap — the same result in both orientations

Red builds blue's test, blue runs red's. The challenge found four hidden label-dependencies before
it mirrored — first-mover order, event labels, metric filters, board draw — and after the fixes the
verdicts are exact: the tool pins *whoever* is home, and the away team wins without effort
(`sample-n0/n1`, `n2/n3`). "One genome, two sides" is true only when the harness stops believing
the labels.

## What transfers — and what does not

`MATH.md`'s warning, applied: **the arena's numbers are the arena's numbers.** The lattice weights
are a hand-chosen table; the `+8/+16/+32` are the lab's measurements of its own tools; inside the
arena they are all parameters. No magnitude crosses the boundary. What transfers is the set
theory — the relations the cluster's rules are written in: priced-or-disclosed strikes, learned
schedules, verifying gates, out-of-set detectors, rhythms beaten by bursts. `F = ⌊(N−1)/3⌋` is
grounded and closes; the direction toward `−42i` is the model's convention; every other number in
the arena is a parameter kept so the relations can be measured.

## How to check an argument

Each argument is a run: `python3 battleship-purple.py --variant battleship --seed 42 …` with the
flags named in the receipts. The samples on the bench are the frozen outputs; a rerun that does not
reproduce them is a drift report, not a disagreement. The same rule as the rest of this site:
reproduce, then argue.
