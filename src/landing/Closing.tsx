import { Sparkle } from '@phosphor-icons/react'
import Button from './Button'
import Chip from './Chip'
import RevealHeading from './RevealHeading'
import { PHOTOS } from './media'

export default function Closing() {
  return (
    <section aria-labelledby="closing-title" className="shell pb-8">
      <div className="relative isolate overflow-hidden rounded-[32px] bg-ink" data-reveal="scale">
        <div className="absolute inset-0 -z-10" data-parallax="0.08">
          <img
            src={PHOTOS.glass.src}
            srcSet={PHOTOS.glass.srcSet}
            sizes="100vw"
            alt={PHOTOS.glass.alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/70 via-ink/30 to-transparent" />

        <div className="flex min-h-[560px] flex-col justify-center px-7 py-16 md:min-h-[620px] md:px-14 lg:px-20">
          <Chip tone="glass" className="self-start" icon={<Sparkle size={14} weight="fill" />}>
            14 days free
          </Chip>
          <RevealHeading
            id="closing-title"
            className="t-display mt-7 max-w-[11ch] text-[clamp(3rem,7.6vw,6.8rem)] text-white"
            mutedClassName="text-white/55"
            parts={['Start with', { muted: 'a sentence.' }]}
          />
          <p className="mt-6 max-w-[26rem] text-[18px] leading-[1.5] text-white/75" data-reveal>
            Two projects, local training and the export bundle, on the house.
          </p>
          <div className="mt-9 flex flex-wrap gap-3" data-reveal>
            <Button href="#pricing" variant="light">
              Start free trial
            </Button>
            <Button href="#pricing" variant="glass" arrow={false}>
              Compare plans
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
