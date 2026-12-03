import type { LucideIcon } from 'lucide-react'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'

export function FeatureGrid({
  items,
  columns = 3,
}: {
  items: { icon: LucideIcon; title: string; body: string }[]
  columns?: 2 | 3 | 4
}) {
  return (
    <ul
      className={cn(
        'grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2',
        columns === 3 && 'lg:grid-cols-3',
        columns === 4 && 'lg:grid-cols-4',
      )}
    >
      {items.map(({ icon: Icon, title, body }) => (
        <li key={title} className="flex flex-col gap-4 bg-card p-6">
          <span className="flex size-10 items-center justify-center rounded-lg bg-accent text-primary">
            <Icon className="size-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col gap-1.5">
            <h3 className="font-heading text-base font-semibold">{title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

export function CheckList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn('flex flex-col gap-3', className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-relaxed">
          <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  )
}

export function Section({ children, className, muted }: { children: React.ReactNode; className?: string; muted?: boolean }) {
  return (
    <section className={cn(muted && 'border-y bg-card')}>
      <div className={cn('mx-auto flex max-w-7xl flex-col gap-10 px-4 py-16 sm:px-6 md:py-20 lg:px-8', className)}>{children}</div>
    </section>
  )
}

export interface LegalSection {
  id: string
  title: string
  body: string[]
}

export function LegalDocument({ updated, sections }: { updated: string; sections: LegalSection[] }) {
  return (
    <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:px-8">
      <nav aria-label="On this page" className="hidden lg:block">
        <div className="sticky top-24 flex flex-col gap-3">
          <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">On this page</p>
          <ol className="flex flex-col gap-2 text-sm">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-muted-foreground hover:text-foreground">
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </nav>
      <article className="flex max-w-3xl flex-col gap-10">
        <p className="text-sm text-muted-foreground">Last updated {updated}</p>
        {sections.map((s, i) => (
          <section key={s.id} id={s.id} className="flex scroll-mt-24 flex-col gap-3">
            <h2 className="font-heading text-xl font-semibold">
              {i + 1}. {s.title}
            </h2>
            {s.body.map((p) => (
              <p key={p} className="text-[15px] leading-relaxed text-muted-foreground">
                {p}
              </p>
            ))}
          </section>
        ))}
      </article>
    </div>
  )
}
