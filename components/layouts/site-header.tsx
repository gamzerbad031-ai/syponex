'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { ArrowRight, ChevronDown, Menu } from 'lucide-react'
import { BrandLogo } from '@/components/brand/brand-logo'
import { ThemeToggle } from '@/components/layouts/theme-toggle'
import { LanguageSelector } from '@/components/layouts/language-selector'
import { ServiceIcon } from '@/components/marketing/service-icon'
import { buttonVariants } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { useLocale } from '@/components/providers/locale-provider'
import { serviceNav } from '@/config/navigation'
import type { MessageKey } from '@/messages'
import { cn } from '@/lib/utils'

const primaryLinks: { href: string; key: MessageKey }[] = [
  { href: '/pricing', key: 'nav.pricing' },
  { href: '/business', key: 'nav.business' },
  { href: '/developers', key: 'nav.developers' },
  { href: '/resellers', key: 'nav.resellers' },
  { href: '/help', key: 'nav.support' },
]

export function SiteHeader() {
  const { t } = useLocale()
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const megaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!megaOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMegaOpen(false)
    const onClick = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) setMegaOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [megaOpen])

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header
      className={cn(
        'sticky top-0 z-40 w-full border-b transition-colors duration-200',
        scrolled ? 'border-border bg-background/85 backdrop-blur-lg' : 'border-transparent bg-background',
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-md focus:bg-card focus:px-3 focus:py-2 focus:text-sm"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:px-6 lg:px-8">
        <BrandLogo />

        <nav aria-label="Primary" className="hidden flex-1 items-center gap-1 lg:flex">
          <div
            ref={megaRef}
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <button
              type="button"
              aria-expanded={megaOpen}
              aria-controls="services-menu"
              onClick={() => setMegaOpen((open) => !open)}
              className={cn(
                'inline-flex h-9 items-center gap-1 rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
                (megaOpen || isActive('/services')) && 'text-foreground',
              )}
            >
              {t('nav.services')}
              <ChevronDown className={cn('size-4 transition-transform', megaOpen && 'rotate-180')} aria-hidden="true" />
            </button>
            {megaOpen && (
              <div id="services-menu" className="absolute top-full left-0 pt-3">
                <div className="grid w-[640px] grid-cols-[1fr_220px] overflow-hidden rounded-xl border bg-popover shadow-xl shadow-brand-midnight/5">
                  <ul className="grid grid-cols-2 gap-1 p-3">
                    {serviceNav.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setMegaOpen(false)}
                          className="flex items-start gap-3 rounded-lg p-3 transition-colors hover:bg-muted outline-none focus-visible:bg-muted"
                        >
                          <ServiceIcon slug={item.href.split('/').pop() ?? 'data'} className="size-9" />
                          <span className="flex flex-col">
                            <span className="text-sm font-semibold text-foreground">{item.label}</span>
                            <span className="text-xs leading-relaxed text-muted-foreground">{item.description}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-col justify-between gap-6 bg-brand-midnight p-5 text-surface-inverse-foreground dark:bg-muted">
                    <div className="flex flex-col gap-2">
                      <p className="font-heading text-sm font-semibold text-[#f8fafc]">Building on Syponex?</p>
                      <p className="text-xs leading-relaxed text-[#9aabb8]">
                        Resell data, automate bulk purchases or integrate our proposed API.
                      </p>
                    </div>
                    <div className="flex flex-col gap-2 text-sm">
                      <Link href="/resellers" onClick={() => setMegaOpen(false)} className="flex items-center justify-between font-medium text-brand-green hover:underline">
                        Reseller programme <ArrowRight className="size-4" aria-hidden="true" />
                      </Link>
                      <Link href="/services" onClick={() => setMegaOpen(false)} className="flex items-center justify-between font-medium text-[#f8fafc] hover:underline">
                        All services <ArrowRight className="size-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          {primaryLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? 'page' : undefined}
              className={cn(
                'inline-flex h-9 items-center rounded-md px-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
                isActive(link.href) && 'text-foreground',
              )}
            >
              {t(link.key)}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1 lg:ml-0">
          <div className="hidden items-center gap-1 sm:flex">
            <LanguageSelector />
            <ThemeToggle />
          </div>
          <Link href="/login" className={cn(buttonVariants({ variant: 'ghost', size: 'lg' }), 'hidden md:inline-flex')}>
            {t('nav.signIn')}
          </Link>
          <Link href="/register" className={cn(buttonVariants({ size: 'lg' }), 'hidden sm:inline-flex')}>
            {t('nav.createAccount')}
          </Link>
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              className={cn(buttonVariants({ variant: 'ghost', size: 'icon-lg' }), 'lg:hidden')}
              aria-label="Open menu"
            >
              <Menu className="size-5" aria-hidden="true" />
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-sm gap-0 p-0">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <div className="flex h-16 items-center border-b px-5">
                <BrandLogo href={null} />
              </div>
              <nav aria-label="Mobile" className="flex flex-1 flex-col gap-6 overflow-y-auto p-5">
                <div className="flex flex-col gap-1">
                  <p className="px-2 pb-1 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                    {t('nav.services')}
                  </p>
                  {serviceNav.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm font-medium hover:bg-muted"
                    >
                      <ServiceIcon slug={item.href.split('/').pop() ?? 'data'} className="size-8" />
                      {item.label}
                    </Link>
                  ))}
                </div>
                <div className="flex flex-col gap-1 border-t pt-5">
                  {primaryLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-lg px-2 py-2 text-sm font-medium hover:bg-muted"
                    >
                      {t(link.key)}
                    </Link>
                  ))}
                </div>
                <div className="flex items-center gap-2 border-t pt-5">
                  <LanguageSelector />
                  <ThemeToggle />
                </div>
              </nav>
              <div className="flex flex-col gap-2 border-t p-5">
                <Link href="/register" onClick={() => setMobileOpen(false)} className={cn(buttonVariants({ size: 'xl' }), 'w-full')}>
                  {t('nav.createAccount')}
                </Link>
                <Link href="/login" onClick={() => setMobileOpen(false)} className={cn(buttonVariants({ variant: 'outline', size: 'xl' }), 'w-full')}>
                  {t('nav.signIn')}
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
