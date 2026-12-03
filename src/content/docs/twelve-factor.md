---
title: Twelve-factor stance — would a 12-factor reviewer spot it?
description: The twelve factors, each marked complies / adapts / declines, with the artifact that makes the call — because the factors are a menu, not a checklist, and the declines are the expensive parts to get wrong.
order: 10
updated: 2026-12-02
tags: twelve-factor, ops, build, deploy, compliance
---

# Twelve-factor stance — would a 12-factor reviewer spot it?

**Scope.** Each mark describes this build pipeline, not a running service. A factor marked COMPLIES means the build does what the factor asks. It does not mean that a service built from it would be safe, and nothing on this page measures a service.

The twelve factors are rules of thumb for a long-running app operated by someone other than its
author. This site is a static site built by a pipeline and served from git history — so some factors
are complied with, some are adapted, and some are **declined on purpose**, because applying them
would buy infrastructure the site does not need. A reviewer who adheres to 12-factor would spot the
compliance in the build chain; this page names it, factor by factor, so the declines are visible
instead of looking like gaps. The teaching is at le.gume's
[le.gume's factors](https://james-gibson.github.io/le.gume/factors) section; this is the site's own stance.

| # | factor | stance | the artifact that makes the call |
| --- | --- | --- | --- |
| I | Codebase | COMPLIES | one repo, deploys from `main` to GitHub Pages — one codebase, one deploy |
| II | Dependencies | COMPLIES | `package-lock.json` pinned, `npm ci` in the README — explicit and isolated |
| III | Config | ADAPTS | there is no runtime config to put in the environment: the site's "environment" is the frozen `data/` snapshots and the rotation ledger, both in git. No env vars exist, so none can leak between deploys |
| IV | Backing services | DECLINES | no database, no cache, no queue — a static site with no backing services to attach |
| V | Build, release, run | COMPLIES | `npm run build` produces `dist`; the release is the commit; the run is the static host serving files — the three stages never overlap |
| VI | Processes | COMPLIES | the pipeline is stateless per run; the only state, the rotation ledger, is an append-only file that travels with the repo |
| VII | Port binding | DECLINES | the production artefact binds no port — a static export has no runtime to self-contain |
| VIII | Concurrency | ADAPTS | scaling out is the CDN's job; the build itself is one shot and never runs concurrently with itself |
| IX | Disposability | COMPLIES | the build is a single fast process with no graceful-shutdown obligation; a dead cycle is `rotation abandon`, not an orphan |
| X | Dev/prod parity | COMPLIES | the same build path produces the artefact everywhere; CI deploys the same `dist` the laptop produces |
| XI | Logs | COMPLIES | every gate prints its report to stdout as an event stream; the durable log is the rotation ledger |
| XII | Admin processes | COMPLIES | the rotation verbs (`open`, `verify`, `depart`, `abandon`) and `npm run corpus/scans` are one-off processes run against the same codebase, never against production |

## The two declines are the stance

A 12-factor reviewer who sees a site with no backing services and no port binding might read two
missing factors. They are not missing — they are the honest answer for a static seed: factors IV and
VII describe infrastructure the site **does not have**, and the discipline is in saying so rather
than pretending. The same page in the [ASI compliance](/docs/asi-compliance) makes the matching
point about identity: the right trade changes the moment the seed stops being one seed.

## What a reviewer should check, in one command

```sh
npm ci && npm run build && npm run guard
```

If those pass and the rotation ledger has no gap, the site is where this page says it is. Anything
else is a drift report, not an opinion.
