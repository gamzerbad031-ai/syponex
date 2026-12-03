import type { Metadata } from 'next'
import { PageHero } from '@/components/marketing/page-hero'
import { Section } from '@/components/marketing/content-blocks'
import { mockIncidents, mockProviderHealth } from '@/lib/mock/catalogue'
import type { ProviderHealthState } from '@/types'
import { cn } from '@/lib/utils'

export const metadata: Metadata = { title: 'Service Status', description: 'Live status of Syponex services and providers.' }

const stateStyle: Record<ProviderHealthState, { label: string; dot: string; text: string }> = {
  operational: { label: 'Operational', dot: 'bg-success', text: 'text-success' },
  degraded: { label: 'Degraded', dot: 'bg-warning', text: 'text-warning' },
  maintenance: { label: 'Maintenance', dot: 'bg-chart-3', text: 'text-muted-foreground' },
  unavailable: { label: 'Unavailable', dot: 'bg-destructive', text: 'text-destructive' },
}

export default function StatusPage() {
  const groups = [...new Set(mockProviderHealth.map((p) => p.group))]
  const issues = mockProviderHealth.filter((p) => p.state !== 'operational').length

  return (
    <>
      <PageHero eyebrow="Status" title="Service status" description="Real-time health of every service and provider on Syponex.">
        <div
          className={cn(
            'flex w-fit items-center gap-2.5 rounded-full border px-4 py-2 text-sm font-medium',
            issues ? 'border-warning/40 bg-warning/10' : 'border-success/40 bg-success/10',
          )}
        >
          <span className={cn('size-2 rounded-full', issues ? 'bg-warning' : 'bg-success')} aria-hidden="true" />
          {issues ? `${issues} services have reduced performance` : 'All systems operational'}
        </div>
      </PageHero>
      <Section className="lg:flex-row lg:items-start">
        <div className="flex flex-1 flex-col gap-6">
          {groups.map((group) => (
            <div key={group} className="overflow-hidden rounded-xl border bg-card">
              <h2 className="border-b bg-muted px-5 py-3 text-sm font-semibold">{group}</h2>
              <ul className="divide-y">
                {mockProviderHealth
                  .filter((p) => p.group === group)
                  .map((p) => {
                    const s = stateStyle[p.state]
                    return (
                      <li key={p.id} className="flex items-center justify-between gap-4 px-5 py-3.5">
                        <div className="flex flex-col">
                          <span className="text-sm font-medium">{p.name}</span>
                          {p.note && <span className="text-xs text-muted-foreground">{p.note}</span>}
                        </div>
                        <span className={cn('flex shrink-0 items-center gap-2 text-xs font-medium', s.text)}>
                          <span className={cn('size-2 rounded-full', s.dot)} aria-hidden="true" />
                          {s.label}
                        </span>
                      </li>
                    )
                  })}
              </ul>
            </div>
          ))}
        </div>
        <aside className="flex flex-col gap-4 lg:w-96">
          <h2 className="font-heading text-lg font-semibold">Recent incidents</h2>
          <ol className="flex flex-col gap-4">
            {mockIncidents.map((i) => (
              <li key={i.id} className="flex flex-col gap-1.5 rounded-xl border bg-card p-5">
                <time dateTime={i.date} className="text-xs text-muted-foreground">
                  {new Date(i.date).toLocaleDateString('en-NG', { day: 'numeric', month: 'short', year: 'numeric' })}
                </time>
                <p className="text-sm font-semibold">{i.title}</p>
                <p className="text-sm leading-relaxed text-muted-foreground">{i.summary}</p>
              </li>
            ))}
          </ol>
        </aside>
      </Section>
    </>
  )
}
