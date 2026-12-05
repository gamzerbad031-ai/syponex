import { authClient } from '@/lib/auth/server'
import { formatKobo } from '@/lib/wallet/server'

interface DailyFunding { day:string; deposits:number; wallets:number; amount_kobo:string }

export async function FundingReport({ from, to }: { from?:string; to?:string }) {
  const today = new Intl.DateTimeFormat('sv-SE',{timeZone:'Africa/Lagos'}).format(new Date())
  const start = from || today.slice(0,8)+'01'
  const end = to || today
  const client = await authClient({ readOnly:true })
  const result = await client?.rpc('staff_funding_report',{start_day:start,end_day:end})
  const rows:DailyFunding[] = result?.data ?? []
  const total = rows.reduce((sum,row)=>sum+BigInt(row.amount_kobo),BigInt(0))
  const csv = ['Date (WAT),Confirmed deposits,Funded wallets,Amount (kobo)',...rows.map(r=>[r.day,r.deposits,r.wallets,r.amount_kobo].join(','))].join('\r\n')
  return <main className="mx-auto grid max-w-5xl gap-6 p-6"><a href="/" className="underline">Back to wallet operations</a>
    <header><h1 className="text-3xl font-bold">Funding report</h1><p className="mt-2 text-muted-foreground">Confirmed wallet deposits by day in West Africa Time.</p></header>
    <form action="/" className="flex flex-wrap items-end gap-4 rounded-xl border p-5">
      <input type="hidden" name="view" value="reports"/>
      <label>From<input className="block rounded border p-2" required type="date" name="from" defaultValue={start}/></label>
      <label>Through<input className="block rounded border p-2" required type="date" name="to" min={start} defaultValue={end}/></label>
      <button className="rounded bg-primary px-4 py-2 text-primary-foreground">Run report</button></form>
    {!result || result.error ? <p role="alert">Could not load this report. Choose a date range of up to 366 days.</p> :
      <section className="grid gap-5 rounded-xl border bg-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="text-xl font-semibold">Total funding · {formatKobo(total.toString())}</h2>
          <a className="underline" download={'syponex-funding-'+start+'-'+end+'.csv'} href={'data:text/csv;charset=utf-8,'+encodeURIComponent(csv)}>Download CSV</a></div>
        {rows.length ? <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr>{['Date','Deposits','Funded wallets','Amount'].map(t=><th key={t} className="p-2">{t}</th>)}</tr></thead>
          <tbody>{rows.map(r=><tr className="border-t" key={r.day}><td className="p-2">{r.day}</td><td>{r.deposits}</td><td>{r.wallets}</td><td>{formatKobo(r.amount_kobo)}</td></tr>)}</tbody></table></div>:<p>No confirmed deposits during this period.</p>}
      </section>}
  </main>
}
