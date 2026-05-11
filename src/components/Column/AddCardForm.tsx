import { useState, useRef, useEffect } from 'react'
import { X, Plus } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

type Props = {
  onAdd: (title: string) => void
  onCancel: () => void
}

export function AddCardForm({ onAdd, onCancel }: Props) {
  const [title, setTitle] = useState('')
  const ref = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    ref.current?.focus()
  }, [])

  const submit = () => {
    const t = title.trim()
    if (t) { onAdd(t); setTitle('') }
    else onCancel()
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={{ opacity: 1, height: 'auto' }}
        exit={{ opacity: 0, height: 0 }}
        className="mt-2"
      >
        <textarea
          ref={ref}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submit() }
            if (e.key === 'Escape') onCancel()
          }}
          placeholder="Card title..."
          rows={2}
          className="w-full rounded-xl border border-primary-500/50 bg-white/10 px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none resize-none"
        />
        <div className="flex gap-2 mt-1.5">
          <button
            onClick={submit}
            className="flex items-center gap-1 rounded-lg bg-primary-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-primary-500 transition-all active:scale-95"
          >
            <Plus size={12} />
            Add Card
          </button>
          <button
            onClick={onCancel}
            className="rounded-lg p-1.5 text-gray-500 hover:text-white hover:bg-white/10 transition-all"
            aria-label="Cancel"
          >
            <X size={14} />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
