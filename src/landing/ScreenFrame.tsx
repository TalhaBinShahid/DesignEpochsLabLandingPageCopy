import type { Screen } from './media'

type Props = { screen: Screen; className?: string; sizes?: string }

/**
 * Soft matted frame for product screenshots. The image is anchored to the top
 * and never scaled, so a real 16:10 screenshot drops straight in.
 */
export default function ScreenFrame({ screen, className = '', sizes = '100vw' }: Props) {
  return (
    <figure className={className}>
      <div className="rounded-[30px] bg-gradient-to-b from-white to-subtle p-2.5 shadow-float ring-1 ring-line md:p-3.5">
        <div className="overflow-hidden rounded-[22px] ring-1 ring-line">
          <img
            src={screen.src}
            srcSet={screen.srcSet}
            sizes={sizes}
            alt={screen.alt}
            loading="lazy"
            decoding="async"
            className="block aspect-[16/10] w-full object-cover object-top"
          />
        </div>
      </div>
      <figcaption className="sr-only">{screen.caption}</figcaption>
    </figure>
  )
}
