---
title: Dirty cases
description: The failures where the premise did not hold, in the lab's own history and in a public library. Each one names the step that was missing.
order: 4
updated: 2026-12-02
tags: dirty-cases, heartbleed, incidents, premise
seeds: reader, maintainer, packager
---

# Dirty cases

A clean argument is not enough. These are cases where the premise failed, and each names the step
that was missing.

## Heartbleed (CVE-2014-0160), public

OpenSSL's heartbeat extension, released in 1.0.1 in March 2012, trusted a length field in the request. A
malformed heartbeat returned adjacent memory. It was disclosed in April 2014.

The traffic was a well-formed request. Nothing was authenticated, and nothing was refused, so nothing was
recorded. The missing step was the refusal. The premise "an unauthorised act produces a refusal" never
fired, because the act looked like valid traffic.

The lesson for this critic is narrow. A model that scores refusals scores zero for an attack that is never
refused. That is a limit of the model, and the [limits](/docs/limits) page says so.

## A green status page while the client cannot attach

[The mirror said healthy](/guides/mirror-health): a protocol mismatch, a green status page, and a client that
could not attach. The status was true about the server and false about the path a client uses. The step that
was missing was a check that follows the client's own route.

## A check satisfied by the thing it should catch

[A verdict is not a delivery](/guides/red-with-no-viewer): six days, a dead edge proxy, and 1,789 consecutive
postures that read `cve_safe`. A stopped proxy serves no HTTP/2, and the check for the outage was satisfied by
the outage. The step that was missing was a check that requires the service to be serving.

## A fixed package is not a fixed process

[A value is not a verdict](/guides/le-roy-jenkins): the package version passed its precondition while the running
process was still the old binary. The banner said the fix was in place, and the alarm read yellow until the
process was restarted. The step that was missing was a check on the running process, not on the installed file.

## A port whose existence the alarm could not see

[The three-minute port](/guides/dmz-port-alarm): a witness sink was reachable on every interface for three
minutes and twenty-nine seconds before a person asked the question a port alarm should have asked. The journal
shows no connection during the window, so this is a detection-latency finding. The step that was missing was
visibility of the bind itself. The operator found the exposure, not the instrument.

## What the cases share

In each case the premise failed at a step that either checked the wrong thing or checked nothing. Sometimes
the attack never produced a refusal. Sometimes the refusal was satisfied by the outage. Sometimes the check
looked at the installed file and not the running process, or at the server and not the client's path, or at
a port that no alarm could see. That is the same gap the [vantages](/docs/vantages) page describes: the
premise can only fire where something is refused, recorded, and looked at.
