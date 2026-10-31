import { Broom, ChartLine, ChatCenteredText, Cpu, Cube, Database, Package, Path, SealCheck } from '@phosphor-icons/react'
import { Fragment, useEffect, useRef, useState, type CSSProperties } from 'react'
import Chip from './Chip'
import StepVisual from './StepVisuals'
import RevealHeading from './RevealHeading'
import { PHOTOS } from './media'
import useReducedMotion from './useReducedMotion'

const STEPS = [
  { n: '01', icon: ChatCenteredText, title: 'Describe', who: 'You', text: 'Say what to predict, in plain English.' },
  { n: '02', icon: Database, title: 'Source', who: 'You or agent', text: 'Upload data, or search Kaggle and Hugging Face.' },
  { n: '03', icon: Broom, title: 'Clean', who: 'Agent', text: 'Fixes the data in cells you can read.' },
  { n: '04', icon: Cube, title: 'Model', who: 'Agent', text: 'Picks a model. You approve or redirect.' },
  { n: '05', icon: Cpu, title: 'Train', who: 'Agent', text: 'Writes the code and runs it live.' },
  { n: '06', icon: ChartLine, title: 'Evaluate', who: 'Agent', text: 'Scores the result and saves every round.' },
  { n: '07', icon: Package, title: 'Export', who: 'Agent', text: 'Hands back a bundle that runs.' },
]

const clamp = (v: number) => Math.min(1, Math.max(0, v))

