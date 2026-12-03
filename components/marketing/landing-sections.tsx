import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Code2, KeyRound, Lock, Repeat, Store, Users } from 'lucide-react'
import { SpeedLines } from '@/components/brand/brand-logo'
import { ServiceIcon } from '@/components/marketing/service-icon'
import { AvailabilityBadge } from '@/components/marketing/availability-badge'
import { buttonVariants } from '@/components/ui/button'
import { networks, serviceCategories } from '@/config/services'
import { mockDataPlans, MOCK_NOTICE } from '@/lib/mock/catalogue'
import { formatDataVolume, formatNaira, formatValidity, pricePerGb } from '@/lib/format'
import { cn } from '@/lib/utils'

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow: string
  title: string
  description?: string
  className?: string
}) {
  return (
    <div className={cn('flex max-w-2xl flex-col gap-3', className)}>
      <p className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-wider text-primary uppercase">
        <SpeedLines />
        {eyebrow}
      </p>
      <h2 className="font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl">{title}</h2>
      {description && <p className="text-base leading-relaxed text-pretty text-muted-foreground">{description}</p>}
    </div>
  )
}

export function NetworkStrip() {
  return (
    <section aria-label="Supported providers" className="border-b bg-card">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <p className="text-sm text-muted-foreground">Works with the providers Nigerians use every day</p>
        <ul className="flex flex-wrap items-center gap-x-8 gap-y-2 font-heading text-sm font-semibold text-foreground/70">
          {[...networks.map((n) => n.name), 'DStv', 'GOtv', 'StarTimes', '11 DisCos', 'WAEC', 'JAMB'].map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function ServicesGrid() {
  return (
    <section className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          eyebrow="Services"
          title="Every essential bill, one wallet."
          description="Pay for the things that keep your phone on, your lights on and your exams on track — without switching apps."
        />
        <Link href="/services" className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'w-fit')}>
          View all services <ArrowRight aria-hidden="true" />
        </Link>
      </div>
      <ul className="grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2 lg:grid-cols-3">
        {serviceCategories.slice(0, 6).map((service) => (
          <li key={service.slug} className="bg-card">
            <Link
              href={`/services/${service.slug}`}
              className="group flex h-full flex-col gap-5 p-6 transition-colors hover:bg-muted/50 outline-none focus-visible:bg-muted"
            >
              <div className="flex items-start justify-between gap-4">
                <ServiceIcon slug={service.slug} className="size-11" />
                <AvailabilityBadge availability={service.availability} />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-heading text-lg font-semibold">{service.name}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{service.shortDescription}</p>
              </div>
              <span className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-primary">
                Learn more
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function DataPricePreview() {
  const featured = networks.map((network) => {
    const monthly = mockDataPlans
      .filter((plan) => plan.network === network.id && plan.category === 'monthly')
      .sort((a, b) => pricePerGb(a.price, a.volumeMb) - pricePerGb(b.price, b.volumeMb))[0]
    return { network, plan: monthly }
  })

  return (
    <section className="border-y bg-card">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:px-8">
        <div className="flex flex-col gap-6">
          <SectionHeading
            eyebrow="Transparent pricing"
            title="See the price per gigabyte before you buy."
            description="We show the real value of every bundle so you can compare networks honestly. No hidden fees at checkout."
          />
          <Link href="/pricing" className={cn(buttonVariants({ size: 'lg' }), 'w-fit')}>
            Compare all plans <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <div className="flex flex-col gap-3">
          <div className="overflow-x-auto rounded-xl border">
            <table className="w-full min-w-[520px] text-sm">
              <caption className="sr-only">Best-value monthly data plan by network</caption>
              <thead className="bg-muted text-left text-xs tracking-wide text-muted-foreground uppercase">
                <tr>
                  <th scope="col" className="px-4 py-3 font-semibold">Network</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Bundle</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Validity</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Price</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Per GB</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {featured.map(({ network, plan }) =>
                  plan ? (
                    <tr key={network.id}>
                      <th scope="row" className="px-4 py-3.5 text-left font-semibold">
                        {network.name}
                        {network.note && <span className="block text-xs font-normal text-muted-foreground">{network.note}</span>}
                      </th>
                      <td className="px-4 py-3.5 font-mono">{formatDataVolume(plan.volumeMb)}</td>
                      <td className="px-4 py-3.5 text-muted-foreground">{formatValidity(plan.validityDays)}</td>
                      <td className="px-4 py-3.5 text-right font-mono font-semibold">
                        {formatNaira(plan.price)}
                        {plan.referencePrice && (
                          <span className="block text-xs font-normal text-muted-foreground line-through">
                            {formatNaira(plan.referencePrice)}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3.5 text-right font-mono text-primary">
                        {formatNaira(pricePerGb(plan.price, plan.volumeMb))}
                      </td>
                    </tr>
                  ) : null,
                )}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-muted-foreground">{MOCK_NOTICE}</p>
        </div>
      </div>
    </section>
  )
}

const steps = [
  { title: 'Create your free account', body: 'Sign up with your phone number and email. Verification takes under a minute.' },
  { title: 'Fund your wallet', body: 'Top up through a licensed payment partner using bank transfer or card.' },
  { title: 'Pay in seconds', body: 'Choose a service, confirm the details we verify for you, and receive value instantly.' },
]

export function HowItWorks() {
  return (
    <section className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading eyebrow="How it works" title="From sign-up to first payment in three steps." />
      <ol className="grid gap-8 md:grid-cols-3">
        {steps.map((step, index) => (
          <li key={step.title} className="flex flex-col gap-4 border-t-2 border-foreground pt-6">
            <span className="font-mono text-sm font-semibold text-primary">Step {index + 1}</span>
            <h3 className="font-heading text-xl font-semibold">{step.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

const audiences = [
  {
    icon: Store,
    title: 'Resellers',
    body: 'Discounted tiers, bulk purchase and your own customer list. Earn a margin on every sale.',
    href: '/resellers',
    cta: 'Become a reseller',
  },
  {
    icon: Users,
    title: 'Businesses',
    body: 'Distribute data and airtime to staff, field agents or customers with approvals and reports.',
    href: '/business',
    cta: 'Explore business',
  },
  {
    icon: Code2,
    title: 'Developers',
    body: 'A proposed REST API with sandbox keys, webhooks and idempotent requests for VTU automation.',
    href: '/developers',
    cta: 'Read the API preview',
  },
]

export function AudienceSection() {
  return (
    <section className="bg-brand-midnight text-[#f8fafc]">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex max-w-2xl flex-col gap-3">
          <p className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-wider text-brand-green uppercase">
            <SpeedLines />
            Built to grow with you
          </p>
          <h2 className="font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Connect. Subscribe. Pay. Grow.
          </h2>
          <p className="text-base leading-relaxed text-[#9aabb8]">
            The same infrastructure that serves individuals powers resellers, companies and developers.
          </p>
        </div>
        <ul className="grid gap-4 md:grid-cols-3">
          {audiences.map(({ icon: Icon, ...item }) => (
            <li key={item.title} className="flex flex-col gap-5 rounded-2xl border border-[#203740] bg-[#06202b] p-6">
              <Icon className="size-6 text-brand-green" aria-hidden="true" />
              <div className="flex flex-col gap-2">
                <h3 className="font-heading text-lg font-semibold">{item.title}</h3>
                <p className="text-sm leading-relaxed text-[#9aabb8]">{item.body}</p>
              </div>
              <Link href={item.href} className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-brand-green hover:underline">
                {item.cta} <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const safeguards = [
  { icon: Lock, title: 'Transaction PIN', body: 'Every payment is confirmed with a PIN only you know.' },
  { icon: KeyRound, title: 'Two-factor sign-in', body: 'Protect your account with an authenticator app or SMS code.' },
  { icon: Repeat, title: 'Automatic reversals', body: 'If a provider fails to deliver, your wallet is refunded automatically.' },
]

export function SecuritySection() {
  return (
    <section className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
      <SectionHeading
        eyebrow="Security"
        title="Your money and data, handled carefully."
        description="Syponex is designed around Nigerian data-protection requirements. Wallet funding is processed by licensed payment partners — we never store your card details."
      />
      <ul className="flex flex-col divide-y rounded-2xl border bg-card">
        {safeguards.map(({ icon: Icon, ...item }) => (
          <li key={item.title} className="flex items-start gap-4 p-5">
            <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-1">
              <h3 className="font-heading font-semibold">{item.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function FinalCta() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
      <div className="flex flex-col items-start gap-6 rounded-3xl bg-primary p-8 text-primary-foreground sm:p-12 md:flex-row md:items-center md:justify-between">
        <div className="flex max-w-xl flex-col gap-2">
          <h2 className="font-heading text-2xl font-bold tracking-tight text-balance sm:text-3xl">
            Ready to pay less for the essentials?
          </h2>
          <p className="text-sm leading-relaxed text-primary-foreground/80">
            Create a free Syponex account and make your first purchase in minutes.
          </p>
        </div>
        <Link
          href="/register"
          className="inline-flex h-12 shrink-0 items-center gap-2 rounded-lg bg-card px-6 text-[15px] font-semibold text-foreground transition-colors hover:bg-card/90 outline-none focus-visible:ring-3 focus-visible:ring-card/50"
        >
          Create free account <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  )
}
