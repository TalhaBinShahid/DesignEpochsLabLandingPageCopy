import type { ReactNode } from 'react'

type Props = {
  href: string
  children: ReactNode
  variant?: 'ink' | 'line' | 'paper' | 'signal'
  size?: 'sm' | 'md'
  className?: string
}

function Arrow() {
  return (
    <svg viewBox="0 0 14 14" width="14" height="14" fill="none" aria-hidden="true">
      <path d="M1 7h11.5M8 2.5 12.5 7 8 11.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export default function Button({ href, children, variant = 'ink', size = 'md', className = '' }: Props) {
  const variantClass = variant === 'ink' ? '' : `btn-${variant}`
  const sizeClass = size === 'sm' ? 'btn-sm' : ''
  return (
    <a href={href} className={`btn ${variantClass} ${sizeClass} ${className}`}>
      <span>{children}</span>
      <span className="btn-arrow" aria-hidden="true">
        <Arrow />
        <Arrow />
      </span>
    </a>
  )
}
