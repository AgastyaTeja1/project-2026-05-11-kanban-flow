# KanbanFlow

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat-square&logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06B6D4?style=flat-square&logo=tailwindcss)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

> Beautiful drag-and-drop Kanban board with multi-board support, card analytics, WIP limits, and dark mode — all in your browser, zero backend required.

---

## Problem Statement

Managing tasks visually is one of the most effective productivity techniques, yet most Kanban tools are either too bloated (Jira), require accounts (Trello), or are too bare-bones to be genuinely useful. Teams and individuals lose hours switching between tools that don't fit their workflow.

KanbanFlow fills the gap: a **fully-featured, production-quality Kanban board** that runs entirely in the browser. No sign-up, no server, no database — just open it and start organizing. All state is persisted in localStorage with zero configuration. The UI is designed to delight, with smooth drag-and-drop, glassmorphism panels, and real analytics built in.

Whether you're a solo developer tracking a side project, a small team planning a sprint, or anyone who thinks better visually — KanbanFlow is the board that gets out of your way.

---

## Features

- **Multi-board support** — create unlimited boards, switch instantly, delete with one click
- **Drag-and-drop** — reorder cards within columns and move them across columns; drag columns to reorganize the board
- **Card details** — rich editor with title, description (multi-line), priority badge, labels, due date, and checklist items
- **Priority system** — four levels (Low / Medium / High / Urgent) with color-coded badges
- **Label tagging** — color-coded labels per board to categorize cards at a glance
- **WIP limits** — set per-column work-in-progress limits; the count turns red when exceeded
- **Due date tracking** — cards show due dates with "due soon" (yellow) and "overdue" (red) indicators
- **Board analytics** — modal dashboard with bar chart (cards per column), donut chart (priority distribution), and stat cards for total, overdue, due-soon, and completion rate
- **Export to JSON** — download any board as a structured JSON file for backup or migration
- **Dark mode** — full dark/light theme toggle, persisted across sessions
- **Glassmorphism UI** — frosted-glass panels, gradient accents, smooth Framer Motion animations, and micro-interactions on every interactive element
- **Zero backend** — all data lives in localStorage; no account, no server, no network requests

---

## Tech Stack

| Technology | Purpose | Why chosen |
|---|---|---|
| React 18 | UI framework | Concurrent features, hooks ecosystem |
| TypeScript 5 (strict) | Type safety | Catch bugs at compile time, great DX |
| Vite 5 | Build tool | Sub-second HMR, fast production builds |
| Tailwind CSS 3 | Styling | Utility-first, dark mode built-in |
| @dnd-kit/core + sortable | Drag-and-drop | Accessible, pointer/touch support, no jQuery |
| Framer Motion | Animations | Declarative, layout animations, spring physics |
| Zustand + persist | State management | Minimal boilerplate, localStorage middleware |
| Recharts | Analytics charts | React-native, composable, responsive |
| date-fns | Date utilities | Tree-shakeable, immutable, no globals |
| Vitest | Testing | Vite-native, fast, Jest-compatible API |
| Docker + serve | Containerization | Single-command production deployment |

---

## Architecture

```
┌─────────────────────────────────────────────────────┐
│                    Browser                          │
│                                                     │
│  ┌──────────────────────────────────────────────┐   │
│  │                    App                       │   │
│  │  ┌────────────┐  ┌────────────────────────┐  │   │
│  │  │  Sidebar   │  │      BoardView         │  │   │
│  │  │            │  │  ┌──────────────────┐  │  │   │
│  │  │ BoardList  │  │  │  DndContext       │  │  │   │
│  │  │ AddBoard   │  │  │  ┌────────────┐  │  │  │   │
│  │  │            │  │  │  │ SortableCol│  │  │  │   │
│  │  └────────────┘  │  │  │ ┌────────┐ │  │  │  │   │
│  │                  │  │  │ │CardItem│ │  │  │  │   │
│  │                  │  │  │ └────────┘ │  │  │  │   │
│  │                  │  │  └────────────┘  │  │  │   │
│  │                  │  └──────────────────┘  │  │   │
│  │                  └────────────────────────┘  │   │
│  └──────────────────────────────────────────────┘   │
│                        │                            │
│              ┌─────────▼──────────┐                 │
│              │   Zustand Store    │                 │
│              │  (persist → LS)    │                 │
│              └────────────────────┘                 │
│                        │                            │
│              ┌─────────▼──────────┐                 │
│              │   localStorage     │                 │
│              │  kanban-flow-      │                 │
│              │    storage         │                 │
│              └────────────────────┘                 │
└─────────────────────────────────────────────────────┘
```

---

## Project Structure

