'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { FormAlert } from '@/components/forms/field'

const LENGTH = 6

export function OtpForm({ redirectTo }: { redirectTo: string }) {
  const router = useRouter()
  const [digits, setDigits] = useState<string[]>(Array(LENGTH).fill(''))
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)
  const [seconds, setSeconds] = useState(45)
  const [resent, setResent] = useState(false)
  const refs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    if (seconds <= 0) return
    const timer = setTimeout(() => setSeconds((s) => s - 1), 1000)
    return () => clearTimeout(timer)
  }, [seconds])

  function setAt(index: number, value: string) {
    const clean = value.replace(/\D/g, '')
    if (clean.length > 1) {
      const next = [...digits]
      clean
        .slice(0, LENGTH - index)
        .split('')
        .forEach((d, i) => (next[index + i] = d))
      setDigits(next)
      refs.current[Math.min(index + clean.length, LENGTH - 1)]?.focus()
      return
    }
    const next = [...digits]
    next[index] = clean
    setDigits(next)
    if (clean && index < LENGTH - 1) refs.current[index + 1]?.focus()
  }

  function onKeyDown(index: number, event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Backspace' && !digits[index] && index > 0) refs.current[index - 1]?.focus()
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    if (digits.join('').length !== LENGTH) {
      setError('Enter the 6-digit code we sent you.')
      return
    }
    setError('')
    setPending(true)
    setTimeout(() => router.push(redirectTo), 700)
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
      {error && <FormAlert>{error}</FormAlert>}
      {resent && !error && <FormAlert tone="success">A new code is on its way.</FormAlert>}
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-sm font-medium">Verification code</legend>
        <div className="flex justify-between gap-2">
          {digits.map((digit, i) => (
            <input
              key={i}
              ref={(el) => {
                refs.current[i] = el
              }}
              value={digit}
              onChange={(e) => setAt(i, e.target.value)}
              onKeyDown={(e) => onKeyDown(i, e)}
              inputMode="numeric"
              autoComplete={i === 0 ? 'one-time-code' : 'off'}
              maxLength={LENGTH}
              aria-label={`Digit ${i + 1}`}
              aria-invalid={Boolean(error)}
              className="h-14 w-full min-w-0 rounded-lg border border-input bg-card text-center font-mono text-xl font-semibold outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30 aria-invalid:border-destructive"
            />
          ))}
        </div>
      </fieldset>
      <Button type="submit" size="xl" disabled={pending} className="w-full">
        {pending && <Loader2 className="animate-spin" aria-hidden="true" />}
        {pending ? 'Verifying…' : 'Verify and continue'}
      </Button>
      <p className="text-center text-sm text-muted-foreground">
        {seconds > 0 ? (
          <>
            Resend code in <span className="font-mono font-medium text-foreground">0:{String(seconds).padStart(2, '0')}</span>
          </>
        ) : (
          <button
            type="button"
            onClick={() => {
              setSeconds(45)
              setResent(true)
            }}
            className="font-semibold text-primary hover:underline"
          >
            Resend code
          </button>
        )}
      </p>
    </form>
  )
}
