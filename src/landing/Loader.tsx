import { CheckCircle } from '@phosphor-icons/react'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { LogoMark } from './Logo'

const STEPS = ['Describing task', 'Sourcing data', 'Cleaning data', 'Choosing model', 'Training', 'Evaluating', 'Exporting bundle']
const EPOCHS = 20
const WORD = 'EpochsLab'

// A loss curve that falls fast, then settles: drawn left to right as the page loads.
const lossAt = (x: number) => 0.14 + 0.78 * Math.exp(-4.2 * x) + 0.018 * Math.sin(x * 38) * (1 - x)
const CURVE = (() => {
  const points: string[] = []
  for (let i = 0; i <= 120; i++) {
    const x = i / 120
    points.push(`${(x * 1000).toFixed(1)},${((1 - lossAt(x)) * 600).toFixed(1)}`)
  }
  return `M${points.join(' L')}`
})()

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

type Phase = 'load' | 'done' | 'exit'

/** Full-screen intro that plays a miniature training run, then lifts away to reveal the page. */
export default function Loader() {
  const [phase, setPhase] = useState<Phase>('load')
  const [gone, setGone] = useState(false)
  const [step, setStep] = useState(0)
  const [epoch, setEpoch] = useState(0)
  const percentRef = useRef<HTMLSpanElement>(null)
  const lossRef = useRef<HTMLSpanElement>(null)
  const curveRef = useRef<HTMLDivElement>(null)
  const headRef = useRef<HTMLSpanElement>(null)
  const startRef = useRef(0)

  useEffect(() => {
    const root = document.documentElement
    root.style.overflow = 'hidden'
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const minTime = reduce ? 700 : 2600
    const maxTime = 6000
    if (!startRef.current) startRef.current = performance.now()

    let ready = false
    let fontsReady = false
    let pageReady = document.readyState === 'complete'
    const check = () => {
      ready = fontsReady && pageReady
    }
    document.fonts?.ready.then(() => {
      fontsReady = true
      check()
    })
    if (!document.fonts) fontsReady = true
    const onLoad = () => {
      pageReady = true
      check()
    }
    window.addEventListener('load', onLoad, { once: true })
    check()

    let shown = 0
    let raf = 0
    let lastStep = -1
    let lastEpoch = -1
    const timers: number[] = []

    const frame = (now: number) => {
      const elapsed = now - startRef.current
      if (elapsed > maxTime) ready = true
      const timeline = easeOut(Math.min(1, elapsed / minTime))
      const target = ready ? timeline : Math.min(timeline, 0.86 + 0.08 * (1 - Math.exp(-(elapsed - minTime) / 1500)))
      shown += (target - shown) * 0.14
      if (ready && target >= 1 && shown > 0.998) shown = 1

      if (percentRef.current) percentRef.current.textContent = String(Math.round(shown * 100)).padStart(2, '0')
      if (lossRef.current) lossRef.current.textContent = (lossAt(shown) * 0.75).toFixed(4)
      if (curveRef.current) curveRef.current.style.clipPath = `inset(0 ${((1 - shown) * 100).toFixed(2)}% 0 0)`
      if (headRef.current) {
        headRef.current.style.left = `${(shown * 100).toFixed(2)}%`
        headRef.current.style.top = `${((1 - lossAt(shown)) * 100).toFixed(2)}%`
      }
      const s = Math.min(STEPS.length - 1, Math.floor(shown * STEPS.length))
      if (s !== lastStep) setStep((lastStep = s))
      const e = Math.round(shown * EPOCHS)
      if (e !== lastEpoch) setEpoch((lastEpoch = e))

      if (shown < 1) {
        raf = requestAnimationFrame(frame)
        return
      }
      setPhase('done')
      timers.push(
        window.setTimeout(
          () => {
            setPhase('exit')
            root.dataset.loaded = 'true'
            root.style.overflow = ''
            window.dispatchEvent(new Event('epochs:loaded'))
          },
          reduce ? 150 : 650,
        ),
        window.setTimeout(() => setGone(true), reduce ? 700 : 2200),
      )
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      timers.forEach(window.clearTimeout)
      window.removeEventListener('load', onLoad)
      root.style.overflow = ''
    }
  }, [])

  if (gone) return null
  const done = phase !== 'load'

  return (
    <div className="ld" data-phase={phase} role="status" aria-live="polite">
      <span className="sr-only">{done ? 'EpochsLab is ready' : 'Loading EpochsLab'}</span>
      <div className="ld-layer ld-layer-accent" aria-hidden="true" />
      <div className="ld-layer ld-layer-main" aria-hidden="true">
        <div className="ld-content">
          {/* Loss curve backdrop */}
          <div className="ld-chart">
            {[0.2, 0.4, 0.6, 0.8].map((y) => (
              <span key={y} className="ld-gridline" style={{ top: `${y * 100}%` }} />
            ))}
            <div ref={curveRef} className="absolute inset-0" style={{ clipPath: 'inset(0 100% 0 0)' }}>
              <svg viewBox="0 0 1000 600" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
                <defs>
                  <linearGradient id="ld-area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3048ff" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#3048ff" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d={`${CURVE} L1000,600 L0,600 Z`} fill="url(#ld-area)" />
                <path d={CURVE} fill="none" stroke="#3048ff" strokeWidth="2" vectorEffect="non-scaling-stroke" />
              </svg>
            </div>
            <span ref={headRef} className="ld-head" />
          </div>

          {/* Top rail */}
          <div className="ld-rail ld-fade shell flex items-center justify-between pt-6 font-mono text-[11.5px] tracking-[0.06em] text-ink-3 uppercase md:pt-8">
            <span className="flex items-center gap-2">
              <span className="live-dot" /> Run 001 / churn-model
            </span>
            <span>
              loss <span ref={lossRef} className="text-ink tabular-nums">0.6900</span>
            </span>
          </div>

          {/* Mark and wordmark */}
          <div className="ld-center">
            <span className="relative grid place-items-center">
              <span className="ld-halo" />
              <span className="ld-mark text-ink">
                <LogoMark size={76} />
              </span>
            </span>
            <p className="mt-7 flex font-display text-[clamp(2rem,4.4vw,3.2rem)] leading-none font-semibold tracking-[-0.045em]">
              {WORD.split('').map((ch, i) => (
                <span key={i} className="ld-letter-mask">
                  <span className={`ld-letter ${i >= 6 ? 'text-ink-3' : 'text-ink'}`} style={{ '--i': i } as CSSProperties}>
                    {ch}
                  </span>
                </span>
              ))}
            </p>
            <p className="ld-status ld-fade mt-5 flex h-5 items-center gap-2 font-mono text-[12.5px] text-ink-2">
              {done ? (
                <span key="ready" className="rise-in flex items-center gap-1.5 text-accent">
                  <CheckCircle size={15} weight="fill" /> Model ready
                </span>
              ) : (
                <span key={step} className="rise-in flex items-center gap-2">
                  <span className="text-ink-3">0{step + 1}</span> {STEPS[step]}
                </span>
              )}
            </p>
          </div>

          {/* Bottom: counter and epoch segments */}
          <div className="ld-bottom ld-fade shell pb-6 md:pb-9">
            <div className="flex items-end justify-between gap-6">
              <p className="font-display leading-[0.78] font-medium tracking-[-0.06em] text-ink tabular-nums">
                <span ref={percentRef} className="text-[clamp(5rem,15vw,13rem)]">
                  00
                </span>
                <span className="ml-1 align-top font-mono text-[14px] tracking-normal text-ink-3">%</span>
              </p>
              <p className="pb-2 text-right font-mono text-[12px] text-ink-3">
                epoch <span className="text-ink tabular-nums">{String(epoch).padStart(2, '0')}</span> / {EPOCHS}
              </p>
            </div>
            <div className="mt-5 flex gap-1">
              {Array.from({ length: EPOCHS }, (_, i) => (
                <span key={i} className={`ld-seg ${i < epoch ? 'is-on' : ''}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
