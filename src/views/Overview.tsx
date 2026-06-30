import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
  PieChart, Pie, Legend,
} from 'recharts'
import KPICard from '../components/KPICard'
import { kpiGerais, scorePredicao, distribuicaoPorArea } from '../data/fius-data'

const fmt = (n: number) => n.toLocaleString('pt-BR')
const fmtM = (n: number) => `R$ ${(n / 1_000_000).toFixed(1)}M`

const CUSTOM_TOOLTIP = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-gray-900 border border-white/10 rounded-lg p-3 text-xs">
      <div className="font-bold text-white mb-1">{label}</div>
      {payload.map((p: any) => (
        <div key={p.name} style={{ color: p.fill || p.color }} className="flex gap-2">
          <span>{p.name}:</span><span className="font-bold">{p.value?.toLocaleString('pt-BR')}</span>
        </div>
      ))}
    </div>
  )
}

const pieData = [
  { name: 'Procedente', value: kpiGerais.totalProcedentes, fill: '#22c55e' },
  { name: 'Improcedente', value: kpiGerais.totalImprocedentes, fill: '#ef4444' },
  { name: 'Parcial', value: kpiGerais.totalParciais, fill: '#f59e0b' },
  { name: 'Em Andamento', value: kpiGerais.totalEmAndamento, fill: '#3b82f6' },
  { name: 'Acordo', value: kpiGerais.totalAcordos, fill: '#a855f7' },
]

