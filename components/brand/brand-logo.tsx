import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'

interface BrandLogoProps {
  className?: string
  /** Force a variant; by default the logo follows the active theme. */
  variant?: 'auto' | 'light' | 'dark'
  href?: string | null
}

/** Official Syponex horizontal logo, extracted from the approved branding board. */
export function BrandLogo({ className, variant = 'auto', href = '/' }: BrandLogoProps) {
  const logo = (
    <span className={cn('relative inline-flex h-8 w-[130px] shrink-0', className)}>
      {variant !== 'dark' && (
        <Image
          src="/brand/syponex-logo-light.png"
          alt="Syponex"
          fill
          priority
          sizes="160px"
          className={cn('object-contain object-left', variant === 'auto' && 'dark:hidden')}
        />
      )}
      {variant !== 'light' && (
        <Image
          src="/brand/syponex-logo-dark.png"
          alt="Syponex"
          fill
          priority
          sizes="160px"
          className={cn('object-contain object-left', variant === 'auto' && 'hidden dark:block')}
        />
      )}
    </span>
  )

  if (!href) return logo
  return (
    <Link href={href} aria-label="Syponex home" className="inline-flex rounded-md focus-visible:ring-3 focus-visible:ring-ring/50 outline-none">
      {logo}
    </Link>
  )
}

export function BrandSymbol({ className }: { className?: string }) {
  return (
    <span className={cn('relative inline-flex size-10 shrink-0', className)}>
      <Image src="/brand/syponex-symbol.png" alt="" fill sizes="80px" className="object-contain" />
    </span>
  )
}

/** The three speed lines from the Syponex mark, used as a quiet section marker. */
export function SpeedLines({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn('inline-flex flex-col items-end gap-1', className)}>
      <span className="h-1 w-4 rounded-full bg-brand-green" />
      <span className="flex items-center gap-1">
        <span className="h-1 w-1 rounded-full bg-brand-lime" />
        <span className="h-1 w-6 rounded-full bg-brand-emerald" />
      </span>
      <span className="h-1 w-3 rounded-full bg-brand-green" />
    </span>
  )
}
