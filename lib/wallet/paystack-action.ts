'use server'

import { createClient } from '@supabase/supabase-js'
import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { requireProfile } from '@/lib/auth/profile'
import { getWallet } from './server'

const customerSchema = z.object({
  id: z.number().int().positive(),
  customer_code: z.string().regex(/^CUS_[A-Za-z0-9]+$/),
  email: z.email(),
})

const accountSchema = z.object({
  active: z.literal(true),
  currency: z.literal('NGN'),
  account_number: z.string().regex(/^\d{10}$/),
  account_name: z.string().min(1),
  bank: z.object({ name: z.string().min(1), slug: z.literal('test-bank') }),
  customer: z.object({ customer_code: customerSchema.shape.customer_code }).optional(),
})

async function requestPaystack(key: string, path: string, body?: object) {
  const response = await fetch(`https://api.paystack.co${path}`, {
    method: body ? 'POST' : 'GET',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
    cache: 'no-store',
    signal: AbortSignal.timeout(10000),
  })
  const payload = await response.json()
  return { ok: response.ok && payload.status === true, data: payload.data }
}

export async function createPaystackTestAccount(): Promise<{ error?: string }> {
  const profile = await requireProfile()
  const wallet = await getWallet()
  if (!wallet) return { error: 'Your wallet is temporarily unavailable.' }
  if (wallet.accounts.some(({ provider }) => provider === 'paystack')) return {}

  const key = process.env.PAYSTACK_SECRET_KEY
  const databaseKey = process.env.SUPABASE_SECRET_KEY
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  if (process.env.VERCEL_ENV === 'production' || !key?.startsWith('sk_test_') || !databaseKey || !url) {
    return { error: 'Paystack sandbox is not configured.' }
  }
  if (!profile.lastName.trim() || !/^\+234[789][01]\d{8}$/.test(profile.phone)) {
    return { error: 'A full name and Nigerian phone number are required to create a test account.' }
  }

  try {
    const customerPath = `/customer/${encodeURIComponent(profile.email)}`
    const existing = await requestPaystack(key, customerPath)
    const result = existing.ok ? existing : await requestPaystack(key, '/customer', {
      email: profile.email,
      first_name: profile.firstName,
      last_name: profile.lastName,
      phone: profile.phone,
    })
    const customer = customerSchema.parse(result.ok ? result.data : null)
    if (customer.email.toLowerCase() !== profile.email.toLowerCase()) {
      return { error: 'Paystack returned a different customer email.' }
    }

    const listPath = `/dedicated_account?active=true&currency=NGN&provider_slug=test-bank&customer=${customer.id}`
    const list = await requestPaystack(key, listPath)
    if (!list.ok || !Array.isArray(list.data)) return { error: 'Couldn’t check for an existing test account.' }

    let candidate = list.data
      .map((entry) => accountSchema.safeParse(entry))
      .find((entry) => entry.success && entry.data.customer?.customer_code === customer.customer_code)?.data
    if (!candidate) {
      const created = await requestPaystack(key, '/dedicated_account', {
        customer: customer.customer_code,
        preferred_bank: 'test-bank',
      })
      if (!created.ok) return { error: 'Paystack couldn’t create the test account. Check your sandbox DVA access and try again.' }
      candidate = accountSchema.parse(created.data)
      if (candidate.customer && candidate.customer.customer_code !== customer.customer_code) {
        return { error: 'Paystack returned a different customer for this account.' }
      }
    }

    const admin = createClient(url, databaseKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    })
    const { error } = await admin.from('sandbox_funding_accounts').insert({
      user_id: profile.id,
      provider: 'paystack',
      provider_account_reference: customer.customer_code,
      bank_name: candidate.bank.name,
      account_name: candidate.account_name,
      account_number: candidate.account_number,
    })
    if (error) {
      const { data } = await admin.from('sandbox_funding_accounts').select('id')
        .eq('provider', 'paystack').eq('user_id', profile.id).maybeSingle()
      if (!data) return { error: 'The test account could not be linked to this wallet.' }
    }
  } catch {
    return { error: 'Couldn’t connect to Paystack or save the test account. Try again shortly.' }
  }

  revalidatePath('/dashboard/wallet')
  return {}
}
