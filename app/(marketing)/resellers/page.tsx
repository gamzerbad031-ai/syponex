import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, BadgePercent, FileSpreadsheet, LineChart, Store } from 'lucide-react'
import { PageHero } from '@/components/marketing/page-hero'
import { FeatureGrid, Section } from '@/components/marketing/content-blocks'
import { FinalCta, SectionHeading } from '@/components/marketing/landing-sections'
import { buttonVariants } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'Resellers',
  description: 'Earn a margin selling data, airtime and bill payments with Syponex reseller pricing.',
}

const levels = [
  { name: 'Starter', volume: 'Up to ₦100,000 / month', discount: '2%' },
  { name: 'Agent', volume: '₦100,000 – ₦1,000,000 / month', discount: '4%' },
  { name: 'Dealer', volume: '₦1,000,000 – ₦5,000,000 / month', discount: '6%' },
  { name: 'Partner', volume: 'Above ₦5,000,000 / month', discount: '8%' },
]

export default function ResellersPage() {
  return (
    <>
      <PageHero
        eyebrow="Resellers"
        title="Sell data and airtime. Keep the margin."
        description="Buy at discounted rates, sell to your customers at your own price, and track your profit on every sale."
      >
        <Link href="/register" className={buttonVariants({ size: 'xl', className: 'w-fit' })}>
          Start selling <ArrowRight aria-hidden="true" />
        </Link>
      </PageHero>
      <Section>
        <FeatureGrid
          columns={4}
          items={[
            { icon: BadgePercent, title: 'Tiered discounts', body: 'Your rate improves automatically as your monthly volume grows.' },
            { icon: Store, title: 'Your own prices', body: 'Set selling prices per plan and see your margin before each sale.' },
            { icon: FileSpreadsheet, title: 'Bulk vending', body: 'Process many orders at once from a CSV or the API.' },
            { icon: LineChart, title: 'Profit reports', body: 'Daily and monthly earnings broken down by service.' },
          ]}
        />
      </Section>
      <Section muted>
        <SectionHeading eyebrow="Reseller levels" title="Grow your volume, grow your discount" />
        <div className="overflow-x-auto rounded-xl border bg-background">
          <table className="w-full min-w-[480px] text-sm">
            <caption className="sr-only">Reseller levels and discounts</caption>
            <thead className="bg-muted text-left text-xs tracking-wide text-muted-foreground uppercase">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Level</th>
                <th scope="col" className="px-4 py-3 font-semibold">Monthly volume</th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">Discount on data</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {levels.map((l) => (
                <tr key={l.name}>
                  <th scope="row" className="px-4 py-4 text-left font-semibold">{l.name}</th>
                  <td className="px-4 py-4 text-muted-foreground">{l.volume}</td>
                  <td className="px-4 py-4 text-right font-mono font-semibold text-primary">{l.discount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>
      <FinalCta />
    </>
  )
}
