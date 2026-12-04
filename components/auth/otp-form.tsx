'use client'

import { useRouter } from 'next/navigation'
import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Field, FormAlert } from '@/components/forms/field'
import { resendVerification, verifyEmail } from '@/lib/auth/actions'

export function OtpForm() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = Object.fromEntries(new FormData(event.currentTarget))
    setPending(true)
    setError('')
    setNotice('')
    try {
      const result = await verifyEmail(form)
      if (result.error) setError(result.error)
      else {
        router.replace('/dashboard')
        router.refresh()
      }
    } catch {
      setError('Verification is temporarily unavailable. Please try again.')
    } finally {
      setPending(false)
    }
  }

  async function resend() {
    setPending(true)
    setError('')
    setNotice('')
    try {
      const result = await resendVerification(email)
      if (result.error) setError(result.error)
      else setNotice('If verification is pending, a new code will arrive by email.')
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
      <Field label="Email address" name="email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
      <Field label="Verification code" name="code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} pattern="[0-9]{6}" required />
      <Button type="submit" size="xl" disabled={pending}>Verify email</Button>
      <Button type="button" variant="outline" disabled={pending} onClick={resend}>Resend code</Button>
    </form>
  )
}
