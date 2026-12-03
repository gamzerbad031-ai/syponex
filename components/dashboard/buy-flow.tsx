'use client'

import Link from 'next/link'
import { useMemo, useState, type FormEvent } from 'react'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { Field, inputClass } from '@/components/forms/field'
import { ServiceIcon } from '@/components/marketing/service-icon'
import { networks } from '@/config/services'
import {
  cableProviders,
  mockAirtimeAmounts,
  mockCablePackages,
  mockDataPlans,
  mockEducationProducts,
  mockElectricityProviders,
} from '@/lib/mock/catalogue'
import { formatDataVolume, formatNaira, formatValidity, isValidNigerianPhone } from '@/lib/format'
import type { NetworkId } from '@/types'
import { cn } from '@/lib/utils'

const services = [
  { id: 'data', label: 'Data' },
  { id: 'airtime', label: 'Airtime' },
  { id: 'electricity', label: 'Electricity' },
  { id: 'cable-tv', label: 'Cable TV' },
  { id: 'education', label: 'Education' },
] as const

type ServiceId = (typeof services)[number]['id']

export function BuyFlow({ initialService }: { initialService?: string }) {
  const start = services.find((s) => s.id === initialService)?.id ?? 'data'
  const [service, setService] = useState<ServiceId>(start)
  const [network, setNetwork] = useState<NetworkId>('mtn')
  const [recipient, setRecipient] = useState('')
  const [option, setOption] = useState('')
  const [amount, setAmount] = useState(1000)
  const [provider, setProvider] = useState('')
  const [pin, setPin] = useState('')
  const [error, setError] = useState('')
  const [step, setStep] = useState<'form' | 'confirm' | 'processing' | 'done'>('form')

  const dataPlans = useMemo(() => mockDataPlans.filter((p) => p.network === network), [network])
  const cableProvider = provider || cableProviders[0]?.id
  const cablePackages = mockCablePackages.filter((p) => p.provider === cableProvider)
  const disco = provider || mockElectricityProviders[0]?.id

  const summary = useMemo(() => {
    switch (service) {
      case 'data': {
        const plan = dataPlans.find((p) => p.id === option) ?? dataPlans[0]
        return plan
          ? { label: `${networks.find((n) => n.id === network)?.name} ${formatDataVolume(plan.volumeMb)} · ${formatValidity(plan.validityDays)}`, price: plan.price }
          : null
      }
      case 'airtime':
        return { label: `${networks.find((n) => n.id === network)?.name} airtime`, price: amount }
      case 'electricity':
        return { label: `${mockElectricityProviders.find((d) => d.id === disco)?.name ?? 'Electricity'} prepaid`, price: amount }
      case 'cable-tv': {
        const pkg = cablePackages.find((p) => p.id === option) ?? cablePackages[0]
        return pkg ? { label: `${pkg.name}`, price: pkg.price } : null
      }
      case 'education': {
        const product = mockEducationProducts.find((p) => p.id === option) ?? mockEducationProducts[0]
        return product ? { label: `${product.body} ${product.name}`, price: product.price } : null
      }
    }
  }, [service, dataPlans, option, network, amount, disco, cablePackages])

  const recipientMeta = {
    data: { label: 'Phone number', placeholder: '0803 000 0000' },
    airtime: { label: 'Phone number', placeholder: '0803 000 0000' },
    electricity: { label: 'Meter number', placeholder: '11-digit meter number' },
    'cable-tv': { label: 'Smartcard / IUC number', placeholder: '10-digit IUC number' },
    education: { label: 'Phone number for delivery', placeholder: '0803 000 0000' },
  }[service]

  function reset(next: ServiceId) {
    setService(next)
    setOption('')
    setProvider('')
    setError('')
    setStep('form')
  }

  function onContinue(event: FormEvent) {
    event.preventDefault()
    const needsPhone = service === 'data' || service === 'airtime' || service === 'education'
    if (needsPhone && !isValidNigerianPhone(recipient)) return setError('Enter a valid Nigerian phone number')
    if (!needsPhone && recipient.replace(/\D/g, '').length < 10) return setError(`Enter a valid ${recipientMeta.label.toLowerCase()}`)
    if ((service === 'airtime' || service === 'electricity') && amount < (service === 'electricity' ? 1000 : 50))
      return setError(service === 'electricity' ? 'Minimum amount is ₦1,000' : 'Minimum amount is ₦50')
    setError('')
    setStep('confirm')
  }

  function onPay(event: FormEvent) {
    event.preventDefault()
    if (!/^\d{4}$/.test(pin)) return setError('Enter your 4-digit transaction PIN')
    setError('')
    setStep('processing')
    setTimeout(() => setStep('done'), 1200)
  }

  const pill = (active: boolean) =>
    cn(
      'h-10 rounded-lg border px-4 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/30',
      active ? 'border-primary bg-accent text-accent-foreground' : 'bg-card text-muted-foreground hover:text-foreground',
    )

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
      <div className="flex flex-col gap-6 rounded-2xl border bg-card p-6">
        <div role="tablist" aria-label="Service" className="flex flex-wrap gap-2">
          {services.map((s) => (
            <button key={s.id} type="button" role="tab" aria-selected={service === s.id} onClick={() => reset(s.id)} className={cn(pill(service === s.id), 'flex items-center gap-2 pl-2')}>
              <ServiceIcon slug={s.id} className="size-6 rounded-md" />
              {s.label}
            </button>
          ))}
        </div>

        {step === 'done' ? (
          <div role="status" className="flex flex-col items-center gap-4 py-10 text-center">
            <CheckCircle2 className="size-12 text-primary" aria-hidden="true" />
            <div className="flex flex-col gap-1">
              <p className="font-heading text-xl font-semibold">Payment successful</p>
              <p className="text-sm text-muted-foreground">
                {summary?.label} for {recipient} · {formatNaira(summary?.price ?? 0)}
              </p>
              {service === 'electricity' && (
                <p className="mt-3 rounded-lg bg-muted px-4 py-3 font-mono text-lg font-semibold tracking-widest">4821 0937 5512 6604 2187</p>
              )}
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              <Button
                onClick={() => {
                  setRecipient('')
                  setPin('')
                  setStep('form')
                }}
              >
                Make another purchase
              </Button>
              <Link href="/dashboard/transactions" className={buttonVariants({ variant: 'outline' })}>
                View transactions
              </Link>
            </div>
          </div>
        ) : step === 'form' ? (
          <form onSubmit={onContinue} noValidate className="flex flex-col gap-5">
            {(service === 'data' || service === 'airtime') && (
              <fieldset className="flex flex-col gap-2">
                <legend className="mb-2 text-sm font-medium">Network</legend>
                <div className="grid grid-cols-4 gap-2">
                  {networks.map((n) => (
                    <button key={n.id} type="button" aria-pressed={network === n.id} onClick={() => { setNetwork(n.id); setOption('') }} className={pill(network === n.id)}>
                      {n.name}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}
            {service === 'electricity' && (
              <div className="flex flex-col gap-1.5">
                <label htmlFor="disco" className="text-sm font-medium">Distribution company</label>
                <select id="disco" value={disco} onChange={(e) => setProvider(e.target.value)} className={inputClass}>
                  {mockElectricityProviders.map((d) => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </select>
              </div>
            )}
            {service === 'cable-tv' && (
              <div className="flex flex-col gap-1.5">
                <label htmlFor="cable" className="text-sm font-medium">Provider</label>
                <select id="cable" value={cableProvider} onChange={(e) => { setProvider(e.target.value); setOption('') }} className={inputClass}>
                  {cableProviders.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
            )}
            <Field
              label={recipientMeta.label}
              placeholder={recipientMeta.placeholder}
              inputMode="numeric"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              error={error}
            />
            {service === 'data' && (
              <div className="flex flex-col gap-1.5">
                <label htmlFor="plan" className="text-sm font-medium">Data plan</label>
                <select id="plan" value={option || dataPlans[0]?.id} onChange={(e) => setOption(e.target.value)} className={inputClass}>
                  {dataPlans.map((p) => (
                    <option key={p.id} value={p.id}>
                      {formatDataVolume(p.volumeMb)} · {formatValidity(p.validityDays)} — {formatNaira(p.price)}
                    </option>
                  ))}
                </select>
              </div>
            )}
            {service === 'cable-tv' && (
              <div className="flex flex-col gap-1.5">
                <label htmlFor="pkg" className="text-sm font-medium">Package</label>
                <select id="pkg" value={option || cablePackages[0]?.id} onChange={(e) => setOption(e.target.value)} className={inputClass}>
                  {cablePackages.map((p) => (
                    <option key={p.id} value={p.id}>{p.name} — {formatNaira(p.price)}</option>
                  ))}
                </select>
              </div>
            )}
            {service === 'education' && (
              <div className="flex flex-col gap-1.5">
                <label htmlFor="exam" className="text-sm font-medium">Product</label>
                <select id="exam" value={option || mockEducationProducts[0]?.id} onChange={(e) => setOption(e.target.value)} className={inputClass}>
                  {mockEducationProducts.map((p) => (
                    <option key={p.id} value={p.id}>{p.body} {p.name} — {formatNaira(p.price)}</option>
                  ))}
                </select>
              </div>
            )}
            {(service === 'airtime' || service === 'electricity') && (
              <div className="flex flex-col gap-2">
                <label htmlFor="amount" className="text-sm font-medium">Amount (₦)</label>
                <input id="amount" type="number" inputMode="numeric" min={50} value={amount} onChange={(e) => setAmount(Number(e.target.value))} className={inputClass} />
                <div className="flex flex-wrap gap-2">
                  {(service === 'airtime' ? mockAirtimeAmounts : [1000, 2000, 5000, 10000, 20000]).map((a) => (
                    <button key={a} type="button" onClick={() => setAmount(a)} className={cn(pill(amount === a), 'h-8 px-3 text-xs')}>
                      {formatNaira(a)}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <Button type="submit" size="xl" className="w-full">Continue</Button>
          </form>
        ) : (
          <form onSubmit={onPay} noValidate className="flex flex-col gap-5">
            <dl className="flex flex-col divide-y rounded-xl border">
              {[
                ['Service', summary?.label],
                [recipientMeta.label, recipient],
                ['Amount', formatNaira(summary?.price ?? 0)],
                ['Fee', formatNaira(0)],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 px-4 py-3 text-sm">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="text-right font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <Field
              label="Transaction PIN"
              type="password"
              inputMode="numeric"
              maxLength={4}
              autoComplete="off"
              value={pin}
              onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
              error={error}
              className="max-w-48"
            />
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button type="submit" size="xl" disabled={step === 'processing'} className="sm:flex-1">
                {step === 'processing' && <Loader2 className="animate-spin" aria-hidden="true" />}
                {step === 'processing' ? 'Processing…' : `Pay ${formatNaira(summary?.price ?? 0)}`}
              </Button>
              <Button type="button" variant="outline" size="xl" onClick={() => setStep('form')} disabled={step === 'processing'}>
                Back
              </Button>
            </div>
          </form>
        )}
      </div>

      <aside className="flex h-fit flex-col gap-4 rounded-2xl border bg-card p-6">
        <h2 className="font-heading text-base font-semibold">Order summary</h2>
        <div className="flex justify-between gap-4 text-sm">
          <span className="text-muted-foreground">{summary?.label ?? '—'}</span>
          <span className="font-mono font-semibold">{formatNaira(summary?.price ?? 0)}</span>
        </div>
        <div className="flex justify-between gap-4 border-t pt-4 text-sm">
          <span className="font-medium">Total</span>
          <span className="font-mono text-lg font-semibold">{formatNaira(summary?.price ?? 0)}</span>
        </div>
        <p className="text-xs leading-relaxed text-muted-foreground">
          If delivery fails, the full amount is reversed to your wallet automatically.
        </p>
      </aside>
    </div>
  )
}
