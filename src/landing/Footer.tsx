import Logo from './Logo'
import { NAV_LINKS } from './Nav'
import { PHOTO_CREDITS } from './media'

const PLANS = ['Free Trial', 'Basic', 'Pro', 'Ultra']

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="overflow-hidden pt-20 md:pt-28">
      <div className="shell">
        <div className="grid-12 gap-y-12">
          <div className="col-span-12 md:col-span-6 lg:col-span-5">
            <Logo />
            <p className="mt-6 max-w-[22rem] text-[15px] leading-[1.6] text-ink-2">
              Agentic machine learning, from a plain-English task to a model that's ready to run.
            </p>
          </div>
          <nav aria-label="Footer" className="col-span-6 md:col-span-3 lg:col-start-8 lg:col-span-2">
            <p className="t-label text-ink-2">Product</p>
            <ul className="mt-5 space-y-2.5 text-[15px]">
              {[...NAV_LINKS, { href: '#faq', label: 'Questions' }].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="link-u">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="col-span-6 md:col-span-3 lg:col-span-3">
            <p className="t-label text-ink-2">Plans</p>
            <ul className="mt-5 space-y-2.5 text-[15px]">
              {PLANS.map((plan) => (
                <li key={plan}>
                  <a href="#pricing" className="link-u">
                    {plan}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="mt-20 pb-[0.1em] font-display text-[clamp(4.5rem,21.6vw,19.5rem)] leading-[0.74] font-light tracking-[-0.055em] whitespace-nowrap select-none md:mt-28"
          data-reveal
        >
          Epochs<em className="italic">Lab</em>
        </p>

        <div className="mt-10 flex flex-col gap-3 border-t border-line py-6 text-[13px] text-ink-2 md:flex-row md:items-baseline md:justify-between md:gap-8">
          <span className="t-label">© {year} EpochsLab</span>
          <span className="leading-[1.5]">Photography on Unsplash by {PHOTO_CREDITS.join(', ')}.</span>
          <a href="#top" className="t-label link-u self-start md:self-auto">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  )
}
