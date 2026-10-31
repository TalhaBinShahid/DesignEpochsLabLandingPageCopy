import { useEffect, useState } from 'react'
import RevealHeading from './RevealHeading'
import SectionLabel from './SectionLabel'
import useInView from './useInView'
import useReducedMotion from './useReducedMotion'

type Line = { kind: 'meta' | 'code' | 'error' | 'agent' | 'ok'; text: string; prompt?: string }

const LINES: Line[] = [
  { kind: 'meta', text: 'attempt 1' },
  { kind: 'code', prompt: 'In [14]', text: 'model.fit(X_train, y_train)' },
  { kind: 'error', text: "ValueError: could not convert string to float: 'N/A'" },
  { kind: 'agent', text: 'reading the traceback' },
  { kind: 'agent', text: "monthly_charges holds 'N/A' strings" },
  { kind: 'agent', text: 'fix: cast to numeric, fill gaps with the median' },
  { kind: 'meta', text: 'attempt 2' },
  { kind: 'code', prompt: 'In [15]', text: 'model.fit(X_train, y_train)' },
  { kind: 'ok', text: 'fit complete' },
]

const STATUS = (step: number) => {
  if (step < 2) return { label: 'Running', tone: 'idle' }
  if (step < 3) return { label: 'Error', tone: 'error' }
  if (step < 6) return { label: 'Fixing', tone: 'busy' }
  if (step < 8) return { label: 'Retrying', tone: 'busy' }
  return { label: 'Passed', tone: 'ok' }
}

const STAGES = ['Read', 'Fix', 'Retry']

function CodeRun() {
  const [ref, inView] = useInView<HTMLDivElement>({ once: true, threshold: 0.45 })
  const reduced = useReducedMotion()
  const [step, setStep] = useState(-1)

  useEffect(() => {
    if (!inView) return
    if (reduced) {
      setStep(LINES.length - 1)
      return
    }
    let current = -1
    const timers: number[] = []
    const tick = () => {
      current += 1
      setStep(current)
      if (current < LINES.length - 1) {
        const pause = LINES[current].kind === 'error' ? 1100 : LINES[current + 1]?.kind === 'meta' ? 900 : 520
        timers.push(window.setTimeout(tick, pause))
      }
    }
    timers.push(window.setTimeout(tick, 300))
    return () => timers.forEach(window.clearTimeout)
  }, [inView, reduced])

  const status = STATUS(step)
  const stage = step < 3 ? -1 : step < 5 ? 0 : step < 7 ? 1 : 2

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Example run: a training cell fails with a ValueError, the agent reads the traceback, fixes the preprocessing and the second attempt passes."
      className="overflow-hidden rounded-[14px] bg-ink text-paper shadow-[0_40px_80px_-40px_rgb(20_20_18/0.6)]"
    >
      <div className="flex items-center justify-between gap-4 border-b border-paper/10 px-5 py-4 md:px-7">
        <span className="t-label text-paper/60">Example run</span>
        <span
          className={`t-label flex items-center gap-2 rounded-full px-2.5 py-1 transition-colors duration-500 ${
            status.tone === 'error'
              ? 'bg-signal text-ink'
              : status.tone === 'ok'
                ? 'bg-paper text-ink'
                : 'bg-paper/10 text-paper/80'
          }`}
        >
          <span
            className={`size-1.5 rounded-full ${status.tone === 'busy' || status.tone === 'idle' ? 'animate-pulse bg-current' : 'bg-current'}`}
          />
          {status.label}
        </span>
      </div>

      <ol aria-hidden="true" className="px-5 py-6 font-mono text-[12px] leading-[2] md:px-7 md:py-7 md:text-[13.5px]">
        {LINES.map((line, i) => {
          const shown = i <= step
          const base = `block transition-[opacity,transform] duration-700 ease-expo ${shown ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'}`
          if (line.kind === 'meta')
            return (
              <li key={i} className={`${base} flex items-center gap-3 pt-2 text-[11px] tracking-[0.12em] text-paper/45 uppercase first:pt-0`}>
                {line.text}
                <span className="h-px flex-1 bg-paper/10" />
              </li>
            )
          if (line.kind === 'code')
            return (
              <li key={i} className={`${base} truncate`}>
                <span className="mr-3 text-paper/40">{line.prompt}:</span>
                {line.text}
              </li>
            )
          if (line.kind === 'error')
            return (
              <li key={i} className={`${base} text-signal`}>
                {line.text}
              </li>
            )
          if (line.kind === 'agent')
            return (
              <li key={i} className={`${base} text-paper/75`}>
                <span className="mr-3 text-paper/40">agent</span>
                {line.text}
              </li>
            )
          return (
            <li key={i} className={`${base} flex items-center gap-2.5 text-paper`}>
              <svg viewBox="0 0 12 12" width="12" height="12" fill="none" className="text-signal">
                <path d="M1.5 6.5 4.5 9.5 10.5 2.5" stroke="currentColor" strokeWidth="1.6" />
              </svg>
              {line.text}
            </li>
          )
        })}
      </ol>

      <div className="grid grid-cols-3 border-t border-paper/10">
        {STAGES.map((label, i) => (
          <div
            key={label}
            className={`relative px-5 py-4 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors duration-500 md:px-7 ${
              i <= stage ? 'text-paper' : 'text-paper/35'
            } ${i > 0 ? 'border-l border-paper/10' : ''}`}
          >
            <span
              className={`absolute inset-x-0 top-[-1px] h-px origin-left bg-signal transition-transform duration-700 ease-expo ${
                i <= stage ? 'scale-x-100' : 'scale-x-0'
              }`}
            />
            0{i + 1} {label}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Recovery() {
  return (
    <section id="recovery" aria-labelledby="recovery-title" className="bg-paper-2 py-28 md:py-40 lg:py-48">
      <div className="shell grid-12 items-center gap-y-16">
        <div className="col-span-12 md:col-span-10 lg:col-span-5">
          <SectionLabel index="04">Recovery</SectionLabel>
          <RevealHeading
            id="recovery-title"
            className="t-h2 t-h2-tight mt-7"
            parts={['When code breaks,', { br: 'lg' }, { em: 'it reads the error.' }]}
          />
          <p className="t-body mt-8 max-w-[28rem]" data-reveal>
            Generated code fails sometimes. Instead of stopping and handing you a stack trace, the agent
            reads the error, fixes the code and runs it again.
          </p>
        </div>
        <div className="col-span-12 lg:col-start-7 lg:col-span-6" data-reveal>
          <CodeRun />
        </div>
      </div>
    </section>
  )
}
