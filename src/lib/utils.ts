import { differenceInDays, isAfter, isBefore, parseISO, addDays } from 'date-fns'
import { AnalyticsSummary, Board, Priority } from '../types'

export function cn(...classes: (string | undefined | false | null)[]): string {
  return classes.filter(Boolean).join(' ')
}

export function generateId(): string {
  return crypto.randomUUID()
}

export function isOverdue(dueDate: string | null): boolean {
  if (!dueDate) return false
  return isBefore(parseISO(dueDate), new Date())
}

export function isDueSoon(dueDate: string | null, days = 3): boolean {
  if (!dueDate) return false
  const due = parseISO(dueDate)
  const now = new Date()
  return isAfter(due, now) && isBefore(due, addDays(now, days))
}

export function daysUntilDue(dueDate: string): number {
  return differenceInDays(parseISO(dueDate), new Date())
}

export const PRIORITY_ORDER: Record<Priority, number> = {
  urgent: 0,
  high: 1,
  medium: 2,
  low: 3,
}

export const PRIORITY_COLORS: Record<Priority, string> = {
  urgent: 'text-red-500 bg-red-500/10 border-red-500/30',
  high: 'text-orange-500 bg-orange-500/10 border-orange-500/30',
  medium: 'text-yellow-500 bg-yellow-500/10 border-yellow-500/30',
  low: 'text-green-500 bg-green-500/10 border-green-500/30',
}

export const PRIORITY_DOT: Record<Priority, string> = {
  urgent: 'bg-red-500',
  high: 'bg-orange-500',
  medium: 'bg-yellow-500',
  low: 'bg-green-500',
}

export function computeAnalytics(board: Board): AnalyticsSummary {
  const cards = Object.values(board.cards)
  const total = cards.length

  const byPriority: Record<Priority, number> = { urgent: 0, high: 0, medium: 0, low: 0 }
  cards.forEach((c) => byPriority[c.priority]++)

  const byColumn: Record<string, number> = {}
  board.columns.forEach((col) => {
    byColumn[col.title] = col.cardIds.length
  })

  const overdue = cards.filter((c) => isOverdue(c.dueDate)).length
  const dueSoon = cards.filter((c) => isDueSoon(c.dueDate)).length

  const doneColumn = board.columns.find(
    (c) => c.title.toLowerCase() === 'done'
  )
  const doneCount = doneColumn ? doneColumn.cardIds.length : 0
  const completionRate = total > 0 ? Math.round((doneCount / total) * 100) : 0

  return { total, byPriority, byColumn, overdue, dueSoon, completionRate }
}

export function exportBoardAsJson(board: Board): void {
  const data = JSON.stringify(board, null, 2)
  const blob = new Blob([data], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${board.name.replace(/\s+/g, '-').toLowerCase()}-export.json`
  a.click()
  URL.revokeObjectURL(url)
}
