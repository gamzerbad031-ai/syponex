'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, type FormEvent } from 'react'
import { z } from 'zod'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { Field, PasswordField } from '@/components/forms/field'
import { isValidNigerianPhone } from '@/lib/format'

export function ForgotPasswordForm() {
  const router = useRouter()
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const value = String(new FormData(event.currentTarget).get('identifier') ?? '').trim()
    if (!z.email().safeParse(value).success && !isValidNigerianPhone(value)) {
      setError('Enter the email or phone number on your account')
      return
    }
    setError('')
    setPending(true)
    setTimeout(() => router.push('/verify?next=reset'), 700)
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <Field
        label="Email or phone number"
        name="identifier"
        autoComplete="username"
        placeholder="you@email.com or 0803 000 0000"
        error={error}
      />
      <Button type="submit" size="xl" disabled={pending} className="w-full">
        {pending && <Loader2 className="animate-spin" aria-hidden="true" />}
        {pending ? 'Sending code…' : 'Send reset code'}
      </Button>
    </form>
  )
}

const resetSchema = z
  .object({
    password: z.string().min(8, 'Use at least 8 characters').regex(/[0-9]/, 'Add a number'),
    confirm: z.string(),
  })
  .refine((v) => v.password === v.confirm, { path: ['confirm'], message: 'Passwords do not match' })

export function ResetPasswordForm() {
  const [errors, setErrors] = useState<{ password?: string; confirm?: string }>({})
  const [done, setDone] = useState(false)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const result = resetSchema.safeParse(Object.fromEntries(new FormData(event.currentTarget)))
    if (!result.success) {
      const next: typeof errors = {}
      for (const issue of result.error.issues) next[issue.path[0] as 'password' | 'confirm'] ??= issue.message
      setErrors(next)
      return
    }
    setErrors({})
    setDone(true)
  }

  if (done) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-xl border bg-card p-8 text-center">
        <CheckCircle2 className="size-10 text-primary" aria-hidden="true" />
        <div className="flex flex-col gap-1">
          <p className="font-heading text-lg font-semibold">Password updated</p>
          <p className="text-sm text-muted-foreground">You can now sign in with your new password.</p>
        </div>
        <Link href="/login" className={buttonVariants({ size: 'xl', className: 'w-full' })}>
          Continue to sign in
        </Link>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      <PasswordField label="New password" name="password" autoComplete="new-password" error={errors.password} hint="At least 8 characters with a number." />
      <PasswordField label="Confirm new password" name="confirm" autoComplete="new-password" error={errors.confirm} />
      <Button type="submit" size="xl" className="w-full">
        Update password
      </Button>
    </form>
  )
}
