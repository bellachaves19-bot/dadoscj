import { performanceJuizes } from '../data/fius-data'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
  ScatterChart, Scatter, ReferenceLine,
} from 'recharts'
import { clsx } from 'clsx'

const TOOLTIP = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null
  const d = payload[0]?.payload ?? payload[0]
  return (
    <div className="bg-gray-900 border border-white/10 rounded-lg p-3 text-xs">
      <div className="font-bold text-white">{d.juiz}</div>
      <div className="text-gray-400">{d.tribunal} · {d.area}</div>
      <div className="mt-1">
        <span className="text-emerald-400">Fav: {(d.taxaFavoravel * 100).toFixed(0)}%</span>
        {' · '}
        <span className="text-blue-400">{d.processos} proc.</span>
        {' · '}
        <span className="text-amber-400">{d.tempoMedioMeses}m</span>
      </div>
    </div>
  )
}

export default function Juizes() {
  const sorted = [...performanceJuizes].sort((a, b) => b.taxaFavoravel - a.taxaFavoravel)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-black text-white">Performance de Juízes</h2>
        <p className="text-gray-400 text-sm mt-1">
          {performanceJuizes.length} magistrados mapeados · baseado em histórico de decisões FIUS
        </p>
      </div>

      {/* cards dos juízes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {sorted.map((j, i) => {
          const cor = j.taxaFavoravel >= 0.7 ? '#22c55e' : j.taxaFavoravel >= 0.55 ? '#f59e0b' : '#ef4444'
          return (
            <div key={j.juiz} className="glass rounded-xl p-5 border border-white/5 card-hover">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500 w-4 font-bold">#{i + 1}</span>
                    <h3 className="font-bold text-white">{j.juiz}</h3>
                  </div>
                  <div className="text-xs text-gray-400 mt-0.5 ml-6">{j.tribunal} · {j.area}</div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black" style={{ color: cor }}>{(j.taxaFavoravel * 100).toFixed(0)}%</div>
                  <div className="text-xs text-gray-400">favorável</div>
                </div>
              </div>

              {/* barra visual */}
              <div className="h-2 bg-gray-800 rounded-full overflow-hidden mb-3">
                <div className="h-full rounded-full transition-all" style={{ width: `${j.taxaFavoravel * 100}%`, background: cor }} />
              </div>

              <div className="grid grid-cols-3 gap-3 text-center">
                <div>
                  <div className="text-blue-400 font-bold text-sm">{j.processos}</div>
                  <div className="text-gray-500 text-xs">Processos</div>
                </div>
                <div>
                  <div className="text-amber-400 font-bold text-sm">{j.tempoMedioMeses}m</div>
                  <div className="text-gray-500 text-xs">Tempo médio</div>
                </div>
                <div>
                  <div className="font-bold text-sm" style={{ color: cor }}>{j.area}</div>
                  <div className="text-gray-500 text-xs">Área</div>
                </div>
              </div>

              {/* badge de velocidade */}
              <div className="mt-3 flex gap-2">
                <span className={clsx('text-xs px-2 py-0.5 rounded-full font-semibold',
                  j.tempoMedioMeses <= 12 ? 'bg-emerald-500/15 text-emerald-300' :
                  j.tempoMedioMeses <= 20 ? 'bg-amber-500/15 text-amber-300' :
                  'bg-red-500/15 text-red-300',
                )}>
                  {j.tempoMedioMeses <= 12 ? '⚡ Rápido' : j.tempoMedioMeses <= 20 ? '~ Médio' : '🐢 Lento'}
                </span>
                <span className={clsx('text-xs px-2 py-0.5 rounded-full font-semibold',
                  j.taxaFavoravel >= 0.7 ? 'bg-emerald-500/15 text-emerald-300' :
                  j.taxaFavoravel >= 0.55 ? 'bg-amber-500/15 text-amber-300' :
                  'bg-red-500/15 text-red-300',
                )}>
                  {j.taxaFavoravel >= 0.7 ? '✓ Favorável ao cliente' : j.taxaFavoravel >= 0.55 ? '~ Neutro' : '✗ Desfavorável'}
                </span>
              </div>
            </div>
          )
        })}
      </div>

      {/* Scatter taxa x tempo */}
      <div className="glass rounded-xl p-5 border border-white/5">
        <h3 className="font-bold text-white mb-1">Taxa Favorável × Tempo Médio de Decisão</h3>
        <p className="text-xs text-gray-400 mb-4">Quadrante ideal: alta taxa, baixo tempo (canto superior esquerdo)</p>
        <ResponsiveContainer width="100%" height={300}>
          <ScatterChart margin={{ left: 20, bottom: 20 }}>
            <XAxis
              type="number" dataKey="tempoMedioMeses" name="Tempo (meses)"
              label={{ value: 'Tempo médio (meses)', position: 'bottom', fill: '#6b7280', fontSize: 11 }}
              tick={{ fill: '#6b7280', fontSize: 10 }} tickLine={false} axisLine={false}
            />
            <YAxis
              type="number" dataKey="taxaFavoravel" name="Taxa Favorável"
              tickFormatter={v => `${Math.round(v * 100)}%`} domain={[0.3, 1]}
              tick={{ fill: '#6b7280', fontSize: 10 }} tickLine={false} axisLine={false}
            />
            <Tooltip content={<TOOLTIP />} />
            <ReferenceLine y={0.6} stroke="rgba(255,255,255,0.1)" strokeDasharray="4 4" />
            <ReferenceLine x={18} stroke="rgba(255,255,255,0.1)" strokeDasharray="4 4" />
            <Scatter data={performanceJuizes} r={10}>
              {performanceJuizes.map((j, i) => (
                <Cell key={i} fill={j.taxaFavoravel >= 0.7 ? '#22c55e' : j.taxaFavoravel >= 0.55 ? '#f59e0b' : '#ef4444'} fillOpacity={0.8} />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      {/* Barra comparativa */}
      <div className="glass rounded-xl p-5 border border-white/5">
        <h3 className="font-bold text-white mb-4">Ranking — Taxa de Decisão Favorável</h3>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={sorted} layout="vertical" margin={{ left: 90 }}>
            <XAxis type="number" domain={[0, 1]} tickFormatter={v => `${Math.round(v * 100)}%`} tick={{ fill: '#6b7280', fontSize: 10 }} tickLine={false} axisLine={false} />
            <YAxis type="category" dataKey="juiz" tick={{ fill: '#9ca3af', fontSize: 10 }} tickLine={false} axisLine={false} width={95} />
            <Tooltip content={<TOOLTIP />} />
            <Bar dataKey="taxaFavoravel" name="Taxa Favorável" radius={[0, 4, 4, 0]}>
              {sorted.map((j, i) => (
                <Cell key={i} fill={j.taxaFavoravel >= 0.7 ? '#22c55e' : j.taxaFavoravel >= 0.55 ? '#f59e0b' : '#ef4444'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
