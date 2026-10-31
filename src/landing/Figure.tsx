import type { CSSProperties, ReactNode } from 'react'
import type { Photo } from './media'

type Props = {
  photo: Photo
  ratio: string
  sizes?: string
  fig?: string
  caption?: string
  speed?: number
  priority?: boolean
  className?: string
  imgClassName?: string
  delay?: number
  /** Rendered inside the moving image layer, so it stays pinned to the photo. */
  overlay?: ReactNode
}

/** Full-bleed editorial photograph with a clip reveal and gentle parallax. */
export default function Figure({
  photo,
  ratio,
  sizes = '100vw',
  fig,
  caption,
  speed = 0.06,
  priority = false,
  className = '',
  imgClassName = '',
  delay = 0,
  overlay,
}: Props) {
  return (
    <figure className={className}>
      <div
        className={`plate relative overflow-hidden rounded-[10px] bg-mat ${ratio}`}
        data-reveal="clip"
        style={{ '--d': `${delay}ms` } as CSSProperties}
      >
        <div className="absolute inset-0" data-parallax={speed}>
          <img
            src={photo.src}
            srcSet={photo.srcSet}
            sizes={sizes}
            alt={photo.alt}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            decoding="async"
            className={`h-full w-full object-cover ${imgClassName}`}
          />
          {overlay}
        </div>
      </div>
      {(fig || caption) && (
        <figcaption className="mt-4 flex items-baseline justify-between gap-6 border-t border-line pt-3">
          <span className="t-label shrink-0 text-ink-2">{fig}</span>
          <span className="text-right text-[13px] leading-[1.45] text-ink-2">{caption}</span>
        </figcaption>
      )}
    </figure>
  )
}
