import { useState, type CSSProperties } from 'react'
import Figure from './Figure'
import LiveStream from './LiveStream'
import RevealHeading from './RevealHeading'
import SectionLabel from './SectionLabel'
import { PHOTOS } from './media'

const TARGETS = [
  {
    id: 'local',
    name: 'Local kernel',
    label: 'local kernel',
    plan: 'Every plan',
    text: 'The Jupyter kernel behind your notebook. Right for scikit-learn and quick checks.',
  },
  {
    id: 'kaggle',
    name: 'Kaggle GPUs',
    label: 'Kaggle GPU',
    plan: 'Basic and up',
    text: 'Free GPU time on Kaggle, using your own token.',
  },
  {
    id: 'runpod',
    name: 'RunPod GPUs',
    label: 'RunPod GPU',
    plan: 'Pro and up',
    text: 'Cloud GPUs for the larger PyTorch and TensorFlow runs.',
  },
]

export default function Compute() {
  const [active, setActive] = useState('kaggle')
  const target = TARGETS.find((t) => t.id === active) ?? TARGETS[0]

  return (
    <section id="compute" aria-labelledby="compute-title" className="py-28 md:py-40 lg:py-48">
      <div className="shell">
        <div className="grid-12 items-end gap-y-8">
          <div className="col-span-12 lg:col-span-7">
            <SectionLabel index="05">Compute</SectionLabel>
            <RevealHeading id="compute-title" className="t-h2 mt-7" parts={['Train where it', { em: 'makes sense.' }]} />
          </div>
          <p className="t-body col-span-12 md:col-span-8 lg:col-start-9 lg:col-span-4" data-reveal>
            Start on the local kernel, move to free Kaggle GPUs with your own token, or use RunPod GPUs for
            the heavy runs. Output streams back live wherever the code runs.
          </p>
        </div>

        <div className="grid-12 mt-16 gap-y-14 md:mt-24">
          <Figure
            className="col-span-12 md:col-span-6 lg:col-span-5"
            photo={PHOTOS.gpu}
            ratio="aspect-[4/5]"
            sizes="(min-width: 1024px) 40vw, (min-width: 768px) 50vw, 100vw"
            speed={0.07}
            fig="Fig. 03"
            caption="Where the epochs run"
          />

          <div className="col-span-12 md:col-span-6 lg:col-start-7 lg:col-span-6">
            <div role="group" aria-label="Choose a training target" className="border-t border-line-strong" data-reveal>
              {TARGETS.map((t) => {
                const on = t.id === active
                return (
                  <button
                    key={t.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setActive(t.id)}
                    className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-x-4 border-b border-line py-5 text-left md:py-6"
                  >
                    <span
                      aria-hidden="true"
                      className={`grid size-4 place-items-center rounded-full border transition-colors duration-500 ${
                        on ? 'border-ink' : 'border-line-strong group-hover:border-ink'
                      }`}
                    >
                      <span
                        className={`size-2 rounded-full bg-signal transition-transform duration-500 ease-expo ${on ? 'scale-100' : 'scale-0'}`}
                      />
                    </span>
                    <span
                      className={`font-display text-[clamp(1.6rem,2.4vw,2.25rem)] leading-none tracking-[-0.02em] transition-[color,translate] duration-500 ease-expo ${
                        on ? 'text-ink' : 'text-ink-2 group-hover:translate-x-1 group-hover:text-ink'
                      }`}
                    >
                      {t.name}
                    </span>
                    <span className="t-label text-right text-ink-2">{t.plan}</span>
                    <span className="col-start-2 col-span-2 mt-2.5 text-[15px] leading-[1.55] text-ink-2">{t.text}</span>
                  </button>
                )
              })}
            </div>

            <div data-reveal style={{ '--d': '120ms' } as CSSProperties}>
              <LiveStream className="mt-10" target={target.label} />
              <p className="t-label mt-3 text-ink-2">Example output. Values are illustrative.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
