import { useEffect } from 'react'

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value))

/**
 * Page-wide motion:
 * - [data-reveal] and [data-split] get `.is-in` once they enter the viewport
 * - [data-parallax="speed"] layers drift against the scroll (scaled to hide edges)
 * - [data-float="px"] layers drift by a few pixels without scaling
 * - [data-tilt] lays back in 3D and rises flat as it scrolls into view
 * - [data-expand] opens from an inset frame to full width as it scrolls into view
 */
export default function useScrollMotion() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const parallax = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'))
    const floats = Array.from(document.querySelectorAll<HTMLElement>('[data-float]'))
    const tilts = Array.from(document.querySelectorAll<HTMLElement>('[data-tilt]'))
    const expands = Array.from(document.querySelectorAll<HTMLElement>('[data-expand]'))

    let raf = 0
    let started = false
    let observer: IntersectionObserver | null = null

    const centreOffset = (rect: DOMRect, vh: number) =>
      (rect.top + rect.height / 2 - vh / 2) / (vh / 2 + rect.height / 2)

    // Read every rect first, then write, so the browser lays out once per frame instead of per element.
    const visible = (rect: DOMRect, vh: number) => rect.bottom >= -50 && rect.top <= vh + 50
    const update = () => {
      raf = 0
      if (reduce.matches) return
      const vh = window.innerHeight
      const vw = window.innerWidth

      const parallaxRects = parallax.map((el) => el.parentElement?.getBoundingClientRect())
      const floatRects = floats.map((el) => el.getBoundingClientRect())
      const tiltRects = tilts.map((el) => el.getBoundingClientRect())
      const expandRects = expands.map((el) => el.getBoundingClientRect())

      parallax.forEach((el, i) => {
        const rect = parallaxRects[i]
        if (!rect || !visible(rect, vh)) return
        const speed = Number(el.dataset.parallax) || 0.06
        const shift = -centreOffset(rect, vh) * speed * 100
        el.style.transform = `translate3d(0, ${shift.toFixed(3)}%, 0) scale(${(1 + speed * 2.2).toFixed(3)})`
      })

      const widthFactor = Math.min(1, vw / 1440)
      floats.forEach((el, i) => {
        const rect = floatRects[i]
        if (!visible(rect, vh)) return
        const amplitude = (Number(el.dataset.float) || 20) * widthFactor
        el.style.transform = `translate3d(0, ${(-centreOffset(rect, vh) * amplitude).toFixed(2)}px, 0)`
      })

      tilts.forEach((el, i) => {
        const rect = tiltRects[i]
        if (!visible(rect, vh)) return
        const p = clamp((vh - rect.top) / (vh * 0.85))
        const eased = 1 - Math.pow(1 - p, 3)
        el.style.transform = `perspective(1800px) rotateX(${((1 - eased) * 16).toFixed(2)}deg) scale(${(0.9 + 0.1 * eased).toFixed(4)})`
      })

      expands.forEach((el, i) => {
        const rect = expandRects[i]
        if (!visible(rect, vh)) return
        const p = clamp((vh - rect.top) / (vh * 0.9))
        const eased = 1 - Math.pow(1 - p, 2)
        const side = (1 - eased) * (vw < 768 ? 4 : 9)
        const top = (1 - eased) * 4
        const radius = 18 + (1 - eased) * 22
        el.style.clipPath = `inset(${top.toFixed(2)}% ${side.toFixed(2)}% ${top.toFixed(2)}% ${side.toFixed(2)}% round ${radius.toFixed(1)}px)`
      })
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    const start = () => {
      if (started) return
      started = true
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue
            entry.target.classList.add('is-in')
            observer?.unobserve(entry.target)
          }
        },
        { rootMargin: '0px 0px -6% 0px', threshold: 0.01 },
      )
      document.querySelectorAll('[data-reveal], [data-split]').forEach((el) => observer?.observe(el))
      onScroll()
    }

    // Reveals begin once the loader has lifted (it already waits for fonts).
    const fallback = window.setTimeout(start, 6000)
    const onLoaded = () => {
      window.clearTimeout(fallback)
      start()
    }
    if (document.documentElement.dataset.loaded) onLoaded()
    else window.addEventListener('epochs:loaded', onLoaded, { once: true })

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    reduce.addEventListener('change', onScroll)

    return () => {
      window.clearTimeout(fallback)
      window.removeEventListener('epochs:loaded', onLoaded)
      cancelAnimationFrame(raf)
      observer?.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      reduce.removeEventListener('change', onScroll)
    }
  }, [])
}
