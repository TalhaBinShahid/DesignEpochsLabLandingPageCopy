import type { CSSProperties } from 'react'

type Segment = { text: string; em?: boolean }

const SEGMENTS: Segment[] = [
  { text: 'Most of machine learning is' },
  { text: 'not the model.', em: true },
  {
    text: 'It is cleaning columns, reading stack traces and rerunning cells until the numbers settle. EpochsLab hands that work to a team of agents and keeps',
  },
  { text: 'every decision with you.', em: true },
]

export default function Manifesto() {
  let index = 0
  const total = SEGMENTS.reduce((sum, s) => sum + s.text.split(' ').length, 0)

  return (
    <section aria-label="Why EpochsLab" className="py-28 md:py-40 lg:py-52">
      <div className="shell grid-12 gap-y-8">
        <p className="t-label col-span-12 text-ink-2 lg:col-span-2 lg:pt-4" data-reveal="fade">
          A note on the work
        </p>
        <p
          data-scrub
          className="scrub col-span-12 font-display text-[clamp(2rem,4.3vw,4.2rem)] leading-[1.08] tracking-[-0.028em] lg:col-start-3 lg:col-span-10"
          style={{ '--n': total } as CSSProperties}
        >
          {SEGMENTS.map((segment, si) => {
            const words = segment.text.split(' ').map((word, wi) => (
              <span key={wi} className="sw" style={{ '--i': index++ } as CSSProperties}>
                {word}{' '}
              </span>
            ))
            return segment.em ? (
              <em key={si} className="italic">
                {words}
              </em>
            ) : (
              <span key={si}>{words}</span>
            )
          })}
        </p>
      </div>
    </section>
  )
}
