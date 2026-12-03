import type { Metadata } from 'next'
import { ServicesGrid, FinalCta } from '@/components/marketing/landing-sections'
import { AvailabilityBadge } from '@/components/marketing/availability-badge'
import { PageHero } from '@/components/marketing/page-hero'
import { additionalServices } from '@/config/services'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Mobile data, airtime, electricity, cable TV, education PINs and more — all from one Syponex wallet.',
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything you pay for, in one place."
        description="Syponex brings Nigeria’s everyday digital services together under one secure wallet, with verification before every payment."
      />
      <ServicesGrid />
      <section className="mx-auto flex max-w-7xl flex-col gap-6 px-4 pb-20 sm:px-6 lg:px-8">
        <h2 className="font-heading text-2xl font-bold tracking-tight">More ways to pay</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {additionalServices.map((service) => (
            <li key={service.name} className="flex items-center justify-between gap-3 rounded-xl border bg-card px-4 py-3.5">
              <span className="text-sm font-medium">{service.name}</span>
              <AvailabilityBadge availability={service.availability} />
            </li>
          ))}
        </ul>
      </section>
      <FinalCta />
    </>
  )
}
