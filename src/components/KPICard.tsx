import { ReactNode } from 'react'
import { clsx } from 'clsx'

interface Props {
  title: string
  value: string
  sub?: string
  icon: ReactNode
  trend?: { value: string; positive: boolean }
  color?: 'blue' | 'green' | 'red' | 'purple' | 'amber' | 'cyan'
}

const colorMap = {
  blue: { border: 'border-blue-500/30', icon: 'bg-blue-500/15 text-blue-400', text: 'text-blue-400' },
  green: { border: 'border-emerald-500/30', icon: 'bg-emerald-500/15 text-emerald-400', text: 'text-emerald-400' },
  red: { border: 'border-red-500/30', icon: 'bg-red-500/15 text-red-400', text: 'text-red-400' },
  purple: { border: 'border-purple-500/30', icon: 'bg-purple-500/15 text-purple-400', text: 'text-purple-400' },
  amber: { border: 'border-amber-500/30', icon: 'bg-amber-500/15 text-amber-400', text: 'text-amber-400' },
  cyan: { border: 'border-cyan-500/30', icon: 'bg-cyan-500/15 text-cyan-400', text: 'text-cyan-400' },
}

export default function KPICard({ title, value, sub, icon, trend, color = 'blue' }: Props) {
  const c = colorMap[color]
  return (
    <div className={clsx('glass rounded-xl p-5 card-hover border', c.border)}>
      <div className="flex items-start justify-between mb-3">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">{title}</span>
        <div className={clsx('w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0', c.icon)}>
          {icon}
        </div>
      </div>
      <div className={clsx('text-3xl font-black mb-1', c.text)}>{value}</div>
      <div className="flex items-center gap-2">
        {sub && <span className="text-xs text-gray-500">{sub}</span>}
        {trend && (
          <span className={clsx('text-xs font-semibold', trend.positive ? 'text-emerald-400' : 'text-red-400')}>
            {trend.positive ? '↑' : '↓'} {trend.value}
          </span>
        )}
      </div>
    </div>
  )
}
