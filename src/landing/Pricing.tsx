import { Check, Cube, Flask, Infinity as InfinityIcon, Lightning, Tag } from '@phosphor-icons/react'
import type { CSSProperties, ComponentType } from 'react'
import Button from './Button'
import Chip from './Chip'
import RevealHeading from './RevealHeading'

type Plan = {
  name: string
  icon: ComponentType<{ size?: number; weight?: 'duotone' }>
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
    icon: Flask,
    price: '$0',
    period: 'for 14 days',
    blurb: 'Try the full loop.',
    cta: 'Start free trial',
    features: ['2 projects', '1 GB storage', '1 pipeline at a time', 'Local training', 'scikit-learn models', 'Export bundle'],
  },
  {
    name: 'Basic',
    icon: Cube,
    price: '$100',
    period: '/ month',
    blurb: 'For real datasets.',
    cta: 'Choose Basic',
    features: ['10 projects', '10 GB storage', '5 concurrent pipelines', 'Kaggle GPU training', 'All frameworks', 'Dataset search'],
  },
  {
    name: 'Pro',
    icon: Lightning,
    price: '$300',
    period: '/ month',
    blurb: 'For GPU-heavy work.',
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
    icon: InfinityIcon,
    price: '$500',
    period: '/ month',
    blurb: 'For labs at scale.',
    cta: 'Choose Ultra',
    features: ['Everything in Pro', 'Unlimited projects', '200 GB storage', 'Unlimited pipelines', 'Dedicated support'],
  },
]

export default function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="py-24 md:py-36">
      <div className="shell">
        <header className="mx-auto flex max-w-[46rem] flex-col items-center text-center">
          <Chip icon={<Tag size={15} weight="duotone" />}>Pricing</Chip>
          <RevealHeading id="pricing-title" className="t-h2 mt-6" parts={['Start free.', { br: 'all' }, { muted: 'Scale when ready.' }]} />
        </header>

        <div className="mt-14 grid items-stretch gap-4 md:mt-20 md:grid-cols-2 xl:grid-cols-4">
          {PLANS.map((plan, i) => {
            const dark = plan.popular
            const Icon = plan.icon
            return (
              <article
                key={plan.name}
                aria-labelledby={`plan-${i}`}
                className={`relative isolate flex flex-col overflow-hidden rounded-[24px] p-7 transition-[translate,box-shadow] duration-500 ease-expo hover:-translate-y-1 ${
                  dark ? 'bg-ink text-white shadow-float' : 'card hover:shadow-float'
                }`}
                data-reveal
                style={{ '--d': `${i * 80}ms` } as CSSProperties}
              >
                {dark && (
                  <div
                    aria-hidden="true"
                    className="absolute -top-32 left-1/2 -z-10 h-64 w-[130%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(48_72_255/0.55),transparent)] blur-2xl"
                  />
                )}
                <div className="flex items-center justify-between">
                  <span
                    className={`grid size-10 place-items-center rounded-xl ${dark ? 'bg-white/10 text-white' : 'bg-accent-soft text-accent'}`}
                  >
                    <Icon size={20} weight="duotone" />
                  </span>
                  {plan.popular && (
                    <span className="rounded-full bg-accent px-2.5 py-1 text-[12px] font-medium text-white">Most popular</span>
                  )}
                </div>
                <h3 id={`plan-${i}`} className="mt-6 font-display text-[22px] font-medium tracking-[-0.025em]">
                  {plan.name}
                </h3>
                <p className={`mt-1 text-[14px] ${dark ? 'text-white/60' : 'text-ink-2'}`}>{plan.blurb}</p>

                <p className="mt-8 flex items-baseline gap-1.5">
                  <span className="font-display text-[52px] leading-none font-medium tracking-[-0.05em]">{plan.price}</span>
                  <span className={`text-[14px] ${dark ? 'text-white/60' : 'text-ink-2'}`}>{plan.period}</span>
                </p>

                <Button href="#pricing" variant={dark ? 'primary' : 'light'} className="mt-8 w-full">
                  {plan.cta}
                </Button>

                <ul className="mt-8 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className={`flex items-center gap-3 text-[14.5px] ${dark ? 'text-white/85' : 'text-ink'}`}>
                      <span
                        className={`grid size-5 shrink-0 place-items-center rounded-full ${
                          dark ? 'bg-accent text-white' : 'bg-accent-soft text-accent'
                        }`}
                      >
                        <Check size={11} weight="bold" />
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
