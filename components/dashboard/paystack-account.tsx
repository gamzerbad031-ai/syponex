'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { FormAlert } from '@/components/forms/field'
import { createPaystackAccount } from '@/lib/wallet/paystack-action'

export function PaystackAccount({ live }: { live: boolean }) {
  const router = useRouter()
  const [error, setError] = useState('')
  const [pending, startTransition] = useTransition()

  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm text-muted-foreground">Creating an account shares your name, email and phone with Paystack.</p>
      {error && <FormAlert>{error}</FormAlert>}
      <Button type="button" disabled={pending} onClick={() => startTransition(async () => {
        setError('')
        try {
          const result = await createPaystackAccount()
          if (result.error) setError(result.error)
          else router.refresh()
        } catch {
          setError('Couldn’t create the account. Try again shortly.')
        }
      })}>
        {pending ? 'Creating account…' : live ? 'Get bank transfer account' : 'Create Paystack test account'}
      </Button>
    </div>
  )
}
