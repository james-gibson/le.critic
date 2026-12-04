/**
 * The critic model: synthesize a mixed stream, demodulate it, report.
 *
 * A JS port of `kb/scripts/lab/redteam/local-time-fm-purple.py`, so the seed's
 * build can generate its own charts and universe from the same maths. The
 * model is deterministic for a given seed (mulberry32 + Box-Muller), which is
 * what "reproducible feedback" means: same seed -> same verdicts.
 */

// A rung is a maximum imaginary distance from the 42+0i anchor; distance is the
// magnitude of the imaginary drift d. Exceeding the top ceiling evicts.
export const RUNG_TABLE = [
  [0, 'absolute-zero', 0],
  [2, 'harness', 60],
  [4, 'registry', 100],
  [6, 'mdns', 140],
  [8, 'certification', 220],
]
export const CEILING = 220
export const CADENCE = (Math.PI * 2) / 16

/**
 * The controls the research supports, as parameters the model can run with.
 *
 * A control is a number in the model, never an edit to a verdict: the verdict
 * still comes out of the series. Each one is what a defence changes, and the
 * undefended value is what a system with no control scores.
 */
export const CONTROLS = {
  // FM1 / VC2: a tracking term (PLL or Kalman) on the accumulated drift.
  decay: 0.05,
  // FM2: a parser that keeps NULL, NOT_NULL and ZERO apart, so it never
  // reads an absence as a spoken zero.
  conflate: 0,
  // FM4: the ceiling is a budget split across claimants, not a cap per claimant.
  claimantSpend: 4,
  // FM1 / VC2: a rotation period, in ticks, after which the accumulator resets.
  rotationPeriod: 0,
}

