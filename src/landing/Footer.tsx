import Logo from './Logo'
import { NAV_LINKS } from './Nav'
import { PHOTO_CREDITS } from './media'

const PLANS = ['Free Trial', 'Basic', 'Pro', 'Ultra']

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="overflow-hidden pt-16 md:pt-24">
      <div className="shell">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6 lg:col-span-5">
            <Logo />
            <p className="mt-5 max-w-[20rem] text-[15px] leading-[1.6] text-ink-2">From a sentence to a model that runs.</p>
          </div>
          <nav aria-label="Footer" className="md:col-span-3 lg:col-start-8 lg:col-span-2">
            <p className="t-mono text-ink-3">Product</p>
            <ul className="mt-5 space-y-3 text-[15px] text-ink-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="link-u hover:text-ink">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-3 lg:col-span-3">
            <p className="t-mono text-ink-3">Plans</p>
            <ul className="mt-5 space-y-3 text-[15px] text-ink-2">
              {PLANS.map((plan) => (
                <li key={plan}>
                  <a href="#pricing" className="link-u hover:text-ink">
                    {plan}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="mt-16 bg-gradient-to-b from-ink/[0.16] to-ink/[0.02] bg-clip-text py-[0.06em] text-center font-display text-[clamp(3rem,17.5vw,16.5rem)] leading-[0.9] font-semibold tracking-[-0.06em] whitespace-nowrap text-transparent select-none md:mt-24"
          data-reveal
        >
          EpochsLab
        </p>

        <div className="flex flex-col gap-3 border-t border-line py-6 text-[13px] text-ink-3 md:flex-row md:items-center md:justify-between md:gap-8">
          <span>© {year} EpochsLab</span>
          <span className="leading-[1.5]">Photography on Unsplash by {PHOTO_CREDITS.join(', ')}.</span>
          <a href="#top" className="link-u self-start text-ink-2 md:self-auto">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  )
}
