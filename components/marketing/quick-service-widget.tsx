'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { ArrowRight, Info, ShieldCheck } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { networks } from '@/config/services'
import { mockAirtimeAmounts, mockDataPlans, mockElectricityProviders, MOCK_NOTICE } from '@/lib/mock/catalogue'
import { formatDataVolume, formatNaira, formatValidity, isValidNigerianPhone } from '@/lib/format'
import type { NetworkId } from '@/types'
import { cn } from '@/lib/utils'

type Mode = 'data' | 'airtime' | 'electricity'

const modes: { id: Mode; label: string }[] = [
  { id: 'data', label: 'Data' },
  { id: 'airtime', label: 'Airtime' },
  { id: 'electricity', label: 'Electricity' },
]

const fieldClass =
  'h-11 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 aria-invalid:border-destructive'

export function QuickServiceWidget() {
  const [mode, setMode] = useState<Mode>('data')
  const [network, setNetwork] = useState<NetworkId>('mtn')
  const [phone, setPhone] = useState('')
  const [planId, setPlanId] = useState<string>('')
  const [amount, setAmount] = useState(1000)
  const [disco, setDisco] = useState(mockElectricityProviders[0]?.id ?? '')
  const [meter, setMeter] = useState('')

  const plans = useMemo(() => mockDataPlans.filter((plan) => plan.network === network), [network])
  const selectedPlan = plans.find((plan) => plan.id === planId) ?? plans[0]

  const phoneInvalid = phone.length > 0 && !isValidNigerianPhone(phone)
  const meterInvalid = meter.length > 0 && !/^\d{11,13}$/.test(meter)

  const summary =
    mode === 'data'
      ? selectedPlan && {
          label: `${networks.find((n) => n.id === network)?.name} ${formatDataVolume(selectedPlan.volumeMb)} · ${formatValidity(selectedPlan.validityDays)}`,
          price: selectedPlan.price,
        }
      : mode === 'airtime'
        ? { label: `${networks.find((n) => n.id === network)?.name} airtime`, price: amount }
        : { label: `${mockElectricityProviders.find((p) => p.id === disco)?.shortName ?? ''} prepaid token`, price: amount }

  return (
    <section
      aria-labelledby="quick-buy-title"
      className="flex w-full flex-col overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-2xl shadow-brand-midnight/10"
    >
      <div className="flex items-center justify-between gap-4 border-b px-5 py-4">
        <h2 id="quick-buy-title" className="font-heading text-base font-semibold">
          Quick buy
        </h2>
        <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          <span className="size-2 rounded-full bg-success" aria-hidden="true" />
          All networks operational
        </span>
      </div>

      <div role="tablist" aria-label="Service" className="grid grid-cols-3 gap-1 border-b bg-muted/60 p-1.5">
        {modes.map((item) => (
          <button
            key={item.id}
            role="tab"
            type="button"
            aria-selected={mode === item.id}
            aria-controls="quick-buy-panel"
            onClick={() => setMode(item.id)}
            className={cn(
              'h-9 rounded-md text-sm font-medium text-muted-foreground transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/40',
              mode === item.id && 'bg-card text-foreground shadow-sm',
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <form
        id="quick-buy-panel"
        role="tabpanel"
        onSubmit={(e) => e.preventDefault()}
        className="flex flex-col gap-4 p-5"
      >
        {mode !== 'electricity' && (
          <fieldset className="flex flex-col gap-2">
            <legend className="pb-2 text-sm font-medium">Network</legend>
            <div className="grid grid-cols-4 gap-2">
              {networks.map((item) => (
                <label
                  key={item.id}
                  className={cn(
                    'flex h-10 cursor-pointer items-center justify-center rounded-lg border text-sm font-semibold transition-colors has-focus-visible:ring-3 has-focus-visible:ring-ring/40',
                    network === item.id
                      ? 'border-primary bg-accent text-accent-foreground'
                      : 'border-input text-muted-foreground hover:text-foreground',
                  )}
                >
                  <input
                    type="radio"
                    name="network"
                    value={item.id}
                    checked={network === item.id}
                    onChange={() => {
                      setNetwork(item.id)
                      setPlanId('')
                    }}
                    className="sr-only"
                  />
                  {item.name}
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {mode === 'electricity' ? (
          <>
            <div className="flex flex-col gap-2">
              <label htmlFor="qb-disco" className="text-sm font-medium">
                Distribution company
              </label>
              <select id="qb-disco" value={disco} onChange={(e) => setDisco(e.target.value)} className={fieldClass}>
                {mockElectricityProviders.map((provider) => (
                  <option key={provider.id} value={provider.id}>
                    {provider.shortName} — {provider.region}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="qb-meter" className="text-sm font-medium">
                Meter number
              </label>
              <input
                id="qb-meter"
                inputMode="numeric"
                autoComplete="off"
                placeholder="11–13 digit meter number"
                value={meter}
                onChange={(e) => setMeter(e.target.value.replace(/\D/g, '').slice(0, 13))}
                aria-invalid={meterInvalid}
                aria-describedby="qb-meter-hint"
                className={cn(fieldClass, 'font-mono')}
              />
              <p id="qb-meter-hint" className={cn('text-xs', meterInvalid ? 'text-destructive' : 'text-muted-foreground')}>
                {meterInvalid ? 'Meter numbers are 11 to 13 digits.' : 'We verify the customer name before you pay.'}
              </p>
            </div>
          </>
        ) : (
          <div className="flex flex-col gap-2">
            <label htmlFor="qb-phone" className="text-sm font-medium">
              Phone number
            </label>
            <input
              id="qb-phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              placeholder="0803 000 0000"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/[^\d+\s]/g, '').slice(0, 16))}
              aria-invalid={phoneInvalid}
              aria-describedby="qb-phone-hint"
              className={cn(fieldClass, 'font-mono')}
            />
            {phoneInvalid && (
              <p id="qb-phone-hint" className="text-xs text-destructive">
                Enter a valid Nigerian mobile number.
              </p>
            )}
          </div>
        )}

        {mode === 'data' ? (
          <div className="flex flex-col gap-2">
            <label htmlFor="qb-plan" className="text-sm font-medium">
              Data plan
            </label>
            <select
              id="qb-plan"
              value={selectedPlan?.id ?? ''}
              onChange={(e) => setPlanId(e.target.value)}
              className={fieldClass}
            >
              {plans.map((plan) => (
                <option key={plan.id} value={plan.id}>
                  {formatDataVolume(plan.volumeMb)} · {formatValidity(plan.validityDays)} — {formatNaira(plan.price)}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <fieldset className="flex flex-col gap-2">
            <legend className="pb-2 text-sm font-medium">Amount</legend>
            <div className="grid grid-cols-3 gap-2">
              {(mode === 'airtime' ? mockAirtimeAmounts : [1000, 2000, 5000, 10000, 20000, 50000]).map((value) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={amount === value}
                  onClick={() => setAmount(value)}
                  className={cn(
                    'h-10 rounded-lg border font-mono text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/40',
                    amount === value
                      ? 'border-primary bg-accent text-accent-foreground'
                      : 'border-input text-muted-foreground hover:text-foreground',
                  )}
                >
                  {formatNaira(value)}
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {summary && (
          <div className="flex items-center justify-between gap-3 rounded-lg bg-muted px-4 py-3">
            <span className="text-sm text-muted-foreground">{summary.label}</span>
            <span className="font-mono text-base font-semibold">{formatNaira(summary.price)}</span>
          </div>
        )}

        <Link href="/register" className={cn(buttonVariants({ size: 'xl' }), 'w-full')}>
          Continue to secure checkout
          <ArrowRight aria-hidden="true" />
        </Link>

        <div className="flex flex-col gap-1.5 text-xs leading-relaxed text-muted-foreground">
          <p className="flex items-start gap-1.5">
            <ShieldCheck className="mt-px size-3.5 shrink-0 text-primary" aria-hidden="true" />
            Sign in or create a free account to pay from your wallet.
          </p>
          <p className="flex items-start gap-1.5">
            <Info className="mt-px size-3.5 shrink-0" aria-hidden="true" />
            {MOCK_NOTICE}
          </p>
        </div>
      </form>
    </section>
  )
}
