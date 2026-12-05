'use server'
import { revalidatePath } from 'next/cache'
import { requireProfile } from '@/lib/auth/profile'
import { getWallet } from './server'
import { paystackSettings, requestPaystack, walletAdminClient } from './paystack-config'
import { identityMode, reconcileAssignment } from './assignment'

export async function submitFundingRequest(form:FormData) {
  const p=await requireProfile()
  const db=walletAdminClient(), settings=paystackSettings(), mode=identityMode()
  if(!db || !settings?.live || !mode || process.env.PAYSTACK_LIVE_DVA_ENABLED!=='true') return 'Bank account activation is unavailable.'
  if(form.get('consent')!=='on') return 'Please confirm your consent.'
  if(!p.lastName.trim() || p.firstName==='there' || !/^\+234[789][01]\d{8}$/.test(p.phone)) return 'Your profile needs a full name and Nigerian phone number.'
  const wallet=await getWallet()
  if(!wallet) return 'Wallet unavailable. Please try again.'
  if(wallet.accounts.some(a=>a.provider==='paystack')) return ''
  const identity:Record<string,string>={}
  if(mode==='bank_validation') {
    identity.bvn=String(form.get('bvn')??'')
    identity.account_number=String(form.get('account')??'')
    identity.bank_code=String(form.get('bank')??'')
    if(!/^\d{11}$/.test(identity.bvn)||!/^\d{10}$/.test(identity.account_number)||!/^\d{2,9}$/.test(identity.bank_code)) return 'Check your bank, account number and BVN.'
  }
  try {
    const profile={email:p.email,first_name:p.firstName,last_name:p.lastName,phone:p.phone}
    let customer=await requestPaystack(settings.key,'/customer/'+encodeURIComponent(p.email))
    if(!customer.ok && [400,404].includes(customer.status)) customer=await requestPaystack(settings.key,'/customer',profile)
    const code=customer.data?.customer_code
    if(!customer.ok || !/^CUS_[a-zA-Z0-9]+$/.test(code??'') || customer.data.email?.toLowerCase()!==p.email.toLowerCase()) return 'Could not confirm your Paystack profile.'
    const claim=await db.rpc('claim_account_request',{owner_id:p.id,code,address:p.email,bank:settings.bank})
    if(claim.error) return 'Could not start verification. Please contact support.'
    if(claim.data===true) {
      const submitted=await requestPaystack(settings.key,'/dedicated_account/assign',{...profile,...identity,country:'NG',preferred_bank:settings.bank})
      if(!submitted.ok && [400,422].includes(submitted.status)) {
        await db.from('live_account_requests').update({status:'retry'}).eq('customer_code',code).eq('status','pending')
        revalidatePath('/dashboard/wallet')
        return 'Paystack could not accept these details. Check the information or contact support.'
      }
    }
  } catch {
    revalidatePath('/dashboard/wallet')
    return 'Confirmation is delayed. Refresh your wallet to check the request before trying again.'
  }
  revalidatePath('/dashboard/wallet')
  return ''
}

export async function checkFundingRequest() {
  const p=await requireProfile()
  const db=walletAdminClient()
  if(!db) return 'Wallet unavailable.'
  try {
    const {data}=await db.from('live_account_requests').select('customer_code').eq('user_id',p.id).single()
    if(!data) return 'Could not find the request.'
    if(!await reconcileAssignment(data.customer_code)) return 'Paystack is still processing your request.'
    revalidatePath('/dashboard/wallet')
    return ''
  } catch { return 'Could not check the request. Please try again later.' }
}
