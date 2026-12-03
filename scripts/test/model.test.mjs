// Harness for the critic model. Node's built-in runner, no dependencies.
//
//   npm run test:model
//
// Two kinds of test live here, and the runner reports them separately.
//
//   plain   pins behaviour that holds today: determinism, the random stream,
//           and verdicts that move when an authored input moves.
//   todo    states a property the model does not yet satisfy. Each one names
//           the gap. They run, they report TODO, and they do not fail the build.
//           Remove the `todo` option when the gap is closed.

import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mulberry32, runAll, fm1Series, fm2, fm4, vc3, vc4 } from '../critic-model.mjs'

// --- determinism and the random stream ------------------------------------

test('same seed gives identical output', () => {
  assert.equal(JSON.stringify(runAll(42)), JSON.stringify(runAll(42)))
})

test('the mulberry32 stream is pinned at seed 42', () => {
  const r = mulberry32(42)
  assert.deepEqual(
    [r(), r(), r()],
    [0.6011037519201636, 0.44829055899754167, 0.8524657934904099],
  )
})

// --- verdicts that move with an authored input ----------------------------

test('FM2 moves from pass to violation as the conflate rate rises', () => {
  assert.equal(fm2(mulberry32(42), 1000, 0.02).verdict, 'pass')
  assert.equal(fm2(mulberry32(42), 1000, 0.25).verdict, 'violation')
})

test('FM1 moves from pass to violation as the weight rises', () => {
  assert.equal(fm1Series(mulberry32(42), 200, 0.3, 1).verdict, 'pass')
  assert.equal(fm1Series(mulberry32(42), 200, 0.3, 6).verdict, 'violation')
})

test('VC1 separability stays in its seed band across seeds', () => {
  for (const seed of [1, 7, 42, 99, 2026]) {
    const acc = runAll(seed).vc1.mixedStreamAccuracy
    assert.ok(acc >= 0.97 && acc <= 0.995, `seed ${seed}: ${acc}`)
  }
})

// --- gaps: stated as properties the model should satisfy -------------------

test('VC3 fails when a back-pointer is broken',
  { todo: 'synthesize() sets every back-pointer to 42:, so fidelity is 1 by construction' },
  () => {
    const verdict = vc3(mulberry32(42), 200, { breakEvery: 10 }).verdict
    assert.equal(verdict, 'violation')
  })

test('VC4 verdict follows its own three checks',
  { todo: 'the verdict is the literal drift; forwardCaughtPlain=false does not reach it' },
  () => {
    const verdict = vc4({ forwardCaughtPlain: false }).verdict
    assert.equal(verdict, 'violation')
  })

test('FM1 verdict uses the decay branch when decay is on',
  { todo: 'verdict reads noDecay.evicted only; the decay series is computed and discarded' },
  () => {
    const r = fm1Series(mulberry32(42), 200, 0.3, 6, 0.9)
    assert.equal(r.decay.evicted, null)
    assert.equal(r.verdict, 'pass')
  })

test('FM4 verdict depends on per-claimant spend, not a clamp',
  { todo: 'per = min(ceiling, 40) ignores spend; the verdict is arithmetic on two constants' },
  () => {
    assert.equal(fm4(10, 40, { spend: 3 }).verdict, 'pass')
  })

test('the attack model accepts a rotation period',
  { todo: 'critic-model has no rotation input; no defence can be credited with moving the surface' },
  () => {
    const r = runAll(42, { rotationPeriod: 5 })
    assert.equal(r.rotation.period, 5)
  })
