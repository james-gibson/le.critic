import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { usePageMeta } from '../lib/usePageMeta'
import charts from '../data/charts.json'

const W = 860
const H = 300
const PAD = { l: 54, r: 18, t: 18, b: 34 }
const IW = W - PAD.l - PAD.r
const IH = H - PAD.t - PAD.b

type Verdict = 'pass' | 'drift' | 'violation'
type ThresholdPoint = { jitter: number; drift: number; crossed: boolean }

const y = (value: number, min: number, max: number) =>
  PAD.t + (1 - (value - min) / (max - min)) * IH
const x = (index: number, count: number) =>
  count <= 1 ? PAD.l + IW / 2 : PAD.l + (index / (count - 1)) * IW
const path = (points: Array<[number, number]>) =>
  points.map(([px, py], i) => `${i ? 'L' : 'M'}${px.toFixed(1)},${py.toFixed(1)}`).join(' ')

function Figure({ title, note, children }: { title: string; note: string; children: ReactNode }) {
  return (
    <figure className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
      <figcaption>
        <h2 className="text-lg font-semibold tracking-tight text-body">{title}</h2>
        <p className="mt-1 text-sm text-muted">{note}</p>
      </figcaption>
      <div className="mt-5 text-series-1">{children}</div>
    </figure>
  )
}

function Grid({ min, max, ticks }: { min: number; max: number; ticks: number[] }) {
  return (
    <g>
      {ticks.map((tick) => (
        <g key={tick}>
          <line
            x1={PAD.l}
            x2={W - PAD.r}
            y1={y(tick, min, max)}
            y2={y(tick, min, max)}
            className="text-line"
            stroke="currentColor"
            strokeDasharray="3 5"
            strokeWidth={1}
          />
          <text
            x={PAD.l - 9}
            y={y(tick, min, max)}
            textAnchor="end"
            dominantBaseline="middle"
            className="fill-current text-[10px] text-muted"
          >
            {tick.toFixed(tick % 1 === 0 ? 0 : 1)}
          </text>
        </g>
      ))}
    </g>
  )
}

function Drift() {
  const { ceiling, noDecay, decay } = charts.drift
  const max = Math.max(ceiling, ...noDecay, ...decay)
  const ticks = [0, ceiling, max]
  const line = (series: number[]) =>
    series.map<[number, number]>((v, i) => [x(i, series.length), y(v, 0, max)])
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Drift over ticks">
      <title>Imaginary drift over ticks, with and without a decay term</title>
      <text x={PAD.l} y={PAD.t - 5} className="fill-current text-[10px] text-muted">
        d · distance, not degrees
      </text>
      <Grid min={0} max={max} ticks={ticks} />
      <line
        x1={PAD.l}
        x2={W - PAD.r}
        y1={y(ceiling, 0, max)}
        y2={y(ceiling, 0, max)}
        className="text-series-1"
        stroke="currentColor"
        strokeWidth={1.5}
      />
      <path d={path(line(noDecay))} className="text-series-2" fill="none" stroke="currentColor" strokeWidth={2} />
      <path d={path(line(decay))} className="text-series-1" fill="none" stroke="currentColor" strokeDasharray="6 4" strokeWidth={2} />
      <g className="fill-current text-[10px]">
        <text x={PAD.l + IW - 118} y={PAD.t + 2} className="fill-current text-secondary">
          no decay (crosses ceiling)
        </text>
        <text x={PAD.l + IW - 118} y={PAD.t + 16} className="fill-current text-accent">
          decay (saturates)
        </text>
      </g>
      <g className="fill-current text-[10px] text-muted">
        <text x={PAD.l} y={H - 12}>tick 0</text>
        <text x={W - PAD.r} y={H - 12} textAnchor="end">tick {charts.drift.ticks}</text>
      </g>
    </svg>
  )
}