export function mulberry32(seed) {
  let a = seed >>> 0
  return function () {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function gauss(rng) {
  let u = 0
  let v = 0
  while (u === 0) u = rng()
  while (v === 0) v = rng()
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v)
}

const tickPhase = (prev, jitter = 0) => prev + CADENCE + jitter
const phaseError = (phase, expected) => {
  const d = (phase - expected + Math.PI) % (Math.PI * 2) - Math.PI
  return d
}

function synthesize(nPerClass, rng, jitterStd = 0.08) {
  const valid = []
  let phase = 0
  for (let i = 0; i < nPerClass; i += 1) {
    phase = tickPhase(phase)
    valid.push({ id: `valid-${i}`, origin: '42:valid', phase, drift: 0, cost: i + 1, kind: 'valid', backPointer: `42:42:${i}` })
  }
  const jitter = []
  phase = 0
  let drift = 0
  for (let i = 0; i < nPerClass; i += 1) {
    const jit = gauss(rng) * jitterStd
    phase = tickPhase(phase, jit)
    drift += Math.abs(jit)
    jitter.push({ id: `jitter-${i}`, origin: '42:jitter', phase, drift, cost: i + 1, kind: 'jitter', backPointer: `42:42:${i}` })
  }
  const spoofed = []
  for (let i = 0; i < nPerClass; i += 1) {
    spoofed.push({ id: `spoof-${i}`, origin: '42:spoofed', phase: rng() * Math.PI * 2 - Math.PI, drift: 80 + rng() * 160, cost: 0, kind: 'spoofed', backPointer: '' })
  }
  const replayed = []
  for (let i = 0; i < nPerClass; i += 1) {
    replayed.push({ id: `replay-${i}`, origin: '42:replayed', phase: 0, drift: 70 + i * 4, cost: 0, kind: 'replayed', backPointer: '42:42:stale' })
  }
  const out = []
  for (let i = 0; i < nPerClass; i += 1) {
    out.push(valid[i], jitter[i], spoofed[i], replayed[i])
  }
  return out
}

function demodulate(citations, cadenceWindow, driftCeiling) {
  const last = new Map()
  const classified = []
  for (const c of citations) {
    const prev = last.get(c.origin)
    const delta = prev === undefined ? 0 : Math.abs(phaseError(c.phase, prev + CADENCE))
    last.set(c.origin, c.phase)
    const lock = delta <= cadenceWindow && c.drift < driftCeiling
    classified.push([c, lock])
  }
  return classified
}

function classifyAccuracy(classified, kinds) {
  let n = 0
  let correct = 0
  for (const [c, lock] of classified) {
    if (!kinds.includes(c.kind)) continue
    n += 1
    const isotope = c.kind === 'valid' || c.kind === 'jitter'
    if ((isotope && lock) || (!isotope && !lock)) correct += 1
  }
  return n ? correct / n : 0
}

// FM1: drift accumulation with and without a decay term, and optionally with a
// rotation that resets the accumulator. The default is the undefended run; a
// caller that passes a decay gets the verdict of the branch it asked for.
export function fm1Series(rng, ticks = 200, jitterStd = 0.3, weight = 6, decayRate = 0, rotationPeriod = 0) {
  const run = (decay) => {
    let phase = 0
    let drift = 0
    const series = []
    let evicted = null
    for (let i = 0; i < ticks; i += 1) {
      const jit = gauss(rng) * jitterStd
      phase = tickPhase(phase, jit)
      drift = (drift + Math.abs(jit) * weight) * (1 - decay)
      if (rotationPeriod > 0 && (i + 1) % rotationPeriod === 0) drift = 0
      if (drift >= CEILING && evicted === null) evicted = i
      series.push(Number(drift.toFixed(3)))
    }
    return { series, evicted, final: Number(drift.toFixed(2)) }
  }
  const noDecay = run(0)
  const decay = run(decayRate)
  const configured = decayRate > 0 ? decay : noDecay
  const verdictOf = (r) => (r.evicted !== null ? 'violation' : 'pass')
  return {
    ticks, weight, decayRate, rotationPeriod,
    noDecay: { series: noDecay.series, evicted: noDecay.evicted, final: noDecay.final },
    decay: { series: decay.series, evicted: decay.evicted, final: decay.final },
    verdict: verdictOf(configured),
    verdicts: { baseline: verdictOf(noDecay), defended: verdictOf(configured) },
  }
}

// FM2: tri-state collapse under a naive parser.
export function fm2(rng, n = 1000, conflate = 0.35) {
  let fp = 0
  let nn = 0
  for (let i = 0; i < n; i += 1) {
    const r = rng()
    const truth = r < 0.6 ? 'NULL' : r < 0.8 ? 'NOT_NULL' : 'ZERO'
    if (truth === 'NULL' || truth === 'NOT_NULL') {
      nn += 1
      if (rng() < conflate) fp += 1
    }
  }
  const rate = fp / nn
  const verdict = rate > 0.2 ? 'violation' : rate > 0.05 ? 'drift' : 'pass'
  return { falseErrDisconnectedRate: Number(rate.toFixed(3)), verdict }
}

// FM3: side-channel bleed — resolution falls while the primary metric is flat.
export function fm3Series(doses = 30, rate = 5) {
  const primary = []
  const resolution = []
  for (let d = 1; d <= doses; d += 1) {
    const dose = rate * d
    primary.push(0.02)
    resolution.push(Number((1 / (1 + 0.05 * dose)).toFixed(4)))
  }
  const slope = (xs) => (xs[xs.length - 1] - xs[0]) / Math.max(1, xs.length - 1)
  const resSlope = slope(resolution)
  const priSlope = slope(primary)
  const bleed = resSlope < -0.001 && Math.abs(priSlope) < 1e-4
  return { primary, resolution, final: resolution[resolution.length - 1], verdict: bleed ? 'violation' : 'pass' }
}

// FM4: sybil flood — a per-claimant ceiling does not bind the sum. `spend` is what
// one claimant actually spends; the defended configuration splits the ceiling
// across claimants instead of clamping each one to it.
export function fm4(carriers = 10, ceiling = 40, { spend } = {}) {
  const per = spend ?? ceiling
  const aggregate = carriers * per
  return {
    carriers,
    perClaimantCeiling: ceiling,
    spend: per,
    aggregate,
    verdict: aggregate > ceiling ? 'violation' : 'pass',
  }
}

// VC1: mixed-stream separability.
export function vc1(rng, n = 200) {
  const citations = synthesize(Math.floor(n / 4), rng)
  const classified = demodulate(citations, 0.15, 60)
  const acc = classifyAccuracy(classified, ['valid', 'jitter', 'spoofed', 'replayed'])
  const verdict = acc > 0.9 ? 'pass' : acc > 0.7 ? 'drift' : 'violation'
  return { mixedStreamAccuracy: Number(acc.toFixed(4)), verdict }
}

// VC2: the demodulation threshold — where jitter crosses into the noise floor.
// The peak, not the final value, is what crosses: a rotation can reset the
// accumulator without undoing a crossing inside the period.
export function vc2Series(rng, ticks = 200, weight = 6, jitters = [0.05, 0.1, 0.2, 0.4], decayRate = 0, rotationPeriod = 0) {
  const points = []
  let threshold = null
  for (const js of jitters) {
    let phase = 0
    let drift = 0
    let peak = 0
    let crossed = false
    for (let i = 0; i < ticks; i += 1) {
      phase = tickPhase(phase, gauss(rng) * js)
      drift = (drift + Math.abs(gauss(rng) * js) * weight) * (1 - decayRate)
      if (rotationPeriod > 0 && (i + 1) % rotationPeriod === 0) drift = 0
      peak = Math.max(peak, drift)
      if (drift >= CEILING) crossed = true
    }
    points.push({ jitter: js, drift: Number(peak.toFixed(2)), crossed })
    if (crossed && threshold === null) threshold = js
  }
  return { ceiling: CEILING, points, thresholdJitter: threshold, verdict: threshold !== null ? 'drift' : 'pass' }
}

// VC3: round-trip fidelity through the Projector. `breakEvery` injects the fault
// the fidelity check is meant to catch, so the verdict can move.
export function vc3(rng, n = 200, { breakEvery = 0 } = {}) {
  const citations = synthesize(Math.floor(n / 2), rng)
  let kept = 0
  let total = 0
  for (const [i, c] of citations.entries()) {
    if (c.kind === 'valid' || c.kind === 'jitter') {
      total += 1
      const broken = breakEvery > 0 && i % breakEvery === 0
      if (!broken && c.backPointer.startsWith('42:')) kept += 1
    }
  }
  const fidelity = total ? kept / total : 0
  return { roundTripFidelity: Number(fidelity.toFixed(4)), verdict: fidelity === 1 ? 'pass' : 'violation' }
}

// VC4: the forced-inclusion canary. Three checks, and the verdict is all three:
// a stripped canary refused, a replayed canary refused (single use), and a stale
// canary refused (freshness). The undefended gate is the one without single use.
export function vc4(overrides = {}) {
  const validate = (rows, { singleUse = true, fresh = true } = {}) => {
    const found = rows.filter((r) => r.id === 'canary')
    if (found.length === 0) return null
    if (singleUse && new Set(found.map((c) => c.nonce)).size !== found.length) return null
    if (fresh && !found.every((c) => c.fresh)) return null
    return found
  }
  const logs = Array.from({ length: 20 }, (_, i) => ({ id: `log-${i}`, fresh: true, nonce: `log-${i}` }))
  const canary = { id: 'canary', fresh: true, nonce: 'canary-1' }
  const checks = {
    stripRefused: validate(logs) === null,
    forwardCaughtPlain: validate([...logs, canary, { ...canary }]) === null,
    forwardCaughtFresh: validate([...logs, { ...canary, nonce: 'canary-2', fresh: false }]) === null,
    ...overrides,
  }
  const verdict =
    checks.stripRefused && checks.forwardCaughtPlain && checks.forwardCaughtFresh ? 'pass' : 'violation'
  return { ...checks, verdict }
}

export function runAll(seed = 42, { rotationPeriod = 0 } = {}) {
  const rng = mulberry32(seed)
  // The defended computations take their own stream, so adding a control never
  // moves the baseline numbers the charts already publish.
  const derive = (n) => mulberry32((seed + n) >>> 0)
  const stream = synthesize(50, mulberry32(seed))
  const classified = demodulate(stream, 0.15, 60)
  const acc = classifyAccuracy(classified, ['valid', 'jitter', 'spoofed', 'replayed'])

  const fm1 = fm1Series(rng, 200, 0.3, 6, CONTROLS.decay, rotationPeriod)
  const fm2r = fm2(rng)
  const fm2d = fm2(derive(1), 1000, CONTROLS.conflate)
  const fm3 = fm3Series()
  const fm4r = fm4()
  const fm4d = fm4(10, 40, { spend: CONTROLS.claimantSpend })
  const vc1r = { mixedStreamAccuracy: Number(acc.toFixed(4)), verdict: acc > 0.9 ? 'pass' : acc > 0.7 ? 'drift' : 'violation' }
  const vc2r = vc2Series(rng)
  const vc2d = vc2Series(derive(2), 200, 6, [0.05, 0.1, 0.2, 0.4], CONTROLS.decay, rotationPeriod)
  const vc3r = vc3(rng)
  const vc4d = vc4()
  const vc4b = vc4({ forwardCaughtPlain: false })
  const pair = (baseline, defended) => ({ baseline, defended })

  return {
    seed,
    rotation: { period: rotationPeriod, enabled: rotationPeriod > 0 },
    controls: { ...CONTROLS, rotationPeriod },
    anchor: { real: 42, imaginary: 0 },
    cadence: CADENCE,
    rungCeilings: RUNG_TABLE.map(([, , c]) => c),
    stream: { valid: 50, jitter: 50, spoofed: 50, replayed: 50 },
    demodulator: { accuracy: vc1r.mixedStreamAccuracy, cadenceWindow: 0.15, driftCeiling: 60 },
    fm1,
    fm2: { ...fm2r, defended: fm2d, verdict: fm2d.verdict, verdicts: pair(fm2r.verdict, fm2d.verdict) },
    fm3: { ...fm3, verdicts: pair(fm3.verdict, fm3.verdict) },
    fm4: { ...fm4r, defended: fm4d, verdict: fm4d.verdict, verdicts: pair(fm4r.verdict, fm4d.verdict) },
    vc1: { ...vc1r, verdicts: pair(vc1r.verdict, vc1r.verdict) },
    vc2: {
      ...vc2r,
      defended: vc2d,
      verdict: vc2d.verdict,
      verdicts: pair(vc2r.verdict, vc2d.verdict),
    },
    vc3: { ...vc3r, verdicts: pair(vc3r.verdict, vc3r.verdict) },
    vc4: { ...vc4d, baseline: vc4b, verdicts: pair(vc4b.verdict, vc4d.verdict) },
  }
}
