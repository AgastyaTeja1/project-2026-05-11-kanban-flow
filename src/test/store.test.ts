import { describe, it, expect, beforeEach } from 'vitest'
import { createDefaultBoard } from '../lib/defaults'
import { computeAnalytics } from '../lib/utils'
import { Board, Card } from '../types'

// Pure function tests that don't require React
function simulateAddCard(board: Board, colId: string, title: string): Board {
  const now = new Date().toISOString()
  const card: Card = {
    id: 'test-card-' + Math.random(),
    title,
    description: '',
    priority: 'medium',
    labels: [],
    dueDate: null,
    checklist: [],
    createdAt: now,
    updatedAt: now,
  }
  return {
    ...board,
    cards: { ...board.cards, [card.id]: card },
    columns: board.columns.map((c) =>
      c.id === colId ? { ...c, cardIds: [...c.cardIds, card.id] } : c
    ),
  }
}

function simulateDeleteCard(board: Board, colId: string, cardId: string): Board {
  const updatedCards = { ...board.cards }
  delete updatedCards[cardId]
  return {
    ...board,
    cards: updatedCards,
    columns: board.columns.map((c) =>
      c.id === colId ? { ...c, cardIds: c.cardIds.filter((id) => id !== cardId) } : c
    ),
  }
}

describe('Board operations', () => {
  let board: Board

  beforeEach(() => {
    board = createDefaultBoard()
  })

  it('createDefaultBoard returns valid board', () => {
    expect(board.columns.length).toBeGreaterThan(0)
    expect(Object.keys(board.cards).length).toBeGreaterThan(0)
    expect(board.id).toBeTruthy()
    expect(board.name).toBeTruthy()
  })

  it('all column cardIds reference existing cards', () => {
    board.columns.forEach((col) => {
      col.cardIds.forEach((cardId) => {
        expect(board.cards[cardId]).toBeDefined()
      })
    })
  })

  it('simulateAddCard increases card count', () => {
    const colId = board.columns[0].id
    const before = Object.keys(board.cards).length
    const updated = simulateAddCard(board, colId, 'New Task')
    expect(Object.keys(updated.cards).length).toBe(before + 1)
    expect(updated.columns[0].cardIds.length).toBe(board.columns[0].cardIds.length + 1)
  })

  it('simulateDeleteCard removes card from board and column', () => {
    const col = board.columns[0]
    const cardId = col.cardIds[0]
    const updated = simulateDeleteCard(board, col.id, cardId)
    expect(updated.cards[cardId]).toBeUndefined()
    expect(updated.columns[0].cardIds).not.toContain(cardId)
  })

  it('analytics reflect added cards', () => {
    const colId = board.columns[0].id
    const updated = simulateAddCard(board, colId, 'Analytics Test')
    const stats = computeAnalytics(updated)
    expect(stats.total).toBe(computeAnalytics(board).total + 1)
  })

  it('column WIP limit detection', () => {
    const col = board.columns.find((c) => c.wipLimit !== null)
    if (col) {
      expect(col.wipLimit).toBeGreaterThan(0)
    }
  })

  it('default labels exist', () => {
    expect(board.labels.length).toBeGreaterThan(0)
    board.labels.forEach((l) => {
      expect(l.id).toBeTruthy()
      expect(l.name).toBeTruthy()
      expect(l.color).toMatch(/^#[0-9a-f]{6}$/i)
    })
  })
})
