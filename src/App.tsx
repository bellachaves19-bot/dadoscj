import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Overview from './views/Overview'
import Clientes from './views/Clientes'
import Predicao from './views/Predicao'
import Estados from './views/Estados'
import Juizes from './views/Juizes'
import Areas from './views/Areas'
import Timeline from './views/Timeline'
import { kpiGerais } from './data/fius-data'

type View = 'overview' | 'clientes' | 'predicao' | 'estados' | 'juizes' | 'areas' | 'timeline'

const viewComponents: Record<View, React.ComponentType> = {
  overview: Overview,
  clientes: Clientes,
  predicao: Predicao,
  estados: Estados,
  juizes: Juizes,
  areas: Areas,
  timeline: Timeline,
}

const viewTitles: Record<View, string> = {
  overview: 'Visão Geral',
  clientes: 'Clientes',
  predicao: 'Predição IA',
  estados: 'Por Estado',
  juizes: 'Juízes',
  areas: 'Áreas',
  timeline: 'Evolução',
}

export default function App() {
  const [view, setView] = useState<View>('overview')
  const Component = viewComponents[view]

  return (
    <div className="flex min-h-screen bg-gray-950">
      <Sidebar active={view} onChange={(v) => setView(v as View)} />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="glass border-b border-white/5 px-6 py-3 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <h1 className="text-sm font-semibold text-white">{viewTitles[view]}</h1>
            <span className="text-gray-600 text-xs">·</span>
            <span className="text-xs text-gray-400">FIUS · Jurimetria & Predição</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 glass-blue rounded-lg px-3 py-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs text-blue-300 font-semibold">
                {kpiGerais.totalProcessos.toLocaleString('pt-BR')} processos
              </span>
            </div>
            <div className="glass rounded-lg px-3 py-1.5">
              <span className="text-xs text-gray-400">Última atualização: </span>
              <span className="text-xs text-white font-semibold">Jun 2025</span>
            </div>
          </div>
        </header>

        {/* Conteúdo */}
        <main className="flex-1 overflow-y-auto p-6">
          <Component />
        </main>
      </div>
    </div>
  )
}
