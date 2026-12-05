import Link from 'next/link'
import { authClient } from '@/lib/auth/server'
import { walletMode } from '@/lib/wallet/paystack-config'
import type { Metadata } from 'next'
import { DashboardHeading } from '@/components/dashboard/dashboard-shell'
import { WalletDeposits } from '@/components/dashboard/wallet-deposits'
import { getWallet } from '@/lib/wallet/server'

export const metadata: Metadata = { title: 'Transactions' }

export default async function TransactionsPage() {
  const live = walletMode() === 'live'
  const wallet = await getWallet()
  const client=await authClient({readOnly:true})
  const orders=live ? await client?.from('airtime_orders').select('id,recipient,status,face_naira').order('created_at',{ascending:false}).limit(50) : null
  return (
    <>
      <DashboardHeading title="Transactions" description={live ? 'Your latest wallet deposits.' : 'Your latest sandbox bank transfers.'} />
      {live && <section className="grid gap-3 rounded-2xl border bg-card p-6"><h2 className="text-lg font-semibold">Airtime purchases</h2>{orders?.error ? <p>Purchases unavailable.</p> : orders?.data?.length ? orders.data.map(o=><Link key={o.id} className="flex flex-wrap justify-between gap-2 border-t py-3" href={'/dashboard/airtime/'+o.id}><span>MTN · {o.recipient} · ₦{o.face_naira}</span><span className="capitalize text-primary">{o.status} →</span></Link>) : <p>No airtime purchases yet.</p>}</section>}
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
