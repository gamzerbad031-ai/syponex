import { walletMode } from '@/lib/wallet/paystack-config'
import type { Metadata } from 'next'
import { DashboardHeading } from '@/components/dashboard/dashboard-shell'
import { WalletDeposits } from '@/components/dashboard/wallet-deposits'
import { getWallet } from '@/lib/wallet/server'

export const metadata: Metadata = { title: 'Transactions' }

export default async function TransactionsPage() {
  const live = walletMode() === 'live'
  const wallet = await getWallet()
  return (
    <>
      <DashboardHeading title="Transactions" description={live ? 'Your latest wallet deposits.' : 'Your latest sandbox bank transfers.'} />
      {wallet ? (
        <section aria-label="Wallet transactions" className="rounded-2xl border bg-card px-6 pb-3">
          <WalletDeposits deposits={wallet.deposits} />
        </section>
      ) : (
        <p role="alert" className="text-sm text-muted-foreground">Transactions are temporarily unavailable.</p>
      )}
    </>
  )
}
