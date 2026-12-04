import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { authClient } from '@/lib/auth/server'
import { walletAdminClient } from '@/lib/wallet/paystack-config'
import { formatKobo } from '@/lib/wallet/server'

export const metadata: Metadata = { title: 'Admin | Syponex', robots: { index: false } }

export default async function AdminPage() {
  const client = await authClient({ readOnly: true })
  if (!client) notFound()
  const { data: { user } } = await client.auth.getUser()
  if (user?.app_metadata.role !== 'super_admin' || !user.email_confirmed_at) notFound()
  const { data } = await client.auth.getClaims()
  if (data?.claims.aal !== 'aal2') {
    return <main className="mx-auto max-w-4xl p-8"><h1 className="text-2xl font-bold">Admin verification required</h1><p className="mt-2">Use a multi-factor verified session to view this dashboard.</p></main>
  }

  const admin = walletAdminClient()
  if (!admin) return <main className="p-8">Live wallet information is temporarily unavailable.</main>

  const [wallets, accounts, deposits] = await Promise.all([
    admin.from('live_wallets').select('*', { count: 'exact', head: true }),
    admin.from('live_funding_accounts').select('*', { count: 'exact', head: true }),
    admin.from('live_wallet_deposits')
      .select('id,user_id,provider_transaction_reference,amount_kobo,created_at')
      .order('created_at', { ascending: false }).limit(25),
  ])
  const failed = wallets.error || accounts.error || deposits.error

  return (
    <main className="mx-auto grid w-full max-w-5xl gap-6 p-6 sm:p-8">
      <h1 className="text-3xl font-bold">Wallet administration</h1>
      {failed ? <p role="alert">Live wallet information is temporarily unavailable.</p> : (
        <>
          <dl className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border bg-card p-4"><dt>Live wallets</dt><dd className="text-2xl font-semibold">{wallets.count}</dd></div>
            <div className="rounded-xl border bg-card p-4"><dt>Assigned bank accounts</dt><dd className="text-2xl font-semibold">{accounts.count}</dd></div>
          </dl>
          <section className="overflow-x-auto rounded-xl border bg-card p-4">
            <h2 className="mb-4 text-lg font-semibold">Recent confirmed deposits</h2>
            {deposits.data?.length ? (
              <table className="w-full text-left text-sm">
                <thead><tr><th scope="col" className="px-2">Reference</th><th scope="col" className="px-2">User ID</th><th scope="col" className="px-2">Amount</th></tr></thead>
                <tbody>{deposits.data.map((deposit) => (
                  <tr key={deposit.id} className="border-t">
                    <td className="p-2 font-mono">{deposit.provider_transaction_reference}</td>
                    <td className="p-2 font-mono">{deposit.user_id}</td>
                    <td className="p-2">{formatKobo(deposit.amount_kobo)}</td>
                  </tr>
                ))}</tbody>
              </table>
            ) : <p>No confirmed live deposits yet.</p>}
          </section>
        </>
      )}
    </main>
  )
}
