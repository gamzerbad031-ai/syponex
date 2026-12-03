import type { Metadata } from 'next'
import { PageHero } from '@/components/marketing/page-hero'
import { PricingTable } from '@/components/marketing/pricing-table'
import { CheckList, Section } from '@/components/marketing/content-blocks'
import { FinalCta, SectionHeading } from '@/components/marketing/landing-sections'
import { buttonVariants } from '@/components/ui/button'
import Link from 'next/link'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Compare data bundle prices across MTN, Airtel, Glo and T2, and see account tiers for personal users, resellers and businesses.',
}

const tiers = [
  {
    name: 'Personal',
    price: 'Free',
    note: 'For everyday buying',
    features: ['Standard rates on all services', 'Saved beneficiaries', 'Transaction PIN protection', 'Email & phone support'],
    cta: { href: '/register', label: 'Create free account' },
  },
  {
    name: 'Reseller',
    price: 'Up to 8% off',
    note: 'Based on monthly volume',
    features: ['Tiered discounts on data & airtime', 'Bulk purchase uploads', 'Profit reports', 'Priority support line'],
    cta: { href: '/resellers', label: 'Become a reseller' },
    featured: true,
  },
  {
    name: 'Business & API',
    price: 'Custom',
    note: 'For platforms and teams',
    features: ['Negotiated volume pricing', 'REST API & webhooks', 'Team roles & approvals', 'Dedicated account manager'],
    cta: { href: '/contact', label: 'Talk to sales' },
  },
]

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Honest prices, shown before you pay."
        description="Compare every data bundle by network, validity and value per gigabyte. No hidden charges at checkout."
      />
      <Section>
        <SectionHeading eyebrow="Data plans" title="Compare bundles across networks" />
        <PricingTable />
      </Section>
      <Section muted>
        <SectionHeading eyebrow="Account tiers" title="Better rates as you grow" />
        <ul className="grid gap-6 lg:grid-cols-3">
          {tiers.map((tier) => (
            <li
              key={tier.name}
              className={cn(
                'flex flex-col gap-6 rounded-2xl border bg-background p-7',
                tier.featured && 'border-primary ring-1 ring-primary',
              )}
            >
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-lg font-semibold">{tier.name}</h3>
                  {tier.featured && (
                    <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-medium text-accent-foreground">Most popular</span>
                  )}
                </div>
                <p className="font-heading text-3xl font-bold">{tier.price}</p>
                <p className="text-sm text-muted-foreground">{tier.note}</p>
              </div>
              <CheckList items={tier.features} />
              <Link
                href={tier.cta.href}
                className={cn(buttonVariants({ variant: tier.featured ? 'default' : 'outline', size: 'lg' }), 'mt-auto w-full')}
              >
                {tier.cta.label}
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <FinalCta />
    </>
  )
}
