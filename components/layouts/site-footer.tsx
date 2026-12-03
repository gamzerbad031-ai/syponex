import Link from 'next/link'
import { Phone } from 'lucide-react'
import { BrandLogo } from '@/components/brand/brand-logo'
import { NewsletterForm } from '@/components/marketing/newsletter-form'
import { footerNav } from '@/config/navigation'
import { siteConfig } from '@/config/site'

export function SiteFooter() {
  return (
    <footer className="bg-brand-midnight text-[#f8fafc]">
      <div className="mx-auto flex max-w-7xl flex-col gap-14 px-4 pt-16 pb-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          <div className="flex max-w-sm flex-col gap-5">
            <BrandLogo variant="dark" />
            <p className="text-sm leading-relaxed text-[#9aabb8]">
              {siteConfig.tagline} Affordable data, airtime, electricity, cable TV and education payments for
              individuals, resellers and businesses across Nigeria.
            </p>
            <a
              href={siteConfig.support.phoneHref}
              className="inline-flex w-fit items-center gap-2 rounded-lg border border-[#203740] px-3 py-2 text-sm font-medium hover:border-brand-green"
            >
              <Phone className="size-4 text-brand-green" aria-hidden="true" />
              <span>
                Support: <span className="font-mono">{siteConfig.support.phoneLocal}</span>
              </span>
            </a>
            <NewsletterForm />
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:gap-14">
            {footerNav.map((group) => (
              <div key={group.title} className="flex flex-col gap-4">
                <h2 className="font-heading text-sm font-semibold">{group.title}</h2>
                <ul className="flex flex-col gap-3">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="text-sm text-[#9aabb8] transition-colors hover:text-[#f8fafc]">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-4 border-t border-[#203740] pt-8 text-xs leading-relaxed text-[#9aabb8] md:flex-row md:items-start md:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. A product of {siteConfig.company}. All rights reserved.
          </p>
          <p className="max-w-2xl md:text-right">
            Syponex is a digital services and payments platform. Wallet funding, transfers and withdrawals will only be
            offered through appropriately licensed partners. Network and service provider names are trademarks of their
            respective owners and are used for identification only.
          </p>
        </div>
      </div>
    </footer>
  )
}