```
kanban-flow/
├── src/
│   ├── components/
│   │   ├── Analytics/
│   │   │   └── AnalyticsPanel.tsx   # Board stats: bar + donut charts
│   │   ├── Board/
│   │   │   ├── BoardSidebar.tsx     # Left nav: board list + create
│   │   │   ├── BoardView.tsx        # Main board with DnD context
│   │   │   └── Header.tsx           # Top bar with logo + theme toggle
│   │   ├── Card/
│   │   │   ├── CardBadge.tsx        # Priority pill badge
│   │   │   ├── CardItem.tsx         # Sortable card tile
│   │   │   └── CardModal.tsx        # Full card editor modal
│   │   ├── Column/
│   │   │   ├── AddCardForm.tsx      # Inline quick-add card form
│   │   │   └── ColumnHeader.tsx     # Column header + SortableColumn wrapper
│   │   └── UI/
│   │       ├── Button.tsx           # Reusable button (4 variants)
│   │       ├── Input.tsx            # Labeled input with error state
│   │       └── Modal.tsx            # Animated dialog with backdrop
│   ├── hooks/
│   │   └── useActiveBoard.ts        # Derived selector for active board
│   ├── lib/
│   │   ├── defaults.ts              # Seed data + column color palette
│   │   └── utils.ts                 # Date helpers, cn(), analytics
│   ├── store/
│   │   └── index.ts                 # Zustand store with all actions
│   ├── test/
│   │   ├── setup.ts                 # jest-dom matchers
│   │   ├── utils.test.ts            # Unit tests for utility functions
│   │   └── store.test.ts            # Board operation tests
│   ├── types/
│   │   └── index.ts                 # All TypeScript types/interfaces
│   ├── App.tsx                      # Root layout: sidebar + board area
│   ├── index.css                    # Tailwind directives + scrollbar styles
│   └── main.tsx                     # React entry point
├── Dockerfile                       # Multi-stage production build
├── docker-compose.yml               # Production: docker-compose up -d
├── docker-compose.dev.yml           # Dev: hot reload on port 5173
├── tailwind.config.js               # Theme extensions + animations
├── tsconfig.json                    # Strict TypeScript config
├── vite.config.ts                   # Vite + Vitest config
├── .env.example                     # Documented env vars
└── .gitignore
```

---

## Quick Start (Docker)

```bash
git clone https://github.com/AgastyaTeja1/project-2026-05-11-kanban-flow.git
cd project-2026-05-11-kanban-flow
cp .env.example .env
docker-compose up -d
```

Open http://localhost:3000

---

## Local Dev Setup

**Prerequisites:** Node.js 20+, npm 9+

```bash
# 1. Clone and enter directory
git clone https://github.com/AgastyaTeja1/project-2026-05-11-kanban-flow.git
cd project-2026-05-11-kanban-flow

# 2. Install dependencies
npm install

# 3. Copy env file
cp .env.example .env

# 4. Start dev server (hot reload)
npm run dev
# → http://localhost:5173

# 5. Run tests
npm test

# 6. Build for production
npm run build
```

---

## Environment Variables

| Variable | Required | Default | Description | Example |
|---|---|---|---|---|
| `VITE_APP_NAME` | No | `KanbanFlow` | App name shown in title | `MyKanban` |
| `VITE_APP_VERSION` | No | `1.0.0` | Version string | `2.0.0` |
| `VITE_STORAGE_KEY` | No | `kanban-flow` | localStorage key prefix | `my-board` |

All variables are prefixed `VITE_` and exposed to the client. Never put secrets here.

---

## API Documentation

KanbanFlow is a fully client-side SPA — there is no HTTP API. All state mutations go through the Zustand store.

### Store Actions

| Action | Parameters | Description |
|---|---|---|
| `addBoard(name, desc)` | `string, string` | Create board with 3 default columns |
| `updateBoard(id, name, desc)` | `string, string, string` | Rename/redescribe board |
| `deleteBoard(id)` | `string` | Delete board and switch to next |
| `setActiveBoard(id)` | `string` | Switch active board |
| `addColumn(boardId, title)` | `string, string` | Append column to board |
| `updateColumn(boardId, colId, title, wip)` | — | Edit column title and WIP limit |
| `deleteColumn(boardId, colId)` | `string, string` | Remove column and its cards |
| `reorderColumns(boardId, colIds)` | `string, string[]` | Reorder columns (DnD) |
| `addCard(boardId, colId, data)` | — | Create card in column |
| `updateCard(boardId, cardId, data)` | — | Partial update card fields |
| `deleteCard(boardId, colId, cardId)` | — | Remove card |
| `moveCard(boardId, from, to, id, idx)` | — | Move card across columns |
| `reorderCards(boardId, colId, ids)` | — | Reorder cards within column |
| `toggleTheme()` | — | Switch light ↔ dark |

---

## Data Schema

All data is stored as a single JSON object in `localStorage['kanban-flow-storage']`.

