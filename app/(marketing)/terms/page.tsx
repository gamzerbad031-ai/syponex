import type { Metadata } from 'next'
import { PageHero } from '@/components/marketing/page-hero'
import { LegalDocument } from '@/components/marketing/content-blocks'
import { legalUpdated, termsSections } from '@/config/legal'

export const metadata: Metadata = { title: 'Terms of Service' }

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of Service" description="The rules for using Syponex, written as plainly as we can." />
      <LegalDocument updated={legalUpdated} sections={termsSections} />
    </>
  )
}
