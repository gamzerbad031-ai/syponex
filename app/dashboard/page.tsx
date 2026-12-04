import { walletMode } from '@/lib/wallet/paystack-config'
import Link from 'next/link'
import { ArrowRight, Gift, Plus } from 'lucide-react'
import { DashboardHeading } from '@/components/dashboard/dashboard-shell'
import { WalletDeposits } from '@/components/dashboard/wallet-deposits'
import { ServiceIcon } from '@/components/marketing/service-icon'
import { buttonVariants } from '@/components/ui/button'
import { serviceNav } from '@/config/navigation'
import { accountBeneficiaries, accountUser, monthlySpend } from '@/lib/mock/account'
import { formatKobo, getWallet } from '@/lib/wallet/server'
import { cn } from '@/lib/utils'

export default async function DashboardPage({ searchParams }: { searchParams: Promise<{ signout?: string }> }) {
  const live = walletMode() === 'live'
  const wallet = await getWallet()
  const { signout } = await searchParams
  const max = Math.max(...monthlySpend.map((m) => m.amount))

  return (
    <>
      {signout === 'failed' && <p role="alert" className="text-sm text-destructive">Sign-out failed. Please try again.</p>}
      <DashboardHeading title="Overview" description="Your wallet, recent activity and quick actions." />

      <div className="grid gap-4 lg:grid-cols-3">
        <section aria-label="Wallet balance" className="flex flex-col justify-between gap-6 rounded-2xl bg-surface-inverse p-6 text-surface-inverse-foreground lg:col-span-2">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <p className="text-sm text-surface-inverse-foreground/70">{live ? 'Wallet balance' : 'Sandbox wallet balance'}</p>
              <p className="font-mono text-4xl font-semibold tracking-tight">{wallet ? formatKobo(wallet.balanceKobo) : 'Unavailable'}</p>
            </div>
            <span className="rounded-full bg-brand-green/15 px-3 py-1 text-xs font-medium text-brand-green">{accountUser.tier}</span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs text-surface-inverse-foreground/70">
              {live ? 'Bank transfer funding' : 'Test transfers only.'}
            </p>
            <div className="flex gap-2">
              <Link href="/dashboard/wallet" className={buttonVariants({ size: 'lg' })}>
                <Plus aria-hidden="true" /> Fund wallet
              </Link>
              <Link href="/dashboard/buy" className={cn(buttonVariants({ size: 'lg', variant: 'outline' }), 'border-surface-inverse-foreground/20 bg-transparent text-surface-inverse-foreground hover:bg-surface-inverse-foreground/10')}>
                Buy
              </Link>
            </div>
          </div>
        </section>
        <section aria-label="Cashback" className="flex flex-col justify-between gap-4 rounded-2xl border bg-card p-6">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Gift className="size-4 text-primary" aria-hidden="true" /> Cashback earned
          </div>
          <p className="font-mono text-3xl font-semibold">₦0.00</p>
          <p className="text-xs text-muted-foreground">
            Share your code <span className="font-mono font-medium text-foreground">{accountUser.referralCode}</span> and earn on every friend’s first purchase.
          </p>
        </section>
      </div>

      <section aria-labelledby="quick-actions" className="flex flex-col gap-4">
        <h2 id="quick-actions" className="font-heading text-lg font-semibold">Quick actions</h2>
        <ul className="grid grid-cols-3 gap-3 sm:grid-cols-6">
          {serviceNav.map((s) => (
            <li key={s.href}>
              <Link
                href={`/dashboard/buy?service=${s.href.split('/').pop()}`}
                className="flex flex-col items-center gap-2 rounded-xl border bg-card p-4 text-center text-xs font-medium transition-colors hover:border-primary hover:bg-accent/40"
              >
                <ServiceIcon slug={s.href.split('/').pop() ?? 'data'} className="size-10" />
                {s.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="grid gap-4 lg:grid-cols-3">
        <section aria-labelledby="recent" className="flex flex-col rounded-2xl border bg-card p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 id="recent" className="font-heading text-lg font-semibold">Recent transactions</h2>
            <Link href="/dashboard/transactions" className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
              View all <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          {wallet ? <WalletDeposits deposits={wallet.deposits.slice(0, 5)} /> : <p className="mt-3 text-sm text-muted-foreground">Wallet activity is temporarily unavailable.</p>}
        </section>
        <div className="flex flex-col gap-4">
          <section aria-labelledby="spend" className="flex flex-col gap-5 rounded-2xl border bg-card p-6">
            <h2 id="spend" className="font-heading text-lg font-semibold">Monthly spend</h2>
            <div className="flex h-36 items-end gap-3" role="img" aria-label="Spending over the last six months">
              {monthlySpend.map((m, i) => (
                <div key={m.month} className="flex flex-1 flex-col items-center gap-2">
                  <div
                    className={cn('w-full rounded-md', i === monthlySpend.length - 1 ? 'bg-primary' : 'bg-primary/25')}
                    style={{ height: `${(m.amount / max) * 100}%` }}
                  />
                  <span className="text-xs text-muted-foreground">{m.month}</span>
                </div>
              ))}
            </div>
          </section>
          <section aria-labelledby="beneficiaries" className="flex flex-col gap-3 rounded-2xl border bg-card p-6">
            <h2 id="beneficiaries" className="font-heading text-lg font-semibold">Saved beneficiaries</h2>
            <ul className="flex flex-col divide-y">
              {accountBeneficiaries.map((b) => (
                <li key={b.name} className="flex flex-col py-2.5">
                  <span className="text-sm font-medium">{b.name}</span>
                  <span className="text-xs text-muted-foreground">{b.detail}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </>
  )
}
