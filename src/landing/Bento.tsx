import {
  ArrowsClockwise,
  CheckCircle,
  Cpu,
  Cloud,
  Desktop,
  FilePy,
  FileText,
  Folder,
  Cube,
  Lightning,
  Package,
  SealCheck,
  SquaresFour,
  Trophy,
  Wrench,
} from '@phosphor-icons/react'
import { useEffect, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react'
import Chip from './Chip'
import LiveStream from './LiveStream'
import RevealHeading from './RevealHeading'
import { PHOTOS, SCREENS } from './media'
import useInView from './useInView'
import useReducedMotion from './useReducedMotion'

/** Steps a looping sequence forward while the element is on screen. */
function useSequence(durations: number[], active: boolean, reduced: boolean) {
  const [step, setStep] = useState(0)
  useEffect(() => {
    if (reduced) setStep(durations.length - 1)
  }, [reduced, durations.length])
  useEffect(() => {
    if (!active || reduced) return
    const timer = window.setTimeout(() => setStep((s) => (s + 1) % durations.length), durations[step])
    return () => window.clearTimeout(timer)
  }, [step, active, reduced, durations])
  return step
}

const spotlight = (event: MouseEvent<HTMLElement>) => {
  const rect = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
  event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
}

type TileProps = {
  icon: ReactNode
  title: string
  text: string
  className?: string
  children: ReactNode
  delay?: number
  /** Let the visual stretch to fill the tile height. */
  fill?: boolean
}

function Tile({ icon, title, text, className = '', children, delay = 0, fill = false }: TileProps) {
  return (
    <article
      onMouseMove={spotlight}
      className={`card spot flex flex-col overflow-hidden ${className}`}
      data-reveal
      style={{ '--d': `${delay}ms` } as CSSProperties}
    >
      <div className="p-7 md:p-8">
        <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent">{icon}</span>
        <h3 className="t-h3 mt-5">{title}</h3>
        <p className="mt-1.5 text-[15px] leading-[1.5] text-ink-2">{text}</p>
      </div>
      <div className={fill ? 'relative flex flex-1 flex-col' : 'relative mt-auto'}>{children}</div>
    </article>
  )
}

/* ---------- Approvals ---------- */

const FEEDBACK = 'Drop customer_id. It leaks the label.'
const APPROVAL_STEPS = [900, 1500, 1600, 1500, 3200]

function ApprovalVisual() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.4 })
  const reduced = useReducedMotion()
  const step = useSequence(APPROVAL_STEPS, inView, reduced)

  return (
    <div ref={ref} className="relative mx-3 mb-3 h-[320px] overflow-hidden rounded-[18px] md:h-[340px]" aria-hidden="true">
      <img
        src={SCREENS.review.src}
        srcSet={SCREENS.review.srcSet}
        sizes="(min-width: 1024px) 50vw, 100vw"
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent" />
      <div className="absolute inset-x-4 bottom-4 flex flex-col gap-2.5 md:inset-x-6 md:bottom-6">
        <p
          className={`ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-ink px-4 py-2.5 text-[14px] text-white shadow-float transition-all duration-700 ease-expo ${
            step >= 1 ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
          }`}
        >
          {FEEDBACK}
        </p>
        <p
          className={`flex w-fit max-w-[85%] items-center gap-2 rounded-2xl rounded-bl-md bg-white px-4 py-2.5 text-[14px] text-ink shadow-float transition-all duration-700 ease-expo ${
            step >= 2 ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
          }`}
        >
          {step >= 3 ? (
            <>
              <CheckCircle size={17} weight="fill" className="shrink-0 text-accent" /> Revised. Ready for review.
            </>
          ) : (
            <>
              <ArrowsClockwise size={17} className="shrink-0 animate-spin text-accent [animation-duration:1.6s]" /> Revising
              the cleaning step
            </>
          )}
        </p>
        <span
          className={`flex items-center gap-1.5 self-start rounded-full bg-accent px-3 py-1.5 text-[12.5px] font-medium text-white shadow-accent transition-all duration-700 ease-expo ${
            step >= 4 ? 'scale-100 opacity-100' : 'scale-90 opacity-0'
          }`}
        >
          <SealCheck size={15} weight="fill" /> Step approved
        </span>
      </div>
    </div>
  )
}

/* ---------- Self-healing code ---------- */

const CODE_STEPS = [700, 1300, 900, 1000, 900, 3000]

