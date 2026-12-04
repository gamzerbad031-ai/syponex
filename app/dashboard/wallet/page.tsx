import type { Metadata } from 'next'
import { DashboardHeading } from '@/components/dashboard/dashboard-shell'
import { FundWallet } from '@/components/dashboard/fund-wallet'
import { WalletDeposits } from '@/components/dashboard/wallet-deposits'
import { formatKobo, getWallet } from '@/lib/wallet/server'

export const metadata: Metadata = { title: 'Wallet' }

export default async function WalletPage() {
  const wallet = await getWallet()

  return (
    <>
      <DashboardHeading title="Wallet" description="View your sandbox balance and test bank transfers." />
      {wallet ? (
        <>
          <section className="flex flex-col gap-1 rounded-2xl bg-surface-inverse p-6 text-surface-inverse-foreground">
            <h2 className="text-sm text-surface-inverse-foreground/70">Sandbox balance</h2>
            <p className="font-mono text-4xl font-semibold">{formatKobo(wallet.balanceKobo)}</p>
          </section>
          <div className="grid gap-4 lg:grid-cols-2">
            <FundWallet accounts={wallet.accounts} />
            <section className="rounded-2xl border bg-card p-6">
              <h2 className="font-heading text-lg font-semibold">Wallet activity</h2>
              <WalletDeposits deposits={wallet.deposits} />
            </section>
          </div>
        </>
      ) : (
        <p role="alert" className="text-sm text-muted-foreground">The wallet is temporarily unavailable. Please try again later.</p>
      )}
    </>
  )
}
