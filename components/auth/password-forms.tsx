'use client'

import Link from 'next/link'
import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Field, FormAlert, PasswordField } from '@/components/forms/field'
import { requestPasswordReset, resendPasswordReset, resetPassword } from '@/lib/auth/actions'
import { otpPattern, resetSchema } from '@/lib/auth/validation'

export function ForgotPasswordForm() {
  const router = useRouter()
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const email = new FormData(event.currentTarget).get('email')
    setPending(true)
    setError('')
    try {
      const result = await requestPasswordReset(email)
      if (result.error) setError(result.error)
      else router.push('/reset-password')
    } catch {
      setError('Password recovery is temporarily unavailable. Please try again.')
    } finally {
      setPending(false)
    }
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-5">
      {error && <FormAlert>{error}</FormAlert>}
      <Field label="Email address" name="email" type="email" autoComplete="email" required />
      <Button type="submit" size="xl" disabled={pending}>{pending ? 'Sending code…' : 'Send reset code'}</Button>
    </form>
  )
}

export function ResetPasswordForm() {
  const router = useRouter()
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [pending, setPending] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = Object.fromEntries(new FormData(event.currentTarget))
    const result = resetSchema.safeParse(form)
    if (!result.success) {
      setError(result.error.issues[0].message)
      return
    }

    setPending(true)
    setError('')
    setNotice('')
    try {
      const result = await resetPassword(form)
      if (result.error) setError(result.error)
      else {
        router.replace('/login?reset=success')
        router.refresh()
      }
    } catch {
      setError('Password recovery is temporarily unavailable. Please try again.')
    } finally {
      setPending(false)
    }
  }

  async function resend() {
    setPending(true)
    setError('')
    setNotice('')
    try {
      const result = await resendPasswordReset()
      if (result.error) setError(result.error)
      else setNotice('If an account exists, a new reset code will arrive by email.')
    } catch {
      setError('We couldn’t resend your code. Please try again.')
    } finally {
      setPending(false)
    }
  }

  return (
    <form onSubmit={submit} className="flex flex-col gap-5">
      {error && <FormAlert>{error}</FormAlert>}
      {notice && <FormAlert tone="success">{notice}</FormAlert>}
      <Field label="Reset code" name="code" inputMode="numeric" autoComplete="one-time-code" pattern={otpPattern} required />
      <PasswordField label="New password" name="password" autoComplete="new-password" required hint="At least 8 characters, including an uppercase letter and a number." />
      <PasswordField label="Confirm new password" name="confirm" autoComplete="new-password" required />
      <Button type="submit" size="xl" disabled={pending}>{pending ? 'Updating password…' : 'Update password'}</Button>
      <Button type="button" variant="outline" disabled={pending} onClick={resend}>Resend code</Button>
      <Link href="/forgot-password" className="text-center text-sm font-medium text-primary hover:underline">Use a different email address</Link>
    </form>
  )
}
