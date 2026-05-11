import { Priority } from '../../types'
import { PRIORITY_COLORS } from '../../lib/utils'
import { cn } from '../../lib/utils'

type Props = { priority: Priority; className?: string }

const LABELS: Record<Priority, string> = {
  urgent: 'Urgent',
  high: 'High',
  medium: 'Medium',
  low: 'Low',
}

export function CardBadge({ priority, className }: Props) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium',
        PRIORITY_COLORS[priority],
        className
      )}
    >
      {LABELS[priority]}
    </span>
  )
}
