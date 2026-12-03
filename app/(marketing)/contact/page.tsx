import type { Metadata } from 'next'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { PageHero } from '@/components/marketing/page-hero'
import { ContactForm } from '@/components/marketing/contact-form'
import { Section } from '@/components/marketing/content-blocks'
import { siteConfig } from '@/config/site'

export const metadata: Metadata = { title: 'Contact', description: 'Get in touch with the Syponex team.' }

const channels = [
  { icon: Phone, label: 'Phone', value: siteConfig.support.phoneLocal, href: siteConfig.support.phoneHref },
  { icon: Mail, label: 'Email', value: `support@${siteConfig.domain}`, href: `mailto:support@${siteConfig.domain}` },
  { icon: Clock, label: 'Support hours', value: 'Mon – Sat, 8am – 9pm WAT' },
  { icon: MapPin, label: 'Office', value: 'Lagos, Nigeria' },
]

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="We’re here to help." description="Questions about a transaction, pricing or partnership? Send us a message." />
      <Section className="lg:flex-row lg:items-start lg:gap-12">
        <ul className="flex flex-col gap-4 lg:w-80">
          {channels.map(({ icon: Icon, label, value, href }) => (
            <li key={label} className="flex items-start gap-3.5 rounded-xl border bg-card p-4">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <span className="flex flex-col">
                <span className="text-xs text-muted-foreground">{label}</span>
                {href ? (
                  <a href={href} className="text-sm font-medium hover:text-primary">
                    {value}
                  </a>
                ) : (
                  <span className="text-sm font-medium">{value}</span>
                )}
              </span>
            </li>
          ))}
        </ul>
        <div className="flex-1">
          <ContactForm />
        </div>
      </Section>
    </>
  )
}
