import Button from './Button'
import RevealHeading from './RevealHeading'
import SectionLabel from './SectionLabel'

type Plan = {
  name: string
  price: string
  period: string
  blurb: string
  cta: string
  features: string[]
  popular?: boolean
}

const PLANS: Plan[] = [
  {
    name: 'Free Trial',
    price: '$0',
    period: 'for 14 days',
    blurb: 'Run the whole loop on a small project.',
    cta: 'Start free trial',
    features: ['2 projects', '1 GB storage', '1 pipeline at a time', 'Local training', 'scikit-learn models', 'Export bundle'],
  },
  {
    name: 'Basic',
    price: '$100',
    period: 'per month',
    blurb: 'For steady work on real datasets.',
    cta: 'Choose Basic',
    features: ['10 projects', '10 GB storage', '5 concurrent pipelines', 'Kaggle GPU training', 'All frameworks', 'Dataset search'],
  },
  {
    name: 'Pro',
    price: '$300',
    period: 'per month',
    blurb: 'For heavier models and faster iteration.',
    cta: 'Choose Pro',
    popular: true,
    features: [
      '50 projects',
      '50 GB storage',
      '20 concurrent pipelines',
      'RunPod GPU training',
      'Best-round export',
      'Notebook copilot',
      'Priority support',
    ],
  },
  {
    name: 'Ultra',
    price: '$500',
    period: 'per month',
    blurb: 'For labs that never stop training.',
    cta: 'Choose Ultra',
    features: ['Everything in Pro', 'Unlimited projects', '200 GB storage', 'Unlimited pipelines', 'Dedicated support'],
  },
]

function Check() {
  return (
    <svg viewBox="0 0 12 12" width="12" height="12" fill="none" aria-hidden="true" className="mt-[5px] shrink-0">
      <path d="M1.5 6.5 4.5 9.5 10.5 2.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export default function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="py-28 md:py-40 lg:py-48">
      <div className="shell">
        <div className="grid-12 items-end gap-y-8">
          <div className="col-span-12 lg:col-span-8">
            <SectionLabel index="08">Pricing</SectionLabel>
            <RevealHeading
              id="pricing-title"
              className="t-h2 mt-7"
              parts={['Start free.', { em: 'Scale when the models do.' }]}
            />
          </div>
          <p className="t-body col-span-12 md:col-span-7 lg:col-start-9 lg:col-span-4" data-reveal>
            Try the full loop free for 14 days. Upgrade for GPUs, more projects and more pipelines running at
            once.
          </p>
        </div>

        <div
          className="mt-16 grid gap-px overflow-hidden rounded-[14px] border border-line bg-line md:mt-20 md:grid-cols-2 xl:grid-cols-4"
          data-reveal
        >
          {PLANS.map((plan) => {
            const dark = plan.popular
            return (
              <article
                key={plan.name}
                aria-labelledby={`plan-${plan.name}`}
                className={`group flex flex-col p-7 md:p-9 ${dark ? 'bg-ink text-paper' : 'bg-paper transition-colors duration-500 hover:bg-[#f7f5f1]'}`}
              >
                <header className="flex min-h-7 items-center justify-between gap-4">
                  <h3 id={`plan-${plan.name}`} className="font-display text-[28px] leading-none tracking-[-0.02em]">
                    {plan.name}
                  </h3>
                  {plan.popular && (
                    <span className="rounded-full bg-signal px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-ink uppercase">
                      Most popular
                    </span>
                  )}
                </header>
                <p className={`mt-3 text-[15px] leading-[1.5] xl:min-h-[3em] ${dark ? 'text-paper/65' : 'text-ink-2'}`}>{plan.blurb}</p>

                <p className="mt-12 flex items-baseline gap-3">
                  <span className="font-display text-[68px] leading-[0.8] font-light tracking-[-0.045em] md:text-[80px]">
                    {plan.price}
                  </span>
                  <span className={`t-label ${dark ? 'text-paper/65' : 'text-ink-2'}`}>{plan.period}</span>
                </p>

                <Button href="#pricing" variant={dark ? 'signal' : 'line'} className="mt-10 w-full">
                  {plan.cta}
                </Button>

                <ul className={`mt-10 border-t ${dark ? 'border-paper/15' : 'border-line'}`}>
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className={`flex gap-3 border-b py-3 text-[15px] leading-[1.45] ${
                        dark ? 'border-paper/10 text-paper/90' : 'border-line text-ink'
                      }`}
                    >
                      <span className={dark ? 'text-signal' : 'text-ink-2'}>
                        <Check />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
