import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Kanban, Trash2 } from 'lucide-react'
import { Board } from '../../types'
import { Modal } from '../UI/Modal'
import { Input } from '../UI/Input'
import { Button } from '../UI/Button'
import { cn } from '../../lib/utils'

type Props = {
  boards: Board[]
  activeBoardId: string | null
  onSelect: (id: string) => void
  onAdd: (name: string, desc: string) => void
  onDelete: (id: string) => void
}

export function BoardSidebar({ boards, activeBoardId, onSelect, onAdd, onDelete }: Props) {
  const [addOpen, setAddOpen] = useState(false)
  const [name, setName] = useState('')
  const [desc, setDesc] = useState('')

  const handleAdd = () => {
    if (!name.trim()) return
    onAdd(name.trim(), desc.trim())
    setName(''); setDesc(''); setAddOpen(false)
  }

  return (
    <>
      <div className="flex flex-col gap-1 p-3">
        <div className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-gray-600">
          My Boards
        </div>
        <AnimatePresence>
          {boards.map((b) => (
            <motion.button
              key={b.id}
              layout
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              onClick={() => onSelect(b.id)}
              className={cn(
                'group flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm transition-all',
                (activeBoardId === b.id || (!activeBoardId && boards[0]?.id === b.id))
                  ? 'bg-primary-500/20 text-primary-300 border border-primary-500/30'
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
              )}
            >
              <Kanban size={15} className="flex-shrink-0" />
              <span className="flex-1 truncate font-medium">{b.name}</span>
              <button
                onClick={(e) => { e.stopPropagation(); onDelete(b.id) }}
                className="opacity-0 group-hover:opacity-100 text-gray-600 hover:text-red-400 transition-all"
                aria-label={`Delete ${b.name}`}
              >
                <Trash2 size={12} />
              </button>
            </motion.button>
          ))}
        </AnimatePresence>

        <button
          onClick={() => setAddOpen(true)}
          className="mt-1 flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-gray-600 hover:bg-white/5 hover:text-gray-400 transition-all"
        >
          <Plus size={15} />
          New Board
        </button>
      </div>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Create New Board" size="sm">
        <div className="space-y-4">
          <Input
            label="Board Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
            placeholder="e.g. Product Roadmap"
            autoFocus
          />
          <Input
            label="Description (optional)"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="What is this board for?"
          />
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setAddOpen(false)}>Cancel</Button>
            <Button onClick={handleAdd} disabled={!name.trim()}>
              <Plus size={14} />
              Create Board
            </Button>
          </div>
        </div>
      </Modal>
    </>
  )
}
