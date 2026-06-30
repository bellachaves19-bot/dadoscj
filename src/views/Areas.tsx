import { distribuicaoPorArea } from '../data/fius-data'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, Radar,
} from 'recharts'

const TOOLTIP = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-gray-900 border border-white/10 rounded-lg p-3 text-xs">
      <div className="font-bold text-white mb-1">{label}</div>
      {payload.map((p: any) => (
        <div key={p.name} style={{ color: p.fill }} className="flex gap-2">
          <span>{p.name}:</span><span className="font-bold">{p.value?.toLocaleString('pt-BR')}</span>
        </div>
      ))}
    </div>
  )
}

const areaIcons: Record<string, string> = {
  Cível: '⚖',
  Trabalhista: '👷',
  Tributário: '🏛',
  Empresarial: '🏢',
  Consumidor: '🛒',
  Ambiental: '🌿',
  Previdenciário: '🏥',
  Penal: '🔒',
}

export default function Areas() {
  const sorted = [...distribuicaoPorArea].sort((a, b) => b.total - a.total)
  const totalGeral = distribuicaoPorArea.reduce((a, d) => a + d.total, 0)

  const radarData = distribuicaoPorArea.map(d => ({
    subject: d.area,
    Procedentes: Math.round((d.procedentes / d.total) * 100),
  }))

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-black text-white">Áreas do Direito</h2>
        <p className="text-gray-400 text-sm mt-1">
          {totalGeral.toLocaleString('pt-BR')} processos em {distribuicaoPorArea.length} áreas
        </p>
      </div>

      {/* Cards por área */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {sorted.map(d => {
          const taxaP = ((d.procedentes / d.total) * 100)
          const cor = taxaP >= 55 ? '#22c55e' : taxaP >= 45 ? '#f59e0b' : '#ef4444'
          return (
            <div key={d.area} className="glass rounded-xl p-4 border border-white/5 card-hover">
              <div className="text-2xl mb-2">{areaIcons[d.area] ?? '§'}</div>
              <h3 className="font-bold text-white text-sm">{d.area}</h3>
              <div className="text-2xl font-black text-blue-400 mt-1">{d.total.toLocaleString('pt-BR')}</div>
              <div className="text-xs text-gray-400 mb-2">{((d.total / totalGeral) * 100).toFixed(1)}% do total</div>

              <div className="flex h-1.5 rounded-full overflow-hidden gap-0.5">
                <div className="bg-emerald-500" style={{ width: `${(d.procedentes / d.total) * 100}%` }} />
                <div className="bg-amber-500" style={{ width: '4%' }} />
                <div className="bg-red-500" style={{ width: `${(d.improcedentes / d.total) * 100}%` }} />
                <div className="bg-blue-500" style={{ width: `${(d.emAndamento / d.total) * 100}%` }} />
              </div>

              <div className="mt-2 flex justify-between text-xs">
                <span style={{ color: cor }} className="font-bold">{taxaP.toFixed(0)}%</span>
                <span className="text-gray-400">êxito</span>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Radar */}
        <div className="glass rounded-xl p-5 border border-white/5">
          <h3 className="font-bold text-white mb-1">Taxa de Êxito por Área</h3>
          <p className="text-xs text-gray-400 mb-2">% de procedência por matéria</p>
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(255,255,255,0.08)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: '#9ca3af', fontSize: 11 }} />
              <Radar dataKey="Procedentes" fill="rgba(34,197,94,0.2)" stroke="#22c55e" strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* tabela detalhada */}
        <div className="glass rounded-xl p-5 border border-white/5">
          <h3 className="font-bold text-white mb-4">Detalhamento por Área</h3>
          <div className="space-y-3">
            {sorted.map(d => {
              const taxaP = ((d.procedentes / d.total) * 100)
              const cor = taxaP >= 55 ? '#22c55e' : taxaP >= 45 ? '#f59e0b' : '#ef4444'
              return (
                <div key={d.area}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-gray-300 font-medium">{areaIcons[d.area]} {d.area}</span>
                    <div className="flex gap-4">
                      <span className="text-emerald-400">{d.procedentes} proc.</span>
                      <span className="text-red-400">{d.improcedentes} improc.</span>
                      <span style={{ color: cor }} className="font-bold">{taxaP.toFixed(0)}%</span>
                    </div>
                  </div>
                  <div className="flex h-1.5 rounded-full overflow-hidden gap-0.5">
                    <div className="bg-emerald-500" style={{ width: `${(d.procedentes / d.total) * 100}%` }} />
                    <div className="bg-amber-500" style={{ width: '4%' }} />
                    <div className="bg-red-500" style={{ width: `${(d.improcedentes / d.total) * 100}%` }} />
                    <div className="bg-blue-500" style={{ width: `${(d.emAndamento / d.total) * 100}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Stacked bar */}
      <div className="glass rounded-xl p-5 border border-white/5">
        <h3 className="font-bold text-white mb-4">Volume × Resultado por Área</h3>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={sorted} margin={{ bottom: 10 }}>
            <XAxis dataKey="area" tick={{ fill: '#9ca3af', fontSize: 10 }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fill: '#6b7280', fontSize: 10 }} tickLine={false} axisLine={false} />
            <Tooltip content={<TOOLTIP />} />
            <Bar dataKey="procedentes" name="Procedentes" stackId="a" fill="#22c55e" />
            <Bar dataKey="parcialmenteProcedentes" name="Parciais" stackId="a" fill="#f59e0b" />
            <Bar dataKey="improcedentes" name="Improcedentes" stackId="a" fill="#ef4444" />
            <Bar dataKey="emAndamento" name="Em Andamento" stackId="a" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
