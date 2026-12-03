import type { Metadata } from 'next'
import { DashboardHeading } from '@/components/dashboard/dashboard-shell'
import { FundWallet } from '@/components/dashboard/fund-wallet'
import { TransactionList } from '@/components/dashboard/transaction-list'
import { accountTransactions, accountWallet } from '@/lib/mock/account'
import { formatNaira } from '@/lib/format'

export const metadata: Metadata = { title: 'Wallet' }

export default function WalletPage() {
  return (
    <>
      <DashboardHeading title="Wallet" description="Fund your wallet and track money in and out." />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1 rounded-2xl bg-surface-inverse p-6 text-surface-inverse-foreground">
          <p className="text-sm text-surface-inverse-foreground/70">Available balance</p>
          <p className="font-mono text-4xl font-semibold">{formatNaira(accountWallet.balance)}</p>
        </div>
        <div className="flex flex-col gap-1 rounded-2xl border bg-card p-6">
          <p className="text-sm text-muted-foreground">Cashback balance</p>
          <p className="font-mono text-4xl font-semibold">{formatNaira(accountWallet.cashback)}</p>
        </div>
      </div>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <FundWallet />
        <section aria-labelledby="wallet-history" className="flex flex-col rounded-2xl border bg-card p-6">
          <h2 id="wallet-history" className="font-heading text-lg font-semibold">Wallet activity</h2>
          <TransactionList items={accountTransactions.slice(0, 6)} />
        </section>
      </div>
    </>
  )
}
