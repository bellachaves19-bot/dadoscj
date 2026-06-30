import { Processo } from '../data/fius-data'
import { clsx } from 'clsx'

const riscoCor: Record<string, string> = {
  Baixo: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/30',
  Médio: 'text-amber-400 bg-amber-400/10 border-amber-400/30',
  Alto: 'text-red-400 bg-red-400/10 border-red-400/30',
  Crítico: 'text-purple-400 bg-purple-400/10 border-purple-400/30',
}

const resultadoCor: Record<string, string> = {
  'Em Andamento': 'text-blue-400',
  Procedente: 'text-emerald-400',
  Improcedente: 'text-red-400',
  'Parcialmente Procedente': 'text-amber-400',
  Acordo: 'text-purple-400',
  Extinto: 'text-gray-400',
}

interface Props {
  processo: Processo
}

function ProbBar({ prob }: { prob: number }) {
  const pct = Math.round(prob * 100)
  const color = prob >= 0.7 ? '#22c55e' : prob >= 0.5 ? '#f59e0b' : '#ef4444'
  return (
    <div className="mt-2">
      <div className="flex justify-between text-xs mb-1">
        <span className="text-gray-400">Prob. Vitória</span>
        <span className="font-bold" style={{ color }}>{pct}%</span>
      </div>
      <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  )
}

export default function PredicaoCard({ processo }: Props) {
  return (
    <div className="glass rounded-xl p-4 border border-white/5 card-hover">
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="flex-1 min-w-0">
          <div className="text-xs text-gray-500 font-mono truncate">{processo.numero}</div>
          <div className="text-sm font-semibold text-white mt-0.5 leading-tight">{processo.assunto}</div>
        </div>
        <span className={clsx('text-xs px-2 py-0.5 rounded-full border font-semibold flex-shrink-0', riscoCor[processo.risco])}>
          {processo.risco}
        </span>
      </div>

      <div className="flex items-center gap-3 text-xs text-gray-400 mb-2">
        <span className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 inline-block" />
          {processo.cliente.split(' ')[0]}
        </span>
        <span>{processo.tribunal}</span>
        <span>{processo.estado}</span>
        <span className={clsx('ml-auto font-semibold', resultadoCor[processo.resultado])}>
          {processo.resultado}
        </span>
      </div>

      <div className="text-xs text-gray-500 mb-1">
        <span className="text-gray-400">{processo.juiz}</span> · {processo.area} · {processo.instancia}
      </div>

      <div className="text-xs text-gray-500 mb-2 flex justify-between">
        <span>Fase: <span className="text-white font-medium">{processo.fase}</span></span>
        <span>Valor: <span className="text-amber-400 font-bold">R$ {processo.valorCausa.toLocaleString('pt-BR')}</span></span>
      </div>

      <ProbBar prob={processo.probabilidadeVitoria} />

      <div className="flex gap-1 mt-3 flex-wrap">
        {processo.tags.map(t => (
          <span key={t} className="text-xs bg-gray-800/80 text-gray-300 px-1.5 py-0.5 rounded border border-white/5">{t}</span>
        ))}
      </div>

      {processo.similaridade.length > 0 && (
        <div className="mt-2 text-xs text-gray-500">
          🔗 {processo.similaridade.length} proc. similar{processo.similaridade.length > 1 ? 'es' : ''} identificado{processo.similaridade.length > 1 ? 's' : ''}
        </div>
      )}
    </div>
  )
}
