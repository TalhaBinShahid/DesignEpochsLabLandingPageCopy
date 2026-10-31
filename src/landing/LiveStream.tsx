import { useEffect, useMemo, useRef, useState } from 'react'
import useInView from './useInView'
import useReducedMotion from './useReducedMotion'

const EPOCHS = 20
const H = 210
const PAD = { l: 34, r: 14, t: 14, b: 26 }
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
  return { points, d, cumulative, total: cumulative[cumulative.length - 1] }
}

const pad2 = (n: number) => String(n).padStart(2, '0')

type Props = { target: string; className?: string }

/** Example training output: a loss chart and log that stream in epoch by epoch. */
export default function LiveStream({ target, className = '' }: Props) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.3 })
  const reduced = useReducedMotion()
  const [epoch, setEpoch] = useState(0)
  // Draw at the rendered width so axis labels stay at a readable 10px on every screen.
  const chartRef = useRef<HTMLDivElement>(null)
  const [W, setW] = useState(560)
  useEffect(() => {
    const el = chartRef.current
    if (!el) return
    const observer = new ResizeObserver(([entry]) => setW(Math.max(280, Math.round(entry.contentRect.width))))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  const x = (i: number) => xAt(i, W)
  const loss = useMemo(() => series(LOSS, W), [W])
  const val = useMemo(() => series(VAL, W), [W])

  // Restart the run whenever the target changes.
  useEffect(() => {
    setEpoch(reduced ? EPOCHS - 1 : 0)
  }, [target, reduced])

  useEffect(() => {
    if (!inView || reduced) return
    const done = epoch >= EPOCHS - 1
    const timer = window.setTimeout(() => setEpoch(done ? 0 : epoch + 1), done ? 4200 : epoch === 0 ? 700 : 420)
    return () => window.clearTimeout(timer)
  }, [epoch, inView, reduced])

  const done = epoch >= EPOCHS - 1
  const best = VAL.slice(0, epoch + 1).reduce((b, v, i) => (v < VAL[b] ? i : b), 0)
  const logStart = Math.max(0, epoch - 3)
  const visible = Array.from({ length: epoch - logStart + 1 }, (_, k) => logStart + k)
  const [tipX, tipY] = val.points[epoch]
  const dash = (s: ReturnType<typeof series>) => ({
    strokeDasharray: s.total,
    strokeDashoffset: s.total - s.cumulative[epoch],
    transition: epoch === 0 ? 'none' : 'stroke-dashoffset 420ms linear',
  })

  return (
    <div
      ref={ref}
      role="img"
      aria-label={`Example training output streaming from the ${target}: loss and validation loss fall over 20 epochs.`}
      className={`rounded-[14px] border border-line bg-paper-2 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3.5 md:px-6">
        <span className="t-label text-ink-2">
          Streaming from <span className="text-ink">{target}</span>
        </span>
        <span className="t-label flex items-center gap-2 text-ink-2">
          {done ? (
            <>
              <span className="size-[7px] rounded-full bg-ink" /> Round saved
            </>
          ) : (
            <>
              <span className="live-dot" /> Live
            </>
          )}
        </span>
      </div>

      <div ref={chartRef} className="mx-3 mt-4 md:mx-4" aria-hidden="true">
        <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} className="block h-auto w-full overflow-visible">
          {[0.2, 0.4, 0.6, 0.8, 1.0].map((v) => (
            <g key={v}>
              <line x1={PAD.l} x2={W - PAD.r} y1={y(v)} y2={y(v)} className="stroke-line" strokeDasharray="2 4" />
              <text x={PAD.l - 10} y={y(v) + 3.5} textAnchor="end" className="fill-ink-2 font-mono text-[10px]">
                {v.toFixed(1)}
              </text>
            </g>
          ))}
          {[0, 4, 9, 14, 19].map((i) => (
            <text key={i} x={x(i)} y={H - 6} textAnchor="middle" className="fill-ink-2 font-mono text-[10px]">
              {pad2(i + 1)}
            </text>
          ))}
          <path d={loss.d} fill="none" className="stroke-ink" strokeWidth="1.5" strokeLinejoin="round" style={dash(loss)} />
          <path d={val.d} fill="none" className="stroke-signal" strokeWidth="1.75" strokeLinejoin="round" style={dash(val)} />
          <g
            style={{
              transform: `translate(${tipX}px, ${tipY}px)`,
              transition: epoch === 0 ? 'none' : 'transform 420ms linear',
            }}
          >
            <circle r="9" className="fill-signal/15" />
            <circle r="3.5" className="fill-signal" />
          </g>
        </svg>
      </div>

      <div className="flex items-center gap-5 px-5 pt-2 pb-1 md:px-6" aria-hidden="true">
        <span className="t-label flex items-center gap-2 text-ink-2">
          <span className="h-[1.5px] w-4 bg-ink" /> loss
        </span>
        <span className="t-label flex items-center gap-2 text-ink-2">
          <span className="h-[2px] w-4 bg-signal" /> val_loss
        </span>
      </div>

      <ol aria-hidden="true" className="h-[132px] overflow-hidden px-5 pt-3 pb-5 font-mono text-[11.5px] leading-[1.9] md:px-6 md:text-[12px]">
        {visible.map((i) => (
          <li key={i} className={`flex gap-5 whitespace-nowrap ${i === epoch ? 'text-ink' : 'text-ink-2'}`}>
            <span>
              epoch {pad2(i + 1)}/{EPOCHS}
            </span>
            <span>loss {LOSS[i].toFixed(4)}</span>
            <span className="hidden sm:inline">val_loss {VAL[i].toFixed(4)}</span>
          </li>
        ))}
        {done && (
          <li className="flex gap-5 whitespace-nowrap text-signal-deep">
            best val_loss at epoch {pad2(best + 1)}, round saved
          </li>
        )}
      </ol>
    </div>
  )
}
