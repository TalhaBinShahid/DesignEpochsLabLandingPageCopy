import { useId, useState } from 'react'
import RevealHeading from './RevealHeading'
import SectionLabel from './SectionLabel'

const FAQS = [
  {
    q: 'Do I need my own dataset?',
    a: 'No. Upload one if you have it, or describe what you need and the agent searches Kaggle and Hugging Face. Dataset search is included from the Basic plan.',
  },
  {
    q: 'Can I change what the agents do?',
    a: 'Yes. Each major step waits for your approval. Give feedback in chat and the agent revises its work, or edit the notebook yourself.',
  },
  {
    q: 'Where does training run?',
    a: 'On the local kernel, on free Kaggle GPUs with your own token, or on RunPod cloud GPUs. The output streams back live in every case.',
  },
  {
    q: 'Which frameworks can it use?',
    a: 'scikit-learn, PyTorch and TensorFlow. The Free Trial covers scikit-learn models, and the paid plans include all three.',
  },
  {
    q: 'What happens when generated code fails?',
    a: 'The agent reads the error, fixes the code and runs it again, so you are not left copying stack traces into a search bar.',
  },
  {
    q: 'What do I get when I export?',
    a: 'A bundle with the trained model, preprocess.py, inference.py and requirements.txt. Every evaluation round is saved, and Pro and Ultra let you export the best one.',
  },
  {
    q: 'Which language models power the agents?',
    a: 'Azure OpenAI, OpenAI and Google Gemini.',
  },
]

function Item({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  const id = useId()
  return (
    <li className="border-b border-line">
      <h3>
        <button
          type="button"
          id={`${id}-q`}
          aria-expanded={open}
          aria-controls={`${id}-a`}
          onClick={onToggle}
          className="group flex w-full items-center justify-between gap-8 py-6 text-left md:py-7"
        >
          <span className="font-display text-[22px] leading-[1.2] tracking-[-0.015em] transition-transform duration-700 ease-expo group-hover:translate-x-1 md:text-[27px]">
            {q}
          </span>
          <span
            aria-hidden="true"
            className={`relative grid size-9 shrink-0 place-items-center rounded-full border transition-colors duration-500 ${
              open ? 'border-ink bg-ink text-paper' : 'border-line-strong group-hover:border-ink'
            }`}
          >
            <span className="absolute h-px w-3 bg-current" />
            <span
              className={`absolute h-3 w-px bg-current transition-transform duration-500 ease-expo ${open ? 'scale-y-0' : 'scale-y-100'}`}
            />
          </span>
        </button>
      </h3>
      <div
        id={`${id}-a`}
        role="region"
        aria-labelledby={`${id}-q`}
        inert={!open}
        className={`grid transition-[grid-template-rows] duration-700 ease-expo ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
      >
        <div className="overflow-hidden">
          <p className="max-w-[40rem] pb-8 text-[16px] leading-[1.65] text-ink-2 md:text-[17px]">{a}</p>
        </div>
      </div>
    </li>
  )
}

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section id="faq" aria-labelledby="faq-title" className="pb-28 md:pb-40 lg:pb-48">
      <div className="shell grid-12 gap-y-12">
        <div className="col-span-12 lg:col-span-4">
          <SectionLabel index="09">Questions</SectionLabel>
          <RevealHeading id="faq-title" className="t-h2 mt-7" parts={['Asked,', { em: 'answered.' }]} />
        </div>
        <ul className="col-span-12 border-t border-line-strong lg:col-start-6 lg:col-span-7" data-reveal>
          {FAQS.map((item, i) => (
            <Item key={item.q} {...item} open={open === i} onToggle={() => setOpen(open === i ? null : i)} />
          ))}
        </ul>
      </div>
    </section>
  )
}
