import { cache } from 'react'
import { authClient } from '@/lib/auth/server'
import { requireProfile } from '@/lib/auth/profile'

export interface FundingAccount {
  id: string
  provider: string
  bank_name: string
  account_name: string
  account_number: string
}

export interface WalletDeposit {
  id: string
  provider: string
  provider_transaction_reference: string
  amount_kobo: number
  created_at: string
}

export function formatKobo(value: string | number) {
  const amount = BigInt(value)
  const whole = (amount / BigInt(100)).toLocaleString('en-NG')
  const fraction = (amount % BigInt(100)).toString().padStart(2, '0')
  return `₦${whole}.${fraction}`
}

export const getWallet = cache(async () => {
  const profile = await requireProfile()
  const client = await authClient({ readOnly: true })
  if (!client) return null

  const created = await client.from('sandbox_wallets')
    .upsert({ user_id: profile.id }, { onConflict: 'user_id', ignoreDuplicates: true })
  if (created.error) return null

  const [balance, accounts, deposits] = await Promise.all([
    client.rpc('sandbox_wallet_balance'),
    client.from('sandbox_funding_accounts')
      .select('id,provider,bank_name,account_name,account_number').order('bank_name'),
    client.from('sandbox_wallet_deposits')
      .select('id,provider,provider_transaction_reference,amount_kobo,created_at')
      .order('created_at', { ascending: false }).order('id').limit(25),
  ])
  if (balance.error || accounts.error || deposits.error || typeof balance.data !== 'string') return null
  return {
    balanceKobo: balance.data,
    accounts: accounts.data as FundingAccount[],
    deposits: deposits.data as WalletDeposit[],
  }
})
