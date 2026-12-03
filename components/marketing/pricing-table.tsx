'use client'

import { useMemo, useState } from 'react'
import { networks } from '@/config/services'
import { mockDataPlans, MOCK_NOTICE } from '@/lib/mock/catalogue'
import { formatDataVolume, formatNaira, formatValidity, pricePerGb } from '@/lib/format'
import type { NetworkId } from '@/types'
import { cn } from '@/lib/utils'

const validityFilters = [
  { id: 'all', label: 'All' },
  { id: 'daily', label: 'Daily' },
  { id: 'weekly', label: 'Weekly' },
  { id: 'monthly', label: 'Monthly' },
] as const

type Validity = (typeof validityFilters)[number]['id']

function matchesValidity(days: number, filter: Validity) {
  if (filter === 'all') return true
  if (filter === 'daily') return days <= 2
  if (filter === 'weekly') return days > 2 && days <= 14
  return days > 14
}

export function PricingTable() {
  const [network, setNetwork] = useState<NetworkId>('mtn')
  const [validity, setValidity] = useState<Validity>('all')
  const [sort, setSort] = useState<'price' | 'value'>('price')

  const plans = useMemo(
    () =>
      mockDataPlans
        .filter((p) => p.network === network && matchesValidity(p.validityDays, validity))
        .sort((a, b) => (sort === 'price' ? a.price - b.price : pricePerGb(a.price, a.volumeMb) - pricePerGb(b.price, b.volumeMb))),
    [network, validity, sort],
  )

  const pill = (active: boolean) =>
    cn(
      'h-9 rounded-full border px-4 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/30',
      active ? 'border-primary bg-accent text-accent-foreground' : 'bg-card text-muted-foreground hover:text-foreground',
    )

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Network" className="flex flex-wrap gap-2">
          {networks.map((n) => (
            <button key={n.id} type="button" aria-pressed={network === n.id} onClick={() => setNetwork(n.id)} className={pill(network === n.id)}>
              {n.name}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div role="group" aria-label="Validity" className="flex flex-wrap gap-2">
            {validityFilters.map((f) => (
              <button key={f.id} type="button" aria-pressed={validity === f.id} onClick={() => setValidity(f.id)} className={pill(validity === f.id)}>
                {f.label}
              </button>
            ))}
          </div>
          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="sr-only sm:not-sr-only">Sort by</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as 'price' | 'value')}
              className="h-9 rounded-lg border bg-card px-3 text-sm text-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/30"
            >
              <option value="price">Lowest price</option>
              <option value="value">Best value per GB</option>
            </select>
          </label>
        </div>
      </div>
      <div className="overflow-x-auto rounded-xl border bg-card">
        <table className="w-full min-w-[560px] text-sm">
          <caption className="sr-only">Data plans for the selected network</caption>
          <thead className="bg-muted text-left text-xs tracking-wide text-muted-foreground uppercase">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">Bundle</th>
              <th scope="col" className="px-4 py-3 font-semibold">Type</th>
              <th scope="col" className="px-4 py-3 font-semibold">Validity</th>
              <th scope="col" className="px-4 py-3 text-right font-semibold">Price</th>
              <th scope="col" className="px-4 py-3 text-right font-semibold">Per GB</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {plans.map((plan) => (
              <tr key={plan.id}>
                <th scope="row" className="px-4 py-3.5 text-left font-mono font-semibold">{formatDataVolume(plan.volumeMb)}</th>
                <td className="px-4 py-3.5 capitalize text-muted-foreground">{plan.category.replace('-', ' ')}</td>
                <td className="px-4 py-3.5 text-muted-foreground">{formatValidity(plan.validityDays)}</td>
                <td className="px-4 py-3.5 text-right font-mono font-semibold">{formatNaira(plan.price)}</td>
                <td className="px-4 py-3.5 text-right font-mono text-primary">{formatNaira(pricePerGb(plan.price, plan.volumeMb))}</td>
              </tr>
            ))}
            {plans.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-muted-foreground">
                  No bundles match this filter. Try another validity.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-muted-foreground">{MOCK_NOTICE}</p>
    </div>
  )
}
