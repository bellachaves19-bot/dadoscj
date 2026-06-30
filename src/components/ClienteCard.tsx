import { Cliente } from '../data/fius-data'
import { clsx } from 'clsx'

const setorColors: Record<string, string> = {
  Financeiro: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  'Construção Civil': 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  Saúde: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  Agronegócio: 'bg-lime-500/20 text-lime-300 border-lime-500/30',
  Logística: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
  Indústria: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
}

interface Props {
  cliente: Cliente
  onClick: () => void
  selected: boolean
}

export default function ClienteCard({ cliente, onClick, selected }: Props) {
  const total = cliente.procedentes + cliente.improcedentes + cliente.parcialmenteProcedentes + cliente.emAndamento + cliente.acordos + cliente.extintos
  const pct = (n: number) => ((n / total) * 100).toFixed(1)

  return (
    <div
      onClick={onClick}
      className={clsx(
        'glass rounded-xl p-5 card-hover cursor-pointer border transition-all duration-200',
        selected ? 'border-blue-500/60 bg-blue-500/10' : 'border-white/5',
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-bold text-white text-sm leading-tight">{cliente.nome}</h3>
          <span className={clsx('text-xs px-2 py-0.5 rounded-full border font-medium mt-1 inline-block', setorColors[cliente.setor] ?? 'bg-gray-500/20 text-gray-300 border-gray-500/30')}>
            {cliente.setor}
          </span>
        </div>
        <div className="text-right">
          <div className="text-2xl font-black text-white">{cliente.totalProcessos.toLocaleString('pt-BR')}</div>
          <div className="text-xs text-gray-400">processos</div>
        </div>
      </div>

      {/* barra visual */}
      <div className="flex h-2 rounded-full overflow-hidden gap-0.5 mb-3">
        <div className="bg-emerald-500" style={{ width: `${pct(cliente.procedentes)}%` }} title={`Procedentes: ${cliente.procedentes}`} />
        <div className="bg-yellow-500" style={{ width: `${pct(cliente.parcialmenteProcedentes)}%` }} title={`Parciais: ${cliente.parcialmenteProcedentes}`} />
        <div className="bg-red-500" style={{ width: `${pct(cliente.improcedentes)}%` }} title={`Improcedentes: ${cliente.improcedentes}`} />
        <div className="bg-blue-500" style={{ width: `${pct(cliente.emAndamento)}%` }} title={`Em Andamento: ${cliente.emAndamento}`} />
        <div className="bg-purple-500" style={{ width: `${pct(cliente.acordos)}%` }} title={`Acordos: ${cliente.acordos}`} />
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        <div>
          <div className="text-emerald-400 font-bold text-sm">{cliente.procedentes}</div>
          <div className="text-gray-500 text-xs">Procedentes</div>
        </div>
        <div>
          <div className="text-red-400 font-bold text-sm">{cliente.improcedentes}</div>
          <div className="text-gray-500 text-xs">Improc.</div>
        </div>
        <div>
          <div className="text-blue-400 font-bold text-sm">{cliente.emAndamento}</div>
          <div className="text-gray-500 text-xs">Em Curso</div>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between">
        <div>
          <span className="text-xs text-gray-400">Taxa de Êxito</span>
          <div className="text-sm font-bold" style={{ color: cliente.taxaExito > 0.6 ? '#22c55e' : cliente.taxaExito > 0.45 ? '#f59e0b' : '#ef4444' }}>
            {(cliente.taxaExito * 100).toFixed(1)}%
          </div>
        </div>
        <div className="text-right">
          <span className="text-xs text-gray-400">Em Risco</span>
          <div className="text-sm font-bold text-red-400">
            R$ {(cliente.valorEmRisco / 1_000_000).toFixed(1)}M
          </div>
        </div>
        <div className="text-right">
          <span className="text-xs text-gray-400">Recuperado</span>
          <div className="text-sm font-bold text-emerald-400">
            R$ {(cliente.valorRecuperado / 1_000_000).toFixed(1)}M
          </div>
        </div>
      </div>

      <div className="mt-2 flex gap-1 flex-wrap">
        {cliente.estadosPrincipais.map(e => (
          <span key={e} className="text-xs bg-gray-800 text-gray-300 px-1.5 py-0.5 rounded">{e}</span>
        ))}
      </div>
    </div>
  )
}