export default function Overview() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-black text-white">Visão Geral</h2>
        <p className="text-gray-400 text-sm mt-1">Painel consolidado · Todos os clientes · Dados atualizados em Junho/2025</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title="Total de Processos"
          value={fmt(kpiGerais.totalProcessos)}
          sub={`${fmt(kpiGerais.processosNovos30dias)} novos nos últimos 30 dias`}
          icon={<span className="text-lg">§</span>}
          color="blue"
          trend={{ value: '+8.2%', positive: true }}
        />
        <KPICard
          title="Processos em MG"
          value={fmt(kpiGerais.processosMG)}
          sub="34.1% do total"
          icon={<span className="text-lg">🗺</span>}
          color="cyan"
        />
        <KPICard
          title="Taxa de Êxito Global"
          value={`${(kpiGerais.taxaExitoGeral * 100).toFixed(1)}%`}
          sub={`${fmt(kpiGerais.totalProcedentes)} procedentes`}
          icon={<span className="text-lg">✓</span>}
          color="green"
          trend={{ value: '+2.3pp vs. ano anterior', positive: true }}
        />
        <KPICard
          title="Improcedentes"
          value={fmt(kpiGerais.totalImprocedentes)}
          sub={`${((kpiGerais.totalImprocedentes / kpiGerais.totalProcessos) * 100).toFixed(1)}% dos casos`}
          icon={<span className="text-lg">✗</span>}
          color="red"
        />
        <KPICard
          title="Valor Total em Risco"
          value={fmtM(kpiGerais.valorTotalEmRisco)}
          sub="Exposição financeira ativa"
          icon={<span className="text-lg">⚠</span>}
          color="amber"
        />
        <KPICard
          title="Valor Recuperado"
          value={fmtM(kpiGerais.valorTotalRecuperado)}
          sub="Êxito financeiro total"
          icon={<span className="text-lg">↗</span>}
          color="green"
          trend={{ value: '+12.1%', positive: true }}
        />
        <KPICard
          title="Tempo Médio"
          value={`${fmt(kpiGerais.tempoMedioDias)} dias`}
          sub="Da distribuição à decisão"
          icon={<span className="text-lg">⏱</span>}
          color="purple"
        />
        <KPICard
          title="Clientes Ativos"
          value={fmt(kpiGerais.totalClientes)}
          sub={`${kpiGerais.totalProcessos.toLocaleString('pt-BR')} processos gerenciados`}
          icon={<span className="text-lg">⬡</span>}
          color="cyan"
        />
      </div>

      {/* Gráficos principais */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Pizza resultados */}
        <div className="glass rounded-xl p-5 border border-white/5">
          <h3 className="font-bold text-white mb-1">Distribuição de Resultados</h3>
          <p className="text-xs text-gray-400 mb-4">Proporção de todos os {fmt(kpiGerais.totalProcessos)} processos</p>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={110}
                paddingAngle={3}
                dataKey="value"
              >
                {pieData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
              </Pie>
              <Tooltip content={<CUSTOM_TOOLTIP />} />
              <Legend iconType="circle" iconSize={8} formatter={(v) => <span className="text-xs text-gray-300">{v}</span>} />
            </PieChart>
          </ResponsiveContainer>
          {/* centro */}
          <div className="text-center -mt-2">
            <div className="text-2xl font-black text-emerald-400">{(kpiGerais.taxaExitoGeral * 100).toFixed(1)}%</div>
            <div className="text-xs text-gray-400">de êxito geral</div>
          </div>
        </div>

        {/* Barra por área */}
        <div className="glass rounded-xl p-5 border border-white/5">
          <h3 className="font-bold text-white mb-1">Processos por Área do Direito</h3>
          <p className="text-xs text-gray-400 mb-4">Procedentes vs Improcedentes</p>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={distribuicaoPorArea} layout="vertical" margin={{ left: 60, right: 10 }}>
              <XAxis type="number" tick={{ fill: '#6b7280', fontSize: 10 }} tickLine={false} axisLine={false} />
              <YAxis type="category" dataKey="area" tick={{ fill: '#9ca3af', fontSize: 11 }} tickLine={false} axisLine={false} width={70} />
              <Tooltip content={<CUSTOM_TOOLTIP />} />
              <Bar dataKey="procedentes" name="Procedentes" stackId="a" fill="#22c55e" radius={[0, 0, 0, 0]} />
              <Bar dataKey="parcialmenteProcedentes" name="Parciais" stackId="a" fill="#f59e0b" />
              <Bar dataKey="improcedentes" name="Improcedentes" stackId="a" fill="#ef4444" />
              <Bar dataKey="emAndamento" name="Em Andamento" stackId="a" fill="#3b82f6" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Score predição modelo */}
      <div className="glass rounded-xl p-5 border border-white/5">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="font-bold text-white flex items-center gap-2">
              <span className="text-yellow-400">⚡</span>
              Modelo de Predição · {scorePredicao.modeloVersion}
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">Acurácia de {(scorePredicao.acuraciaModelo * 100).toFixed(1)}% · {fmt(scorePredicao.processosAnalisados)} processos analisados</p>
          </div>
          <div className="glass-blue rounded-lg px-3 py-2 text-center">
            <div className="text-2xl font-black text-blue-400">{(scorePredicao.acuraciaModelo * 100).toFixed(1)}%</div>
            <div className="text-xs text-gray-400">Acurácia</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {/* Distribuição de risco */}
          <div>
            <div className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">Distribuição de Risco</div>
            <div className="space-y-2">
              {scorePredicao.distribuicaoRisco.map(d => (
                <div key={d.risco} className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: d.cor }} />
                  <span className="text-sm text-gray-300 w-16">{d.risco}</span>
                  <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${(d.count / scorePredicao.processosAnalisados) * 100}%`, background: d.cor }} />
                  </div>
                  <span className="text-xs font-bold text-white w-10 text-right">{fmt(d.count)}</span>
                  <span className="text-xs text-gray-500 w-8 text-right">{((d.count / scorePredicao.processosAnalisados) * 100).toFixed(0)}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Fatores de impacto */}
          <div>
            <div className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">Fatores de Impacto no Resultado</div>
            <div className="space-y-2">
              {scorePredicao.fatoresImpacto.map(f => (
                <div key={f.fator} className="flex items-center gap-3">
                  <span className="text-sm text-gray-300 w-44">{f.fator}</span>
                  <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full rounded-full bg-blue-500" style={{ width: `${f.peso * 100}%` }} />
                  </div>
                  <span className="text-xs font-bold text-blue-400 w-8 text-right">{(f.peso * 100).toFixed(0)}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
