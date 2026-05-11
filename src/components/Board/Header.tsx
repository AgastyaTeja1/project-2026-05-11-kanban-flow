import { Moon, Sun, Kanban } from 'lucide-react'
import { useKanbanStore } from '../../store'

export function Header() {
  const theme = useKanbanStore((s) => s.theme)
  const toggleTheme = useKanbanStore((s) => s.toggleTheme)

  return (
    <header className="flex items-center justify-between border-b border-white/10 px-6 py-3 bg-white/5 backdrop-blur-xl">
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary-400 to-primary-600 shadow-lg shadow-primary-500/25">
          <Kanban size={18} className="text-white" />
        </div>
        <span className="text-lg font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          KanbanFlow
        </span>
      </div>
      <button
        onClick={toggleTheme}
        className="rounded-xl border border-white/10 p-2 text-gray-400 hover:bg-white/10 hover:text-white transition-all active:scale-95"
        aria-label="Toggle theme"
      >
        {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
      </button>
    </header>
  )
}
