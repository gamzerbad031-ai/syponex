'use client'

import { useRouter } from 'next/navigation'
import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Field, FormAlert } from '@/components/forms/field'
import { resendVerification, verifyEmail } from '@/lib/auth/actions'
import { otpPattern } from '@/lib/auth/validation'

export function OtpForm() {
  const router = useRouter()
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
      const result = await resendVerification()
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
      <Field label="Verification code" name="code" inputMode="numeric" autoComplete="one-time-code" pattern={otpPattern} required />
      <Button type="submit" size="xl" disabled={pending}>Verify email</Button>
      <Button type="button" variant="outline" disabled={pending} onClick={resend}>Resend code</Button>
    </form>
  )
}
