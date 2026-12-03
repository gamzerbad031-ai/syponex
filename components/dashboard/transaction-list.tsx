import { ArrowDownLeft } from 'lucide-react'
import { ServiceIcon } from '@/components/marketing/service-icon'
import { formatNaira } from '@/lib/format'
import type { AccountTransaction, TxnStatus } from '@/lib/mock/account'
import { cn } from '@/lib/utils'

const statusStyle: Record<TxnStatus, string> = {
  successful: 'bg-success/10 text-success',
  pending: 'bg-warning/10 text-warning',
  failed: 'bg-destructive/10 text-destructive',
  reversed: 'bg-muted text-muted-foreground',
}

export function StatusPill({ status }: { status: TxnStatus }) {
  return <span className={cn('rounded-full px-2 py-0.5 text-xs font-medium capitalize', statusStyle[status])}>{status}</span>
}

export function formatTxnDate(iso: string) {
  return new Date(iso).toLocaleString('en-NG', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })
}

export function TransactionList({ items }: { items: AccountTransaction[] }) {
  return (
    <ul className="divide-y">
      {items.map((t) => (
        <li key={t.id} className="flex items-center gap-3 py-3.5">
          {t.service === 'wallet' ? (
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
              <ArrowDownLeft className="size-4" aria-hidden="true" />
            </span>
          ) : (
            <ServiceIcon slug={t.service} className="size-9" />
          )}
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-sm font-medium">{t.title}</span>
            <span className="truncate text-xs text-muted-foreground">
              {t.recipient} · {formatTxnDate(t.date)}
            </span>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1">
            <span className={cn('font-mono text-sm font-semibold', t.direction === 'credit' && 'text-success')}>
              {t.direction === 'credit' ? '+' : '−'}
              {formatNaira(t.amount)}
            </span>
            <StatusPill status={t.status} />
          </div>
        </li>
      ))}
    </ul>
  )
}