function CodeVisual() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.4 })
  const reduced = useReducedMotion()
  const step = useSequence(CODE_STEPS, inView, reduced)
  const status = step < 1 ? 'Running' : step < 2 ? 'Error' : step < 4 ? 'Fixing' : step < 5 ? 'Retrying' : 'Passed'
  const line = (shown: boolean) =>
    `block truncate transition-[opacity,translate] duration-500 ease-expo ${shown ? 'translate-x-0 opacity-100' : '-translate-x-1.5 opacity-0'}`

  return (
    <div ref={ref} className="mx-3 mb-3 flex flex-1 flex-col overflow-hidden rounded-[18px] bg-ink text-white" aria-hidden="true">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
        <span className="font-mono text-[11px] tracking-[0.08em] text-white/50 uppercase">Example run</span>
        <span
          className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-medium transition-colors duration-500 ${
            status === 'Error' ? 'bg-[#ff6b6b]/15 text-[#ff8f8f]' : status === 'Passed' ? 'bg-accent text-white' : 'bg-white/10 text-white/80'
          }`}
        >
          {status === 'Passed' ? <CheckCircle size={13} weight="fill" /> : <span className="size-1.5 animate-pulse rounded-full bg-current" />}
          {status}
        </span>
      </div>
      <ol className="space-y-1 px-5 py-4 font-mono text-[12px] leading-[1.75] md:text-[12.5px]">
        <li className={line(true)}>
          <span className="mr-3 text-white/35">[14]</span>model.fit(X, y)
        </li>
        <li className={`${line(step >= 1)} text-[#ff8f8f]`}>ValueError: could not convert string to float: 'N/A'</li>
        <li className={`${line(step >= 2)} text-white/70`}>
          <span className="mr-3 text-white/35">agent</span>reading the traceback
        </li>
        <li className={`${line(step >= 3)} text-white/70`}>
          <span className="mr-3 text-white/35">agent</span>patch: cast to numeric, fill the median
        </li>
        <li className={line(step >= 4)}>
          <span className="mr-3 text-white/35">[15]</span>model.fit(X, y)
        </li>
        <li className={`${line(step >= 5)} flex items-center gap-2`}>
          <CheckCircle size={14} weight="fill" className="text-[#7d8cff]" /> fit complete
        </li>
      </ol>
    </div>
  )
}

/* ---------- Compute ---------- */

const TARGETS = [
  { id: 'local', name: 'Local kernel', label: 'local kernel', icon: Desktop, plan: 'All plans' },
  { id: 'kaggle', name: 'Kaggle GPU', label: 'Kaggle GPU', icon: Lightning, plan: 'Basic+' },
  { id: 'runpod', name: 'RunPod GPU', label: 'RunPod GPU', icon: Cloud, plan: 'Pro+' },
]

