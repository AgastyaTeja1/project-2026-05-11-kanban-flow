import { Board, Label } from '../types'

export const DEFAULT_LABELS: Label[] = [
  { id: 'l1', name: 'Bug', color: '#ef4444' },
  { id: 'l2', name: 'Feature', color: '#8b5cf6' },
  { id: 'l3', name: 'Design', color: '#ec4899' },
  { id: 'l4', name: 'Backend', color: '#f97316' },
  { id: 'l5', name: 'Frontend', color: '#06b6d4' },
  { id: 'l6', name: 'Docs', color: '#84cc16' },
]

export const COLUMN_COLORS = [
  '#6366f1',
  '#8b5cf6',
  '#ec4899',
  '#f97316',
  '#06b6d4',
  '#10b981',
  '#eab308',
  '#ef4444',
]

export function createDefaultBoard(): Board {
  const now = new Date().toISOString()
  return {
    id: crypto.randomUUID(),
    name: 'My First Board',
    description: 'A sample Kanban board to get you started',
    labels: DEFAULT_LABELS,
    createdAt: now,
    updatedAt: now,
    columns: [
      {
        id: crypto.randomUUID(),
        title: 'Backlog',
        cardIds: ['c1', 'c2'],
        wipLimit: null,
        color: '#6366f1',
      },
      {
        id: crypto.randomUUID(),
        title: 'In Progress',
        cardIds: ['c3'],
        wipLimit: 3,
        color: '#8b5cf6',
      },
      {
        id: crypto.randomUUID(),
        title: 'Review',
        cardIds: [],
        wipLimit: 2,
        color: '#ec4899',
      },
      {
        id: crypto.randomUUID(),
        title: 'Done',
        cardIds: ['c4'],
        wipLimit: null,
        color: '#10b981',
      },
    ],
    cards: {
      c1: {
        id: 'c1',
        title: 'Set up project repository',
        description: 'Initialize git repo, set up CI/CD pipeline, add README.',
        priority: 'high',
        labels: ['l2'],
        dueDate: null,
        checklist: [
          { id: 'ci1', text: 'Create repo', done: true },
          { id: 'ci2', text: 'Add CI workflow', done: false },
        ],
        createdAt: now,
        updatedAt: now,
      },
      c2: {
        id: 'c2',
        title: 'Design system color palette',
        description: 'Choose primary, secondary, and accent colors for the app.',
        priority: 'medium',
        labels: ['l3'],
        dueDate: new Date(Date.now() + 7 * 86400000).toISOString(),
        checklist: [],
        createdAt: now,
        updatedAt: now,
      },
      c3: {
        id: 'c3',
        title: 'Build drag-and-drop Kanban',
        description: 'Implement column and card drag-and-drop with @dnd-kit.',
        priority: 'urgent',
        labels: ['l2', 'l5'],
        dueDate: new Date(Date.now() + 2 * 86400000).toISOString(),
        checklist: [
          { id: 'ci3', text: 'Column DnD', done: true },
          { id: 'ci4', text: 'Card DnD', done: true },
          { id: 'ci5', text: 'Cross-column DnD', done: false },
        ],
        createdAt: now,
        updatedAt: now,
      },
      c4: {
        id: 'c4',
        title: 'Write unit tests',
        description: 'Test store actions, utility functions, and components.',
        priority: 'low',
        labels: ['l2'],
        dueDate: null,
        checklist: [],
        createdAt: now,
        updatedAt: now,
      },
    },
  }
}
