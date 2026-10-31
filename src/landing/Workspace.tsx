import type { CSSProperties } from 'react'
import RevealHeading from './RevealHeading'
import ScreenFrame from './ScreenFrame'
import SectionLabel from './SectionLabel'
import { SCREENS } from './media'

const NOTES = [
  {
    key: 'a',
    title: 'Watch every cell',
    text: 'Code and output land in the notebook as the agents write and run it. Nothing hides behind a progress bar.',
  },
  {
    key: 'b',
    title: 'Edit anything',
    text: 'Change a cell, rerun it and carry on. The notebook is yours as much as theirs.',
  },
  {
    key: 'c',
    title: 'Ask the copilot',
    text: 'Chat with the notebook copilot about a cell, an error or a result.',
    plan: 'Pro and Ultra',
  },
]

export default function Workspace() {
  return (
    <section id="workspace" aria-labelledby="workspace-title" className="pb-28 md:pb-40 lg:pb-52">
      <div className="shell">
        <div className="grid-12 items-end gap-y-8">
          <div className="col-span-12 lg:col-span-7">
            <SectionLabel index="01">The workspace</SectionLabel>
            <RevealHeading
              id="workspace-title"
              className="t-h2 mt-7"
              parts={['A notebook you can', { em: 'watch, edit' }, 'and question.']}
            />
          </div>
          <p className="t-body col-span-12 md:col-span-8 lg:col-start-9 lg:col-span-4" data-reveal>
            Every step runs in a live Jupyter notebook that updates as it happens. You see what the agents
            see, and you can take the keyboard at any point.
          </p>
        </div>

        <ScreenFrame className="mt-14 md:mt-20" screen={SCREENS.workspace} fig="Fig. 01" sizes="100vw" />

        <ol className="grid-12 mt-14 gap-y-10 md:mt-20">
          {NOTES.map((note, i) => (
            <li
              key={note.key}
              className="col-span-12 border-t border-line-strong pt-5 md:col-span-4"
              data-reveal
              style={{ '--d': `${i * 90}ms` } as CSSProperties}
            >
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-mono text-[12px] text-ink-2">{note.key}.</span>
                {note.plan && <span className="t-label text-ink-2">{note.plan}</span>}
              </div>
              <h3 className="mt-6 font-display text-[28px] leading-none tracking-[-0.02em]">{note.title}</h3>
              <p className="mt-4 max-w-[24rem] text-[16px] leading-[1.6] text-ink-2">{note.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
