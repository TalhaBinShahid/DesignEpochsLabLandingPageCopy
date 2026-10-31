import {
  ArrowUp,
  Broom,
  ChartLine,
  ChatCenteredText,
  Cpu,
  Cube,
  Database,
  Package,
  PlayCircle,
  Sparkle,
} from '@phosphor-icons/react'
import { Fragment, useEffect, useState, type CSSProperties } from 'react'
import Button from './Button'
import { PHOTOS } from './media'
import useInView from './useInView'
import useReducedMotion from './useReducedMotion'

const PIPELINE = [
  { icon: ChatCenteredText, label: 'Describe' },
  { icon: Database, label: 'Source' },
  { icon: Broom, label: 'Clean' },
  { icon: Cube, label: 'Model' },
  { icon: Cpu, label: 'Train' },
  { icon: ChartLine, label: 'Evaluate' },
  { icon: Package, label: 'Export' },
]

const PROMPT = 'Predict which customers will churn next quarter'
const DONE = PIPELINE.length

/** Prompt types itself, then each agent step lights up in turn. Loops while visible. */
function PipelineDemo() {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.35 })
  const reduced = useReducedMotion()
  const [typed, setTyped] = useState(0)
  const [stage, setStage] = useState(-1)

  useEffect(() => {
    if (reduced) {
      setTyped(PROMPT.length)
      setStage(DONE)
    }
  }, [reduced])

  useEffect(() => {
    if (!inView || reduced) return
    let delay: number
    let next: () => void
    if (typed < PROMPT.length) {
      delay = typed === 0 ? 900 : 32
      next = () => setTyped((t) => t + 1)
    } else if (stage < DONE) {
      delay = stage === -1 ? 500 : 720
      next = () => setStage((s) => s + 1)
    } else {
      delay = 3400
      next = () => {
        setTyped(0)
        setStage(-1)
      }
    }
    const timer = window.setTimeout(next, delay)
    return () => window.clearTimeout(timer)
  }, [typed, stage, inView, reduced])

  const progress = Math.max(0, Math.min(1, stage / (PIPELINE.length - 1)))
  const finished = stage >= DONE

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Example: the prompt 'Predict which customers will churn next quarter' moves through seven agent steps, from Describe to Export."
      className="absolute inset-x-3 bottom-3 sm:inset-x-6 sm:bottom-6 lg:inset-x-auto lg:bottom-10 lg:left-1/2 lg:w-[780px] lg:-translate-x-1/2"
    >
      <div aria-hidden="true" className="rounded-[22px] bg-white/90 p-2 shadow-float ring-1 ring-black/[0.06] backdrop-blur-xl">
        <div className="flex items-center gap-3 rounded-2xl bg-subtle/80 py-2 pr-2 pl-3.5">
          <Sparkle size={18} weight="fill" className="shrink-0 text-accent" />
          <p className="min-w-0 flex-1 truncate text-left text-[14px] text-ink sm:text-[15px]">
            {PROMPT.slice(0, typed)}
            {!finished && <span className="caret" />}
            {typed === 0 && <span className="text-ink-3">Describe a machine-learning task</span>}
          </p>
          <span
            className={`grid size-9 shrink-0 place-items-center rounded-xl transition-colors duration-500 ${
              typed === PROMPT.length ? 'bg-accent text-white' : 'bg-mist text-ink-3'
            }`}
          >
            <ArrowUp size={16} weight="bold" />
          </span>
        </div>

        <div className="px-3 pt-4 pb-2 sm:px-4">
          <div className="mb-4 flex items-center justify-between">
            <span className="t-mono text-ink-3">Agent pipeline</span>
            <span
              key={finished ? 'done' : stage >= 0 ? 'run' : 'idle'}
              className="rise-in flex items-center gap-2 text-[12px] font-medium text-ink-2"
            >
              {finished ? (
                <>
                  <Package size={14} weight="duotone" className="text-accent" />
                  churn-model/ ready to run
                </>
              ) : stage >= 0 ? (
                <>
                  <span className="live-dot" /> {PIPELINE[stage].label}
                </>
              ) : (
                <span className="text-ink-3">Waiting for a task</span>
              )}
            </span>
          </div>

          <div className="relative flex justify-between">
            <span className="absolute inset-x-[18px] top-[17px] h-[2px] overflow-hidden rounded-full bg-mist sm:inset-x-[20px] sm:top-[19px]">
              <span
                className="absolute inset-0 origin-left rounded-full bg-accent transition-transform duration-700 ease-quart"
                style={{ transform: `scaleX(${progress})` }}
              />
            </span>
            {PIPELINE.map((step, i) => {
              const Icon = step.icon
              const state = i < stage ? 'done' : i === stage ? 'active' : 'idle'
              return (
                <div key={step.label} className="relative z-10 flex flex-col items-center gap-2">
                  <span
                    className={`grid size-9 place-items-center rounded-full border transition-all duration-500 ease-expo sm:size-10 ${
                      state === 'active'
                        ? 'scale-110 border-accent bg-accent text-white shadow-[0_0_0_6px_rgb(48_72_255/0.14)]'
                        : state === 'done' || finished
                          ? 'border-accent-tint bg-accent-soft text-accent'
                          : 'border-line bg-white text-ink-3'
                    }`}
                  >
                    <Icon size={18} weight={state === 'idle' && !finished ? 'regular' : 'duotone'} />
                  </span>
                  <span
                    className={`hidden text-[11.5px] font-medium transition-colors duration-500 sm:block ${
                      state === 'active' ? 'text-ink' : 'text-ink-3'
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

const LINE_ONE = 'Describe it in English.'
const LINE_TWO = 'Ship it in Python.'
const CHAR_STAGGER = 26

/**
 * Line one rises in letter by letter out of a blur; line two then writes itself
 * in with a soft wipe, and a slow ultramarine shine passes over it every few seconds.
 */
function HeroTitle() {
  let index = 0
  const words = LINE_ONE.split(' ')
  const totalChars = LINE_ONE.replace(/ /g, '').length
  const wipeDelay = 140 + totalChars * CHAR_STAGGER + 120

  return (
    <h1
      id="hero-title"
      data-split
      className="hero-title t-display text-[clamp(2.9rem,8.4vw,7.5rem)]"
      style={{ '--d': '140ms', '--wipe-delay': `${wipeDelay}ms` } as CSSProperties}
    >
      <span className="sr-only">
        {LINE_ONE} {LINE_TWO}
      </span>
      <span aria-hidden="true" className="block">
        {words.map((word, wi) => (
          <Fragment key={wi}>
            <span className="inline-block whitespace-nowrap">
              {[...word].map((char, ci) => (
                <span key={ci} className="ch" style={{ '--i': index++ } as CSSProperties}>
                  {char}
                </span>
              ))}
            </span>
            {wi < words.length - 1 && ' '}
          </Fragment>
        ))}
      </span>
      <span aria-hidden="true" className="block">
        <span className="hero-line2">{LINE_TWO}</span>
      </span>
    </h1>
  )
}

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden pt-36 md:pt-48">
      <div aria-hidden="true" className="hero-grid absolute inset-x-0 top-0 -z-10 h-[900px]" />
      <div
        aria-hidden="true"
        className="glow-drift absolute top-[-320px] left-1/2 -z-10 h-[640px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(48_72_255/0.16),transparent)] blur-2xl"
      />

      <div className="shell flex flex-col items-center text-center">
        <HeroTitle />

        <p
          className="mt-7 max-w-[34rem] text-[18px] leading-[1.5] text-ink-2 md:text-[20px]"
          data-reveal
          style={{ '--d': '900ms' } as CSSProperties}
        >
          AI agents clean your data, train the model and export code that runs. You approve every step.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-3" data-reveal style={{ '--d': '1050ms' } as CSSProperties}>
          <Button href="#pricing">Start free trial</Button>
          <Button
            href="#workflow"
            variant="light"
            arrow={false}
            icon={<PlayCircle size={18} weight="fill" className="text-accent" aria-hidden="true" />}
          >
            See how it works
          </Button>
        </div>
      </div>

      <div className="shell mt-16 md:mt-20">
        <div
          className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-mist shadow-float sm:aspect-[16/11] lg:aspect-[2.2/1]"
          data-reveal="scale"
          style={{ '--d': '450ms' } as CSSProperties}
        >
          <div className="absolute inset-0" data-parallax="0.05">
            <img
              src={PHOTOS.dune.src}
              srcSet={PHOTOS.dune.srcSet}
              sizes="100vw"
              alt={PHOTOS.dune.alt}
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover object-[50%_40%]"
            />
          </div>
          <PipelineDemo />
        </div>
      </div>
    </section>
  )
}
