import type { CSSProperties } from 'react'
import Figure from './Figure'
import RevealHeading from './RevealHeading'
import SectionLabel from './SectionLabel'
import { PHOTOS } from './media'

const SPEC = [
  { k: 'Interface', v: 'React 19, Vite and Tailwind CSS v4, with live updates over WebSocket' },
  { k: 'API', v: 'FastAPI' },
  { k: 'Orchestration', v: 'LangGraph, coordinating the agent pipeline' },
  { k: 'Data', v: 'MongoDB and Redis' },
  { k: 'Code execution', v: 'Jupyter kernels' },
  { k: 'Language models', v: 'Azure OpenAI, OpenAI and Google Gemini' },
  { k: 'ML frameworks', v: 'scikit-learn, PyTorch and TensorFlow' },
  { k: 'Training compute', v: 'Local kernel, Kaggle GPUs and RunPod GPUs' },
]

export default function Stack() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="bg-paper-2 py-28 md:py-40 lg:py-48">
      <div className="shell grid-12 gap-y-14">
        <div className="col-span-12 md:col-span-10 lg:col-span-4">
          <SectionLabel index="07">Under the hood</SectionLabel>
          <RevealHeading
            id="stack-title"
            className="t-h2 t-h2-tight mt-7"
            parts={['Built on', { br: 'all' }, { em: 'familiar parts.' }]}
          />
          <p className="t-body mt-8 max-w-[26rem]" data-reveal>
            Well-known tools and model providers, end to end. Everything the agents write for you is plain
            Python you can read.
          </p>
          <Figure
            className="mt-14 hidden lg:block"
            photo={PHOTOS.grid}
            ratio="aspect-[4/5]"
            sizes="30vw"
            speed={0.08}
            fig="Fig. 04"
            caption="Repeatable parts"
          />
        </div>

        <dl className="col-span-12 border-t border-line-strong lg:col-start-6 lg:col-span-7">
          {SPEC.map((row, i) => (
            <div
              key={row.k}
              className="grid grid-cols-12 gap-x-4 border-b border-line py-6 md:py-8"
              data-reveal
              style={{ '--d': `${(i % 4) * 50}ms` } as CSSProperties}
            >
              <dt className="t-label col-span-12 text-ink-2 md:col-span-4 md:pt-2.5">
                <span className="mr-3 text-ink">{String(i + 1).padStart(2, '0')}</span>
                {row.k}
              </dt>
              <dd className="col-span-12 mt-3 text-balance font-display text-[24px] leading-[1.18] tracking-[-0.015em] md:col-span-8 md:mt-0 md:text-[30px]">
                {row.v}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
