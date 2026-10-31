type Props = { className?: string; markOnly?: boolean }

/** Three bars that shorten like a falling loss curve; the last one carries the accent. */
export function LogoMark({ className = '' }: { className?: string }) {
  return (
    <svg className={className} width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="3.6" width="20" height="3.2" rx="1.6" fill="currentColor" />
      <rect x="2" y="10.4" width="13" height="3.2" rx="1.6" fill="currentColor" />
      <rect x="2" y="17.2" width="6.4" height="3.2" rx="1.6" className="fill-signal" />
    </svg>
  )
}

export default function Logo({ className = '', markOnly = false }: Props) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      {!markOnly && (
        <span className="font-display text-[23px] leading-none tracking-[-0.02em]">
          Epochs<em className="italic">Lab</em>
        </span>
      )}
    </span>
  )
}
