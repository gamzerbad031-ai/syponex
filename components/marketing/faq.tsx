import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { SectionHeading } from '@/components/marketing/landing-sections'
import { siteConfig } from '@/config/site'

export const faqs = [
  {
    q: 'What happens if my data or airtime is not delivered?',
    a: 'Syponex checks the provider response for every transaction. If delivery fails, the amount is reversed to your wallet automatically and you can see the status in your transaction history.',
  },
  {
    q: 'How do I fund my wallet?',
    a: 'Wallet funding is processed by licensed Nigerian payment partners through bank transfer or card. Syponex does not store your card details.',
  },
  {
    q: 'Can I buy for someone else?',
    a: 'Yes. Enter any Nigerian phone number, meter number or smartcard number, and save frequent recipients as beneficiaries.',
  },
  {
    q: 'Do you offer discounts for resellers?',
    a: 'Resellers and businesses get tiered pricing based on monthly volume. Visit the Resellers page to see how the programme works.',
  },
  {
    q: 'How can I reach support?',
    a: `Call ${siteConfig.support.phoneLocal} or open a ticket from the Help Centre. Our team is based in Nigeria.`,
  },
]

export function Faq() {
  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-4 pb-20 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:px-8">
      <SectionHeading eyebrow="FAQ" title="Questions people ask before their first purchase." />
      <Accordion className="rounded-2xl border bg-card px-5">
        {faqs.map((item) => (
          <AccordionItem key={item.q} value={item.q}>
            <AccordionTrigger className="py-5 text-left font-heading text-base font-semibold">{item.q}</AccordionTrigger>
            <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">{item.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  )
}
