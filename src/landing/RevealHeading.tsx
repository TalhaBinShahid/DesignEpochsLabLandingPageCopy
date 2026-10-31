import { Fragment, type CSSProperties } from 'react'

export type HeadingPart = string | { em: string } | { br: 'all' | 'md' | 'lg' }

type Props = {
  as?: 'h1' | 'h2' | 'h3' | 'p'
  parts: HeadingPart[]
  id?: string
  className?: string
  emClassName?: string
  delay?: number
  /** Colour sentence-ending full stops with the accent. */
  accentStops?: boolean
}

const BREAKS = { all: 'block', md: 'hidden md:block', lg: 'hidden lg:block' } as const

/**
 * A heading whose words rise out of a mask when it enters the viewport.
 * Screen readers get the plain sentence; the animated words are hidden from them.
 */
export default function RevealHeading({
  as: Tag = 'h2',
  parts,
  id,
  className = '',
  emClassName = '',
  delay = 0,
  accentStops = false,
}: Props) {
  const plain = parts
    .map((part) => (typeof part === 'string' ? part : 'em' in part ? part.em : ''))
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()

  let index = 0
  const renderWords = (text: string) =>
    text
      .trim()
      .split(/\s+/)
      .map((word, i) => {
        const style = { '--i': index++ } as CSSProperties
        const stop = accentStops && word.endsWith('.')
        return (
          <Fragment key={i}>
            <span className="w">
              <span style={style}>
                {stop ? word.slice(0, -1) : word}
                {stop && <span className="text-signal">.</span>}
              </span>
            </span>{' '}
          </Fragment>
        )
      })

  return (
    <Tag id={id} className={`split ${className}`} data-split style={{ '--d': `${delay}ms` } as CSSProperties}>
      <span className="sr-only">{plain}</span>
      <span aria-hidden="true">
        {parts.map((part, i) => {
          if (typeof part === 'string') return <Fragment key={i}>{renderWords(part)}</Fragment>
          if ('br' in part) return <span key={i} className={BREAKS[part.br]} />
          return (
            <em key={i} className={`italic ${emClassName}`}>
              {renderWords(part.em)}
            </em>
          )
        })}
      </span>
    </Tag>
  )
}
