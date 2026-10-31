import type { ReactNode } from 'react'

type Props = { icon?: ReactNode; children: ReactNode; className?: string; tone?: 'light' | 'glass' }

/** Small pill used as a section eyebrow. */
export default function Chip({ icon, children, className = '', tone = 'light' }: Props) {
  const toneClass =
    tone === 'glass'
      ? 'border-white/30 bg-white/10 text-white backdrop-blur-md'
      : 'border-line bg-surface text-ink-2 shadow-[0_1px_2px_rgb(16_24_40/0.05)]'
  return (
    <p
      className={`inline-flex items-center gap-2 rounded-full border py-1.5 pr-3.5 pl-2.5 text-[13px] font-medium ${toneClass} ${className}`}
      data-reveal
    >
      <span className={tone === 'glass' ? 'text-white' : 'text-accent'}>{icon}</span>
      {children}
    </p>
  )
}
