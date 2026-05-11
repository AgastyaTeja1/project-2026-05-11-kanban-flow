import { useKanbanStore } from '../store'
import { Board } from '../types'

export function useActiveBoard(): Board | undefined {
  const boards = useKanbanStore((s) => s.boards)
  const activeBoardId = useKanbanStore((s) => s.activeBoardId)
  const id = activeBoardId ?? boards[0]?.id
  return boards.find((b) => b.id === id)
}
