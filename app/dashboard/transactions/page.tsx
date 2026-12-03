import type { Metadata } from 'next'
import { DashboardHeading } from '@/components/dashboard/dashboard-shell'
import { TransactionsTable } from '@/components/dashboard/transactions-table'

export const metadata: Metadata = { title: 'Transactions' }

export default function TransactionsPage() {
  return (
    <>
      <DashboardHeading title="Transactions" description="Every purchase, funding and reversal on your account." />
      <TransactionsTable />
    </>
  )
}