function ComputeTile() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.3 })
  const reduced = useReducedMotion()
  const [active, setActive] = useState(1)
  const [auto, setAuto] = useState(true)

  useEffect(() => {
    if (!inView || reduced || !auto) return
    const timer = window.setInterval(() => setActive((a) => (a + 1) % TARGETS.length), 9000)
    return () => window.clearInterval(timer)
  }, [inView, reduced, auto])

  return (
    <article
      ref={ref}
      onMouseMove={spotlight}
      className="card spot grid overflow-hidden lg:col-span-12 lg:grid-cols-12"
      data-reveal
    >
      <div className="relative m-3 min-h-[300px] overflow-hidden rounded-[18px] lg:col-span-5 lg:mr-0">
        <div className="absolute inset-0" data-parallax="0.06">
          <img
            src={PHOTOS.hardware.src}
            srcSet={PHOTOS.hardware.srcSet}
            sizes="(min-width: 1024px) 40vw, 100vw"
            alt={PHOTOS.hardware.alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-x-3 bottom-3 flex flex-col gap-1.5 rounded-2xl bg-white/85 p-1.5 shadow-float backdrop-blur-xl" role="group" aria-label="Training target">
          {TARGETS.map((t, i) => {
            const Icon = t.icon
            const on = i === active
            return (
              <button
                key={t.id}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setActive(i)
                  setAuto(false)
                }}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[14px] font-medium transition-colors duration-300 ${
                  on ? 'bg-white text-ink shadow-card ring-1 ring-line' : 'text-ink-2 hover:text-ink'
                }`}
              >
                <span
                  className={`grid size-7 place-items-center rounded-lg transition-colors duration-300 ${on ? 'bg-accent text-white' : 'bg-subtle text-ink-3'}`}
                >
                  <Icon size={15} weight="duotone" />
                </span>
                {t.name}
                <span className="ml-auto text-[12px] font-normal text-ink-3">{t.plan}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="flex flex-col p-7 md:p-8 lg:col-span-7 lg:pl-10">
        <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent">
          <Cpu size={20} weight="duotone" />
        </span>
        <h3 className="t-h3 mt-5">Train anywhere. Watch it live.</h3>
        <p className="mt-1.5 text-[15px] leading-[1.5] text-ink-2">Local kernel, free Kaggle GPUs or RunPod.</p>
        <LiveStream className="mt-7 lg:mt-auto" target={TARGETS[active].label} />
      </div>
    </article>
  )
}

/* ---------- Rounds ---------- */

const ROUNDS = [0.58, 0.71, 0.9, 0.77, 0.84]

function RoundsVisual() {
  return (
    <ol className="my-auto space-y-3 px-7 pb-8 md:px-8" aria-label="Five saved evaluation rounds; round 03 scored best">
      {ROUNDS.map((score, i) => {
        const best = score === Math.max(...ROUNDS)
        return (
          <li key={i} className="grid grid-cols-[4.5rem_1fr_1.5rem] items-center gap-3">
            <span className={`font-mono text-[12px] ${best ? 'text-ink' : 'text-ink-3'}`}>Round 0{i + 1}</span>
            <span className="relative h-7 overflow-hidden rounded-lg bg-subtle">
              <span
                className={`round-bar absolute inset-y-0 left-0 rounded-lg ${best ? 'bg-accent' : 'bg-mist'}`}
                style={{ '--v': score, '--d': `${200 + i * 110}ms` } as CSSProperties}
              />
            </span>
            {best ? <Trophy size={18} weight="duotone" className="text-accent" /> : <span />}
          </li>
        )
      })}
    </ol>
  )
}

/* ---------- Export ---------- */

const FILES = [
  { name: 'model', note: 'Trained model', icon: Cube },
  { name: 'preprocess.py', note: 'Cleaning steps', icon: FilePy },
  { name: 'inference.py', note: 'Load and predict', icon: FilePy },
  { name: 'requirements.txt', note: 'Dependencies', icon: FileText },
]

function ExportVisual() {
  return (
    <div className="mx-3 mb-3 overflow-hidden rounded-[18px] bg-subtle ring-1 ring-line">
      <div className="flex items-center gap-2 px-5 pt-4 pb-3 font-mono text-[13px] text-ink">
        <Folder size={17} weight="duotone" className="text-accent" />
        churn-model/
      </div>
      <ul className="mx-2 overflow-hidden rounded-xl bg-white ring-1 ring-line">
        {FILES.map((file, i) => {
          const Icon = file.icon
          return (
            <li
              key={file.name}
              className="file-row flex items-center gap-3 border-b border-line px-4 py-3 last:border-b-0"
              style={{ '--d': `${250 + i * 120}ms` } as CSSProperties}
            >
              <Icon size={18} weight="duotone" className="shrink-0 text-ink-3" />
              <span className="font-mono text-[13px] text-ink">{file.name}</span>
              <span className="ml-auto text-[13px] text-ink-3">{file.note}</span>
            </li>
          )
        })}
      </ul>
      <p className="px-5 py-3.5 font-mono text-[12.5px] text-ink-2">
        <span className="mr-2 text-accent">$</span>python inference.py
      </p>
    </div>
  )
}

export default function Bento() {
  return (
    <section id="features" aria-labelledby="features-title" className="py-24 md:py-36">
      <div className="shell">
        <header className="mx-auto flex max-w-[46rem] flex-col items-center text-center">
          <Chip icon={<SquaresFour size={15} weight="duotone" />}>Capabilities</Chip>
          <RevealHeading
            id="features-title"
            className="t-h2 mt-6"
            parts={['Built for', { muted: 'the whole loop.' }]}
          />
        </header>

        <div className="mt-14 grid gap-4 md:mt-20 md:gap-5 lg:grid-cols-12">
          <Tile
            className="lg:col-span-7"
            icon={<SealCheck size={20} weight="duotone" />}
            title="Nothing moves without you."
            text="Approve each step, or redirect it in chat."
          >
            <ApprovalVisual />
          </Tile>
          <Tile
            className="lg:col-span-5"
            delay={80}
            icon={<Wrench size={20} weight="duotone" />}
            title="Fixes its own errors."
            text="Reads the traceback, patches, runs again."
            fill
          >
            <CodeVisual />
          </Tile>

          <ComputeTile />

          <Tile
            className="lg:col-span-5"
            icon={<Trophy size={20} weight="duotone" />}
            title="Every round, saved."
            text="Export the best one on Pro and Ultra."
            fill
          >
            <RoundsVisual />
          </Tile>
          <Tile
            className="lg:col-span-7"
            delay={80}
            icon={<Package size={20} weight="duotone" />}
            title="Ships as plain Python."
            text="Model, preprocessing, inference and requirements."
          >
            <ExportVisual />
          </Tile>
        </div>
      </div>
    </section>
  )
}
