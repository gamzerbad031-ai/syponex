'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, type FormEvent } from 'react'
import { z } from 'zod'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Checkbox, Field, FormAlert, PasswordField } from '@/components/forms/field'
import { isValidNigerianPhone } from '@/lib/format'

const schema = z.object({
  identifier: z
    .string()
    .trim()
    .min(1, 'Enter your email or phone number')
    .refine((v) => z.email().safeParse(v).success || isValidNigerianPhone(v), 'Enter a valid email or Nigerian phone number'),
  password: z.string().min(1, 'Enter your password'),
})

type Errors = Partial<Record<'identifier' | 'password', string>>

export function LoginForm() {
  const router = useRouter()
  const [errors, setErrors] = useState<Errors>({})
  const [pending, setPending] = useState(false)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget))
    const result = schema.safeParse(data)
    if (!result.success) {
      const next: Errors = {}
      for (const issue of result.error.issues) next[issue.path[0] as keyof Errors] ??= issue.message
      setErrors(next)
      return
    }
    setErrors({})
    setPending(true)
    setTimeout(() => router.push('/dashboard'), 700)
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
      {Object.keys(errors).length > 1 && <FormAlert>Please fix the highlighted fields.</FormAlert>}
      <Field
        label="Email or phone number"
        name="identifier"
        autoComplete="username"
        placeholder="you@email.com or 0803 000 0000"
        error={errors.identifier}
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
      <Checkbox name="remember" label="Keep me signed in on this device" />
      <Button type="submit" size="xl" disabled={pending} className="w-full">
        {pending && <Loader2 className="animate-spin" aria-hidden="true" />}
        {pending ? 'Signing in…' : 'Sign in'}
      </Button>
    </form>
  )
}
