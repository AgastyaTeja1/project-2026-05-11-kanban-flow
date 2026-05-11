import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { motion } from 'framer-motion'
import { Calendar, CheckSquare, GripVertical } from 'lucide-react'
import { format, parseISO } from 'date-fns'
import { Card, Label } from '../../types'
import { cn, isOverdue, isDueSoon } from '../../lib/utils'
import { CardBadge } from './CardBadge'

type Props = {
  card: Card
  labels: Label[]
  onClick: () => void
}

export function CardItem({ card, labels, onClick }: Props) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: card.id,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  }

  const cardLabels = labels.filter((l) => card.labels.includes(l.id))
  const checkedCount = card.checklist.filter((i) => i.done).length
  const overdue = isOverdue(card.dueDate)
  const dueSoon = isDueSoon(card.dueDate)

  return (
    <div ref={setNodeRef} style={style} {...attributes}>
      <motion.div
        layout
        onClick={onClick}
        className={cn(
          'group relative cursor-pointer rounded-xl border bg-white/5 backdrop-blur-sm p-3 shadow-sm',
          'hover:bg-white/10 hover:border-white/20 hover:shadow-md transition-all duration-200',
          'border-white/10',
          isDragging && 'ring-2 ring-primary-500/50'
        )}
        whileHover={{ y: -1 }}
        transition={{ duration: 0.15 }}
      >
        {/* Drag handle */}
        <div
          {...listeners}
          className="absolute left-1 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 cursor-grab active:cursor-grabbing text-gray-600 transition-opacity"
          onClick={(e) => e.stopPropagation()}
          aria-label="Drag card"
        >
          <GripVertical size={14} />
        </div>

        {/* Labels */}
        {cardLabels.length > 0 && (
          <div className="mb-2 flex flex-wrap gap-1">
            {cardLabels.map((l) => (
              <span
                key={l.id}
                className="h-1.5 rounded-full"
                style={{ backgroundColor: l.color, width: '2rem' }}
                title={l.name}
              />
            ))}
          </div>
        )}

        <p className="text-sm font-medium text-white leading-snug">{card.title}</p>

        <div className="mt-2 flex items-center justify-between gap-2">
          <CardBadge priority={card.priority} />

          <div className="flex items-center gap-2 text-xs text-gray-500">
            {card.checklist.length > 0 && (
              <span className="flex items-center gap-1">
                <CheckSquare size={12} />
                {checkedCount}/{card.checklist.length}
              </span>
            )}
            {card.dueDate && (
              <span
                className={cn(
                  'flex items-center gap-1',
                  overdue && 'text-red-400',
                  dueSoon && !overdue && 'text-yellow-400'
                )}
              >
                <Calendar size={12} />
                {format(parseISO(card.dueDate), 'MMM d')}
              </span>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
