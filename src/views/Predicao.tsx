import { useState } from 'react'
import { processosDestaquePredicao, scorePredicao } from '../data/fius-data'
import PredicaoCard from '../components/PredicaoCard'
import { clsx } from 'clsx'
import {
  ScatterChart, Scatter, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, ReferenceLine,
} from 'recharts'

type Filtro = 'todos' | 'Baixo' | 'Médio' | 'Alto' | 'Crítico'

const SCATTER_TOOLTIP = ({ active, payload }: any) => {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div className="bg-gray-900 border border-white/10 rounded-lg p-3 text-xs max-w-xs">
      <div className="font-bold text-white mb-1">{d.assunto}</div>
      <div className="text-gray-400">{d.cliente}</div>
      <div className="mt-1 flex gap-3">
        <span>Prob. Vitória: <span className="text-blue-400 font-bold">{Math.round(d.prob * 100)}%</span></span>
        <span>Risco: <span className="font-bold">{d.risco}</span></span>
      </div>
      <div>Valor: <span className="text-amber-400 font-bold">R$ {d.valor.toLocaleString('pt-BR')}</span></div>
    </div>
  )
}

const riscoCor: Record<string, string> = {
  Baixo: '#22c55e',
  Médio: '#f59e0b',
  Alto: '#ef4444',
  Crítico: '#a855f7',
}

export default function Predicao() {
  const [filtro, setFiltro] = useState<Filtro>('todos')

  const scatterData = processosDestaquePredicao.map(p => ({
    prob: p.probabilidadeVitoria,
    valor: p.valorCausa,
    risco: p.risco,
    assunto: p.assunto,
    cliente: p.cliente,
    duracaoDias: p.duracaoDias ?? 0,
  }))

  const filtrados = filtro === 'todos'
    ? processosDestaquePredicao
    : processosDestaquePredicao.filter(p => p.risco === filtro)

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-black text-white flex items-center gap-2">
            <span className="text-yellow-400">⚡</span> Predição por IA
          </h2>
          <p className="text-gray-400 text-sm mt-1">
            Modelo {scorePredicao.modeloVersion} · {(scorePredicao.acuraciaModelo * 100).toFixed(1)}% de acurácia em {scorePredicao.processosAnalisados.toLocaleString('pt-BR')} processos
          </p>
        </div>
        <div className="glass-blue rounded-xl p-4 text-center">
          <div className="text-3xl font-black text-blue-300">{(scorePredicao.acuraciaModelo * 100).toFixed(1)}%</div>
          <div className="text-xs text-gray-400 mt-0.5">Acurácia do Modelo</div>
        </div>
      </div>

      {/* Como o modelo funciona */}
      <div className="glass rounded-xl p-5 border border-blue-500/15">
        <h3 className="font-semibold text-white mb-3 text-sm">Como a IA Calcula a Probabilidade</h3>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          {scorePredicao.fatoresImpacto.map(f => (
            <div key={f.fator} className="flex items-center gap-3 glass rounded-lg p-3">
              <div className="h-8 w-1.5 rounded-full bg-blue-500 flex-shrink-0" style={{ opacity: f.peso * 3 }} />
              <div>
                <div className="text-xs text-white font-semibold">{f.fator}</div>
                <div className="text-xs text-blue-400 font-bold">{(f.peso * 100).toFixed(0)}% de peso</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scatter: probabilidade x valor */}
      <div className="glass rounded-xl p-5 border border-white/5">
        <h3 className="font-bold text-white mb-1">Probabilidade de Vitória × Valor da Causa</h3>
        <p className="text-xs text-gray-400 mb-4">Cada ponto é um processo · cor = nível de risco</p>
        <ResponsiveContainer width="100%" height={280}>
          <ScatterChart margin={{ left: 10, bottom: 10 }}>
            <XAxis
              type="number" dataKey="prob" domain={[0, 1]} name="Prob. Vitória"
              tickFormatter={v => `${Math.round(v * 100)}%`}
              tick={{ fill: '#6b7280', fontSize: 10 }} tickLine={false} axisLine={false}
              label={{ value: 'Probabilidade de Vitória', position: 'bottom', fill: '#6b7280', fontSize: 11 }}
            />
            <YAxis
              type="number" dataKey="valor" name="Valor" tickFormatter={v => `R$${(v / 1000).toFixed(0)}k`}
              tick={{ fill: '#6b7280', fontSize: 10 }} tickLine={false} axisLine={false}
            />
            <Tooltip content={<SCATTER_TOOLTIP />} />
            <ReferenceLine x={0.5} stroke="rgba(255,255,255,0.1)" strokeDasharray="4 4" />
            <Scatter data={scatterData} r={10}>
              {scatterData.map((entry, i) => (
                <Cell key={i} fill={riscoCor[entry.risco]} fillOpacity={0.75} />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
        <div className="flex gap-4 justify-center mt-2">
          {Object.entries(riscoCor).map(([k, v]) => (
            <span key={k} className="flex items-center gap-1.5 text-xs text-gray-400">
              <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ background: v }} />
              {k}
            </span>
          ))}
        </div>
      </div>

      {/* Filtro e cards */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-white">Processos com Score de Predição</h3>
          <div className="flex gap-2">
            {(['todos', 'Baixo', 'Médio', 'Alto', 'Crítico'] as Filtro[]).map(f => (
              <button
                key={f}
                onClick={() => setFiltro(f)}
                className={clsx(
                  'text-xs px-3 py-1.5 rounded-lg font-semibold transition-all',
                  filtro === f
                    ? 'bg-blue-600 text-white'
                    : 'glass text-gray-400 hover:text-white',
                )}
              >
                {f === 'todos' ? 'Todos' : f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtrados.map(p => <PredicaoCard key={p.id} processo={p} />)}
        </div>
      </div>

      {/* Insights automatizados */}
      <div className="glass rounded-xl p-5 border border-yellow-500/15">
        <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
          <span className="text-yellow-400">💡</span> Insights Automáticos da IA
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {[
            { icon: '📈', title: 'Tendência Positiva em Tributário', body: 'Processos de ICMS com tese da exclusão da base têm 71% de sucesso no TRF1 nos últimos 18 meses.', tag: 'Oportunidade' },
            { icon: '⚠️', title: 'Atenção: TRT3 Mudança de Perfil', body: 'A vara 5ª da Dra. Camila Rocha aumentou condenações trabalhistas em 23% no último trimestre.', tag: 'Alerta' },
            { icon: '🔗', title: '34 processos com tese similar', body: 'Processos de revisão bancária podem ser agrupados para estratégia unificada, potencializando defesa.', tag: 'Estratégia' },
            { icon: '⏰', title: 'Risco de Prescrição Detectado', body: '3 processos do cliente Agro Cerrado têm prazo de prescrição intercorrente em menos de 60 dias.', tag: 'Urgente' },
          ].map(ins => (
            <div key={ins.title} className="glass rounded-lg p-4 border border-white/5">
              <div className="flex items-start gap-3">
                <span className="text-xl">{ins.icon}</span>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-bold text-white">{ins.title}</span>
                    <span className={clsx(
                      'text-xs px-2 py-0.5 rounded-full font-semibold',
                      ins.tag === 'Urgente' ? 'bg-red-500/20 text-red-300' :
                      ins.tag === 'Alerta' ? 'bg-amber-500/20 text-amber-300' :
                      ins.tag === 'Oportunidade' ? 'bg-emerald-500/20 text-emerald-300' :
                      'bg-blue-500/20 text-blue-300',
                    )}>{ins.tag}</span>
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed">{ins.body}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
