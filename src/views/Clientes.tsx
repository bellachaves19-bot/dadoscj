import { useState } from 'react'
import { clientes } from '../data/fius-data'
import ClienteCard from '../components/ClienteCard'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
  RadarChart, PolarGrid, PolarAngleAxis, Radar,
} from 'recharts'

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

const fmtM = (n: number) => `R$ ${(n / 1_000_000).toFixed(1)}M`

export default function Clientes() {
  const [selected, setSelected] = useState<string | null>('c1')
  const cliente = clientes.find(c => c.id === selected) ?? clientes[0]

  const barData = clientes.map(c => ({
    name: c.nome.split(' ')[0],
    Procedentes: c.procedentes,
    Improcedentes: c.improcedentes,
    'Em Andamento': c.emAndamento,
    Acordos: c.acordos,
  }))

  const radarData = [
    { subject: 'Êxito', A: Math.round(cliente.taxaExito * 100) },
    { subject: 'Volume', A: Math.round((cliente.totalProcessos / 847) * 100) },
    { subject: 'Recuperação', A: Math.round((cliente.valorRecuperado / cliente.valorEmRisco) * 100) },
    { subject: 'Diversidade', A: cliente.estadosPrincipais.length * 30 },
    { subject: 'Acordos', A: Math.round((cliente.acordos / cliente.totalProcessos) * 500) },
    { subject: 'Procedentes', A: Math.round((cliente.procedentes / cliente.totalProcessos) * 100) },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-black text-white">Clientes</h2>
        <p className="text-gray-400 text-sm mt-1">
          {clientes.length} clientes · {clientes.reduce((a, c) => a + c.totalProcessos, 0).toLocaleString('pt-BR')} processos totais
        </p>
      </div>

      {/* Cards dos clientes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
        {clientes.map(c => (
          <ClienteCard
            key={c.id}
            cliente={c}
            selected={selected === c.id}
            onClick={() => setSelected(selected === c.id ? null : c.id)}
          />
        ))}
      </div>

      {/* Detalhe do cliente selecionado */}
      {selected && (
        <div className="glass rounded-xl p-6 border border-blue-500/20">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="text-xl font-black text-white">{cliente.nome}</h3>
              <div className="text-sm text-gray-400 mt-1">CNPJ: {cliente.cnpj} · {cliente.setor}</div>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-black text-emerald-400">{cliente.procedentes}</div>
                <div className="text-xs text-gray-400">Procedentes</div>
              </div>
              <div>
                <div className="text-2xl font-black text-red-400">{cliente.improcedentes}</div>
                <div className="text-xs text-gray-400">Improcedentes</div>
              </div>
              <div>
                <div className="text-2xl font-black text-blue-400">{cliente.emAndamento}</div>
                <div className="text-xs text-gray-400">Em Curso</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div>
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">Exposição Financeira</div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-300">Valor em Risco</span>
                  <span className="text-red-400 font-bold">{fmtM(cliente.valorEmRisco)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-300">Valor Recuperado</span>
                  <span className="text-emerald-400 font-bold">{fmtM(cliente.valorRecuperado)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-300">Taxa de Recuperação</span>
                  <span className="text-blue-400 font-bold">
                    {((cliente.valorRecuperado / cliente.valorEmRisco) * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-300">Taxa de Êxito</span>
                  <span className="font-bold" style={{ color: cliente.taxaExito > 0.6 ? '#22c55e' : '#f59e0b' }}>
                    {(cliente.taxaExito * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-300">Acordos realizados</span>
                  <span className="text-purple-400 font-bold">{cliente.acordos}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-300">Parcialmente Procedentes</span>
                  <span className="text-amber-400 font-bold">{cliente.parcialmenteProcedentes}</span>
                </div>
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">Perfil de Performance</div>
              <ResponsiveContainer width="100%" height={200}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="rgba(255,255,255,0.08)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#9ca3af', fontSize: 11 }} />
                  <Radar dataKey="A" fill="rgba(80,123,255,0.25)" stroke="#507bff" strokeWidth={2} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* Comparativo todos clientes */}
      <div className="glass rounded-xl p-5 border border-white/5">
        <h3 className="font-bold text-white mb-1">Comparativo de Resultados</h3>
        <p className="text-xs text-gray-400 mb-4">Procedentes vs Improcedentes vs Em Andamento por cliente</p>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={barData} margin={{ bottom: 20 }}>
            <XAxis dataKey="name" tick={{ fill: '#9ca3af', fontSize: 11 }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fill: '#6b7280', fontSize: 10 }} tickLine={false} axisLine={false} />
            <Tooltip content={<CUSTOM_TOOLTIP />} />
            <Bar dataKey="Procedentes" stackId="a" fill="#22c55e" />
            <Bar dataKey="Acordos" stackId="a" fill="#a855f7" />
            <Bar dataKey="Improcedentes" stackId="a" fill="#ef4444" />
            <Bar dataKey="Em Andamento" stackId="a" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
