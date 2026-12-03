import Link from 'next/link'
import { ShieldCheck, Wallet, Zap } from 'lucide-react'
import { BrandLogo, SpeedLines } from '@/components/brand/brand-logo'
import { siteConfig } from '@/config/site'

const points = [
  { icon: Zap, title: 'Delivered in seconds', body: 'Data, airtime and tokens arrive as soon as you pay.' },
  { icon: Wallet, title: 'One wallet for everything', body: 'Fund once by bank transfer or card and pay for any service.' },
  { icon: ShieldCheck, title: 'Protected by your PIN', body: 'Every payment is confirmed with your transaction PIN.' },
]

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-svh flex-1">
      <aside className="hidden w-full max-w-md flex-col justify-between bg-brand-midnight p-10 text-surface-inverse-foreground lg:flex xl:max-w-lg">
        <BrandLogo variant="dark" />
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <SpeedLines />
            <p className="font-heading text-3xl font-bold tracking-tight text-balance">{siteConfig.tagline}</p>
          </div>
          <ul className="flex flex-col gap-5">
            {points.map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex gap-3.5">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-green/15 text-brand-green">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span className="flex flex-col gap-0.5">
                  <span className="text-sm font-semibold">{title}</span>
                  <span className="text-sm leading-relaxed text-surface-inverse-foreground/70">{body}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <p className="text-xs text-surface-inverse-foreground/60">
          {'© '}
          {new Date().getFullYear()} {siteConfig.name}. A product of {siteConfig.company}
        </p>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="flex items-center justify-between px-4 py-5 sm:px-8 lg:justify-end">
          <span className="lg:hidden">
            <BrandLogo />
          </span>
          <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-foreground">
            Back to home
          </Link>
        </header>
        <main id="main" className="flex flex-1 items-start justify-center px-4 pt-6 pb-16 sm:px-8 sm:pt-12">
          <div className="w-full max-w-md">{children}</div>
        </main>
      </div>
    </div>
  )
}