function Threshold() {
  const { ceiling, points } = charts.threshold
  const jitters = (points as ThresholdPoint[]).map((p) => p.jitter)
  const drifts = (points as ThresholdPoint[]).map((p) => p.drift)
  const max = Math.max(ceiling, ...drifts)
  const px = (jitter: number) => PAD.l + (jitter / Math.max(...jitters, 0.0001)) * IW
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Demodulation threshold">
      <title>Drift against jitter magnitude, with the ceiling</title>
      <Grid min={0} max={max} ticks={[0, ceiling, max]} />
      <line
        x1={PAD.l}
        x2={W - PAD.r}
        y1={y(ceiling, 0, max)}
        y2={y(ceiling, 0, max)}
        className="text-series-1"
        stroke="currentColor"
        strokeWidth={1.5}
      />
      {(points as ThresholdPoint[]).map((point) => (
        <circle
          key={point.jitter}
          cx={px(point.jitter)}
          cy={y(point.drift, 0, max)}
          r={3}
          fill="currentColor"
          className={point.crossed ? 'text-series-2' : 'text-series-1'}
        >
          <title>{`jitter ${point.jitter}: drift ${point.drift}${point.crossed ? ' (crossed)' : ''}`}</title>
        </circle>
      ))}
      <g className="fill-current text-[10px] text-muted">
        <text x={PAD.l} y={H - 12}>jitter 0</text>
        <text x={W - PAD.r} y={H - 12} textAnchor="end">
          jitter {Math.max(...jitters)}
        </text>
      </g>
    </svg>
  )
}

function Bleed() {
  const { primary, resolution } = charts.bleed
  const max = Math.max(1, ...resolution)
  const line = (series: number[]) =>
    series.map<[number, number]>((v, i) => [x(i, series.length), y(v, 0, max)])
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="Side-channel bleed">
      <title>Resolution and the primary metric over dose</title>
      <Grid min={0} max={max} ticks={[0, max / 2, max]} />
      <path d={path(line(primary))} className="text-series-1" fill="none" stroke="currentColor" strokeWidth={2} />
      <path d={path(line(resolution))} className="text-series-2" fill="none" stroke="currentColor" strokeDasharray="6 4" strokeWidth={2} />
      <g className="fill-current text-[10px]">
        <text x={PAD.l + IW - 118} y={PAD.t + 2} className="fill-current text-accent">
          primary (flat)
        </text>
        <text x={PAD.l + IW - 118} y={PAD.t + 16} className="fill-current text-secondary">
          resolution (falls)
        </text>
      </g>
      <g className="fill-current text-[10px] text-muted">
        <text x={PAD.l} y={H - 12}>dose 1</text>
        <text x={W - PAD.r} y={H - 12} textAnchor="end">dose {charts.bleed.doses}</text>
      </g>
    </svg>
  )
}

