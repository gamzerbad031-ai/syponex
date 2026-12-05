import 'server-only'
import { walletAdminClient, walletMode } from '@/lib/wallet/paystack-config'

export type AirtimeOrder = {
  id:string; reference:string; recipient:string; face_naira:number; charge_kobo:number
  status:'pending'|'delivered'|'reversed'; provider_id:string|null; created_at:string
}

function credentials() {
  const key = process.env.VTPASS_API_KEY
  const secret = process.env.VTPASS_SECRET_KEY
  return key && secret && walletMode()==='live' ? { 'api-key':key, 'secret-key':secret } : null
}

export function canPurchase() {
  return Boolean(credentials() && walletAdminClient() && process.env.VTPASS_AIRTIME_ENABLED==='true')
}

export async function contactSupplier(order:AirtimeOrder, operation:'pay'|'requery') {
  const headers=credentials()
  const admin=walletAdminClient()
  if (!headers || !admin) return
  const body = operation==='requery' ? {request_id:order.reference} :
    {request_id:order.reference,serviceID:'mtn',amount:order.face_naira,phone:order.recipient}
  try {
    const response=await fetch('https://vtpass.com/api/'+operation,{
      method:'POST',headers:{...headers,'Content-Type':'application/json'},
      body:JSON.stringify(body),signal:AbortSignal.timeout(12000),cache:'no-store',redirect:'error',
    })
    if (!response.ok) return
    const result=await response.json()
    const tx=result?.content?.transactions
    if (result.requestId!==order.reference || !tx?.transactionId || Number(tx.amount)!==order.face_naira ||
        String(tx.phone)!==order.recipient || tx.type!=='Airtime Recharge') return
    const outcome = tx.status==='delivered' && String(result.code)==='000' ? 'delivered' :
      operation==='requery' && tx.status==='reversed' ? 'reversed' : null
    if (outcome) {
      const {error}=await admin.rpc('settle_airtime',{order_id:order.id,outcome,supplier_ref:String(tx.transactionId)})
      if (error) console.error('Airtime settlement unavailable',error.code)
    }
  } catch {
    // A timed-out submission can still deliver. Check its original reference before releasing funds.
  }
}
