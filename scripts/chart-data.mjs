#!/usr/bin/env node
/**
 * Critic data.
 *
 * The critic's data is not a CSV on disk — it is the model itself, run with a
 * fixed seed. This script runs `critic-model.mjs` and writes the committed
 * summary Vite bundles and prerenders, so the charts cannot describe a different
 * run than the model produces.
 *
 * Output: src/data/charts.json
 */
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { runAll } from './critic-model.mjs'

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)))
const OUT = join(ROOT, 'src/data/charts.json')

const report = runAll(42)

const summary = {
  seed: report.seed,
  snapshot: '2026-12-03',
  anchor: report.anchor,
  cadence: Number(report.cadence.toFixed(4)),
  rungCeilings: report.rungCeilings,
  stream: report.stream,
  demodulator: report.demodulator,
  controls: report.controls,
  rotation: report.rotation,
  // Every mode is scored twice: the undefended stream, and the same stream with
  // the declared control applied. Both come out of the model.
  verdicts: {
    baseline: {
      fm1: report.fm1.verdicts.baseline,
      fm2: report.fm2.verdicts.baseline,
      fm3: report.fm3.verdicts.baseline,
      fm4: report.fm4.verdicts.baseline,
      vc1: report.vc1.verdicts.baseline,
      vc2: report.vc2.verdicts.baseline,
      vc3: report.vc3.verdicts.baseline,
      vc4: report.vc4.verdicts.baseline,
    },
    defended: {
      fm1: report.fm1.verdicts.defended,
      fm2: report.fm2.verdicts.defended,
      fm3: report.fm3.verdicts.defended,
      fm4: report.fm4.verdicts.defended,
      vc1: report.vc1.verdicts.defended,
      vc2: report.vc2.verdicts.defended,
      vc3: report.vc3.verdicts.defended,
      vc4: report.vc4.verdicts.defended,
    },
  },
  // The three "model vs observed" series the charts page draws, in the shape of
  // le.critic's clear-day residual: a declared curve, the measured curve,
  // and the gap between them.
  drift: {
    ticks: report.fm1.ticks,
    weight: report.fm1.weight,
    decayRate: report.fm1.decayRate,
    ceiling: report.rungCeilings[report.rungCeilings.length - 1],
    noDecay: report.fm1.noDecay.series,
    decay: report.fm1.decay.series,
    noDecayEvictedAt: report.fm1.noDecay.evicted,
    decayEvictedAt: report.fm1.decay.evicted,
  },
  threshold: {
    ceiling: report.vc2.ceiling,
    points: report.vc2.points,
    thresholdJitter: report.vc2.thresholdJitter,
    defended: {
      points: report.vc2.defended.points,
      thresholdJitter: report.vc2.defended.thresholdJitter,
    },
  },
  bleed: {
    doses: report.fm3.primary.length,
    primary: report.fm3.primary,
    resolution: report.fm3.resolution,
    finalResolution: report.fm3.final,
  },
  canary: report.vc4,
  numbers: {
    mixedStreamAccuracy: report.vc1.mixedStreamAccuracy,
    falseErrDisconnectedRate: report.fm2.falseErrDisconnectedRate,
    roundTripFidelity: report.vc3.roundTripFidelity,
    sybilAggregate: report.fm4.aggregate,
    sybilCeiling: report.fm4.perClaimantCeiling,
    sybilDefendedAggregate: report.fm4.defended.aggregate,
  },
}

await mkdir(dirname(OUT), { recursive: true })
await writeFile(OUT, `${JSON.stringify(summary, null, 2)}\n`, 'utf8')
console.log(`chart-data: ${report.stream.valid + report.stream.jitter + report.stream.spoofed + report.stream.replayed} stream events → src/data/charts.json`)
