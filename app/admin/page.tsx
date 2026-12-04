import { StaffAccess } from './access-form'
import { headers } from 'next/headers'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { authClient } from '@/lib/auth/server'
import { walletAdminClient } from '@/lib/wallet/paystack-config'
import { formatKobo } from '@/lib/wallet/server'

export const metadata: Metadata = { title: 'Admin | Syponex', robots: { index: false } }

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ reference?: string }> }) {
  if ((await headers()).get('host') !== 'admin.syponex.com.ng') notFound()
  const input = (await searchParams).reference
  const reference = typeof input === 'string' ? input.trim().slice(0, 200) : ''
  const client = await authClient({ readOnly: true })
  if (!client) notFound()
  const { data: { user } } = await client.auth.getUser()
  if (!user) return <main className="mx-auto grid max-w-md gap-6 p-8"><h1 className="text-2xl font-bold">Syponex staff sign-in</h1><StaffAccess mode="login" /></main>
  if (user?.app_metadata.role !== 'super_admin' || !user.email_confirmed_at) notFound()
  const { data } = await client.auth.getClaims()
  if (data?.claims.aal !== 'aal2') {
    const { data: factors } = await client.auth.mfa.listFactors()
    return <main className="mx-auto max-w-4xl p-8"><h1 className="text-2xl font-bold">Admin verification required</h1><StaffAccess mode={factors?.totp.length ? "verify" : "enrol"} /><StaffAccess mode="logout" /></main>
  }

  const admin = walletAdminClient()
  if (!admin) return <main className="p-8">Live wallet information is temporarily unavailable.</main>

  const depositQuery = admin.from('live_wallet_deposits')
    .select('id,user_id,provider_transaction_reference,amount_kobo,created_at')
  if (reference) depositQuery.eq('provider_transaction_reference', reference)
  const [wallets, accounts, deposits] = await Promise.all([
    admin.from('live_wallets').select('*', { count: 'exact', head: true }),
    admin.from('live_funding_accounts').select('*', { count: 'exact', head: true }),
    depositQuery
      .order('created_at', { ascending: false }).limit(25),
  ])
  const failed = wallets.error || accounts.error || deposits.error

  return (
    <main className="mx-auto grid w-full max-w-5xl gap-6 p-6 sm:p-8">
      <header className="flex items-center justify-between"><h1 className="text-3xl font-bold">Wallet operations</h1><StaffAccess mode="logout" /></header>
      <form action="/" className="flex flex-wrap items-end gap-3"><label>Paystack reference<input name="reference" defaultValue={reference} maxLength={200} className="mt-1 block rounded-md border p-2" /></label><button className="rounded-md border px-4 py-2">Find deposit</button>{reference && <a href="/">Clear</a>}</form>
      {failed ? <p role="alert">Live wallet information is temporarily unavailable.</p> : (
        <>
          <dl className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border bg-card p-4"><dt>Live wallets</dt><dd className="text-2xl font-semibold">{wallets.count}</dd></div>
            <div className="rounded-xl border bg-card p-4"><dt>Assigned bank accounts</dt><dd className="text-2xl font-semibold">{accounts.count}</dd></div>
          </dl>
          <section className="overflow-x-auto rounded-xl border bg-card p-4">
            <h2 className="mb-4 text-lg font-semibold">{reference ? 'Deposit search' : 'Recent confirmed deposits'}</h2>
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
            ) : <p>{reference ? 'No confirmed deposit matches this reference.' : 'No confirmed live deposits yet.'}</p>}
          </section>
        </>
      )}
    </main>
  )
}
