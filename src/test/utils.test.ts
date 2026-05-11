import { describe, it, expect } from 'vitest'
import { isOverdue, isDueSoon, daysUntilDue, cn, computeAnalytics } from '../lib/utils'
import { createDefaultBoard } from '../lib/defaults'
import { addDays, subDays } from 'date-fns'

describe('cn()', () => {
  it('joins classes', () => {
    expect(cn('a', 'b', 'c')).toBe('a b c')
  })
  it('filters falsy values', () => {
    expect(cn('a', false, null, undefined, 'b')).toBe('a b')
  })
  it('returns empty string for all falsy', () => {
    expect(cn(false, null, undefined)).toBe('')
  })
})

describe('isOverdue()', () => {
  it('returns false for null', () => {
    expect(isOverdue(null)).toBe(false)
  })
  it('returns true for past date', () => {
    const past = subDays(new Date(), 1).toISOString()
    expect(isOverdue(past)).toBe(true)
  })
  it('returns false for future date', () => {
    const future = addDays(new Date(), 1).toISOString()
    expect(isOverdue(future)).toBe(false)
  })
})

describe('isDueSoon()', () => {
  it('returns false for null', () => {
    expect(isDueSoon(null)).toBe(false)
  })
  it('returns true for due in 2 days (within default 3)', () => {
    const soon = addDays(new Date(), 2).toISOString()
    expect(isDueSoon(soon)).toBe(true)
  })
  it('returns false for due in 5 days (beyond default 3)', () => {
    const later = addDays(new Date(), 5).toISOString()
    expect(isDueSoon(later)).toBe(false)
  })
  it('returns false for overdue', () => {
    const past = subDays(new Date(), 1).toISOString()
    expect(isDueSoon(past)).toBe(false)
  })
})

describe('daysUntilDue()', () => {
  it('returns positive number for future date', () => {
    const future = addDays(new Date(), 5).toISOString()
    expect(daysUntilDue(future)).toBeGreaterThan(0)
  })
  it('returns negative for past date', () => {
    const past = subDays(new Date(), 3).toISOString()
    expect(daysUntilDue(past)).toBeLessThan(0)
  })
})

describe('computeAnalytics()', () => {
  it('computes correct total', () => {
    const board = createDefaultBoard()
    const stats = computeAnalytics(board)
    expect(stats.total).toBe(Object.values(board.cards).length)
  })

  it('byColumn sums match total', () => {
    const board = createDefaultBoard()
    const stats = computeAnalytics(board)
    const colSum = Object.values(stats.byColumn).reduce((a, b) => a + b, 0)
    expect(colSum).toBe(stats.total)
  })

  it('completionRate is between 0 and 100', () => {
    const board = createDefaultBoard()
    const stats = computeAnalytics(board)
    expect(stats.completionRate).toBeGreaterThanOrEqual(0)
    expect(stats.completionRate).toBeLessThanOrEqual(100)
  })

  it('overdue count is non-negative', () => {
    const board = createDefaultBoard()
    const stats = computeAnalytics(board)
    expect(stats.overdue).toBeGreaterThanOrEqual(0)
  })

  it('byPriority counts are non-negative', () => {
    const board = createDefaultBoard()
    const stats = computeAnalytics(board)
    Object.values(stats.byPriority).forEach((count) => {
      expect(count).toBeGreaterThanOrEqual(0)
    })
  })
})
