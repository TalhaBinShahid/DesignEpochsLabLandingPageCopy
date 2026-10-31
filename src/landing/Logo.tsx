type MarkProps = { size?: number; className?: string }

/**
 * The EpochsLab mark: an open orbit and an inner arc that spiral in on a single
 * point, like epochs converging on a trained model. The rings counter-rotate on hover.
 */
export function LogoMark({ size = 26, className = '' }: MarkProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <g className="logo-ring logo-ring-outer">
        <circle
          cx="14"
          cy="14"
          r="11.25"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeDasharray="56.94 13.75"
          transform="rotate(-10 14 14)"
        />
      </g>
      <g className="logo-ring logo-ring-inner">
        <circle
          cx="14"
          cy="14"
          r="6.1"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeDasharray="21.29 17.04"
          transform="rotate(215 14 14)"
        />
      </g>
      <circle cx="14" cy="14" r="2.15" className="fill-accent" />
    </svg>
  )
}

type Props = { className?: string; tone?: 'ink' | 'white' }

export default function Logo({ className = '', tone = 'ink' }: Props) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${tone === 'white' ? 'text-white' : 'text-ink'} ${className}`}>
      <LogoMark />
      <span className="font-display text-[19px] leading-none font-semibold tracking-[-0.035em]">
        Epochs<span className={tone === 'white' ? 'text-white/60' : 'text-ink-3'}>Lab</span>
      </span>
    </span>
  )
}
