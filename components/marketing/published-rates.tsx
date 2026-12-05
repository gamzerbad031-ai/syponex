import { authClient } from '@/lib/auth/server'
import { formatKobo } from '@/lib/wallet/server'
export async function PublishedRates() {
  const client=await authClient({readOnly:true})
  const result=await client?.rpc('published_rates')
  if (!result || result.error) return <p>Published rates are temporarily unavailable.</p>
  const rows=result.data as {sku:string;category:string;label:string;price_kobo:number}[]
  if (!rows.length) return <p className="rounded-xl border bg-card p-5">No service rates have been published for this view yet.</p>
  return <ul className="divide-y rounded-xl border bg-card px-5">{rows.map(r=><li key={r.sku} className="flex items-center justify-between gap-4 py-4"><div><p className="font-semibold">{r.label}</p><p className="text-sm text-muted-foreground">{r.category}</p></div><strong>{formatKobo(r.price_kobo)}</strong></li>)}</ul>
}
