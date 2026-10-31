import { ArrowRight } from '@phosphor-icons/react'
import { useRef, type MouseEvent, type ReactNode } from 'react'

type Props = {
  href: string
  children: ReactNode
  variant?: 'primary' | 'dark' | 'light' | 'glass'
  size?: 'sm' | 'md'
  arrow?: boolean
  icon?: ReactNode
  className?: string
  onClick?: () => void
}

const MAX_PULL = 6

/** Pill button with an arrow swap and a slight magnetic pull towards the cursor. */
export default function Button({
  href,
  children,
  variant = 'primary',
  size = 'md',
  arrow = true,
  icon,
  className = '',
  onClick,
}: Props) {
  const ref = useRef<HTMLAnchorElement>(null)

  const onMove = (event: MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current
    if (!el || !window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return
    const rect = el.getBoundingClientRect()
    const dx = ((event.clientX - rect.left) / rect.width - 0.5) * 2
    const dy = ((event.clientY - rect.top) / rect.height - 0.5) * 2
    el.style.translate = `${(dx * MAX_PULL).toFixed(1)}px ${(dy * MAX_PULL * 0.6).toFixed(1)}px`
  }
  const onLeave = () => {
    if (ref.current) ref.current.style.translate = ''
  }

  return (
    <a
      ref={ref}
      href={href}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClick}
      className={`btn btn-${variant} ${size === 'sm' ? 'btn-sm' : ''} ${className}`}
    >
      {icon}
      <span>{children}</span>
      {arrow && (
        <span className="btn-arrow" aria-hidden="true">
          <ArrowRight size={16} weight="bold" />
          <ArrowRight size={16} weight="bold" />
        </span>
      )}
    </a>
  )
}
