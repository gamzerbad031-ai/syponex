import type { Metadata } from 'next'
import { PageHero } from '@/components/marketing/page-hero'
import { LegalDocument } from '@/components/marketing/content-blocks'
import { legalUpdated, refundSections } from '@/config/legal'

export const metadata: Metadata = { title: 'Refund Policy' }

export default function RefundPolicyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Refund Policy" description="What happens when a transaction fails, and how to get your money back." />
      <LegalDocument updated={legalUpdated} sections={refundSections} />
    </>
  )
}
