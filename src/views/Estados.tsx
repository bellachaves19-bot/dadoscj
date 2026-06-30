import { processosPorEstado } from '../data/fius-data'
import MapaBrasil from '../components/MapaBrasil'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from 'recharts'

const CUSTOM_TOOLTIP = ({ active, payload, label }: any) => {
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

export default function Estados() {
  const totalGeral = processosPorEstado.reduce((a, e) => a + e.total, 0)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-black text-white">Distribuição por Estado</h2>
        <p className="text-gray-400 text-sm mt-1">
          {totalGeral.toLocaleString('pt-BR')} processos em {processosPorEstado.length - 1} estados + outros
        </p>
      </div>

      {/* destaque MG */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {processosPorEstado.slice(0, 4).map(e => {
          const taxaP = ((e.procedentes / e.total) * 100).toFixed(1)
          return (
            <div key={e.sigla} className="glass rounded-xl p-4 border border-white/5 card-hover">
              <div className="flex items-start justify-between mb-2">
                <span className="text-2xl font-black text-white">{e.sigla}</span>
                <div className="text-right">
                  <div className="text-xl font-black text-blue-400">{e.total.toLocaleString('pt-BR')}</div>
                  <div className="text-xs text-gray-400">processos</div>
                </div>
              </div>
              <div className="text-xs text-gray-400 mb-2">{e.estado}</div>
              <div className="flex h-1.5 rounded-full overflow-hidden gap-0.5 mb-2">
                <div className="bg-emerald-500" style={{ width: `${(e.procedentes / e.total) * 100}%` }} />
                <div className="bg-red-500" style={{ width: `${(e.improcedentes / e.total) * 100}%` }} />
                <div className="bg-blue-500" style={{ width: `${(e.emAndamento / e.total) * 100}%` }} />
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-emerald-400 font-bold">{taxaP}% êxito</span>
                <span className="text-gray-400">{((e.total / totalGeral) * 100).toFixed(0)}% do total</span>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <MapaBrasil />

        {/* ranking tabela */}
        <div className="glass rounded-xl p-5 border border-white/5">
          <h3 className="font-bold text-white mb-4">Ranking por Volume</h3>
          <div className="space-y-3">
            {processosPorEstado.map((e, i) => {
              const taxaP = e.total > 0 ? ((e.procedentes / e.total) * 100) : 0
              return (
                <div key={e.sigla} className="flex items-center gap-3">
                  <span className="text-xs text-gray-600 w-4">{i + 1}</span>
                  <span className="text-sm font-bold text-gray-300 w-8">{e.sigla}</span>
                  <div className="flex-1 h-6 bg-gray-800 rounded-lg overflow-hidden flex">
                    <div className="bg-emerald-500/70 flex items-center justify-center text-xs font-bold text-white" style={{ width: `${(e.procedentes / e.total) * 100}%` }}>
                      {e.procedentes > 50 ? e.procedentes : ''}
                    </div>
                    <div className="bg-red-500/70" style={{ width: `${(e.improcedentes / e.total) * 100}%` }} />
                    <div className="bg-blue-500/50" style={{ width: `${(e.emAndamento / e.total) * 100}%` }} />
                  </div>
                  <span className="text-sm font-bold text-white w-12 text-right">{e.total.toLocaleString('pt-BR')}</span>
                  <span className="text-xs font-bold text-emerald-400 w-10 text-right">{taxaP.toFixed(0)}%</span>
                </div>
              )
            })}
          </div>

          <div className="mt-4 pt-4 border-t border-white/5 flex gap-4 text-xs">
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-emerald-500/70" /> Procedentes</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-red-500/70" /> Improcedentes</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-blue-500/50" /> Em Andamento</span>
          </div>
        </div>
      </div>

      {/* Barras comparativas */}
      <div className="glass rounded-xl p-5 border border-white/5">
        <h3 className="font-bold text-white mb-1">Comparativo por Estado</h3>
        <p className="text-xs text-gray-400 mb-4">Volume de processos por resultado e estado</p>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={processosPorEstado.filter(e => e.sigla !== '—')} margin={{ bottom: 10 }}>
            <XAxis dataKey="sigla" tick={{ fill: '#9ca3af', fontSize: 11 }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fill: '#6b7280', fontSize: 10 }} tickLine={false} axisLine={false} />
            <Tooltip content={<CUSTOM_TOOLTIP />} />
            <Bar dataKey="procedentes" name="Procedentes" stackId="a" fill="#22c55e" />
            <Bar dataKey="improcedentes" name="Improcedentes" stackId="a" fill="#ef4444" />
            <Bar dataKey="emAndamento" name="Em Andamento" stackId="a" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
