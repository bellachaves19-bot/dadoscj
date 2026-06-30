import { clsx } from 'clsx'

type View = 'overview' | 'clientes' | 'predicao' | 'estados' | 'juizes' | 'areas' | 'timeline'

const items: { id: View; label: string; icon: string }[] = [
  { id: 'overview', label: 'Visão Geral', icon: '◈' },
  { id: 'clientes', label: 'Clientes', icon: '⬡' },
  { id: 'predicao', label: 'Predição IA', icon: '⚡' },
  { id: 'estados', label: 'Por Estado', icon: '🗺' },
  { id: 'juizes', label: 'Juízes', icon: '⚖' },
  { id: 'areas', label: 'Áreas do Direito', icon: '§' },
  { id: 'timeline', label: 'Evolução', icon: '↗' },
]

interface Props {
  active: View
  onChange: (v: View) => void
}

export default function Sidebar({ active, onChange }: Props) {
  return (
    <aside className="w-52 flex-shrink-0 flex flex-col glass border-r border-white/5 min-h-screen">
      <div className="p-5 border-b border-white/5">
        <div className="text-xl font-black gradient-text tracking-tight">FIUS</div>
        <div className="text-xs text-gray-500 mt-0.5">Jurimetria & Predição</div>
      </div>

      <nav className="flex-1 p-3 space-y-0.5">
        {items.map(item => (
          <button
            key={item.id}
            onClick={() => onChange(item.id)}
            className={clsx(
              'w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center gap-3',
              active === item.id
                ? 'bg-blue-600/25 text-blue-300 border border-blue-500/30'
                : 'text-gray-400 hover:text-white hover:bg-white/5',
            )}
          >
            <span className="text-base">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-white/5">
        <div className="glass-blue rounded-lg p-3">
          <div className="text-xs font-bold text-blue-300 mb-1">FIUS-Pred v2.4</div>
          <div className="text-xs text-gray-400">Modelo IA ativo</div>
          <div className="mt-2 flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-emerald-400">84.7% acurácia</span>
          </div>
        </div>
      </div>
    </aside>
  )
}
