import { GraduationCap, LayoutGrid, Phone, Router, Tv, Wifi, Zap, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

const icons: Record<string, LucideIcon> = {
  data: Wifi,
  airtime: Phone,
  electricity: Zap,
  'cable-tv': Tv,
  education: GraduationCap,
  internet: Router,
  other: LayoutGrid,
}

export function ServiceIcon({ slug, className }: { slug: string; className?: string }) {
  const Icon = icons[slug] ?? LayoutGrid
  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground',
        className,
      )}
    >
      <Icon className="size-[45%]" strokeWidth={2} />
    </span>
  )
}
