import { SpeedLines } from '@/components/brand/brand-logo'

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string
  title: string
  description?: string
  children?: React.ReactNode
}) {
  return (
    <section className="border-b bg-card">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-16 sm:px-6 md:py-20 lg:px-8">
        <p className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-wider text-primary uppercase">
          <SpeedLines />
          {eyebrow}
        </p>
        <h1 className="max-w-3xl font-heading text-4xl font-bold tracking-tight text-balance sm:text-5xl">{title}</h1>
        {description && (
          <p className="max-w-2xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">{description}</p>
        )}
        {children}
      </div>
    </section>
  )
}
