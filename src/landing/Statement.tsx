import RevealHeading from './RevealHeading'
import { PHOTOS } from './media'

/** A full-bleed photograph that opens from an inset frame as it scrolls in. */
export default function Statement() {
  return (
    <section aria-labelledby="statement-title" className="py-6 md:py-10">
      <div className="relative h-[78svh] min-h-[520px] overflow-hidden" data-expand>
        <div className="absolute inset-0" data-parallax="0.09">
          <img
            src={PHOTOS.ribs.src}
            srcSet={PHOTOS.ribs.srcSet}
            sizes="100vw"
            alt={PHOTOS.ribs.alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_50%,rgb(255_255_255/0.75),transparent)]" />
        <div className="relative grid h-full place-items-center px-5 text-center">
          <RevealHeading
            id="statement-title"
            className="t-display text-[clamp(3rem,9vw,8.4rem)]"
            mutedClassName="text-accent"
            parts={['Less plumbing.', { br: 'all' }, { muted: 'More models.' }]}
          />
        </div>
      </div>
    </section>
  )
}
