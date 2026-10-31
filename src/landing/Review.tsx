import RevealHeading from './RevealHeading'
import ScreenFrame from './ScreenFrame'
import SectionLabel from './SectionLabel'
import { SCREENS } from './media'

const PATHS = [
  { action: 'Approve', result: 'The next step begins' },
  { action: 'Give feedback', result: 'The agent revises and asks again' },
]

export default function Review() {
  return (
    <section id="review" aria-labelledby="review-title" className="pb-28 md:pb-40 lg:pb-48">
      <div className="shell grid-12 items-center gap-y-16">
        <ScreenFrame className="col-span-12 lg:col-span-7" screen={SCREENS.review} fig="Fig. 02" />

        <div className="col-span-12 md:col-span-10 lg:col-start-9 lg:col-span-4">
          <SectionLabel index="03">Approvals</SectionLabel>
          <RevealHeading
            id="review-title"
            className="t-h2 t-h2-tight mt-7"
            parts={['Nothing moves', { em: 'until you say so.' }]}
          />
          <p className="t-body mt-8" data-reveal>
            Each major step stops and waits for you. Approve it, or say what is wrong in chat. The agent
            revises its work and brings it back for another look.
          </p>

          <figure className="mt-12" data-reveal>
            <blockquote className="font-display text-[30px] leading-[1.12] tracking-[-0.02em] italic md:text-[34px]">
              <span className="-ml-[0.42em] text-signal" aria-hidden="true">
                “
              </span>
              Drop customer_id. It leaks the label.
              <span className="text-signal" aria-hidden="true">
                ”
              </span>
            </blockquote>
            <figcaption className="t-label mt-4 text-ink-2">Feedback, in plain English</figcaption>
          </figure>

          <dl className="mt-12 border-t border-line-strong" data-reveal>
            {PATHS.map((path) => (
              <div key={path.action} className="flex items-baseline justify-between gap-6 border-b border-line py-4">
                <dt className="text-[15px] font-medium">{path.action}</dt>
                <dd className="flex items-baseline gap-3 text-right text-[15px] text-ink-2">
                  <svg viewBox="0 0 16 8" width="16" height="8" fill="none" aria-hidden="true" className="shrink-0">
                    <path d="M0 4h14M11 1l3 3-3 3" stroke="currentColor" />
                  </svg>
                  {path.result}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
