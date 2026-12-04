import type { FundingAccount } from '@/lib/wallet/server'

export function FundWallet({ accounts }: { accounts: FundingAccount[] }) {
  return (
    <section aria-labelledby="fund" className="flex flex-col gap-5 rounded-2xl border bg-card p-6">
      <h2 id="fund" className="font-heading text-lg font-semibold">Bank transfer accounts</h2>
      <p className="text-sm leading-relaxed text-muted-foreground">
        Sandbox only. Use a provider’s payment simulator for these accounts.
      </p>
      {accounts.length ? (
        <ul className="grid gap-3">
          {accounts.map((account) => (
            <li key={account.id} className="rounded-xl border p-4">
              <p className="font-semibold">{account.bank_name}</p>
              <p className="font-mono text-lg">{account.account_number}</p>
              <p className="text-sm text-muted-foreground">{account.account_name}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">
          Monnify and PalmPay accounts will appear here after provider setup.
        </p>
      )}
    </section>
  )
}
