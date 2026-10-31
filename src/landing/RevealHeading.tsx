import { Fragment, type CSSProperties } from 'react'

export type HeadingPart = string | { muted: string } | { accent: string } | { br: 'all' | 'md' | 'lg' }

type Props = {
  as?: 'h1' | 'h2' | 'h3' | 'p'
  parts: HeadingPart[]
  id?: string
  className?: string
  mutedClassName?: string
  delay?: number
}

const BREAKS = { all: 'block', md: 'hidden md:block', lg: 'hidden lg:block' } as const

/**
 * Heading whose words rise out of a soft blur when it enters the viewport.
 * Screen readers get the plain sentence; the animated words are hidden from them.
 */
export default function RevealHeading({
  as: Tag = 'h2',
  parts,
  id,
  className = '',
  mutedClassName = 'text-ink-3',
  delay = 0,
}: Props) {
  const plain = parts
    .map((part) => (typeof part === 'string' ? part : 'muted' in part ? part.muted : 'accent' in part ? part.accent : ''))
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()

  let index = 0
  const renderWords = (text: string) =>
    text
      .trim()
      .split(/\s+/)
      .map((word, i) => (
        <Fragment key={i}>
          <span className="w">
            <span style={{ '--i': index++ } as CSSProperties}>{word}</span>
          </span>{' '}
        </Fragment>
      ))

  return (
    <Tag id={id} className={`split ${className}`} data-split style={{ '--d': `${delay}ms` } as CSSProperties}>
      <span className="sr-only">{plain}</span>
      <span aria-hidden="true">
        {parts.map((part, i) => {
          if (typeof part === 'string') return <Fragment key={i}>{renderWords(part)}</Fragment>
          if ('br' in part) return <span key={i} className={BREAKS[part.br]} />
          if ('muted' in part)
            return (
              <span key={i} className={mutedClassName}>
                {renderWords(part.muted)}
              </span>
            )
          return (
            <span key={i} className="text-accent">
              {renderWords(part.accent)}
            </span>
          )
        })}
      </span>
    </Tag>
  )
}
