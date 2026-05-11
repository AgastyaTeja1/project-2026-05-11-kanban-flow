export type Priority = 'low' | 'medium' | 'high' | 'urgent'

export type Label = {
  id: string
  name: string
  color: string
}

export type ChecklistItem = {
  id: string
  text: string
  done: boolean
}

export type Card = {
  id: string
  title: string
  description: string
  priority: Priority
  labels: string[]
  dueDate: string | null
  checklist: ChecklistItem[]
  createdAt: string
  updatedAt: string
}

export type Column = {
  id: string
  title: string
  cardIds: string[]
  wipLimit: number | null
  color: string
}

export type Board = {
  id: string
  name: string
  description: string
  columns: Column[]
  cards: Record<string, Card>
  labels: Label[]
  createdAt: string
  updatedAt: string
}

export type AppState = {
  boards: Board[]
  activeBoardId: string | null
  theme: 'light' | 'dark'
}

export type CardFormData = Omit<Card, 'id' | 'createdAt' | 'updatedAt'>

export type AnalyticsSummary = {
  total: number
  byPriority: Record<Priority, number>
  byColumn: Record<string, number>
  overdue: number
  dueSoon: number
  completionRate: number
}
