import Link from 'next/link'
import type { Metadata } from 'next'
import { ArrowRight, Bell, KeyRound, RefreshCcw, Zap } from 'lucide-react'
import { PageHero } from '@/components/marketing/page-hero'
import { FeatureGrid, Section } from '@/components/marketing/content-blocks'
import { FinalCta, SectionHeading } from '@/components/marketing/landing-sections'
import { buttonVariants } from '@/components/ui/button'
import { siteConfig } from '@/config/site'

export const metadata: Metadata = {
  title: 'Developers',
  description: 'Integrate data, airtime, electricity and cable TV payments into your product with the Syponex REST API.',
}

const sample = `curl -X POST ${siteConfig.api.baseUrl}/data/purchase \\
  -H "Authorization: Bearer sk_live_••••••••" \\
  -H "Idempotency-Key: 7f9c2a1e-order-1042" \\
  -H "Content-Type: application/json" \\
  -d '{
    "network": "mtn",
    "plan_id": "mtn-monthly-10gb",
    "phone": "08031234567"
  }'`

const response = `{
  "id": "txn_01HZX8K2Q4",
  "status": "successful",
  "amount": 3500,
  "currency": "NGN",
  "phone": "08031234567",
  "created_at": "2026-12-03T10:24:11Z"
}`

export default function DevelopersPage() {
  return (
    <>
      <PageHero
        eyebrow="Developers"
        title="One API for Nigeria’s everyday payments."
        description="Sell data, airtime, electricity, cable TV and exam PINs inside your own app with a clean REST API, signed webhooks and idempotent requests."
      >
        <div className="flex flex-wrap gap-3 pt-2">
          <Link href="/register" className={buttonVariants({ size: 'xl' })}>
            Get API keys <ArrowRight aria-hidden="true" />
          </Link>
          <Link href="/contact" className={buttonVariants({ size: 'xl', variant: 'outline' })}>
            Contact integrations team
          </Link>
        </div>
      </PageHero>
      <Section className="lg:flex-row lg:gap-12">
        <div className="flex flex-col gap-6 lg:w-2/5">
          <SectionHeading
            eyebrow="Quick start"
            title="Your first purchase in one request"
            description="Authenticate with your secret key and send a purchase. Retries with the same idempotency key never charge twice."
          />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <figure className="overflow-hidden rounded-xl bg-surface-inverse text-surface-inverse-foreground">
            <figcaption className="border-b border-surface-inverse-foreground/10 px-4 py-2.5 font-mono text-xs text-surface-inverse-foreground/60">
              Request
            </figcaption>
            <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed">
              <code>{sample}</code>
            </pre>
          </figure>
          <figure className="overflow-hidden rounded-xl border bg-card">
            <figcaption className="border-b px-4 py-2.5 font-mono text-xs text-muted-foreground">Response · 200 OK</figcaption>
            <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed">
              <code>{response}</code>
            </pre>
          </figure>
        </div>
      </Section>
      <Section muted>
        <FeatureGrid
          columns={4}
          items={[
            { icon: KeyRound, title: 'Scoped API keys', body: 'Separate test and live keys with per-key permissions and IP allow-lists.' },
            { icon: Bell, title: 'Signed webhooks', body: 'Receive status updates signed with HMAC so you can verify every event.' },
            { icon: RefreshCcw, title: 'Idempotency', body: 'Safely retry any request without risking a duplicate charge.' },
            { icon: Zap, title: 'Fast responses', body: 'Most purchases return a final status within a few seconds.' },
          ]}
        />
      </Section>
      <FinalCta />
    </>
  )
}
