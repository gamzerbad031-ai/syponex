'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, BadgeCheck, Clock, Headphones } from 'lucide-react'
import { SpeedLines } from '@/components/brand/brand-logo'
import { useLocale } from '@/components/providers/locale-provider'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const assurances = [
  { icon: Clock, label: 'Delivery in seconds' },
  { icon: BadgeCheck, label: 'Verified before you pay' },
  { icon: Headphones, label: 'Nigerian support team' },
]

export function Hero() {
  const { t } = useLocale()

  return (
    <section className="relative overflow-hidden border-b">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.1fr_minmax(0,440px)] lg:gap-16 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-7">
          <p className="inline-flex w-fit items-center gap-2.5 rounded-full border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground">
            <SpeedLines />
            {t('hero.eyebrow')}
          </p>
          <h1 className="font-heading text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {t('hero.title')}
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
            {t('hero.subtitle')}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/register" className={buttonVariants({ size: 'xl' })}>
              {t('hero.primary')}
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link href="/services" className={cn(buttonVariants({ variant: 'outline', size: 'xl' }))}>
              {t('hero.secondary')}
            </Link>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-3 pt-2">
            {assurances.map(({ icon: Icon, label }) => (
              <li key={label} className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                <Icon className="size-4 text-primary" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-muted lg:aspect-[4/5]">
          <Image
            src="/brand/syponex-hero.webp"
            alt="A woman using her phone"
            fill
            preload
            sizes="(min-width: 1024px) 440px, (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  )
}
