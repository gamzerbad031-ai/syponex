import { authClient } from '@/lib/auth/server'
import { saveRate } from '@/lib/platform/actions'
type Rate = {sku:string;category:string;label:string;cost_kobo:number;retail_kobo:number;agent_kobo:number;merchant_kobo:number;published:boolean;public_price:boolean}
const input='block w-full rounded-lg border px-3 py-2'
function RateForm({r}:{r?:Rate}) {
  return <form action={saveRate} className="grid gap-4 sm:grid-cols-2">
    <label>Product code<input required readOnly={!!r} pattern="[a-z0-9_-]{2,64}" name="sku" defaultValue={r?.sku} className={input}/><small>For MTN airtime use mtn-airtime-500 for ₦500 face value, for example. Supported range ₦50–₦50,000.</small></label>
    <label>Product name<input required minLength={2} maxLength={100} name="label" defaultValue={r?.label} className={input}/></label>
    <label>Service<select name="category" defaultValue={r?.category} className={input}>{['data','airtime','electricity','cable-tv','education','internet'].map(s=><option key={s}>{s}</option>)}</select></label>
    {(['cost','retail','agent','merchant'] as const).map(k=><label key={k} className="capitalize">{k} (₦)<input name={k} required type="number" step="0.01" min="0" defaultValue={r?r[`${k}_kobo`]/100:undefined} className={input}/></label>)}
    <label><input name="published" type="checkbox" defaultChecked={r?.published}/> Publish rate</label>
    <label><input name="public_price" type="checkbox" defaultChecked={r?.public_price}/> Show retail price to visitors</label>
    <button className="w-fit rounded-lg bg-primary px-4 py-2 text-primary-foreground">Save product</button>
  </form>
}
export async function Rates({notice}:{notice?:string}) {
  const client=await authClient({readOnly:true})
  const result=await client?.rpc('staff_rate_cards')
  return <main className="mx-auto grid max-w-5xl gap-6 p-6"><a href="/" className="underline">Back to wallet operations</a><h1 className="text-3xl font-bold">Service catalogue</h1>
    {notice && <p role="status">{notice==='saved'?'Product saved.':'Could not save this rate. Check the product code and prices. Selling prices must cover cost and wholesale rates cannot exceed retail.'}</p>}
    <details className="rounded-xl border bg-card p-5"><summary className="cursor-pointer font-semibold">Add product</summary><RateForm/></details>
    {result?.error || !result ? <p>Catalogue unavailable.</p> : (result.data as Rate[]).length===0 ? <p>No products configured.</p> : (result.data as Rate[]).map(r=><details key={r.sku} className="rounded-xl border bg-card p-5"><summary className="cursor-pointer font-semibold">{r.label} · {r.published?'Published':'Paused'}</summary><RateForm r={r}/></details>)}
  </main>
}
