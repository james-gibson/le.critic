---
title: The grant gate — a set-level check that prices the combination, additively
description: Snap's next step — "two non-sensitive MCPs plus a sensitive one may be too risky" — built into the 42i frame: each grant charges its pricing weight as exposure, the boundary gates the sum, and the page names the interaction term the gate does not have.
order: 4
updated: 2026-11-29
slots: pricing-per-grant, claimed-tier
presumes: python3, lattice.json, the isotope canon
tags: isotope, grants, exposure, 42i, boundary, snap, mcp
seeds: maintainer, packager
---

# The grant gate — a set-level check that prices the combination, additively

Snap's [MCP gateway post](https://eng.snap.com/mcp-gateway) ends with a next
step: *"If an agent can access two non-sensitive MCPs and wants access to a
sensitive one, that combination of permissions may be too risky. Central
enforcement could look at the combination, not just each tool."* The claim
examined here is that the 42i isotope frame in skillz already computes that
check.

The verdict is the usual three-way: **structure, holds — arithmetic, fails —
and the built middle is additive.**

## What holds, what fails

- **The gate's unit is the set.** `bin/ocd` folds the whole claim set into one
  burden against one rung ceiling. There is no per-isotope check to bypass, and
  demotion takes the whole skill to tier 0. "Check the combination, not each
  tool" is literally the gate's shape.
- **The sum had no part for the combination.** The old arithmetic priced
  failures only — `distance = Σ weights × failed` — and a grant was free until
  a failure was counted. A sum of parts cannot say "these two together are
  riskier than both".
- **The built middle prices grants as exposure.** Each enrolled isotope charges
  its `pricing` weight once: `burden = distance + exposure`, and the boundary
  gates the burden.

## The mechanism

One manifest entry keeps the atom's identity apart from its price:

```json
{ "isotope": "iso-search-tree-v1:…", "family": "search-tree", "pricing": "scope-compliance" }
```

`family` is the name; `pricing` is the join to the weight table in
`docs/ocd/lattice.json`. At seal, `granted_families` is derived from the
manifest — never entered — and each grant charges its pricing weight once.

The worked trio from the Snap post, at tier 2 (ceiling 60): read grants priced
at `input-correlation` (12), the sensitive one at `secret-flow-violation` (24).

| grant set | burden | boundary |
| --- | ---: | --- |
| one read | 12 | ok |
| two reads | 24 | warning |
| two reads + the sensitive write | 48 | critical |

The same trio at tier 1 (ceiling 20) is **demoted to tier 0**, with zero
failures. The combination crosses a line none of its members crosses, before
anything fails — the additive reading of Snap's check, enforced by
`BoundaryStatus(distance + exposure, ceiling)`.

## What the gate refuses to pretend

`distance + exposure` is a sum, and a sum of parts has no part for the
combination. Two non-sensitive grants do not amplify the price of a sensitive
one; the trio prices at exactly the sum of the three. The interaction reading
of Snap's sentence — riskier *beyond the parts* — is not modeled, and the gate
says so instead of rounding it up: a protection that cannot name what it does
not measure is a threshold claim with the tail cut off. The frame keeps the
missing term on the books as its open question 7, so the gap is counted rather
than papered over.

## Lift

- the `pricing` field — identity and price are separate, so "sensitive" is a
  per-atom weight, not a token name;
- `granted_families` — derived, never entered; the audit flags any record whose
  grants disagree with the manifest;
- the record split — `failed_families` and `granted_families` stay apart, so a
  failure and a grant can be read separately;
- the boundary over the burden — the one-line change of unit from per-tool to
  per-set.

Lives in `skillz/bin/ocd`, `skillz/docs/ocd/lattice.json` and
`skillz/docs/ocd-skills.md`. See also [What an isotope is](/isotopes/what-is-an-isotope).
