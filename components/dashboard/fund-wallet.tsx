import { LiveFundingForm } from './live-funding-form'
import { authClient } from '@/lib/auth/server'
import { identityMode } from '@/lib/wallet/assignment'
import { requestPaystack } from '@/lib/wallet/paystack-config'
import { PaystackAccount } from './paystack-account'
import { paystackSettings, walletMode } from '@/lib/wallet/paystack-config'
import type { FundingAccount } from '@/lib/wallet/server'

export async function FundWallet({ accounts }: { accounts: FundingAccount[] }) {
  const live = walletMode() === 'live'
  const paystackEnabled = Boolean(paystackSettings() && process.env.SUPABASE_SECRET_KEY &&
    (!live || process.env.PAYSTACK_LIVE_DVA_ENABLED === 'true'))

  const mode=identityMode()
  const settings=paystackSettings()
  let status:string|null=null
  let banks:{name:string;code:string}[]=[]
  if(live && !accounts.some(a=>a.provider==='paystack')) {
    const client=await authClient({readOnly:true})
    const request=await client?.from('live_account_requests').select('status').maybeSingle()
    status=request?.data?.status ?? null
    if(paystackEnabled && settings && mode==='bank_validation' && status!=='pending') {
      try {
        const list=await requestPaystack(settings.key,'/bank?country=nigeria&currency=NGN&perPage=100')
        if(list.ok && Array.isArray(list.data)) {
          const bankMap=new Map<string,string>()
          for(const b of list.data) if(b.active!==false && /^\d{2,9}$/.test(b.code) && typeof b.name==='string') bankMap.set(b.code,b.name)
          banks=Array.from(bankMap,([code,name])=>({code,name})).sort((a,b)=>a.name.localeCompare(b.name))
        }
      } catch { /* The form offers a retry when the bank list is unavailable. */ }
    }
  }
  return (
    <section aria-labelledby="fund" className="flex flex-col gap-5 rounded-2xl border bg-card p-6">
      <h2 id="fund" className="font-heading text-lg font-semibold">Bank transfer accounts</h2>
      <p className="text-sm leading-relaxed text-muted-foreground">
        {live ? 'Transfer to your assigned bank account to fund your wallet.' : 'Sandbox only. These account numbers are for simulated transfers.'}
      </p>
      {accounts.length > 0 && (
        <ul className="grid gap-3">
          {accounts.map((account) => (
            <li key={account.id} className="rounded-xl border p-4">
              <p className="font-semibold">{account.bank_name}</p>
              <p className="font-mono text-lg">{account.account_number}</p>
              <p className="text-sm text-muted-foreground">{account.account_name}</p>
            </li>
          ))}
        </ul>
      )}
      {!accounts.some(({ provider }) => provider === 'paystack') && (
        live && (status==='pending' || (paystackEnabled && mode))
          ? <LiveFundingForm status={status} verifyBank={mode==='bank_validation'} banks={banks} />
          : !live && paystackEnabled ? <PaystackAccount live={false} />
          : <p className="text-sm text-muted-foreground">Paystack account creation is currently unavailable.</p>
      )}
    </section>
  )
}
