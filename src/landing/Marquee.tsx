import { Cloud, CloudArrowUp, Database, OpenAiLogo, type Icon as PhosphorIcon } from '@phosphor-icons/react'
import type { CSSProperties } from 'react'
import {
  siFastapi,
  siGooglegemini,
  siHuggingface,
  siJupyter,
  siLanggraph,
  siPytorch,
  siScikitlearn,
  siTensorflow,
  type SimpleIcon,
} from 'simple-icons'

type Item = { name: string; brand?: SimpleIcon; icon?: PhosphorIcon }

// Brands without a usable square mark get a neutral glyph instead of an imitation.
const ITEMS: Item[] = [
  { name: 'scikit-learn', brand: siScikitlearn },
  { name: 'PyTorch', brand: siPytorch },
  { name: 'TensorFlow', brand: siTensorflow },
  { name: 'Jupyter', brand: siJupyter },
  { name: 'Kaggle', icon: Database },
  { name: 'Hugging Face', brand: siHuggingface },
  { name: 'RunPod', icon: CloudArrowUp },
  { name: 'LangGraph', brand: siLanggraph },
  { name: 'FastAPI', brand: siFastapi },
  { name: 'OpenAI', icon: OpenAiLogo },
  { name: 'Azure OpenAI', icon: Cloud },
  { name: 'Google Gemini', brand: siGooglegemini },
]

function Mark({ item }: { item: Item }) {
  if (item.brand) {
    return (
      <svg viewBox="0 0 24 24" className="size-7 shrink-0 fill-current md:size-8" aria-hidden="true">
        <path d={item.brand.path} />
      </svg>
    )
  }
  const Icon = item.icon!
  return <Icon className="size-7 shrink-0 md:size-8" weight="duotone" aria-hidden="true" />
}

export default function Marquee() {
  return (
    <section aria-labelledby="works-with" className="py-16 md:py-24">
      <h2 id="works-with" className="t-mono text-center text-ink-3">
        Works with
      </h2>
      <p className="sr-only">{ITEMS.map((item) => item.name).join(', ')}</p>
      <div className="marquee-mask mt-9 overflow-hidden" aria-hidden="true">
        <ul className="marquee-track flex w-max">
          {[...ITEMS, ...ITEMS].map((item, i) => (
            <li
              key={i}
              className="group flex items-center gap-3 pr-14 text-ink-3 md:gap-3.5 md:pr-20"
              style={{ '--brand': item.brand ? `#${item.brand.hex}` : 'var(--color-accent)' } as CSSProperties}
            >
              <span className="transition-[color,transform] duration-500 ease-expo group-hover:scale-110 group-hover:text-[var(--brand)]">
                <Mark item={item} />
              </span>
              <span className="font-display text-[22px] font-medium tracking-[-0.03em] whitespace-nowrap transition-colors duration-300 group-hover:text-ink md:text-[26px]">
                {item.name}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
