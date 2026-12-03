import type { Metadata } from 'next'
import { HeartHandshake, Lightbulb, ShieldCheck, Zap } from 'lucide-react'
import { PageHero } from '@/components/marketing/page-hero'
import { FeatureGrid, Section } from '@/components/marketing/content-blocks'
import { FinalCta, SectionHeading } from '@/components/marketing/landing-sections'
import { siteConfig } from '@/config/site'

export const metadata: Metadata = { title: 'About', description: `About ${siteConfig.name}, a product of ${siteConfig.company}` }

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Syponex"
        title="Making everyday digital payments simple for every Nigerian."
        description={`${siteConfig.name} is a product of ${siteConfig.company} We build reliable, affordable infrastructure for the services people rely on every day.`}
      />
      <Section className="lg:flex-row lg:gap-16">
        <SectionHeading eyebrow="Our story" title="Why we built Syponex" className="lg:w-2/5" />
        <div className="flex flex-1 flex-col gap-4 text-base leading-relaxed text-muted-foreground">
          <p>
            Buying data, recharging a meter or renewing a TV subscription should take seconds. Too often it means juggling apps,
            failed transactions and waiting days for refunds.
          </p>
          <p>
            Syponex brings these essentials into one wallet with clear pricing, instant delivery and automatic reversals when
            something goes wrong. The same platform powers resellers, businesses and developers who serve millions of customers.
          </p>
        </div>
      </Section>
      <Section muted>
        <SectionHeading eyebrow="What we value" title="How we work" />
        <FeatureGrid
          columns={4}
          items={[
            { icon: Zap, title: 'Speed', body: 'Every second counts when your data runs out or the lights go off.' },
            { icon: ShieldCheck, title: 'Trust', body: 'We protect your money and your data with care.' },
            { icon: HeartHandshake, title: 'Fairness', body: 'Honest prices, shown upfront, with no hidden fees.' },
            { icon: Lightbulb, title: 'Simplicity', body: 'Powerful tools that anyone can use without a manual.' },
          ]}
        />
      </Section>
      <FinalCta />
    </>
  )
}
