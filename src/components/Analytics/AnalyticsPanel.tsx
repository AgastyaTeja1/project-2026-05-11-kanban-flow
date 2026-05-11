import { motion } from 'framer-motion'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts'
import { AlertCircle, Clock, CheckCircle2, Layers, TrendingUp } from 'lucide-react'
import { Board } from '../../types'
import { computeAnalytics } from '../../lib/utils'

type Props = { board: Board }

const PRIORITY_COLORS_MAP = {
  urgent: '#ef4444',
  high: '#f97316',
  medium: '#eab308',
  low: '#22c55e',
}

export function AnalyticsPanel({ board }: Props) {
  const stats = computeAnalytics(board)

  const pieData = Object.entries(stats.byPriority)
    .filter(([, count]) => count > 0)
    .map(([name, value]) => ({ name, value }))

  const barData = Object.entries(stats.byColumn).map(([name, value]) => ({ name, value }))

  const statCards = [
    { label: 'Total Cards', value: stats.total, icon: Layers, color: 'text-primary-400' },
    { label: 'Overdue', value: stats.overdue, icon: AlertCircle, color: 'text-red-400' },
    { label: 'Due Soon', value: stats.dueSoon, icon: Clock, color: 'text-yellow-400' },
    { label: 'Completion', value: `${stats.completionRate}%`, icon: CheckCircle2, color: 'text-green-400' },
  ]

  return (
    <div className="space-y-6 p-1">
      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {statCards.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm p-4"
          >
            <s.icon size={18} className={s.color} />
            <p className="mt-2 text-2xl font-bold text-white">{s.value}</p>
            <p className="text-xs text-gray-500">{s.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Bar chart */}
        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp size={16} className="text-primary-400" />
            <h3 className="text-sm font-semibold text-white">Cards by Column</h3>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={barData}>
              <XAxis dataKey="name" tick={{ fill: '#9ca3af', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#9ca3af', fontSize: 11 }} axisLine={false} tickLine={false} allowDecimals={false} />
              <Tooltip
                contentStyle={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8 }}
                labelStyle={{ color: '#f9fafb' }}
                itemStyle={{ color: '#0ea5e9' }}
              />
              <Bar dataKey="value" fill="#0ea5e9" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie chart */}
        <div className="rounded-xl border border-white/10 bg-white/5 p-4">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle size={16} className="text-primary-400" />
            <h3 className="text-sm font-semibold text-white">Cards by Priority</h3>
          </div>
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={65}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {pieData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={PRIORITY_COLORS_MAP[entry.name as keyof typeof PRIORITY_COLORS_MAP]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8 }}
                  itemStyle={{ color: '#f9fafb' }}
                />
                <Legend
                  iconType="circle"
                  iconSize={8}
                  formatter={(value) => <span style={{ color: '#9ca3af', fontSize: 11 }}>{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-40 items-center justify-center text-gray-600 text-sm">
              No cards yet
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
