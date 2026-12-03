'use client'

import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Field, FormAlert, PasswordField } from '@/components/forms/field'
import { accountUser } from '@/lib/mock/account'
import { cn } from '@/lib/utils'

function Card({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-6 rounded-2xl border bg-card p-6 lg:grid-cols-[280px_minmax(0,1fr)]">
      <div className="flex flex-col gap-1">
        <h2 className="font-heading text-base font-semibold">{title}</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
      <div className="flex max-w-xl flex-col gap-5">{children}</div>
    </section>
  )
}

function Toggle({ label, description, defaultOn }: { label: string; description: string; defaultOn?: boolean }) {
  const [on, setOn] = useState(Boolean(defaultOn))
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex flex-col">
        <span className="text-sm font-medium">{label}</span>
        <span className="text-xs text-muted-foreground">{description}</span>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label={label}
        onClick={() => setOn((v) => !v)}
        className={cn('relative h-6 w-11 shrink-0 rounded-full transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/30', on ? 'bg-primary' : 'bg-muted-foreground/30')}
      >
        <span className={cn('absolute top-0.5 left-0.5 size-5 rounded-full bg-background shadow transition-transform', on && 'translate-x-5')} />
      </button>
    </div>
  )
}

function useSaved() {
  const [saved, setSaved] = useState(false)
  return {
    saved,
    onSubmit: (e: FormEvent) => {
      e.preventDefault()
      setSaved(true)
      setTimeout(() => setSaved(false), 2500)
    },
  }
}

export function SettingsForms() {
  const profile = useSaved()
  const password = useSaved()
  const pin = useSaved()

  return (
    <div className="flex flex-col gap-6">
      <Card title="Profile" description="Your name and contact details.">
        <form onSubmit={profile.onSubmit} className="flex flex-col gap-5">
          {profile.saved && <FormAlert tone="success">Profile updated.</FormAlert>}
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="First name" defaultValue={accountUser.firstName} autoComplete="given-name" />
            <Field label="Last name" defaultValue={accountUser.lastName} autoComplete="family-name" />
          </div>
          <Field label="Email" type="email" defaultValue={accountUser.email} autoComplete="email" />
          <Field label="Phone number" type="tel" defaultValue={accountUser.phone} autoComplete="tel" />
          <Button type="submit" className="w-fit">Save changes</Button>
        </form>
      </Card>

      <Card title="Password" description="Use a strong password you don’t use anywhere else.">
        <form onSubmit={password.onSubmit} className="flex flex-col gap-5">
          {password.saved && <FormAlert tone="success">Password changed.</FormAlert>}
          <PasswordField label="Current password" autoComplete="current-password" />
          <PasswordField label="New password" autoComplete="new-password" />
          <Button type="submit" className="w-fit">Update password</Button>
        </form>
      </Card>

      <Card title="Transaction PIN" description="Your 4-digit PIN confirms every payment.">
        <form onSubmit={pin.onSubmit} className="flex flex-col gap-5">
          {pin.saved && <FormAlert tone="success">Transaction PIN updated.</FormAlert>}
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Current PIN" type="password" inputMode="numeric" maxLength={4} />
            <Field label="New PIN" type="password" inputMode="numeric" maxLength={4} />
          </div>
          <Button type="submit" className="w-fit">Change PIN</Button>
        </form>
      </Card>

      <Card title="Security & notifications" description="Extra protection and how we keep you informed.">
        <Toggle label="Two-factor sign-in" description="Require a code when signing in on a new device." defaultOn />
        <Toggle label="Transaction alerts" description="Email and SMS for every purchase and funding." defaultOn />
        <Toggle label="Low balance reminder" description="Notify me when my wallet falls below ₦2,000." />
        <Toggle label="Product updates" description="Occasional news about new services and offers." />
      </Card>
    </div>
  )
}
