import type { CSSProperties } from 'react'
import Button from './Button'
import Figure from './Figure'
import RevealHeading from './RevealHeading'
import { PHOTOS } from './media'

/**
 * Annotation pinned to the lowest point of the dune.
 * Positions are measured on the photo for each frame ratio (4:5, 16:10, 12:5).
 */
function MinLoss() {
  return (
    <div
      aria-hidden="true"
      className="minloss absolute top-[var(--my)] left-[var(--mx)] [--mx:45.3%] [--my:56.8%] md:[--mx:47.5%] md:[--my:57.3%] lg:[--my:60.9%]"
    >
      <span className="minloss-line absolute bottom-0 left-0 h-[64px] w-px origin-bottom bg-paper/90 md:h-[92px]" />
      <span className="minloss-tag absolute bottom-[64px] left-[-1px] flex -translate-y-1 items-center gap-2 rounded-full bg-paper py-1.5 pr-3 pl-2.5 font-mono text-[11px] whitespace-nowrap text-ink shadow-[0_6px_20px_-8px_rgb(20_20_18/0.4)] md:bottom-[92px]">
        <span className="size-1.5 rounded-full bg-signal" />
        min(loss)
      </span>
      <span className="minloss-ring absolute top-0 left-0 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-paper" />
      <span className="minloss-dot absolute top-0 left-0 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-paper bg-signal" />
    </div>
  )
}

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative pt-28 md:pt-36">
      <div className="shell">
        <p className="t-label flex items-center gap-3 text-ink-2" data-reveal="fade" style={delay(100)}>
          <span className="live-dot" aria-hidden="true" />
          Machine learning, run by agents
        </p>

        <RevealHeading
          as="h1"
          id="hero-title"
          delay={120}
          accentStops
          className="t-display mt-7 text-[clamp(3.3rem,9.7vw,10.4rem)] md:mt-8"
          parts={['Describe it in English.', { br: 'all' }, { em: 'Ship it in Python.' }]}
        />

        <div className="grid-12 mt-12 gap-y-12 md:mt-14">
          <div
            className="col-span-12 md:col-span-7 lg:col-start-7 lg:col-span-6 xl:col-start-8 xl:col-span-5"
            data-reveal
            style={delay(650)}
          >
            <p className="max-w-[34rem] text-[19px] leading-[1.5] text-ink-2 md:text-[21px]">
              EpochsLab is a team of AI agents that cleans your data, picks a model, writes and runs the
              training code, and hands back a model that's ready to run. You approve every major step.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Button href="#pricing">Start 14-day free trial</Button>
              <a href="#workflow" className="link-u text-[15px] font-medium">
                See how it works
              </a>
            </div>
          </div>

          <dl
            className="col-span-12 grid grid-cols-2 gap-6 self-end md:col-span-5 md:row-start-1 lg:col-span-4"
            data-reveal
            style={delay(800)}
          >
            {[
              { term: 'Trains with', items: ['scikit-learn', 'PyTorch', 'TensorFlow'] },
              { term: 'Runs on', items: ['Local kernel', 'Kaggle GPUs', 'RunPod GPUs'] },
            ].map((group) => (
              <div key={group.term} className="border-t border-line-strong pt-4">
                <dt className="t-label text-ink-2">{group.term}</dt>
                {group.items.map((item) => (
                  <dd key={item} className="mt-1.5 text-[15px] first-of-type:mt-3">
                    {item}
                  </dd>
                ))}
              </div>
            ))}
          </dl>
        </div>

        <Figure
          className="mt-14 md:mt-16"
          photo={PHOTOS.dune}
          ratio="aspect-[4/5] md:aspect-[16/10] lg:aspect-[12/5]"
          priority
          speed={0.05}
          delay={350}
          fig="Fig. 00"
          caption="Every training run is a search for the lowest point."
          overlay={<MinLoss />}
        />
      </div>
    </section>
  )
}
