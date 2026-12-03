import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, BarChart3, FileSpreadsheet, ShieldCheck, Users, Wallet, Workflow } from 'lucide-react'
import { PageHero } from '@/components/marketing/page-hero'
import { CheckList, FeatureGrid, Section } from '@/components/marketing/content-blocks'
import { FinalCta, SectionHeading } from '@/components/marketing/landing-sections'
import { buttonVariants } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'For Business',
  description: 'Distribute data and airtime to staff, pay utility bills and manage spend with team roles and approvals on Syponex.',
}

const features = [
  { icon: Users, title: 'Team roles', body: 'Invite finance, operations and staff with permissions that match their job.' },
  { icon: Workflow, title: 'Approval flows', body: 'Require a second approval for large or bulk purchases before money moves.' },
  { icon: FileSpreadsheet, title: 'Bulk uploads', body: 'Send data or airtime to hundreds of numbers from a single CSV file.' },
  { icon: Wallet, title: 'Shared wallet', body: 'Fund one company wallet and set spending limits per team member.' },
  { icon: BarChart3, title: 'Spend reports', body: 'Export monthly statements by department, service or staff member.' },
  { icon: ShieldCheck, title: 'Audit trail', body: 'Every action is logged with who did it, when and from which device.' },
]

export default function BusinessPage() {
  return (
    <>
      <PageHero
        eyebrow="For business"
        title="Keep your team connected without the paperwork."
        description="Staff data allowances, office electricity and cable subscriptions — managed from one company wallet with controls your finance team will like."
      >
        <div className="flex flex-wrap gap-3 pt-2">
          <Link href="/contact" className={buttonVariants({ size: 'xl' })}>
            Talk to sales <ArrowRight aria-hidden="true" />
          </Link>
          <Link href="/register" className={buttonVariants({ size: 'xl', variant: 'outline' })}>
            Open a business account
          </Link>
        </div>
      </PageHero>
      <Section>
        <SectionHeading eyebrow="Built for teams" title="Everything a growing company needs" />
        <FeatureGrid items={features} />
      </Section>
      <Section muted className="lg:flex-row lg:items-center lg:gap-16">
        <div className="flex flex-1 flex-col gap-6">
          <SectionHeading eyebrow="Popular uses" title="How businesses use Syponex" />
          <CheckList
            items={[
              'Monthly data allowances for field and remote staff',
              'Prepaid electricity for branches and offices',
              'Customer airtime rewards and loyalty campaigns',
              'Cable TV renewals for hotels, lounges and shortlets',
            ]}
          />
        </div>
        <div className="flex flex-1 flex-col gap-4 rounded-2xl bg-surface-inverse p-8 text-surface-inverse-foreground">
          <p className="font-heading text-2xl font-semibold text-balance">Ready to move your team’s bills to one place?</p>
          <p className="text-sm leading-relaxed text-surface-inverse-foreground/70">
            Our business team will set up your account, pricing and approvals with you.
          </p>
          <Link href="/contact" className={buttonVariants({ size: 'lg', className: 'w-fit' })}>
            Book a call
          </Link>
        </div>
      </Section>
      <FinalCta />
    </>
  )
}
