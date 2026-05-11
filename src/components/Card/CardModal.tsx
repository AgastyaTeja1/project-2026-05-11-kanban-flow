import { useState } from 'react'
import { format, parseISO } from 'date-fns'
import { Calendar, CheckSquare, Plus, Trash2, X } from 'lucide-react'
import { Card, CardFormData, Label, Priority } from '../../types'
import { Modal } from '../UI/Modal'
import { Button } from '../UI/Button'
import { Input } from '../UI/Input'
import { CardBadge } from './CardBadge'
import { cn, generateId } from '../../lib/utils'

type Props = {
  card: Card
  labels: Label[]
  onSave: (data: Partial<CardFormData>) => void
  onDelete: () => void
  onClose: () => void
}

const PRIORITIES: Priority[] = ['low', 'medium', 'high', 'urgent']

export function CardModal({ card, labels, onSave, onDelete, onClose }: Props) {
  const [title, setTitle] = useState(card.title)
  const [description, setDescription] = useState(card.description)
  const [priority, setPriority] = useState<Priority>(card.priority)
  const [selectedLabels, setSelectedLabels] = useState<string[]>(card.labels)
  const [dueDate, setDueDate] = useState(card.dueDate ? format(parseISO(card.dueDate), 'yyyy-MM-dd') : '')
  const [checklist, setChecklist] = useState(card.checklist)
  const [newItem, setNewItem] = useState('')

  const toggleLabel = (id: string) =>
    setSelectedLabels((prev) => (prev.includes(id) ? prev.filter((l) => l !== id) : [...prev, id]))

  const addChecklistItem = () => {
    if (!newItem.trim()) return
    setChecklist((prev) => [...prev, { id: generateId(), text: newItem.trim(), done: false }])
    setNewItem('')
  }

  const handleSave = () => {
    onSave({
      title: title.trim() || card.title,
      description,
      priority,
      labels: selectedLabels,
      dueDate: dueDate ? new Date(dueDate).toISOString() : null,
      checklist,
    })
    onClose()
  }

  return (
    <Modal open onClose={onClose} title="Edit Card" size="lg">
      <div className="space-y-5">
        {/* Title */}
        <Input
          label="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Card title"
        />

        {/* Description */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-gray-300">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Add a description..."
            rows={3}
            className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder-gray-500 focus:border-primary-500/50 focus:outline-none focus:ring-2 focus:ring-primary-500/20 transition-all resize-none"
          />
        </div>

        {/* Priority */}
        <div>
          <label className="text-sm font-medium text-gray-300 mb-2 block">Priority</label>
          <div className="flex gap-2 flex-wrap">
            {PRIORITIES.map((p) => (
              <button key={p} onClick={() => setPriority(p)} className="transition-all active:scale-95">
                <CardBadge
                  priority={p}
                  className={cn(priority === p ? 'ring-2 ring-white/30 scale-105' : 'opacity-60')}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Labels */}
        {labels.length > 0 && (
          <div>
            <label className="text-sm font-medium text-gray-300 mb-2 block">Labels</label>
            <div className="flex flex-wrap gap-2">
              {labels.map((l) => (
                <button
                  key={l.id}
                  onClick={() => toggleLabel(l.id)}
                  className={cn(
                    'flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium border transition-all active:scale-95',
                    selectedLabels.includes(l.id)
                      ? 'border-white/30 bg-white/10 text-white'
                      : 'border-white/10 text-gray-500 hover:text-gray-300'
                  )}
                >
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: l.color }} />
                  {l.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Due date */}
        <Input
          label="Due Date"
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="[color-scheme:dark]"
        />

        {/* Checklist */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
            <CheckSquare size={14} />
            Checklist ({checklist.filter((i) => i.done).length}/{checklist.length})
          </label>
          <div className="space-y-2 mb-2">
            {checklist.map((item) => (
              <div key={item.id} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={item.done}
                  onChange={() =>
                    setChecklist((prev) =>
                      prev.map((i) => (i.id === item.id ? { ...i, done: !i.done } : i))
                    )
                  }
                  className="h-4 w-4 rounded accent-primary-500"
                />
                <span className={cn('flex-1 text-sm', item.done && 'line-through text-gray-500')}>
                  {item.text}
                </span>
                <button
                  onClick={() => setChecklist((prev) => prev.filter((i) => i.id !== item.id))}
                  className="text-gray-600 hover:text-red-400 transition-colors"
                  aria-label="Remove item"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              value={newItem}
              onChange={(e) => setNewItem(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addChecklistItem()}
              placeholder="Add item..."
              className="flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-primary-500/50"
            />
            <button
              onClick={addChecklistItem}
              className="rounded-lg border border-white/10 p-1.5 text-gray-400 hover:text-white hover:bg-white/10 transition-all"
              aria-label="Add checklist item"
            >
              <Plus size={16} />
            </button>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-between pt-2 border-t border-white/10">
          <Button variant="danger" size="sm" onClick={onDelete}>
            <Trash2 size={14} />
            Delete
          </Button>
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={onClose}>
              Cancel
            </Button>
            <Button size="sm" onClick={handleSave}>
              <Calendar size={14} />
              Save Changes
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  )
}
