import { List, X } from '@phosphor-icons/react'
import { useEffect, useRef, useState, type CSSProperties, type FocusEvent, type MouseEvent } from 'react'
import Button from './Button'
import Logo from './Logo'

export const NAV_LINKS = [
  { href: '#workspace', label: 'Workspace' },
  { href: '#workflow', label: 'Workflow' },
  { href: '#features', label: 'Features' },
  { href: '#pricing', label: 'Pricing' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)
  const listRef = useRef<HTMLUListElement>(null)

  // Glide the shared hover pill to whichever link is hovered or focused.
  const movePill = (event: FocusEvent<HTMLAnchorElement> | MouseEvent<HTMLAnchorElement>) => {
    const list = listRef.current
    if (!list) return
    const link = event.currentTarget
    const fresh = !list.hasAttribute('data-hover')
    list.style.setProperty('--pill-x', `${link.offsetLeft}px`)
    list.style.setProperty('--pill-w', `${link.offsetWidth}px`)
    // Enter in place the first time, then slide between links.
    list.toggleAttribute('data-fresh', fresh)
    list.setAttribute('data-hover', '')
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    const onResize = () => window.innerWidth >= 1024 && setOpen(false)
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    document.body.style.overflow = 'hidden'
    firstLinkRef.current?.focus({ preventScroll: true })
    return () => {
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
      document.body.style.overflow = ''
    }
  }, [open])

  const solid = scrolled || open

  return (
    <header className="intro-fade fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5">
      <div
        className={`mx-auto flex h-14 max-w-[1240px] items-center justify-between rounded-full pr-2 pl-5 transition-[background-color,box-shadow,backdrop-filter] duration-500 ${
          solid
            ? 'bg-white/90 shadow-[0_0_0_1px_rgb(11_13_18/0.06),0_12px_32px_-16px_rgb(16_24_40/0.25)] backdrop-blur-xl'
            : 'bg-transparent'
        }`}
      >
        <a href="#top" aria-label="EpochsLab, back to top" className="rounded-md" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul
            ref={listRef}
            className="nav-list relative flex items-center gap-1 text-[14px] font-medium"
            onMouseLeave={() => listRef.current?.removeAttribute('data-hover')}
          >
            <li aria-hidden="true" className="nav-pill" />
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onMouseEnter={movePill}
                  onFocus={movePill}
                  onBlur={() => listRef.current?.removeAttribute('data-hover')}
                  className="nav-link relative block rounded-full px-4 py-2 text-ink-2 transition-colors duration-300 hover:text-ink focus-visible:text-ink"
                >
                  <span className="sr-only">{link.label}</span>
                  <span className="nav-roll" aria-hidden="true">
                    {link.label.split('').map((ch, i) => (
                      <span key={i} style={{ '--i': i } as CSSProperties}>
                        {ch}
                      </span>
                    ))}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5">
          <Button href="#pricing" size="sm" variant="dark" className="btn-shine hidden sm:inline-flex">
            Start free trial
          </Button>
          <button
            ref={toggleRef}
            type="button"
            className="grid size-10 place-items-center rounded-full text-ink transition-[background-color,scale] duration-300 hover:bg-ink/[0.06] active:scale-90 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            {open ? <X size={20} aria-hidden="true" /> : <List size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        inert={!open}
        className={`fixed inset-x-3 top-[4.75rem] rounded-3xl border border-line bg-white/95 p-3 shadow-float backdrop-blur-xl transition-[opacity,transform,visibility] duration-500 ease-expo md:inset-x-5 lg:hidden ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
        }`}
      >
        <nav aria-label="Mobile">
          <ul>
            {NAV_LINKS.map((link, i) => (
              <li
                key={link.href}
                className={`transition-[opacity,transform] duration-700 ease-expo ${open ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}
                style={{ transitionDelay: open ? `${60 + i * 45}ms` : '0ms' } as CSSProperties}
              >
                <a
                  ref={i === 0 ? firstLinkRef : undefined}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-2xl px-4 py-4 font-display text-[26px] font-medium tracking-[-0.03em] hover:bg-subtle"
                >
                  {link.label}
                  <span className="font-mono text-[11px] text-ink-3">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>
          <Button href="#pricing" className="mt-2 w-full" onClick={() => setOpen(false)}>
            Start free trial
          </Button>
        </nav>
      </div>
    </header>
  )
}