```
AppState
├── theme: 'light' | 'dark'
├── activeBoardId: string | null
└── boards: Board[]
    ├── id: string (UUID)
    ├── name: string
    ├── description: string
    ├── createdAt: ISO string
    ├── updatedAt: ISO string
    ├── labels: Label[]
    │   ├── id: string
    │   ├── name: string
    │   └── color: string (#hex)
    ├── columns: Column[]
    │   ├── id: string
    │   ├── title: string
    │   ├── cardIds: string[]   ← ordered list of card IDs
    │   ├── wipLimit: number | null
    │   └── color: string (#hex)
    └── cards: Record<string, Card>
        ├── id: string
        ├── title: string
        ├── description: string
        ├── priority: 'low'|'medium'|'high'|'urgent'
        ├── labels: string[]    ← Label IDs
        ├── dueDate: ISO string | null
        ├── checklist: ChecklistItem[]
        │   ├── id: string
        │   ├── text: string
        │   └── done: boolean
        ├── createdAt: ISO string
        └── updatedAt: ISO string

Relationships:
  Board.columns[*].cardIds → Board.cards (keys)
  Card.labels → Board.labels (ids)
```

---

## Deployment Guide

### Railway
```bash
railway login
railway init
railway up
```

### Fly.io
```bash
fly launch
fly deploy
```

### DigitalOcean App Platform
1. Connect GitHub repo
2. Select "Static Site" build type
3. Build command: `npm run build`
4. Output dir: `dist`

### VPS (nginx)
```bash
npm run build
scp -r dist/ user@server:/var/www/kanban-flow/
# nginx: root /var/www/kanban-flow; try_files $uri /index.html;
```

---

## Design System

### Colors
- **Primary**: Sky blue (`#0ea5e9`) — interactive elements, active states
- **Surface**: `rgba(255,255,255,0.05)` — glassmorphism card backgrounds
- **Border**: `rgba(255,255,255,0.10)` — subtle dividers
- **Danger**: Red (`#ef4444`) — destructive actions, overdue indicators
- **Success**: Green (`#22c55e`) — low priority, completion

### Typography
- System font stack via Tailwind default (Inter/system-ui)
- Bold `font-bold` headers, `font-semibold` section labels, `font-medium` interactive text

### UI Trends Implemented
1. **Glassmorphism** — `bg-white/5 backdrop-blur-md border border-white/10` on all panels and cards
2. **Motion UI** — Framer Motion `layout` animations for cards/columns; `AnimatePresence` for mount/unmount; spring-based modal entrance
3. **Micro-interactions** — `active:scale-95` on all buttons; `hover:y(-1)` card lift; menu fade-in transitions
4. **Gradient accents** — header logo gradient, primary button `from-primary-500 to-primary-600`, ambient blobs in background
5. **Dark mode** — full dark theme via Tailwind `dark:` classes, persisted in localStorage
6. **Neubrutalism elements** — strong border on WIP-exceeded count, high-contrast priority badges with solid colors

---

## Performance

- **Bundle size**: ~769 KB JS (227 KB gzip) — primarily Recharts and framer-motion
- **Code splitting**: Production build minified and chunked by Vite/Rollup
- **LocalStorage persistence**: Zustand persist middleware — synchronous, no network round-trips
- **Derived state**: Analytics computed on-demand from store, not stored redundantly
- **DnD performance**: @dnd-kit uses CSS transforms (not layout), minimal repaints during drag

---

## Security

- **No backend** — zero attack surface for SQL injection, auth bypass, SSRF
- **No eval** — TypeScript strict mode prevents dynamic code patterns
- **XSS**: React's JSX escapes all string interpolations by default; no `dangerouslySetInnerHTML`
- **localStorage scope**: Data is origin-scoped by the browser sandbox
- **Input sanitization**: Card titles/descriptions rendered as text nodes, not HTML
- **Environment variables**: `VITE_` prefix exposes only client-safe vars; secrets should never be placed here

---

## Known Limitations

- **No collaboration** — single-user only; no real-time sync between tabs (last write wins)
- **localStorage cap** — browsers limit localStorage to ~5–10 MB; very large boards with many cards may approach this
- **No file attachments** — cards support text/checklist only, not binary uploads
- **No search** — full-text card search not yet implemented
- **No undo/redo** — destructive operations (delete card/column) are immediate
- **No recurring tasks** — due dates are one-off, not repeating

---

## Contributing

1. Fork the repo and create a feature branch: `git checkout -b feat/your-feature`
2. Follow TypeScript strict mode — no `any`, no unused imports
3. Write tests for new utility functions in `src/test/`
4. Run `npm test` and `npm run build` before submitting
5. Open a PR with a clear description of what changed and why

**Coding standards:**
- Functional components only (no class components)
- Zustand actions for all state mutations (no local useState for board data)
- Tailwind for all styles — no inline styles except dynamic values
- Short, named exports (no default exports except page-level components)

---

## License

MIT © 2026 Daily Project Builder
