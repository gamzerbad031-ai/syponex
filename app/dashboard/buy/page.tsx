import { PublishedRates } from '@/components/marketing/published-rates'
import { walletMode } from '@/lib/wallet/paystack-config'
import Link from 'next/link'
import type { Metadata } from 'next'
import { DashboardHeading } from '@/components/dashboard/dashboard-shell'
import { BuyFlow } from '@/components/dashboard/buy-flow'
import { accountWallet } from '@/lib/mock/account'
import { formatNaira } from '@/lib/format'

export const metadata: Metadata = { title: 'Buy services' }

export default async function BuyPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  if (walletMode() === 'live') return <>
    <DashboardHeading title="Buy services" description="Service availability" />
    <section className="grid gap-3 rounded-2xl border bg-card p-6">
      <h2 className="text-lg font-semibold">Purchases are awaiting provider activation</h2>
      <p className="text-sm text-muted-foreground">Airtime, data and bill payments will be available here once the supplier connection is active.</p>
      <Link href="/dashboard/account" className="font-semibold text-primary">Contact support</Link>
    </section>
    <PublishedRates />
  </>
  const { service } = await searchParams
  return (
    <>
      <DashboardHeading title="Buy services" description={`Paying from wallet · Balance ${formatNaira(accountWallet.balance)}`} />
      <BuyFlow initialService={service} />
    </>
  )
}
