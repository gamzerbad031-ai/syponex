import { PaystackTestAccount } from './paystack-test-account'
import type { FundingAccount } from '@/lib/wallet/server'

export function FundWallet({ accounts }: { accounts: FundingAccount[] }) {
  const paystackEnabled = process.env.VERCEL_ENV !== 'production' &&
    process.env.PAYSTACK_SECRET_KEY?.startsWith('sk_test_') && Boolean(process.env.SUPABASE_SECRET_KEY)

  return (
    <section aria-labelledby="fund" className="flex flex-col gap-5 rounded-2xl border bg-card p-6">
      <h2 id="fund" className="font-heading text-lg font-semibold">Bank transfer accounts</h2>
      <p className="text-sm leading-relaxed text-muted-foreground">
        Sandbox only. These account numbers are for simulated transfers. Automatic wallet crediting is pending.
      </p>
      {accounts.length > 0 && (
        <ul className="grid gap-3">
          {accounts.map((account) => (
            <li key={account.id} className="rounded-xl border p-4">
              <p className="font-semibold">{account.bank_name}</p>
              <p className="font-mono text-lg">{account.account_number}</p>
              <p className="text-sm text-muted-foreground">{account.account_name}</p>
            </li>
          ))}
        </ul>
      )}
      {!accounts.some(({ provider }) => provider === 'paystack') && (
        paystackEnabled
          ? <PaystackTestAccount />
          : <p className="text-sm text-muted-foreground">Paystack test account creation is currently unavailable.</p>
      )}
    </section>
  )
}