function VerdictTable() {
  const baseline = charts.verdicts.baseline as Record<string, Verdict>
  const defended = charts.verdicts.defended as Record<string, Verdict>
  const rows: Array<[string, string, string]> = [
    ['FM1', 'jitter-vs-tampering', 'fm1'],
    ['FM2', 'tri-state collapse', 'fm2'],
    ['FM3', 'side-channel bleed', 'fm3'],
    ['FM4', 'sybil flood', 'fm4'],
    ['VC1', 'separability', 'vc1'],
    ['VC2', 'threshold', 'vc2'],
    ['VC3', 'projection fidelity', 'vc3'],
    ['VC4', 'forced-inclusion canary', 'vc4'],
  ]
  const cls: Record<string, string> = { violation: 'text-series-2', drift: 'text-muted', pass: 'text-series-1' }
  return (
    <div className="overflow-x-auto rounded-xl border border-line">
      <table>
        <thead>
          <tr><th>id</th><th>mode</th><th>undefended</th><th>controlled</th></tr>
        </thead>
        <tbody>
          {rows.map(([id, name, key]) => (
            <tr key={id}>
              <td className="font-mono">{id}</td>
              <td>{name}</td>
              <td className={cls[baseline[key]]}>{baseline[key]}</td>
              <td className={cls[defended[key]]}>{defended[key]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Canary() {
  const c = charts.canary
  const b = c.baseline
  const rows = [
    ['strip', 'red drops the canary', b.stripRefused, c.stripRefused],
    ['replay', 'red re-sends a canary already used', b.forwardCaughtPlain, c.forwardCaughtPlain],
    ['stale', 'red forwards a canary with fresh false', b.forwardCaughtFresh, c.forwardCaughtFresh],
  ]
  const mark = (caught: boolean) => (
    <td className={caught ? 'text-series-1' : 'text-series-2'}>{caught ? 'yes' : 'no'}</td>
  )
  return (
    <div className="overflow-x-auto rounded-xl border border-line">
      <table>
        <thead>
          <tr><th>check</th><th>what it tests</th><th>trusting gate</th><th>verifying gate</th></tr>
        </thead>
        <tbody>
          {rows.map(([name, what, trusting, verifying]) => (
            <tr key={String(name)}>
              <td className="font-mono">{name}</td>
              <td>{what}</td>
              {mark(Boolean(trusting))}
              {mark(Boolean(verifying))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function Charts() {
  usePageMeta(
    'Charts',
    'The critic report as model-vs-observed curves: drift, threshold, side-channel bleed, and the forced-inclusion canary.',
  )

  const noDecay = charts.drift.noDecay as number[]
  const crossTick = noDecay.findIndex((v) => v >= charts.drift.ceiling) + 1
  const peak = Math.max(...noDecay)
  const degreePerTick = (charts.cadence * 180) / Math.PI

  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <p className="text-xs tracking-[0.18em] text-accent uppercase">The critic report</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-body sm:text-5xl">
        Model curve, measured run,<br />and the gap between.
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
        Snapshot {charts.snapshot}, seed {charts.seed}. The report is generated from the model —
        `scripts/critic-model.mjs` — and the page states the snapshot it was built from, which the
        freshness gate checks.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-2 text-xs">
        <span className="max-w-full rounded-full border border-line px-2.5 py-1 font-mono break-all text-muted">
          anchor {charts.anchor.real}+{charts.anchor.imaginary}i
        </span>
        <span className="rounded-full border border-line px-2.5 py-1 text-muted">
          cadence {(charts.cadence * 180 / Math.PI).toFixed(1)}°/tick
        </span>
        <span className="rounded-full border border-line px-2.5 py-1 text-muted">
          drift axis is distance, not degrees
        </span>
        <span className="rounded-full border border-line px-2.5 py-1 text-muted">
          {charts.stream.valid + charts.stream.jitter + charts.stream.spoofed + charts.stream.replayed} events
        </span>
        <span className="rounded-full border border-line px-2.5 py-1 text-muted">
          mixed-stream accuracy {charts.demodulator.accuracy.toFixed(3)}
        </span>
      </div>

      <div className="mt-8 space-y-6">
        <Figure
          title="Drift, with and without a decay term"
          note="The axis is accumulated imaginary distance, not a phase angle: 360 is a period, not a ceiling. No-decay drift crosses the declared ceiling at tick 145; a decay term saturates below it."
        >
          <Drift />
        </Figure>

        <Figure
          title="The demodulation threshold"
          note="Each point is drift after 200 ticks at a jitter magnitude, on the same distance axis. The first point past the ceiling is the threshold — the proof a decay term is required."
        >
          <Threshold />
        </Figure>

        <Figure
          title="The side-channel bleed"
          note="The primary carrier metric stays flat while resolution falls with dose. The gap between the two curves is the bleed, invisible on the main gauge."
        >
          <Bleed />
        </Figure>
      </div>

      <div className="mt-10">
        <h2 className="text-lg font-semibold tracking-tight text-body">Why 360 does not appear</h2>
        <p className="mt-1 max-w-3xl text-sm leading-6 text-muted">
          The first two charts draw <strong className="text-body">imaginary distance</strong>{' '}
          <span className="font-mono">d</span>, the magnitude the rungs are counted in — not the
          phase angle θ. θ does complete turns: the model advances it {degreePerTick.toFixed(1)}° per
          tick, about 4,500° (twelve and a half turns) over {charts.drift.ticks} ticks. Plotting it
          would give a sawtooth of turns, which carries none of the accumulation this report is
          about.
        </p>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-muted">
          360 is a period, not a ceiling. Wrapping <span className="font-mono">d</span> at a full turn
          is the aliasing failure that <Link to="/docs/postulates">the failing postulates</Link> names
          as P4: a burst whose deltas sum to 2π renders as zero drift, and the tamper disappears into
          a clean sum. The model therefore leaves the distance unbounded and declares a rung ceiling
          of {charts.drift.ceiling}; the no-decay run crosses it at tick {crossTick} and ends at{' '}
          {peak.toFixed(2)}, a property of {charts.drift.ticks} ticks at this jitter and not of an
          angular limit.
        </p>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-muted">
          The only angles in the model are the cadence ({degreePerTick.toFixed(1)}°) and the
          acceptance window (±{(charts.demodulator.cadenceWindow * 180 / Math.PI).toFixed(1)}°). Both
          are declared, and neither is plotted.
        </p>
      </div>

      <div className="mt-10">
        <h2 className="text-lg font-semibold tracking-tight text-body">The verdicts</h2>
        <p className="mt-1 max-w-3xl text-sm leading-6 text-muted">
          Eight outcomes, each a spectrum: violation (broke), drift (at risk), pass (held). Each is
          scored twice. <strong className="text-body">Undefended</strong> is the stream with no
          control applied. <strong className="text-body">Controlled</strong> is the same stream with
          the research's control on, and the verdict is still computed from the series — no verdict
          is written by hand.
        </p>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
          Seven of the eight move. <strong className="text-body">FM3</strong> does not: the model has
          no control for a resolution that falls while the primary metric stays flat, so it remains
          a violation and is the residual this table keeps.
        </p>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted">
          <strong className="text-body">Declared scope.</strong> The model's background is
          stationary and its observables are phase, tri-state, cost and identity. It makes no claim
          about reply <em>latency</em>, and no claim about a defence whose noise floor moves with
          traffic. A result that depends on either is outside this table.
        </p>
        <div className="mt-4"><VerdictTable /></div>

        <h3 className="mt-8 text-sm font-semibold tracking-tight text-body">The controls</h3>
        <p className="mt-1 max-w-3xl text-sm leading-6 text-muted">
          A control is a parameter, not a verdict: setting one back to its undefended value returns
          the baseline row.
        </p>
        <div className="mt-3 overflow-x-auto rounded-xl border border-line">
          <table>
            <thead>
              <tr><th>control</th><th>value</th><th>modes</th><th>what it changes</th></tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-mono">decay</td>
                <td className="font-mono">{charts.controls.decay}</td>
                <td className="font-mono">FM1, VC2</td>
                <td>a tracking term on the accumulated drift, so jitter is absorbed instead of summed</td>
              </tr>
              <tr>
                <td className="font-mono">conflate</td>
                <td className="font-mono">{charts.controls.conflate}</td>
                <td className="font-mono">FM2</td>
                <td>a parser that keeps NULL, NOT_NULL and ZERO apart</td>
              </tr>
              <tr>
                <td className="font-mono">claimant spend</td>
                <td className="font-mono">{charts.controls.claimantSpend}</td>
                <td className="font-mono">FM4</td>
                <td>the ceiling split across claimants, so the aggregate is bounded</td>
              </tr>
              <tr>
                <td className="font-mono">rotation period</td>
                <td className="font-mono">{charts.controls.rotationPeriod}</td>
                <td className="font-mono">FM1, VC2</td>
                <td>a period that resets the accumulator; accepted by the model, not applied in this run</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-muted">
          The rotation period is the one control this run does not use. With a period of five ticks
          the same seed peaks at 12.1 instead of crossing the ceiling, so the capability is real and
          the credit is not taken.
        </p>
      </div>

      <div className="mt-10">
        <h2 className="text-lg font-semibold tracking-tight text-body">The forced-inclusion canary</h2>
        <p className="mt-1 text-sm text-muted">
          The cheapest blue move: inject a log and force validation to include it. The trusting gate
          refuses a strip but accepts a replayed canary; single use closes the replay, and the
          freshness marker closes the stale one.
        </p>
        <div className="mt-4"><Canary /></div>
      </div>
    </div>
  )
}
