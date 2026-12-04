'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, type FormEvent } from 'react'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Field, FormAlert, PasswordField } from '@/components/forms/field'
import { login } from '@/lib/auth/actions'
import { loginSchema } from '@/lib/auth/validation'

type Errors = Partial<Record<'email' | 'password', string>>

export function LoginForm() {
  const router = useRouter()
  const [errors, setErrors] = useState<Errors>({})
  const [pending, setPending] = useState(false)

  const [error, setError] = useState('')
  const [unconfirmed, setUnconfirmed] = useState(false)

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setUnconfirmed(false)
    const data = Object.fromEntries(new FormData(event.currentTarget))
    const result = loginSchema.safeParse(data)
    if (!result.success) {
      const next: Errors = {}
      for (const issue of result.error.issues) next[issue.path[0] as keyof Errors] ??= issue.message
      setErrors(next)
      return
    }
    setErrors({})
    setPending(true)
    try {
      const result = await login(data)
      if (result.unconfirmed) setUnconfirmed(true)
      else if (result.error) setError(result.error)
      else {
        router.replace('/dashboard')
        router.refresh()
      }
    } catch {
      setError('Sign-in is temporarily unavailable. Please try again.')
    } finally {
      setPending(false)
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      {error && <FormAlert>{error}</FormAlert>}
      {unconfirmed && <FormAlert>Verify your email address to sign in. <Link href="/verify" className="underline">Enter or resend your code</Link></FormAlert>}
      {Object.keys(errors).length > 1 && <FormAlert>Please fix the highlighted fields.</FormAlert>}
      <Field
        label="Email address"
        name="email"
        type="email"
        autoComplete="username"
        placeholder="you@email.com"
        error={errors.email}
      />
      <PasswordField
        label="Password"
        name="password"
        autoComplete="current-password"
        placeholder="Enter your password"
        error={errors.password}
        trailing={
          <Link href="/forgot-password" className="text-xs font-medium text-primary hover:underline">
            Forgot password?
          </Link>
        }
      />
      <Button type="submit" size="xl" disabled={pending} className="w-full">
        {pending && <Loader2 className="animate-spin" aria-hidden="true" />}
        {pending ? 'Signing in…' : 'Sign in'}
      </Button>
    </form>
  )
}
