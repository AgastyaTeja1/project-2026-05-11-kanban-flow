import { useState } from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, MoreHorizontal, Plus, Settings, Trash2 } from 'lucide-react'
import { Column } from '../../types'
import { cn } from '../../lib/utils'

type Props = {
  column: Column
  cardCount: number
  onAddCard: () => void
  onEdit: () => void
  onDelete: () => void
  dragHandleProps?: Record<string, unknown>
}

export function ColumnHeader({ column, cardCount, onAddCard, onEdit, onDelete, dragHandleProps }: Props) {
  const [menuOpen, setMenuOpen] = useState(false)
  const isOverLimit = column.wipLimit !== null && cardCount > column.wipLimit

  return (
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center gap-2 min-w-0">
        <div
          {...dragHandleProps}
          className="cursor-grab active:cursor-grabbing text-gray-700 hover:text-gray-500 transition-colors"
          aria-label="Drag column"
        >
          <GripVertical size={16} />
        </div>
        <div className="h-2 w-2 rounded-full flex-shrink-0" style={{ backgroundColor: column.color }} />
        <h3 className="font-semibold text-sm text-white truncate">{column.title}</h3>
        <span
          className={cn(
            'text-xs rounded-full px-2 py-0.5 font-medium',
            isOverLimit
              ? 'bg-red-500/20 text-red-400'
              : 'bg-white/10 text-gray-400'
          )}
        >
          {cardCount}
          {column.wipLimit !== null && `/${column.wipLimit}`}
        </span>
      </div>

      <div className="flex items-center gap-1">
        <button
          onClick={onAddCard}
          className="rounded-lg p-1 text-gray-500 hover:text-white hover:bg-white/10 transition-all"
          aria-label="Add card"
        >
          <Plus size={15} />
        </button>
        <div className="relative">
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="rounded-lg p-1 text-gray-500 hover:text-white hover:bg-white/10 transition-all"
            aria-label="Column options"
          >
            <MoreHorizontal size={15} />
          </button>
          {menuOpen && (
            <div className="absolute right-0 top-full mt-1 z-20 min-w-[140px] rounded-xl border border-white/10 bg-gray-900/95 backdrop-blur-xl shadow-xl py-1">
              <button
                onClick={() => { onEdit(); setMenuOpen(false) }}
                className="flex w-full items-center gap-2 px-3 py-2 text-sm text-gray-300 hover:bg-white/10 hover:text-white transition-colors"
              >
                <Settings size={14} />
                Edit column
              </button>
              <button
                onClick={() => { onDelete(); setMenuOpen(false) }}
                className="flex w-full items-center gap-2 px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 transition-colors"
              >
                <Trash2 size={14} />
                Delete column
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export function SortableColumn({
  column,
  cardCount,
  onAddCard,
  onEdit,
  onDelete,
  children,
}: Props & { children: ReactNode }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: `col-${column.id}`,
    data: { type: 'column' },
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn('flex-shrink-0 w-72', isDragging && 'z-10')}
      {...attributes}
    >
      <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md p-3 h-full">
        <ColumnHeader
          column={column}
          cardCount={cardCount}
          onAddCard={onAddCard}
          onEdit={onEdit}
          onDelete={onDelete}
          dragHandleProps={listeners}
        />
        {children}
      </div>
    </div>
  )
}

// Need to import ReactNode
import { ReactNode } from 'react'
