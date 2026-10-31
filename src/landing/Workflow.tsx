import { useEffect, useRef, useState, type CSSProperties } from 'react'
import RevealHeading from './RevealHeading'
import SectionLabel from './SectionLabel'

const STEPS = [
  {
    n: '01',
    title: 'Describe',
    who: 'You',
    text: 'Write the task in plain English, the way you would brief a colleague.',
  },
  {
    n: '02',
    title: 'Source',
    who: 'You or the agent',
    text: 'Upload a dataset, or let the agent find one on Kaggle or Hugging Face.',
  },
  {
    n: '03',
    title: 'Clean',
    who: 'Agent',
    text: 'The data is cleaned in the notebook, in cells you can read and change.',
  },
  {
    n: '04',
    title: 'Choose',
    who: 'Agent',
    text: 'A model is picked for the task and the data. Approve it, or ask for another.',
  },
  {
    n: '05',
    title: 'Train',
    who: 'Agent',
    text: 'Training code is written and run on the compute you choose, with output streaming live.',
  },
  {
    n: '06',
    title: 'Evaluate',
    who: 'Agent',
    text: 'The result is scored, and every evaluation round is saved.',
  },
  {
    n: '07',
    title: 'Export',
    who: 'Agent',
    text: 'You get the model with preprocess.py, inference.py and requirements.txt.',
  },
]

export default function Workflow() {
  const [active, setActive] = useState(0)
  const listRef = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const rows = listRef.current?.querySelectorAll<HTMLElement>('[data-step]')
    if (!rows) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.step))
        }
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    rows.forEach((row) => observer.observe(row))
    return () => observer.disconnect()
  }, [])

  const current = STEPS[active]

  return (
    <section id="workflow" aria-labelledby="workflow-title" className="py-28 md:py-40 lg:py-48">
      <div className="shell grid-12 gap-y-16">
        <div className="col-span-12 lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
          <SectionLabel index="02">Workflow</SectionLabel>
          <RevealHeading
            id="workflow-title"
            className="t-h2 t-h2-tight mt-7"
            parts={['From one sentence', { br: 'lg' }, { em: 'to a saved model.' }]}
          />
          <p className="t-body mt-8 max-w-[27rem]" data-reveal>
            A LangGraph pipeline coordinates a team of agents. Each major step pauses for your approval
            before the next one starts.
          </p>

          <div className="mt-16 hidden items-end gap-5 lg:flex" aria-hidden="true">
            <span
              key={current.n}
              className="num-in font-display text-[8.5rem] leading-[0.78] font-light tracking-[-0.05em] tabular-nums"
            >
              {current.n}
            </span>
            <span className="pb-1 font-mono text-[11px] leading-[1.6] tracking-[0.12em] text-ink-2 uppercase">
              of 07
              <br />
              <span className="text-ink">{current.title}</span>
            </span>
          </div>
        </div>

        <ol ref={listRef} className="col-span-12 lg:col-start-7 lg:col-span-6">
          {STEPS.map((step, i) => (
            <li
              key={step.n}
              data-step={i}
              data-active={i === active}
              className="step relative grid grid-cols-6 gap-x-4 border-t border-line py-8 last:border-b md:gap-x-6 md:py-10"
              data-reveal
              style={{ '--d': `${(i % 3) * 60}ms` } as CSSProperties}
            >
              <span className="step-n col-span-1 pt-2.5 font-mono text-[12px] text-ink-2 transition-colors duration-500">
                {step.n}
              </span>
              <h3 className="step-title t-h3 col-span-5 transition-transform duration-700 ease-expo md:col-span-2">
                {step.title}
              </h3>
              <div className="col-span-5 col-start-2 mt-4 md:col-span-3 md:col-start-auto md:mt-1">
                <p className="text-[16px] leading-[1.6] text-ink-2">{step.text}</p>
                <p className="t-label mt-4 flex items-center gap-2 text-ink-2">
                  <span
                    className={`size-1.5 rounded-full ${step.who === 'Agent' ? 'bg-ink' : 'bg-signal'}`}
                    aria-hidden="true"
                  />
                  {step.who}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
