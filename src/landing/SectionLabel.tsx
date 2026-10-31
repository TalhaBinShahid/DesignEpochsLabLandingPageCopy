import type { ReactNode } from 'react'

type Props = { index: string; children: ReactNode; className?: string; tone?: 'ink' | 'paper' }

export default function SectionLabel({ index, children, className = '', tone = 'ink' }: Props) {
  const muted = tone === 'paper' ? 'text-paper/70' : 'text-ink-2'
  const strong = tone === 'paper' ? 'text-paper' : 'text-ink'
  const rule = tone === 'paper' ? 'bg-paper/40' : 'bg-line-strong'
  return (
    <p className={`t-label flex items-center gap-3 ${muted} ${className}`} data-reveal="fade">
      <span className={strong}>({index})</span>
      <span className={`h-px w-10 ${rule}`} aria-hidden="true" />
      {children}
    </p>
  )
}
