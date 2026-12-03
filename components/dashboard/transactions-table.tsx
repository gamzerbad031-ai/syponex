'use client'

import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { inputClass } from '@/components/forms/field'
import { formatTxnDate, StatusPill } from '@/components/dashboard/transaction-list'
import { accountTransactions, type TxnStatus } from '@/lib/mock/account'
import { formatNaira } from '@/lib/format'
import { cn } from '@/lib/utils'

const statuses: ('all' | TxnStatus)[] = ['all', 'successful', 'pending', 'failed', 'reversed']

export function TransactionsTable() {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<'all' | TxnStatus>('all')

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return accountTransactions.filter(
      (t) =>
        (status === 'all' || t.status === status) &&
        (!q || [t.id, t.title, t.recipient].some((v) => v.toLowerCase().includes(q))),
    )
  }, [query, status])

  return (
    <section className="flex flex-col gap-4 rounded-2xl border bg-card p-4 sm:p-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative md:w-80">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <label htmlFor="txn-search" className="sr-only">Search transactions</label>
          <input
            id="txn-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by reference, service or recipient"
            className={cn(inputClass, 'pl-9')}
          />
        </div>
        <div role="group" aria-label="Filter by status" className="flex flex-wrap gap-2">
          {statuses.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={status === s}
              onClick={() => setStatus(s)}
              className={cn(
                'h-8 rounded-full border px-3 text-xs font-medium capitalize',
                status === s ? 'border-primary bg-accent text-accent-foreground' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <caption className="sr-only">Transaction history</caption>
          <thead className="border-b text-left text-xs tracking-wide text-muted-foreground uppercase">
            <tr>
              <th scope="col" className="py-3 pr-4 font-semibold">Reference</th>
              <th scope="col" className="py-3 pr-4 font-semibold">Description</th>
              <th scope="col" className="py-3 pr-4 font-semibold">Date</th>
              <th scope="col" className="py-3 pr-4 font-semibold">Status</th>
              <th scope="col" className="py-3 text-right font-semibold">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {rows.map((t) => (
              <tr key={t.id}>
                <td className="py-3.5 pr-4 font-mono text-xs text-muted-foreground">{t.id}</td>
                <td className="py-3.5 pr-4">
                  <span className="block font-medium">{t.title}</span>
                  <span className="block text-xs text-muted-foreground">{t.recipient}</span>
                </td>
                <td className="py-3.5 pr-4 text-muted-foreground">{formatTxnDate(t.date)}</td>
                <td className="py-3.5 pr-4"><StatusPill status={t.status} /></td>
                <td className={cn('py-3.5 text-right font-mono font-semibold', t.direction === 'credit' && 'text-success')}>
                  {t.direction === 'credit' ? '+' : '−'}
                  {formatNaira(t.amount)}
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr>
                <td colSpan={5} className="py-12 text-center text-muted-foreground">No transactions match your search.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}
