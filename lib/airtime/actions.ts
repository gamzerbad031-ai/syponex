'use server'
import { redirect } from 'next/navigation'
import { headers } from 'next/headers'
import { revalidatePath } from 'next/cache'
import { requireProfile } from '@/lib/auth/profile'
import { authClient } from '@/lib/auth/server'
import { walletAdminClient } from '@/lib/wallet/paystack-config'
import { canPurchase, contactSupplier, type AirtimeOrder } from './provider'

export async function purchase(form:FormData) {
  const profile=await requireProfile()
  const admin=walletAdminClient()
  if (!admin || !canPurchase()) redirect('/dashboard/buy?notice=inactive')
  const id=String(form.get('id')), phone=String(form.get('phone')), product=String(form.get('sku'))
  const quoted=Number(form.get('quoted'))
  if (!/^[0-9a-f-]{36}$/.test(id) || !/^0[789][01]\d{8}$/.test(phone) || !Number.isSafeInteger(quoted)) redirect('/dashboard/buy?notice=invalid')
  const reserved=await admin.rpc('reserve_airtime',{owner_id:profile.id,order_id:id,product,phone,quoted})
  if (reserved.error) redirect('/dashboard/buy?notice='+ (reserved.error.message==='Insufficient balance'?'balance':'changed'))
  const {data}=await admin.from('airtime_orders').select('*').eq('id',id).eq('user_id',profile.id).single()
  if (reserved.data===true && data) await contactSupplier(data,'pay')
  revalidatePath('/dashboard')
  redirect('/dashboard/airtime/'+id)
}

export async function refreshOrder(form:FormData) {
  const client=await authClient()
  if (!client) return
  const id=String(form.get('id'))
  const staff=(await headers()).get('host')==='admin.syponex.com.ng'
  const {data}=staff ? await client.rpc('staff_airtime_orders',{lookup:id}).maybeSingle() :
    await client.from('airtime_orders').select('*').eq('id',id).maybeSingle()
  const order=data as AirtimeOrder|null
  if (order?.status==='pending') await contactSupplier(order,'requery')
  revalidatePath(staff ? '/admin' : '/dashboard/airtime/'+id)
  redirect(staff ? '/?view=airtime&q='+encodeURIComponent(id) : '/dashboard/airtime/'+encodeURIComponent(id))
}
