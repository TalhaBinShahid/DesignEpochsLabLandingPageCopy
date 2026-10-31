import { ChatsCircle, Eye, Notebook, PencilSimpleLine } from '@phosphor-icons/react'
import type { CSSProperties } from 'react'
import Chip from './Chip'
import RevealHeading from './RevealHeading'
import NotebookDemo from './NotebookDemo'

const FEATURES = [
  { icon: Eye, title: 'Watch it run', text: 'Every cell appears as the agents work.' },
  { icon: PencilSimpleLine, title: 'Edit anything', text: 'Change a cell, rerun, carry on.' },
  { icon: ChatsCircle, title: 'Ask the copilot', text: 'Chat about any cell or error.', tag: 'Pro' },
]

export default function Workspace() {
  return (
    <section id="workspace" aria-labelledby="workspace-title" className="pt-12 pb-24 md:pt-16 md:pb-36">
      <div className="shell">
        <header className="mx-auto flex max-w-[46rem] flex-col items-center text-center">
          <Chip icon={<Notebook size={15} weight="duotone" />}>Workspace</Chip>
          <RevealHeading
            id="workspace-title"
            className="t-h2 mt-6"
            parts={['One live notebook.', { br: 'md' }, { muted: 'Nothing hidden.' }]}
          />
        </header>

        <div className="mt-14 md:mt-20" data-tilt>
          <div className="relative rounded-[30px] bg-gradient-to-b from-white to-subtle p-2 shadow-float ring-1 ring-line md:p-3">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 -top-16 -z-10 h-64 md:-inset-x-10 rounded-full bg-[radial-gradient(closest-side,rgb(48_72_255/0.14),transparent)] blur-2xl"
            />
            <NotebookDemo />
          </div>
        </div>

        <ul className="mx-auto mt-14 grid max-w-[64rem] gap-10 md:mt-20 md:grid-cols-3 md:gap-8">
          {FEATURES.map((feature, i) => {
            const Icon = feature.icon
            return (
              <li
                key={feature.title}
                className="flex flex-col items-center text-center"
                data-reveal
                style={{ '--d': `${i * 90}ms` } as CSSProperties}
              >
                <span className="grid size-12 place-items-center rounded-2xl bg-surface text-accent shadow-card ring-1 ring-line">
                  <Icon size={22} weight="duotone" />
                </span>
                <h3 className="t-h3 mt-5 flex items-center gap-2">
                  {feature.title}
                  {feature.tag && (
                    <span className="rounded-full bg-accent-soft px-2 py-0.5 font-sans text-[11px] font-medium tracking-normal text-accent">
                      {feature.tag}
                    </span>
                  )}
                </h3>
                <p className="mt-2 text-[15px] text-ink-2">{feature.text}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
