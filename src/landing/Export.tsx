import type { CSSProperties } from 'react'
import RevealHeading from './RevealHeading'
import SectionLabel from './SectionLabel'

const ROUNDS = [
  { id: '01', score: 0.58 },
  { id: '02', score: 0.71 },
  { id: '03', score: 0.9, best: true },
  { id: '04', score: 0.77 },
  { id: '05', score: 0.84 },
]

const FILES = [
  { name: 'model', note: 'The trained model, from scikit-learn, PyTorch or TensorFlow' },
  { name: 'preprocess.py', note: 'The cleaning steps, as code' },
  { name: 'inference.py', note: 'Loads the model and returns predictions' },
  { name: 'requirements.txt', note: 'Everything it needs to install' },
]

function FileIcon({ folder = false }: { folder?: boolean }) {
  return folder ? (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true">
      <path d="M1.5 3.5h4.2l1.5 1.6h7.3v7.4h-13z" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  ) : (
    <svg viewBox="0 0 16 16" width="16" height="16" fill="none" aria-hidden="true">
      <path d="M3.5 1.5h6l3 3v10h-9z M9.5 1.5v3h3" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

export default function Export() {
  return (
    <section id="export" aria-labelledby="export-title" className="pb-28 md:pb-40 lg:pb-48">
      <div className="shell grid-12 gap-y-16">
        <div className="col-span-12 md:col-span-10 lg:col-span-5">
          <SectionLabel index="06">Export</SectionLabel>
          <RevealHeading
            id="export-title"
            className="t-h2 t-h2-tight mt-7"
            parts={['Keep every round.', { br: 'lg' }, { em: 'Ship the best one.' }]}
          />
          <p className="t-body mt-8 max-w-[28rem]" data-reveal>
            Every evaluation round is saved, so a weaker retrain never replaces a stronger model. Export
            the round you want as a bundle that runs on its own.
          </p>

          <figure className="mt-14" data-reveal>
            <ol className="space-y-3.5" aria-label="Five saved evaluation rounds; round 03 scored best">
              {ROUNDS.map((round, i) => (
                <li key={round.id} className="grid grid-cols-[4.75rem_1fr_3.5rem] items-center gap-4">
                  <span className={`font-mono text-[12px] ${round.best ? 'text-ink' : 'text-ink-2'}`}>Round {round.id}</span>
                  <span className="relative h-2.5 overflow-hidden rounded-full bg-line">
                    <span
                      className={`round-bar absolute inset-y-0 left-0 rounded-full ${round.best ? 'bg-signal' : 'bg-ink/70'}`}
                      style={{ '--v': round.score, '--d': `${300 + i * 90}ms` } as CSSProperties}
                    />
                  </span>
                  <span className="t-label text-right text-ink">{round.best ? 'Best' : ''}</span>
                </li>
              ))}
            </ol>
            <figcaption className="t-label mt-6 text-ink-2">Best-round export on Pro and Ultra</figcaption>
          </figure>
        </div>

        <div className="col-span-12 lg:col-start-7 lg:col-span-6" data-reveal>
          <div className="overflow-hidden rounded-[14px] bg-mat">
            <div className="flex items-center justify-between gap-4 px-6 pt-6 pb-5 md:px-8 md:pt-8">
              <span className="flex items-center gap-2.5 font-mono text-[14px]">
                <FileIcon folder />
                churn-model/
              </span>
              <span className="t-label text-ink-2">Export bundle</span>
            </div>
            <ul className="mx-3 mb-3 overflow-hidden rounded-[10px] bg-paper md:mx-4 md:mb-4">
              {FILES.map((file) => (
                <li
                  key={file.name}
                  className="group flex flex-col gap-1.5 border-b border-line px-5 py-5 transition-colors duration-300 last:border-b-0 hover:bg-paper-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 md:px-6"
                >
                  <span className="flex items-center gap-3 font-mono text-[15px] text-ink">
                    <span className="text-ink-2 transition-colors duration-300 group-hover:text-signal-deep">
                      <FileIcon />
                    </span>
                    {file.name}
                  </span>
                  <span className="pl-7 text-[14px] leading-[1.5] text-ink-2 sm:pl-0 sm:text-right">{file.note}</span>
                </li>
              ))}
            </ul>
            <div className="bg-ink px-6 py-5 font-mono text-[12.5px] leading-[2] text-paper/85 md:px-8 md:text-[13px]">
              <p>
                <span className="mr-3 text-signal">$</span>pip install -r requirements.txt
              </p>
              <p>
                <span className="mr-3 text-signal">$</span>python inference.py
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
