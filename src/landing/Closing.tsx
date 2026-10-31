import Button from './Button'
import RevealHeading from './RevealHeading'
import SectionLabel from './SectionLabel'
import { PHOTOS } from './media'

export default function Closing() {
  return (
    <section aria-labelledby="closing-title" className="shell pb-6">
      <div className="relative isolate overflow-hidden rounded-[14px] bg-ink" data-reveal="clip">
        <div className="absolute inset-0 -z-10" data-parallax="0.08">
          <img
            src={PHOTOS.ridge.src}
            srcSet={PHOTOS.ridge.srcSet}
            sizes="100vw"
            alt={PHOTOS.ridge.alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-[50%_35%]"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(120%_90%_at_0%_0%,rgb(20_20_18/0.55),rgb(20_20_18/0.1)_55%,transparent_75%)]"
        />

        <div className="flex min-h-[min(92svh,860px)] flex-col justify-between gap-24 px-6 py-10 md:px-12 md:py-14 lg:px-16 lg:py-16">
          <div className="text-paper">
            <SectionLabel index="10" tone="paper">
              Get started
            </SectionLabel>
            <RevealHeading
              id="closing-title"
              accentStops
              className="t-display mt-8 text-[clamp(3.3rem,9.4vw,9.6rem)]"
              parts={['Start with', { br: 'all' }, { em: 'a sentence.' }]}
            />
          </div>

          <div className="grid-12 items-end gap-y-8">
            <p className="col-span-12 max-w-[26rem] text-[18px] leading-[1.5] text-ink md:col-span-7 lg:col-span-5" data-reveal>
              Fourteen days free, with two projects, local training and the export bundle included.
            </p>
            <div className="col-span-12 flex flex-wrap items-center gap-x-6 gap-y-4 md:col-span-5 md:justify-end lg:col-start-8 lg:col-span-5" data-reveal>
              <a href="#pricing" className="link-u text-[15px] font-medium text-ink">
                Compare plans
              </a>
              <Button href="#pricing">Start free trial</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
