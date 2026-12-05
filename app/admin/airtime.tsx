import { authClient } from '@/lib/auth/server'
import { refreshOrder } from '@/lib/airtime/actions'
import type { AirtimeOrder } from '@/lib/airtime/provider'
import { formatKobo } from '@/lib/wallet/server'
export async function StaffAirtime({lookup}:{lookup:string}) {
  const client=await authClient({readOnly:true})
  const result=await client?.rpc('staff_airtime_orders',{lookup})
  const rows:AirtimeOrder[]=result?.data ?? []
  return <main className="mx-auto grid max-w-5xl gap-5 p-6"><a className="underline" href="/">← Wallet operations</a><h1 className="text-3xl font-semibold">Airtime orders</h1>
   <form className="flex flex-wrap gap-2"><input type="hidden" name="view" value="airtime"/><input aria-label="Reference or phone" name="q" defaultValue={lookup} className="rounded-lg border p-3" placeholder="Reference or phone number"/><button className="rounded-lg bg-primary px-5 text-primary-foreground">Search</button></form>
   {result?.error || !result ? <p>Orders could not be loaded.</p> : !rows.length ? <p>No matching airtime orders.</p> : rows.map(o=><article key={o.id} className="grid gap-2 rounded-xl border bg-card p-5"><h2 className="font-semibold">MTN · {o.recipient} · {formatKobo(o.charge_kobo)}</h2><p className="break-all">{o.reference}</p><p className="capitalize">{o.status}</p>{o.provider_id && <p>Supplier receipt · {o.provider_id}</p>}{o.status==='pending' && <form action={refreshOrder}><input type="hidden" name="id" value={o.id}/><button className="underline">Check original supplier order</button></form>}</article>)}
  </main>
}