export default function Workflow() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLSpanElement>(null)
  const reduced = useReducedMotion()
  const [pinned, setPinned] = useState(false)
  const [height, setHeight] = useState<number>()
  const [active, setActive] = useState(0)

  // Pin and scroll sideways on large screens; fall back to a swipeable row otherwise.
  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)')
    const apply = () => setPinned(media.matches && !reduced)
    apply()
    media.addEventListener('change', apply)
    return () => media.removeEventListener('change', apply)
  }, [reduced])

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return
    if (!pinned) {
      track.style.transform = ''
      setHeight(undefined)
      return
    }

    let overflow = 0
    let raf = 0
    const update = () => {
      raf = 0
      const rect = section.getBoundingClientRect()
      const distance = rect.height - window.innerHeight
      const p = distance > 0 ? clamp(-rect.top / distance) : 0
      track.style.transform = `translate3d(${(-p * overflow).toFixed(1)}px, 0, 0)`
      if (barRef.current) barRef.current.style.transform = `scaleX(${p.toFixed(4)})`
      setActive(Math.min(STEPS.length - 1, Math.floor(p * STEPS.length)))
    }
    const measure = () => {
      overflow = Math.max(0, track.scrollWidth - window.innerWidth)
      setHeight(window.innerHeight + overflow * 1.1)
      update()
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(track)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', measure)
    }
  }, [pinned])

  return (
    <section
      id="workflow"
      ref={sectionRef}
      aria-labelledby="workflow-title"
      className="relative bg-subtle"
      style={pinned && height ? { height } : undefined}
    >
      <div className={pinned ? 'sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden' : 'py-24 md:py-32'}>
        <div className="shell flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Chip icon={<Path size={15} weight="duotone" />}>Workflow</Chip>
            <RevealHeading
              id="workflow-title"
              className="t-h2 mt-6"
              parts={['Seven steps.', { br: 'md' }, { muted: 'You sign off.' }]}
            />
          </div>
          {pinned && (
            <div className="w-56 pb-2" aria-hidden="true">
              <div className="flex items-baseline justify-between font-mono text-[12px] text-ink-3">
                <span key={active} className="rise-in text-ink">
                  {STEPS[active].n} {STEPS[active].title}
                </span>
                <span>07</span>
              </div>
              <span className="mt-3 block h-[2px] overflow-hidden rounded-full bg-mist">
                <span ref={barRef} className="block h-full origin-left bg-accent" style={{ transform: 'scaleX(0)' }} />
              </span>
            </div>
          )}
        </div>

        <div
          className={
            pinned
              ? 'mt-12'
              : 'mt-12 snap-x snap-mandatory overflow-x-auto overscroll-x-contain pb-4 [scrollbar-width:none] md:mt-16'
          }
        >
          <div
            ref={trackRef}
            className="flex w-max items-stretch px-[max(20px,calc((100vw-1320px)/2+20px))] md:px-[max(32px,calc((100vw-1320px)/2+32px))] lg:px-[max(48px,calc((100vw-1320px)/2+48px))]"
            style={{ willChange: pinned ? 'transform' : undefined }}
          >
            <figure className="relative mr-4 h-[400px] w-[300px] shrink-0 snap-start overflow-hidden rounded-[28px] shadow-card lg:mr-6 lg:h-[400px] lg:w-[400px]">
              <img
                src={PHOTOS.arches.src}
                srcSet={PHOTOS.arches.srcSet}
                sizes="400px"
                alt={PHOTOS.arches.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <figcaption className="absolute inset-x-4 bottom-4 flex items-center gap-2.5 rounded-2xl bg-white/90 px-4 py-3 text-[14px] font-medium text-ink shadow-card backdrop-blur-md">
                <SealCheck size={18} weight="duotone" className="shrink-0 text-accent" />
                Each step waits for your approval
              </figcaption>
            </figure>

            {STEPS.map((step, i) => {
              const Icon = step.icon
              const on = !pinned || i === active
              const lit = pinned && i === active
              const yours = step.who !== 'Agent'
              return (
                <Fragment key={step.n}>
                  {i > 0 && (
                    <div className="relative hidden w-12 shrink-0 items-center justify-center lg:flex" aria-hidden="true">
                      <span className="absolute inset-x-0 top-1/2 border-t border-dashed border-line-strong" />
                      <span
                        className={`relative grid size-8 place-items-center rounded-full bg-white shadow-card ring-1 transition-colors duration-500 ${
                          i <= active ? 'text-accent ring-accent-tint' : 'text-ink-3 ring-line'
                        }`}
                      >
                        <SealCheck size={16} weight="fill" />
                      </span>
                    </div>
                  )}
                  <article
                    data-active={on}
                    className={`group relative mr-4 flex h-[400px] w-[290px] shrink-0 snap-start flex-col rounded-[28px] p-2 ring-1 transition-[background-color,box-shadow,translate,color] duration-700 ease-expo lg:mr-0 lg:h-[400px] lg:w-[330px] ${
                      lit
                        ? '-translate-y-2 bg-ink text-white shadow-[0_40px_80px_-30px_rgb(48_72_255/0.55)] ring-ink'
                        : 'bg-white text-ink shadow-card ring-line'
                    }`}
                  >
                    <div className="wf-visual relative grid h-[230px] place-items-center overflow-hidden rounded-[22px] lg:h-[240px]">
                      <div className="wf-visual-inner relative">
                        <StepVisual index={i} />
                      </div>
                      <span className="absolute top-3.5 left-4 font-mono text-[11px] text-ink-3">{step.n}</span>
                      <span
                        className={`absolute top-3 right-3 rounded-full px-2.5 py-1 text-[11.5px] font-medium shadow-[0_1px_2px_rgb(16_24_40/0.06)] ${
                          yours ? 'bg-accent text-white' : 'bg-white text-ink-2 ring-1 ring-line'
                        }`}
                      >
                        {step.who}
                      </span>
                    </div>
                    <div className="mt-auto px-4 pt-6 pb-4">
                      <div className="flex items-center gap-3">
                        <span
                          className={`grid size-9 place-items-center rounded-xl transition-colors duration-700 ${
                            lit ? 'bg-accent text-white' : 'bg-accent-soft text-accent'
                          }`}
                        >
                          <Icon size={18} weight="duotone" />
                        </span>
                        <h3 className="font-display text-[26px] leading-none font-medium tracking-[-0.035em]">{step.title}</h3>
                      </div>
                      <p
                        className={`mt-3 text-[15px] leading-[1.5] transition-colors duration-700 ${
                          lit ? 'text-white/65' : 'text-ink-2'
                        }`}
                      >
                        {step.text}
                      </p>
                    </div>
                  </article>
                </Fragment>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
