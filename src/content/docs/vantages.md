---
title: What each vantage sees
description: The same call, watched from behind no protection, a gate, a front door, a VPN, or an OAuth bearer. Visibility only: nothing here says how to produce traffic.
order: 3
updated: 2026-12-02
tags: vantage, visibility, gate, tiers
seeds: reader, maintainer, packager
---

# What each vantage sees

The cluster's premise depends on what a watcher can observe. This page compares five vantages. It describes
visibility, and it does not describe how to produce any traffic.

| tier | what a watcher on the path sees | what a refusal would record | status |
| --- | --- | --- | --- |
| **open**: no gate | every route the surface offers, answered normally. A successful call looks like a legitimate one. | nothing. No refusal means no record, so no alarm and no route closure. | measured: the gate-off behaviour is documented in the cluster's own security notes |
| **gate, LAN**: gate on, keyring | an empty tool list. The refusal is itself the alarm. | one record per refused attempt, so the premise can fire | measured in the cluster's notes; a Host/Origin gap lets a browser page reach the same refusals |
| **front door**: the ingress | the front's session and token checks; the destination sees only what the front forwards | depends on the front recording the refusal, and on attribution naming a caller | partial: attribution is an open gap |
| **VPN** | the tunnel endpoint sees the traffic; peers on the network see the tunnel, not the surface | visible to the endpoint only, unless it forwards the record | not built here; a standards comparison |
| **OAuth bearer** | the authorisation server sees token requests; the resource server sees the token and the call | a stolen bearer looks like its owner, so the premise holds only with proof-of-possession binding | not built here; the bearer establishes authority, not identity (RFC 6750) |

## Reading the table

The premise holds in the gated tiers. In the open tier it cannot fire, because nothing is refused. That is
not a defect of the gate. It is why the gate has to exist before the route-closing behaviour can mean anything.

The VPN and OAuth rows are comparisons from the standards. This repository has built neither, and the page
marks them as unmeasured rather than as protections.

## The dirty case in the same frame

[Heartbleed](/docs/dirty-cases) is the open-tier failure in a library. The request was well-formed, nothing
was refused, and normal logging saw nothing. Under the premise above, the route would never have closed.
