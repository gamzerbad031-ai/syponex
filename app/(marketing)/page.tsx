import { Hero } from '@/components/marketing/hero'
import { Faq, faqs } from '@/components/marketing/faq'
import {
  AudienceSection,
  DataPricePreview,
  FinalCta,
  HowItWorks,
  NetworkStrip,
  SecuritySection,
  ServicesGrid,
} from '@/components/marketing/landing-sections'

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
}

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Hero />
      <NetworkStrip />
      <ServicesGrid />
      <DataPricePreview />
      <HowItWorks />
      <AudienceSection />
      <SecuritySection />
      <Faq />
      <FinalCta />
    </>
  )
}
