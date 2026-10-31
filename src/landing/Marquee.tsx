import { Asterisk } from '@phosphor-icons/react'

const ITEMS = [
  'scikit-learn',
  'PyTorch',
  'TensorFlow',
  'Jupyter',
  'Kaggle',
  'Hugging Face',
  'RunPod',
  'LangGraph',
  'FastAPI',
  'OpenAI',
  'Azure OpenAI',
  'Google Gemini',
]

export default function Marquee() {
  return (
    <section aria-labelledby="works-with" className="py-16 md:py-24">
      <h2 id="works-with" className="t-mono text-center text-ink-3">
        Works with
      </h2>
      <p className="sr-only">{ITEMS.join(', ')}</p>
      <div className="marquee-mask mt-8 overflow-hidden" aria-hidden="true">
        <ul className="marquee-track flex w-max">
          {[...ITEMS, ...ITEMS].map((item, i) => (
            <li
              key={i}
              className="flex items-center gap-12 pr-12 font-display text-[24px] font-medium tracking-[-0.03em] text-ink-3 md:gap-16 md:pr-16 md:text-[28px]"
            >
              {item}
              <Asterisk size={14} weight="bold" className="text-accent/60" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
