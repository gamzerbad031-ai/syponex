import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Check } from 'lucide-react'
import { AvailabilityBadge } from '@/components/marketing/availability-badge'
import { PageHero } from '@/components/marketing/page-hero'
import { ServiceIcon } from '@/components/marketing/service-icon'
import { DataPricePreview, FinalCta } from '@/components/marketing/landing-sections'
import { buttonVariants } from '@/components/ui/button'
import { getServiceCategory, serviceSlugs } from '@/config/services'
import { cableProviders, mockCablePackages, mockEducationProducts, mockElectricityProviders, MOCK_NOTICE } from '@/lib/mock/catalogue'
import { formatNaira } from '@/lib/format'
import { cn } from '@/lib/utils'

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const service = getServiceCategory(slug)
  if (!service) return {}
  return { title: service.name, description: service.description }
}

function ListCard({ title, rows }: { title: string; rows: { label: string; meta?: string; value?: string }[] }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-xl border bg-card">
      <h3 className="border-b bg-muted px-4 py-3 font-heading text-sm font-semibold">{title}</h3>
      <ul className="divide-y">
        {rows.map((row) => (
          <li key={row.label + row.meta} className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
            <span className="flex flex-col">
              <span className="font-medium">{row.label}</span>
              {row.meta && <span className="text-xs text-muted-foreground">{row.meta}</span>}
            </span>
            {row.value && <span className="font-mono font-semibold">{row.value}</span>}
          </li>
        ))}
      </ul>
    </div>
  )
}

function ServiceCatalogue({ slug }: { slug: string }) {
  if (slug === 'data') return <DataPricePreview />
  let content: React.ReactNode = null
  if (slug === 'electricity') {
    content = (
      <ListCard
        title="Supported distribution companies"
        rows={mockElectricityProviders.map((p) => ({ label: `${p.shortName} — ${p.name}`, meta: p.region }))}
      />
    )
  } else if (slug === 'cable-tv') {
    content = (
      <div className="grid gap-4 md:grid-cols-3">
        {cableProviders.map((provider) => (
          <ListCard
            key={provider.id}
            title={provider.name}
            rows={mockCablePackages
              .filter((pkg) => pkg.provider === provider.id)
              .map((pkg) => ({ label: pkg.name, meta: pkg.channelsNote, value: formatNaira(pkg.price) }))}
          />
        ))}
      </div>
    )
  } else if (slug === 'education') {
    content = (
      <ListCard
        title="Examination products"
        rows={mockEducationProducts.map((p) => ({ label: `${p.body} ${p.name}`, meta: p.description, value: formatNaira(p.price) }))}
      />
    )
  }
  if (!content) return null
  return (
    <section className="mx-auto flex max-w-7xl flex-col gap-3 px-4 pb-20 sm:px-6 lg:px-8">
      {content}
      <p className="text-xs text-muted-foreground">{MOCK_NOTICE}</p>
    </section>
  )
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const service = getServiceCategory(slug)
  if (!service) notFound()

  const available = service.availability === 'available'

  return (
    <>
      <PageHero eyebrow="Services" title={service.name} description={service.description}>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Link
            href="/register"
            aria-disabled={!available}
            className={cn(buttonVariants({ size: 'xl' }), !available && 'pointer-events-none opacity-50')}
          >
            {available ? `Buy ${service.name.toLowerCase()}` : 'Temporarily unavailable'}
            <ArrowRight aria-hidden="true" />
          </Link>
          <AvailabilityBadge availability={service.availability} />
        </div>
      </PageHero>
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-[auto_1fr] lg:px-8">
        <ServiceIcon slug={service.slug} className="size-14 rounded-xl" />
        <ul className="grid gap-4 sm:grid-cols-2">
          {service.features.map((feature) => (
            <li key={feature} className="flex items-center gap-3 rounded-xl border bg-card px-4 py-4 text-sm font-medium">
              <Check className="size-4 shrink-0 text-primary" aria-hidden="true" />
              {feature}
            </li>
          ))}
        </ul>
      </section>
      <ServiceCatalogue slug={service.slug} />
      <FinalCta />
    </>
  )
}
