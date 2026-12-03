import Link from 'next/link'
import type { Metadata } from 'next'
import { PageHero } from '@/components/marketing/page-hero'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export const metadata: Metadata = { title: 'Coming soon', robots: { index: false } }

export default function ComingSoonPage() {
  return (
    <PageHero
      eyebrow="In progress"
      title="This page is being built."
      description="We’re designing this part of Syponex now. In the meantime, explore our services or contact support."
    >
      <div className="flex flex-wrap gap-3 pt-2">
        <Link href="/" className={buttonVariants({ size: 'xl' })}>
          Back to home
        </Link>
        <Link href="/services" className={cn(buttonVariants({ variant: 'outline', size: 'xl' }))}>
          Browse services
        </Link>
      </div>
    </PageHero>
  )
}
