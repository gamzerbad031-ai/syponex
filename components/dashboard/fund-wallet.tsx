'use client'

import { useState } from 'react'
import { Check, Copy, CreditCard, Landmark } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { inputClass } from '@/components/forms/field'
import { accountWallet } from '@/lib/mock/account'
import { formatNaira } from '@/lib/format'
import { cn } from '@/lib/utils'

export function FundWallet() {
  const [method, setMethod] = useState<'transfer' | 'card'>('transfer')
  const [copied, setCopied] = useState(false)
  const [amount, setAmount] = useState(5000)
  const [sent, setSent] = useState(false)

  async function copy() {
    await navigator.clipboard?.writeText(accountWallet.accountNumber.replace(/\s/g, ''))
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const tab = (active: boolean) =>
    cn(
      'flex h-10 flex-1 items-center justify-center gap-2 rounded-md text-sm font-medium transition-colors',
      active ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground',
    )

  return (
    <section aria-labelledby="fund" className="flex flex-col gap-5 rounded-2xl border bg-card p-6">
      <h2 id="fund" className="font-heading text-lg font-semibold">Fund wallet</h2>
      <div role="tablist" className="flex gap-1 rounded-lg bg-muted p-1">
        <button type="button" role="tab" aria-selected={method === 'transfer'} onClick={() => setMethod('transfer')} className={tab(method === 'transfer')}>
          <Landmark className="size-4" aria-hidden="true" /> Bank transfer
        </button>
        <button type="button" role="tab" aria-selected={method === 'card'} onClick={() => setMethod('card')} className={tab(method === 'card')}>
          <CreditCard className="size-4" aria-hidden="true" /> Card
        </button>
      </div>

      {method === 'transfer' ? (
        <div className="flex flex-col gap-4">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Transfer any amount to your dedicated account. Your wallet is credited automatically, usually within a minute.
          </p>
          <dl className="flex flex-col divide-y rounded-xl border">
            <div className="flex justify-between gap-4 px-4 py-3 text-sm">
              <dt className="text-muted-foreground">Bank</dt>
              <dd className="font-medium">{accountWallet.bankName}</dd>
            </div>
            <div className="flex items-center justify-between gap-4 px-4 py-3 text-sm">
              <dt className="text-muted-foreground">Account number</dt>
              <dd className="flex items-center gap-2 font-mono font-semibold">
                {accountWallet.accountNumber}
                <button type="button" onClick={copy} aria-label="Copy account number" className="rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground">
                  {copied ? <Check className="size-4 text-primary" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
                </button>
              </dd>
            </div>
            <div className="flex justify-between gap-4 px-4 py-3 text-sm">
              <dt className="text-muted-foreground">Account name</dt>
              <dd className="text-right font-medium">{accountWallet.accountName}</dd>
            </div>
          </dl>
          <p aria-live="polite" className="text-xs text-primary">{copied ? 'Account number copied' : ''}</p>
        </div>
      ) : sent ? (
        <div role="status" className="rounded-xl bg-accent p-4 text-sm text-accent-foreground">
          Redirecting you to our secure card partner to pay {formatNaira(amount)}…
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (amount >= 100) setSent(true)
          }}
          className="flex flex-col gap-4"
        >
          <div className="flex flex-col gap-1.5">
            <label htmlFor="fund-amount" className="text-sm font-medium">Amount (₦)</label>
            <input id="fund-amount" type="number" min={100} value={amount} onChange={(e) => setAmount(Number(e.target.value))} className={inputClass} />
          </div>
          <div className="flex flex-wrap gap-2">
            {[2000, 5000, 10000, 20000].map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => setAmount(a)}
                className={cn('h-8 rounded-lg border px-3 text-xs font-medium', amount === a ? 'border-primary bg-accent text-accent-foreground' : 'text-muted-foreground')}
              >
                {formatNaira(a)}
              </button>
            ))}
          </div>
          <Button type="submit" size="xl" disabled={amount < 100}>
            Pay {formatNaira(amount || 0)} with card
          </Button>
          <p className="text-xs text-muted-foreground">Card payments are processed by a licensed payment partner. We never store your card details.</p>
        </form>
      )}
    </section>
  )
}
