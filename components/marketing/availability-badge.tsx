import { availabilityLabel } from '@/config/services'
import type { ServiceAvailability } from '@/types'
import { cn } from '@/lib/utils'

const tone: Record<ServiceAvailability, string> = {
  available: 'bg-success/10 text-success',
  'coming-soon': 'bg-muted text-muted-foreground',
  maintenance: 'bg-warning/10 text-warning',
  unavailable: 'bg-destructive/10 text-destructive',
}

export function AvailabilityBadge({ availability, className }: { availability: ServiceAvailability; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex h-6 items-center gap-1.5 rounded-full px-2.5 text-xs font-medium whitespace-nowrap',
        tone[availability],
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {availabilityLabel[availability]}
    </span>
  )
}
