import type { Screen } from './media'

type Props = { screen: Screen; fig: string; className?: string; sizes?: string }

/**
 * Matted frame for product screenshots. The image is anchored top-centre
 * and never scaled, so a real 16:10 screenshot drops straight in.
 */
export default function ScreenFrame({ screen, fig, className = '', sizes = '(min-width: 1024px) 60vw, 100vw' }: Props) {
  return (
    <figure className={className}>
      <div className="plate relative overflow-hidden rounded-[14px] bg-mat" data-reveal="clip">
        <div className="p-[3.5%]">
          <div
            className="overflow-hidden rounded-[8px] shadow-[0_1px_2px_rgb(20_20_18/0.08),0_30px_70px_-30px_rgb(20_20_18/0.45)]"
            data-float="22"
          >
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
      </div>
      <figcaption className="mt-4 flex items-baseline justify-between gap-6 border-t border-line pt-3">
        <span className="t-label shrink-0 text-ink-2">{fig}</span>
        <span className="text-right text-[13px] leading-[1.45] text-ink-2">{screen.caption}</span>
      </figcaption>
    </figure>
  )
}
