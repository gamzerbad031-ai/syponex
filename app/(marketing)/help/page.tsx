import Link from 'next/link'
import type { Metadata } from 'next'
import { PageHero } from '@/components/marketing/page-hero'
import { HelpCentre } from '@/components/marketing/help-centre'
import { Section } from '@/components/marketing/content-blocks'
import { buttonVariants } from '@/components/ui/button'
import { siteConfig } from '@/config/site'

export const metadata: Metadata = { title: 'Help Centre', description: 'Answers to common questions about Syponex.' }

export default function HelpPage() {
  return (
    <>
      <PageHero eyebrow="Help Centre" title="How can we help?" description="Find quick answers about your wallet, transactions and account security." />
      <Section>
        <HelpCentre />
        <div className="flex flex-col gap-4 rounded-2xl bg-surface-inverse p-8 text-surface-inverse-foreground sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1">
            <p className="font-heading text-xl font-semibold">Still need help?</p>
            <p className="text-sm text-surface-inverse-foreground/70">Call {siteConfig.support.phoneLocal} or send us a message.</p>
          </div>
          <Link href="/contact" className={buttonVariants({ size: 'lg', className: 'w-fit' })}>
            Contact support
          </Link>
        </div>
      </Section>
    </>
  )
}
