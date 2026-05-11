import { useState } from 'react'
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragStartEvent,
  DragOverlay,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from '@dnd-kit/core'
import {
  SortableContext,
  horizontalListSortingStrategy,
  verticalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Download, BarChart2 } from 'lucide-react'
import { Board, CardFormData } from '../../types'
import { useKanbanStore } from '../../store'
import { SortableColumn } from '../Column/ColumnHeader'
import { AddCardForm } from '../Column/AddCardForm'
import { CardItem } from '../Card/CardItem'
import { CardModal } from '../Card/CardModal'
import { AnalyticsPanel } from '../Analytics/AnalyticsPanel'
import { Modal } from '../UI/Modal'
import { Button } from '../UI/Button'
import { Input } from '../UI/Input'
import { exportBoardAsJson } from '../../lib/utils'

type Props = { board: Board }

export function BoardView({ board }: Props) {
  const store = useKanbanStore()
  const [activeCardId, setActiveCardId] = useState<string | null>(null)
  const [editCardId, setEditCardId] = useState<string | null>(null)
  const [addingToColId, setAddingToColId] = useState<string | null>(null)
  const [addColOpen, setAddColOpen] = useState(false)
  const [newColTitle, setNewColTitle] = useState('')
  const [analyticsOpen, setAnalyticsOpen] = useState(false)
  const [editColId, setEditColId] = useState<string | null>(null)
  const [editColTitle, setEditColTitle] = useState('')
  const [editColWip, setEditColWip] = useState('')

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  )

  const colIds = board.columns.map((c) => `col-${c.id}`)

  const findColOfCard = (cardId: string) =>
    board.columns.find((c) => c.cardIds.includes(cardId))

  const handleDragStart = ({ active }: DragStartEvent) => {
    const id = String(active.id)
    if (!id.startsWith('col-')) setActiveCardId(id)
  }

  const handleDragOver = ({ active, over }: DragOverEvent) => {
    if (!over) return
    const activeId = String(active.id)
    const overId = String(over.id)
    if (activeId.startsWith('col-')) return

    const fromCol = findColOfCard(activeId)
    const toCol = overId.startsWith('col-')
      ? board.columns.find((c) => `col-${c.id}` === overId)
      : findColOfCard(overId)

    if (!fromCol || !toCol || fromCol.id === toCol.id) return
    const toIndex = toCol.cardIds.indexOf(overId) >= 0 ? toCol.cardIds.indexOf(overId) : toCol.cardIds.length
    store.moveCard(board.id, fromCol.id, toCol.id, activeId, toIndex)
  }

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    setActiveCardId(null)
    if (!over) return
    const activeId = String(active.id)
    const overId = String(over.id)

    if (activeId.startsWith('col-')) {
      const oldIndex = colIds.indexOf(activeId)
      const newIndex = colIds.indexOf(overId)
      if (oldIndex !== newIndex) {
        const reordered = arrayMove(board.columns.map((c) => c.id), oldIndex, newIndex)
        store.reorderColumns(board.id, reordered)
      }
      return
    }

    const fromCol = findColOfCard(activeId)
    if (!fromCol) return
    const oldIndex = fromCol.cardIds.indexOf(activeId)
    const newIndex = fromCol.cardIds.indexOf(overId)
    if (oldIndex !== newIndex && newIndex !== -1) {
      store.reorderCards(board.id, fromCol.id, arrayMove(fromCol.cardIds, oldIndex, newIndex))
    }
  }

  const handleAddCard = (colId: string, title: string) => {
    const data: CardFormData = {
      title,
      description: '',
      priority: 'medium',
      labels: [],
      dueDate: null,
      checklist: [],
    }
    store.addCard(board.id, colId, data)
    setAddingToColId(null)
  }

  const handleAddColumn = () => {
    if (!newColTitle.trim()) return
    store.addColumn(board.id, newColTitle.trim())
    setNewColTitle('')
    setAddColOpen(false)
  }

  const openEditCol = (colId: string) => {
    const col = board.columns.find((c) => c.id === colId)
    if (!col) return
    setEditColId(colId)
    setEditColTitle(col.title)
    setEditColWip(col.wipLimit !== null ? String(col.wipLimit) : '')
  }

  const saveEditCol = () => {
    if (!editColId) return
    store.updateColumn(board.id, editColId, editColTitle, editColWip ? Number(editColWip) : null)
    setEditColId(null)
  }

  const activeCard = activeCardId ? board.cards[activeCardId] : null
  const editCard = editCardId ? board.cards[editCardId] : null
  const editCardCol = editCardId ? findColOfCard(editCardId) : null

  return (
    <div className="flex flex-col h-full">
      {/* Board toolbar */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-white/10">
        <div>
          <h1 className="text-xl font-bold text-white">{board.name}</h1>
          {board.description && <p className="text-sm text-gray-500">{board.description}</p>}
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setAnalyticsOpen(true)}>
            <BarChart2 size={14} />
            Analytics
          </Button>
          <Button variant="outline" size="sm" onClick={() => exportBoardAsJson(board)}>
            <Download size={14} />
            Export
          </Button>
          <Button size="sm" onClick={() => setAddColOpen(true)}>
            <Plus size={14} />
            Add Column
          </Button>
        </div>
      </div>

      {/* Kanban columns */}
      <div className="flex-1 overflow-x-auto">
        <div className="flex gap-4 p-6 h-full min-h-0">
          <DndContext
            sensors={sensors}
            collisionDetection={closestCorners}
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDragEnd={handleDragEnd}
          >
            <SortableContext items={colIds} strategy={horizontalListSortingStrategy}>
              <AnimatePresence>
                {board.columns.map((col) => (
                  <motion.div
                    key={col.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex-shrink-0 w-72"
                  >
                    <SortableColumn
                      column={col}
                      cardCount={col.cardIds.length}
                      onAddCard={() => setAddingToColId(col.id)}
                      onEdit={() => openEditCol(col.id)}
                      onDelete={() => store.deleteColumn(board.id, col.id)}
                    >
                      <SortableContext items={col.cardIds} strategy={verticalListSortingStrategy}>
                        <div className="space-y-2 min-h-[2px]">
                          {col.cardIds.map((cardId) => {
                            const card = board.cards[cardId]
                            if (!card) return null
                            return (
                              <CardItem
                                key={card.id}
                                card={card}
                                labels={board.labels}
                                onClick={() => setEditCardId(card.id)}
                              />
                            )
                          })}
                        </div>
                      </SortableContext>

                      {addingToColId === col.id && (
                        <AddCardForm
                          onAdd={(title) => handleAddCard(col.id, title)}
                          onCancel={() => setAddingToColId(null)}
                        />
                      )}
                      {addingToColId !== col.id && (
                        <button
                          onClick={() => setAddingToColId(col.id)}
                          className="mt-2 flex w-full items-center gap-1.5 rounded-xl px-2 py-2 text-sm text-gray-600 hover:bg-white/10 hover:text-gray-400 transition-all"
                        >
                          <Plus size={14} />
                          Add a card
                        </button>
                      )}
                    </SortableColumn>
                  </motion.div>
                ))}
              </AnimatePresence>
            </SortableContext>

            <DragOverlay>
              {activeCard && (
                <div className="rotate-2 opacity-90">
                  <CardItem
                    card={activeCard}
                    labels={board.labels}
                    onClick={() => {}}
                  />
                </div>
              )}
            </DragOverlay>
          </DndContext>
        </div>
      </div>

      {/* Add Column Modal */}
      <Modal open={addColOpen} onClose={() => setAddColOpen(false)} title="Add Column" size="sm">
        <div className="space-y-4">
          <Input
            label="Column Title"
            value={newColTitle}
            onChange={(e) => setNewColTitle(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAddColumn()}
            placeholder="e.g. In Review"
            autoFocus
          />
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setAddColOpen(false)}>Cancel</Button>
            <Button onClick={handleAddColumn} disabled={!newColTitle.trim()}>
              <Plus size={14} />
              Add Column
            </Button>
          </div>
        </div>
      </Modal>

      {/* Edit Column Modal */}
      <Modal open={!!editColId} onClose={() => setEditColId(null)} title="Edit Column" size="sm">
        <div className="space-y-4">
          <Input label="Title" value={editColTitle} onChange={(e) => setEditColTitle(e.target.value)} />
          <Input
            label="WIP Limit (leave empty for no limit)"
            type="number"
            min="1"
            value={editColWip}
            onChange={(e) => setEditColWip(e.target.value)}
            placeholder="e.g. 5"
          />
          <div className="flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setEditColId(null)}>Cancel</Button>
            <Button onClick={saveEditCol}>Save</Button>
          </div>
        </div>
      </Modal>

      {/* Analytics Modal */}
      <Modal open={analyticsOpen} onClose={() => setAnalyticsOpen(false)} title="Board Analytics" size="lg">
        <AnalyticsPanel board={board} />
      </Modal>

      {/* Card Edit Modal */}
      {editCard && editCardCol && (
        <CardModal
          card={editCard}
          labels={board.labels}
          onSave={(data) => store.updateCard(board.id, editCard.id, data)}
          onDelete={() => {
            store.deleteCard(board.id, editCardCol.id, editCard.id)
            setEditCardId(null)
          }}
          onClose={() => setEditCardId(null)}
        />
      )}
    </div>
  )
}
