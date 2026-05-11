import { useEffect } from 'react'
import { useKanbanStore } from './store'
import { useActiveBoard } from './hooks/useActiveBoard'
import { Header } from './components/Board/Header'
import { BoardSidebar } from './components/Board/BoardSidebar'
import { BoardView } from './components/Board/BoardView'

export default function App() {
  const theme = useKanbanStore((s) => s.theme)
  const boards = useKanbanStore((s) => s.boards)
  const activeBoardId = useKanbanStore((s) => s.activeBoardId)
  const setActiveBoard = useKanbanStore((s) => s.setActiveBoard)
  const addBoard = useKanbanStore((s) => s.addBoard)
  const deleteBoard = useKanbanStore((s) => s.deleteBoard)
  const activeBoard = useActiveBoard()

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  return (
    <div className="flex h-screen flex-col bg-gray-950 text-white overflow-hidden">
      {/* Gradient background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-primary-600/20 blur-3xl" />
        <div className="absolute top-1/2 right-0 h-80 w-80 rounded-full bg-purple-600/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-64 w-64 rounded-full bg-pink-600/10 blur-3xl" />
      </div>

      <div className="relative flex flex-col h-full">
        <Header />
        <div className="flex flex-1 min-h-0">
          {/* Sidebar */}
          <aside className="w-56 flex-shrink-0 border-r border-white/10 bg-white/2 overflow-y-auto">
            <BoardSidebar
              boards={boards}
              activeBoardId={activeBoardId}
              onSelect={setActiveBoard}
              onAdd={addBoard}
              onDelete={deleteBoard}
            />
          </aside>

          {/* Main board area */}
          <main className="flex-1 min-w-0 overflow-hidden">
            {activeBoard ? (
              <BoardView board={activeBoard} />
            ) : (
              <div className="flex h-full items-center justify-center text-gray-600">
                <p>Select or create a board to get started</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}
