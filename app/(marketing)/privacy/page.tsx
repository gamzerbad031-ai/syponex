import type { Metadata } from 'next'
import { PageHero } from '@/components/marketing/page-hero'
import { LegalDocument } from '@/components/marketing/content-blocks'
import { legalUpdated, privacySections } from '@/config/legal'

export const metadata: Metadata = { title: 'Privacy Policy' }

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" description="How we collect, use and protect your personal data." />
      <LegalDocument updated={legalUpdated} sections={privacySections} />
    </>
  )
}
