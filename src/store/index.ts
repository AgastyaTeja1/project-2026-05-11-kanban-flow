import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { AppState, Board, Card, CardFormData, Column } from '../types'
import { createDefaultBoard, COLUMN_COLORS } from '../lib/defaults'
import { generateId } from '../lib/utils'

type KanbanStore = AppState & {
  // Board actions
  addBoard: (name: string, description: string) => void
  updateBoard: (id: string, name: string, description: string) => void
  deleteBoard: (id: string) => void
  setActiveBoard: (id: string) => void
  exportBoard: (id: string) => Board | undefined

  // Column actions
  addColumn: (boardId: string, title: string) => void
  updateColumn: (boardId: string, colId: string, title: string, wipLimit: number | null) => void
  deleteColumn: (boardId: string, colId: string) => void
  reorderColumns: (boardId: string, colIds: string[]) => void

  // Card actions
  addCard: (boardId: string, colId: string, data: CardFormData) => void
  updateCard: (boardId: string, cardId: string, data: Partial<CardFormData>) => void
  deleteCard: (boardId: string, colId: string, cardId: string) => void
  moveCard: (boardId: string, fromColId: string, toColId: string, cardId: string, toIndex: number) => void
  reorderCards: (boardId: string, colId: string, cardIds: string[]) => void

  // Theme
  toggleTheme: () => void
}

export const useKanbanStore = create<KanbanStore>()(
  persist(
    (set, get) => ({
      boards: [createDefaultBoard()],
      activeBoardId: null,
      theme: 'dark',

      addBoard: (name, description) => {
        const now = new Date().toISOString()
        const board: Board = {
          id: generateId(),
          name,
          description,
          columns: [
            { id: generateId(), title: 'To Do', cardIds: [], wipLimit: null, color: COLUMN_COLORS[0] },
            { id: generateId(), title: 'In Progress', cardIds: [], wipLimit: 3, color: COLUMN_COLORS[1] },
            { id: generateId(), title: 'Done', cardIds: [], wipLimit: null, color: COLUMN_COLORS[5] },
          ],
          cards: {},
          labels: [],
          createdAt: now,
          updatedAt: now,
        }
        set((s) => ({ boards: [...s.boards, board], activeBoardId: board.id }))
      },

      updateBoard: (id, name, description) =>
        set((s) => ({
          boards: s.boards.map((b) =>
            b.id === id ? { ...b, name, description, updatedAt: new Date().toISOString() } : b
          ),
        })),

      deleteBoard: (id) =>
        set((s) => {
          const remaining = s.boards.filter((b) => b.id !== id)
          return {
            boards: remaining,
            activeBoardId: remaining.length > 0 ? remaining[0].id : null,
          }
        }),

      setActiveBoard: (id) => set({ activeBoardId: id }),

      exportBoard: (id) => get().boards.find((b) => b.id === id),

      addColumn: (boardId, title) =>
        set((s) => ({
          boards: s.boards.map((b) => {
            if (b.id !== boardId) return b
            const col: Column = {
              id: generateId(),
              title,
              cardIds: [],
              wipLimit: null,
              color: COLUMN_COLORS[b.columns.length % COLUMN_COLORS.length],
            }
            return { ...b, columns: [...b.columns, col], updatedAt: new Date().toISOString() }
          }),
        })),

      updateColumn: (boardId, colId, title, wipLimit) =>
        set((s) => ({
          boards: s.boards.map((b) => {
            if (b.id !== boardId) return b
            return {
              ...b,
              columns: b.columns.map((c) => (c.id === colId ? { ...c, title, wipLimit } : c)),
              updatedAt: new Date().toISOString(),
            }
          }),
        })),

      deleteColumn: (boardId, colId) =>
        set((s) => ({
          boards: s.boards.map((b) => {
            if (b.id !== boardId) return b
            const col = b.columns.find((c) => c.id === colId)
            if (!col) return b
            const updatedCards = { ...b.cards }
            col.cardIds.forEach((id) => delete updatedCards[id])
            return {
              ...b,
              columns: b.columns.filter((c) => c.id !== colId),
              cards: updatedCards,
              updatedAt: new Date().toISOString(),
            }
          }),
        })),

      reorderColumns: (boardId, colIds) =>
        set((s) => ({
          boards: s.boards.map((b) => {
            if (b.id !== boardId) return b
            const colMap = Object.fromEntries(b.columns.map((c) => [c.id, c]))
            return {
              ...b,
              columns: colIds.map((id) => colMap[id]).filter(Boolean),
              updatedAt: new Date().toISOString(),
            }
          }),
        })),

      addCard: (boardId, colId, data) => {
        const now = new Date().toISOString()
        const card: Card = { ...data, id: generateId(), createdAt: now, updatedAt: now }
        set((s) => ({
          boards: s.boards.map((b) => {
            if (b.id !== boardId) return b
            return {
              ...b,
              cards: { ...b.cards, [card.id]: card },
              columns: b.columns.map((c) =>
                c.id === colId ? { ...c, cardIds: [...c.cardIds, card.id] } : c
              ),
              updatedAt: now,
            }
          }),
        }))
      },

      updateCard: (boardId, cardId, data) =>
        set((s) => ({
          boards: s.boards.map((b) => {
            if (b.id !== boardId) return b
            const existing = b.cards[cardId]
            if (!existing) return b
            return {
              ...b,
              cards: {
                ...b.cards,
                [cardId]: { ...existing, ...data, updatedAt: new Date().toISOString() },
              },
              updatedAt: new Date().toISOString(),
            }
          }),
        })),

      deleteCard: (boardId, colId, cardId) =>
        set((s) => ({
          boards: s.boards.map((b) => {
            if (b.id !== boardId) return b
            const updatedCards = { ...b.cards }
            delete updatedCards[cardId]
            return {
              ...b,
              cards: updatedCards,
              columns: b.columns.map((c) =>
                c.id === colId ? { ...c, cardIds: c.cardIds.filter((id) => id !== cardId) } : c
              ),
              updatedAt: new Date().toISOString(),
            }
          }),
        })),

      moveCard: (boardId, fromColId, toColId, cardId, toIndex) =>
        set((s) => ({
          boards: s.boards.map((b) => {
            if (b.id !== boardId) return b
            const columns = b.columns.map((c) => {
              if (c.id === fromColId) return { ...c, cardIds: c.cardIds.filter((id) => id !== cardId) }
              if (c.id === toColId) {
                const ids = c.cardIds.filter((id) => id !== cardId)
                ids.splice(toIndex, 0, cardId)
                return { ...c, cardIds: ids }
              }
              return c
            })
            return { ...b, columns, updatedAt: new Date().toISOString() }
          }),
        })),

      reorderCards: (boardId, colId, cardIds) =>
        set((s) => ({
          boards: s.boards.map((b) => {
            if (b.id !== boardId) return b
            return {
              ...b,
              columns: b.columns.map((c) => (c.id === colId ? { ...c, cardIds } : c)),
              updatedAt: new Date().toISOString(),
            }
          }),
        })),

      toggleTheme: () =>
        set((s) => ({ theme: s.theme === 'dark' ? 'light' : 'dark' })),
    }),
    { name: 'kanban-flow-storage' }
  )
)
