import { useEffect, useMemo, useRef, useState } from 'react'
import useInView from './useInView'
import useReducedMotion from './useReducedMotion'

const EPOCHS = 20
const H = 190
const PAD = { l: 30, r: 10, t: 12, b: 24 }
const Y_MIN = 0.1
const Y_MAX = 1.0

// Deterministic jitter so the example curve looks measured, not drawn.
const jitter = (i: number, seed: number) => {
  const x = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453
  return x - Math.floor(x) - 0.5
}

const LOSS = Array.from({ length: EPOCHS }, (_, i) => 0.17 + 0.76 * Math.exp(-i / 4.2) + jitter(i, 1) * 0.022)
const VAL = Array.from(
  { length: EPOCHS },
  (_, i) => 0.235 + 0.7 * Math.exp(-i / 4.8) + jitter(i, 2) * 0.03 + Math.max(0, i - 13) * 0.006,
)

const xAt = (i: number, width: number) => PAD.l + (i * (width - PAD.l - PAD.r)) / (EPOCHS - 1)
const y = (v: number) => PAD.t + ((Y_MAX - v) / (Y_MAX - Y_MIN)) * (H - PAD.t - PAD.b)

function series(values: number[], width: number) {
  const points = values.map((v, i) => [xAt(i, width), y(v)] as const)
  const d = points.map(([px, py], i) => `${i ? 'L' : 'M'}${px.toFixed(2)} ${py.toFixed(2)}`).join(' ')
  const cumulative = [0]
  for (let i = 1; i < points.length; i++) {
    const [ax, ay] = points[i - 1]
    const [bx, by] = points[i]
    cumulative.push(cumulative[i - 1] + Math.hypot(bx - ax, by - ay))
  }
  const area = `${d} L${points[points.length - 1][0].toFixed(2)} ${H - PAD.b} L${PAD.l} ${H - PAD.b} Z`
  return { points, d, area, cumulative, total: cumulative[cumulative.length - 1] }
}

const pad2 = (n: number) => String(n).padStart(2, '0')

type Props = { target: string; className?: string }

/** Example training output: a loss chart and log that stream in epoch by epoch. */
export default function LiveStream({ target, className = '' }: Props) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.3 })
  const reduced = useReducedMotion()
  const [epoch, setEpoch] = useState(0)

  // Draw at the rendered width so axis labels stay a readable 10px on every screen.
  const chartRef = useRef<HTMLDivElement>(null)
  const [W, setW] = useState(560)
  useEffect(() => {
    const el = chartRef.current
    if (!el) return
    const observer = new ResizeObserver(([entry]) => setW(Math.max(260, Math.round(entry.contentRect.width))))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  const loss = useMemo(() => series(LOSS, W), [W])
  const val = useMemo(() => series(VAL, W), [W])

  useEffect(() => {
    setEpoch(reduced ? EPOCHS - 1 : 0)
  }, [target, reduced])

  useEffect(() => {
    if (!inView || reduced) return
    const done = epoch >= EPOCHS - 1
    const timer = window.setTimeout(() => setEpoch(done ? 0 : epoch + 1), done ? 3600 : epoch === 0 ? 600 : 380)
    return () => window.clearTimeout(timer)
  }, [epoch, inView, reduced])

  const done = epoch >= EPOCHS - 1
  const [tipX, tipY] = val.points[epoch]
  const dash = (s: ReturnType<typeof series>) => ({
    strokeDasharray: s.total,
    strokeDashoffset: s.total - s.cumulative[epoch],
    transition: epoch === 0 ? 'none' : 'stroke-dashoffset 380ms linear',
  })

  return (
    <div
      ref={ref}
      role="img"
      aria-label={`Example training output streaming from the ${target}: loss and validation loss fall over 20 epochs.`}
      className={`rounded-[20px] bg-surface ring-1 ring-line ${className}`}
    >
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-3">
        <span className="text-[13px] text-ink-2">
          Streaming from <span className="font-medium text-ink">{target}</span>
        </span>
        <span className="flex items-center gap-2 text-[12px] font-medium text-ink-2">
          {done ? (
            'Round saved'
          ) : (
            <>
              <span className="live-dot" /> Live
            </>
          )}
        </span>
      </div>

      <div ref={chartRef} className="mx-4 mt-3" aria-hidden="true">
        <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} className="block h-auto w-full overflow-visible">
          <defs>
            <linearGradient id="val-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3048ff" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#3048ff" stopOpacity="0" />
            </linearGradient>
            <clipPath id="val-clip">
              <rect x="0" y="0" height={H} width={tipX} style={{ transition: epoch === 0 ? 'none' : 'width 380ms linear' }} />
            </clipPath>
          </defs>
          {[0.2, 0.4, 0.6, 0.8, 1.0].map((v) => (
            <g key={v}>
              <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} className="stroke-line" />
              <text x={PAD.l - 8} y={y(v) + 3.5} textAnchor="end" className="fill-ink-3 font-mono text-[10px]">
                {v.toFixed(1)}
              </text>
            </g>
          ))}
          {[0, 4, 9, 14, 19].map((i) => (
            <text key={i} x={xAt(i, W)} y={H - 6} textAnchor="middle" className="fill-ink-3 font-mono text-[10px]">
              {pad2(i + 1)}
            </text>
          ))}
          <path d={val.area} fill="url(#val-fill)" clipPath="url(#val-clip)" />
          <path d={loss.d} fill="none" className="stroke-ink-3" strokeWidth="1.5" strokeLinejoin="round" style={dash(loss)} />
          <path d={val.d} fill="none" className="stroke-accent" strokeWidth="2" strokeLinejoin="round" style={dash(val)} />
          <g style={{ transform: `translate(${tipX}px, ${tipY}px)`, transition: epoch === 0 ? 'none' : 'transform 380ms linear' }}>
            <circle r="9" className="fill-accent/15" />
            <circle r="3.5" className="fill-accent" />
          </g>
        </svg>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 px-5 pt-2 pb-4 font-mono text-[11.5px] text-ink-2" aria-hidden="true">
        <span className="text-ink">
          epoch {pad2(epoch + 1)}/{EPOCHS}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-[1.5px] w-3 bg-ink-3" /> loss {LOSS[epoch].toFixed(4)}
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-[2px] w-3 bg-accent" /> val_loss {VAL[epoch].toFixed(4)}
        </span>
      </div>
    </div>
  )
}
