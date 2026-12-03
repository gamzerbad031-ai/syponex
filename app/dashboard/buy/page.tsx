import type { Metadata } from 'next'
import { DashboardHeading } from '@/components/dashboard/dashboard-shell'
import { BuyFlow } from '@/components/dashboard/buy-flow'
import { accountWallet } from '@/lib/mock/account'
import { formatNaira } from '@/lib/format'

export const metadata: Metadata = { title: 'Buy services' }

export default async function BuyPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams
  return (
    <>
      <DashboardHeading title="Buy services" description={`Paying from wallet · Balance ${formatNaira(accountWallet.balance)}`} />
      <BuyFlow initialService={service} />
    </>
  )
}
