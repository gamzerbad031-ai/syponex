'use client'

import { useState, type FormEvent } from 'react'
import { z } from 'zod'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Field, inputClass } from '@/components/forms/field'
import { cn } from '@/lib/utils'

const schema = z.object({
  name: z.string().trim().min(2, 'Enter your name'),
  email: z.email('Enter a valid email address'),
  topic: z.string().min(1),
  message: z.string().trim().min(10, 'Tell us a little more (at least 10 characters)'),
})

type Errors = Partial<Record<'name' | 'email' | 'message', string>>

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({})
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle')

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const result = schema.safeParse(Object.fromEntries(new FormData(event.currentTarget)))
    if (!result.success) {
      const next: Errors = {}
      for (const issue of result.error.issues) next[issue.path[0] as keyof Errors] ??= issue.message
      setErrors(next)
      return
    }
    setErrors({})
    setState('sending')
    setTimeout(() => setState('sent'), 800)
  }

  if (state === 'sent') {
    return (
      <div role="status" className="flex flex-col items-center gap-3 rounded-2xl border bg-card p-10 text-center">
        <CheckCircle2 className="size-10 text-primary" aria-hidden="true" />
        <p className="font-heading text-lg font-semibold">Message received</p>
        <p className="max-w-sm text-sm text-muted-foreground">Thanks for reaching out. A member of our team will reply within one business day.</p>
        <Button variant="outline" onClick={() => setState('idle')}>
          Send another message
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5 rounded-2xl border bg-card p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" name="name" autoComplete="name" error={errors.name} />
        <Field label="Email" name="email" type="email" autoComplete="email" error={errors.email} />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="topic" className="text-sm font-medium">
          Topic
        </label>
        <select id="topic" name="topic" defaultValue="support" className={inputClass}>
          <option value="support">Transaction support</option>
          <option value="sales">Business & sales</option>
          <option value="reseller">Reseller programme</option>
          <option value="api">API integration</option>
          <option value="other">Something else</option>
        </select>
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-sm font-medium">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
          className={cn(inputClass, 'h-auto py-2.5')}
        />
        {errors.message && (
          <p id="message-error" className="text-xs text-destructive">
            {errors.message}
          </p>
        )}
      </div>
      <Button type="submit" size="xl" disabled={state === 'sending'} className="w-full sm:w-fit">
        {state === 'sending' && <Loader2 className="animate-spin" aria-hidden="true" />}
        {state === 'sending' ? 'Sending…' : 'Send message'}
      </Button>
    </form>
  )
}
