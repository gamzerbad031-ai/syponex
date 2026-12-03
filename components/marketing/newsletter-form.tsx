'use client'

import { useState, type FormEvent } from 'react'
import { z } from 'zod'

const emailSchema = z.email('Enter a valid email address')

export function NewsletterForm() {
  const [state, setState] = useState<{ status: 'idle' | 'error' | 'done'; message?: string }>({ status: 'idle' })

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const email = new FormData(event.currentTarget).get('email')
    const result = emailSchema.safeParse(email)
    if (!result.success) {
      setState({ status: 'error', message: result.error.issues[0]?.message })
      return
    }
    setState({ status: 'done', message: 'Thanks — you’re subscribed. Watch your inbox for Syponex updates.' })
    event.currentTarget.reset()
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-2">
      <label htmlFor="newsletter-email" className="text-sm font-medium">
        Product updates
      </label>
      <div className="flex gap-2">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          aria-invalid={state.status === 'error'}
          aria-describedby="newsletter-status"
          className="h-10 min-w-0 flex-1 rounded-lg border border-[#29434d] bg-[#0b202a] px-3 text-sm text-[#f8fafc] placeholder:text-[#6b7f8c] outline-none focus-visible:border-brand-green focus-visible:ring-3 focus-visible:ring-brand-green/30"
        />
        <button
          type="submit"
          className="h-10 shrink-0 rounded-lg bg-brand-green px-4 text-sm font-semibold text-brand-midnight transition-colors hover:bg-brand-lime outline-none focus-visible:ring-3 focus-visible:ring-brand-green/40"
        >
          Subscribe
        </button>
      </div>
      <p id="newsletter-status" aria-live="polite" className="min-h-4 text-xs text-[#9aabb8]">
        {state.message}
      </p>
    </form>
  )
}
