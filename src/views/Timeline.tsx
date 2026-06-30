import { evolucaoMensal } from '../data/fius-data'
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  ComposedChart, Line, CartesianGrid,
} from 'recharts'

const TOOLTIP = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-gray-900 border border-white/10 rounded-lg p-3 text-xs">
      <div className="font-bold text-white mb-1">{label}</div>
      {payload.map((p: any) => (
        <div key={p.name} style={{ color: p.stroke || p.fill }} className="flex gap-2">
          <span>{p.name}:</span>
          <span className="font-bold">
            {p.name === 'Valor Novo (R$)' ? `R$ ${(p.value / 1_000_000).toFixed(1)}M` : p.value?.toLocaleString('pt-BR')}
          </span>
        </div>
      ))}
    </div>
  )
}

export default function Timeline() {
  const ultimo = evolucaoMensal[evolucaoMensal.length - 1]
  const penultimo = evolucaoMensal[evolucaoMensal.length - 2]
  const deltaP = ultimo.procedentes - penultimo.procedentes
  const totalNovos = evolucaoMensal.reduce((a, m) => a + m.novos, 0)
  const totalEncerrados = evolucaoMensal.reduce((a, m) => a + m.encerrados, 0)
  const totalProcedentesAno = evolucaoMensal.reduce((a, m) => a + m.procedentes, 0)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-black text-white">Evolução Temporal</h2>
        <p className="text-gray-400 text-sm mt-1">Jan/2024 – Jun/2025 · {evolucaoMensal.length} meses de histórico</p>
      </div>

      {/* KPIs período */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass rounded-xl p-4 border border-blue-500/20 card-hover">
          <div className="text-xs text-gray-400 uppercase tracking-widest mb-1">Novos (período)</div>
          <div className="text-3xl font-black text-blue-400">{totalNovos.toLocaleString('pt-BR')}</div>
          <div className="text-xs text-gray-500 mt-1">Último mês: {ultimo.novos}</div>
        </div>
        <div className="glass rounded-xl p-4 border border-gray-500/20 card-hover">
          <div className="text-xs text-gray-400 uppercase tracking-widest mb-1">Encerrados</div>
          <div className="text-3xl font-black text-gray-300">{totalEncerrados.toLocaleString('pt-BR')}</div>
          <div className="text-xs text-gray-500 mt-1">Último mês: {ultimo.encerrados}</div>
        </div>
        <div className="glass rounded-xl p-4 border border-emerald-500/20 card-hover">
          <div className="text-xs text-gray-400 uppercase tracking-widest mb-1">Procedentes</div>
          <div className="text-3xl font-black text-emerald-400">{totalProcedentesAno.toLocaleString('pt-BR')}</div>
          <div className="text-xs text-gray-500 mt-1">
            Último mês: {ultimo.procedentes}
            <span className={deltaP >= 0 ? ' text-emerald-400' : ' text-red-400'}> {deltaP >= 0 ? '+' : ''}{deltaP}</span>
          </div>
        </div>
        <div className="glass rounded-xl p-4 border border-purple-500/20 card-hover">
          <div className="text-xs text-gray-400 uppercase tracking-widest mb-1">Acordos</div>
          <div className="text-3xl font-black text-purple-400">{evolucaoMensal.reduce((a, m) => a + m.acordos, 0)}</div>
          <div className="text-xs text-gray-500 mt-1">Último mês: {ultimo.acordos}</div>
        </div>
      </div>

      {/* Area: novos vs encerrados */}
      <div className="glass rounded-xl p-5 border border-white/5">
        <h3 className="font-bold text-white mb-1">Fluxo de Processos</h3>
        <p className="text-xs text-gray-400 mb-4">Novos distribuídos vs Encerrados por mês</p>
        <ResponsiveContainer width="100%" height={250}>
          <AreaChart data={evolucaoMensal}>
            <defs>
              <linearGradient id="gNovos" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gEnc" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6b7280" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#6b7280" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="mes" tick={{ fill: '#6b7280', fontSize: 10 }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fill: '#6b7280', fontSize: 10 }} tickLine={false} axisLine={false} />
            <Tooltip content={<TOOLTIP />} />
            <Area type="monotone" dataKey="novos" name="Novos" stroke="#3b82f6" fill="url(#gNovos)" strokeWidth={2} />
            <Area type="monotone" dataKey="encerrados" name="Encerrados" stroke="#6b7280" fill="url(#gEnc)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Composedchart: proc + imp + acordos */}
      <div className="glass rounded-xl p-5 border border-white/5">
        <h3 className="font-bold text-white mb-1">Resultado das Decisões por Mês</h3>
        <p className="text-xs text-gray-400 mb-4">Procedentes · Improcedentes · Acordos</p>
        <ResponsiveContainer width="100%" height={250}>
          <ComposedChart data={evolucaoMensal}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="mes" tick={{ fill: '#6b7280', fontSize: 10 }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fill: '#6b7280', fontSize: 10 }} tickLine={false} axisLine={false} />
            <Tooltip content={<TOOLTIP />} />
            <Bar dataKey="procedentes" name="Procedentes" fill="#22c55e" radius={[2, 2, 0, 0]} />
            <Bar dataKey="improcedentes" name="Improcedentes" fill="#ef4444" radius={[2, 2, 0, 0]} />
            <Bar dataKey="acordos" name="Acordos" fill="#a855f7" radius={[2, 2, 0, 0]} />
            <Line type="monotone" dataKey="procedentes" stroke="#22c55e" strokeWidth={2} dot={false} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Valor novo por mês */}
      <div className="glass rounded-xl p-5 border border-white/5">
        <h3 className="font-bold text-white mb-1">Valor Total de Causas Distribuídas</h3>
        <p className="text-xs text-gray-400 mb-4">Exposição financeira nova por mês (R$ milhões)</p>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={evolucaoMensal}>
            <defs>
              <linearGradient id="gVal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="mes" tick={{ fill: '#6b7280', fontSize: 10 }} tickLine={false} axisLine={false} />
            <YAxis tickFormatter={v => `R$${(v / 1_000_000).toFixed(0)}M`} tick={{ fill: '#6b7280', fontSize: 10 }} tickLine={false} axisLine={false} />
            <Tooltip content={<TOOLTIP />} />
            <Area type="monotone" dataKey="valorNovo" name="Valor Novo (R$)" stroke="#f59e0b" fill="url(#gVal)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
