'use server'

import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { requireProfile } from '@/lib/auth/profile'
import { getWallet } from './server'
import { paystackSettings, requestPaystack, walletAdminClient, walletMode } from './paystack-config'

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
  bank: z.object({ name: z.string().min(1), slug: z.string() }),
  customer: z.object({ customer_code: customerSchema.shape.customer_code }).optional(),
})

export async function createPaystackAccount(): Promise<{ error?: string }> {
  if (walletMode()==='live') return {error:'Use the live funding form to request an account.'}
  const profile = await requireProfile()
  const wallet = await getWallet()
  if (!wallet) return { error: 'Your wallet is temporarily unavailable.' }
  if (wallet.accounts.some(({ provider }) => provider === 'paystack')) return {}

  const settings = paystackSettings()
  const admin = walletAdminClient()
  if (!settings || !admin || (settings.live && process.env.PAYSTACK_LIVE_DVA_ENABLED !== 'true')) {
    return { error: 'Paystack account creation is unavailable.' }
  }
  const { key, bank } = settings
  const accountsTable = `${walletMode()}_funding_accounts`
  if (!profile.lastName.trim() || !/^\+234[789][01]\d{8}$/.test(profile.phone)) {
    return { error: 'A full name and Nigerian phone number are required to create a Paystack account.' }
  }

  try {
    const customerPath = `/customer/${encodeURIComponent(profile.email)}`
    const existing = await requestPaystack(key, customerPath)
    if (!existing.ok && existing.status !== 404) return { error: 'Couldn’t check the Paystack customer.' }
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

    const listPath = `/dedicated_account?active=true&currency=NGN&provider_slug=${encodeURIComponent(bank)}&customer=${customer.id}`
    const list = await requestPaystack(key, listPath)
    if (!list.ok || !Array.isArray(list.data)) return { error: 'Couldn’t check for an existing Paystack account.' }

    let candidate = list.data
      .map((entry) => accountSchema.safeParse(entry))
      .find((entry) => entry.success && entry.data.bank.slug === bank && entry.data.customer?.customer_code === customer.customer_code)?.data
    if (!candidate) {
      const created = await requestPaystack(key, '/dedicated_account', {
        customer: customer.customer_code,
        preferred_bank: bank,
      })
      if (!created.ok) return { error: 'Paystack couldn’t create the account. Check your Paystack DVA access and customer verification requirements and try again.' }
      candidate = accountSchema.parse(created.data)
      if (candidate.bank.slug !== bank) return { error: 'Paystack returned an unexpected bank.' }
      if (candidate.customer && candidate.customer.customer_code !== customer.customer_code) {
        return { error: 'Paystack returned a different customer for this account.' }
      }
    }

    const { error } = await admin.from(accountsTable).insert({
      user_id: profile.id,
      provider: 'paystack',
      provider_account_reference: customer.customer_code,
      bank_name: candidate.bank.name,
      account_name: candidate.account_name,
      account_number: candidate.account_number,
    })
    if (error) {
      const { data } = await admin.from(accountsTable).select('id')
        .eq('provider', 'paystack').eq('user_id', profile.id).maybeSingle()
      if (!data) return { error: 'The Paystack account could not be linked to this wallet.' }
    }
  } catch {
    return { error: 'Couldn’t connect to Paystack or save the Paystack account. Try again shortly.' }
  }

  revalidatePath('/dashboard/wallet')
  return {}
}
