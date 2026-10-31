import { useEffect } from 'react'

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value))

/**
 * Drives the page-wide motion:
 * - [data-reveal] and [data-split] get `.is-in` once they enter the viewport
 * - [data-parallax="speed"] layers drift against the scroll (scaled to hide edges)
 * - [data-float="px"] layers drift by a few pixels without scaling
 * - [data-scrub] receives a `--p` scroll progress from 0 to 1
 */
export default function useScrollMotion() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const parallax = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'))
    const floats = Array.from(document.querySelectorAll<HTMLElement>('[data-float]'))
    const scrubs = Array.from(document.querySelectorAll<HTMLElement>('[data-scrub]'))

    let raf = 0
    let started = false
    let observer: IntersectionObserver | null = null

    const progressOf = (rect: DOMRect, vh: number) =>
      (rect.top + rect.height / 2 - vh / 2) / (vh / 2 + rect.height / 2)

    const update = () => {
      raf = 0
      const vh = window.innerHeight
      const still = reduce.matches

      if (!still) {
        for (const el of parallax) {
          const host = el.parentElement
          if (!host) continue
          const rect = host.getBoundingClientRect()
          if (rect.bottom < -50 || rect.top > vh + 50) continue
          const speed = Number(el.dataset.parallax) || 0.06
          const shift = -progressOf(rect, vh) * speed * 100
          el.style.transform = `translate3d(0, ${shift.toFixed(3)}%, 0) scale(${(1 + speed * 2.2).toFixed(3)})`
        }

        const widthFactor = Math.min(1, window.innerWidth / 1440)
        for (const el of floats) {
          const rect = el.getBoundingClientRect()
          if (rect.bottom < -50 || rect.top > vh + 50) continue
          const amplitude = (Number(el.dataset.float) || 20) * widthFactor
          const shift = -progressOf(rect, vh) * amplitude
          el.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0)`
        }
      }

      for (const el of scrubs) {
        const rect = el.getBoundingClientRect()
        const p = still ? 1 : clamp((vh * 0.85 - rect.top) / (vh * 0.4 + rect.height))
        el.style.setProperty('--p', p.toFixed(4))
      }
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    const start = () => {
      if (started) return
      started = true
      // A fully clipped element reports no intersection, so clip reveals watch their parent instead.
      const targets = new Map<Element, Element[]>()
      document.querySelectorAll('[data-reveal], [data-split]').forEach((el) => {
        const watched = el.getAttribute('data-reveal') === 'clip' && el.parentElement ? el.parentElement : el
        targets.set(watched, [...(targets.get(watched) ?? []), el])
      })
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue
            targets.get(entry.target)?.forEach((el) => el.classList.add('is-in'))
            observer?.unobserve(entry.target)
          }
        },
        { rootMargin: '0px 0px -6% 0px', threshold: 0.01 },
      )
      targets.forEach((_, watched) => observer?.observe(watched))
      onScroll()
    }

    // Wait for the display face so headings don't reveal mid-swap.
    const fallback = window.setTimeout(start, 1400)
    document.fonts?.ready.then(() => {
      window.clearTimeout(fallback)
      start()
    })

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    reduce.addEventListener('change', onScroll)

    return () => {
      window.clearTimeout(fallback)
      cancelAnimationFrame(raf)
      observer?.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      reduce.removeEventListener('change', onScroll)
    }
  }, [])
}
