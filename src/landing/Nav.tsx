import { useEffect, useRef, useState, type CSSProperties } from 'react'
import Button from './Button'
import Logo from './Logo'

export const NAV_LINKS = [
  { href: '#workspace', label: 'Workspace' },
  { href: '#workflow', label: 'Workflow' },
  { href: '#compute', label: 'Compute' },
  { href: '#export', label: 'Export' },
  { href: '#pricing', label: 'Pricing' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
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
    <header
      className={`intro-fade fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-500 ${
        solid ? 'border-line bg-paper/85 backdrop-blur-md' : 'border-transparent'
      }`}
    >
      <div className="shell flex h-16 items-center justify-between md:h-[72px]">
        <a href="#top" aria-label="EpochsLab, back to top" className="rounded-sm" onClick={() => setOpen(false)}>
          <Logo />
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-9 text-[14px]">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="link-u text-ink-2 hover:text-ink">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button href="#pricing" size="sm" className="hidden sm:inline-flex">
            Start free trial
          </Button>
          <button
            ref={toggleRef}
            type="button"
            className="relative grid size-11 place-items-center rounded-full lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <span
              aria-hidden="true"
              className={`absolute h-px w-5 bg-ink transition-transform duration-500 ease-expo ${
                open ? 'rotate-45' : '-translate-y-[4px]'
              }`}
            />
            <span
              aria-hidden="true"
              className={`absolute h-px w-5 bg-ink transition-transform duration-500 ease-expo ${
                open ? '-rotate-45' : 'translate-y-[4px]'
              }`}
            />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        inert={!open}
        className={`fixed inset-x-0 top-16 bottom-0 bg-paper transition-[opacity,visibility] duration-500 md:top-[72px] lg:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <nav aria-label="Mobile" className="shell flex h-full flex-col justify-between pt-10 pb-10">
          <ul className="space-y-1">
            {NAV_LINKS.map((link, i) => (
              <li
                key={link.href}
                className={`border-b border-line transition-[opacity,transform] duration-700 ease-expo ${
                  open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
                style={{ transitionDelay: open ? `${80 + i * 50}ms` : '0ms' } as CSSProperties}
              >
                <a
                  ref={i === 0 ? firstLinkRef : undefined}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline justify-between py-4 font-display text-[40px] leading-none tracking-[-0.03em]"
                >
                  {link.label}
                  <span className="font-mono text-[11px] tracking-[0.12em] text-ink-2">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>
          <Button href="#pricing" className="w-full">
            Start free trial
          </Button>
        </nav>
      </div>
    </header>
  )
}
