import { processosPorEstado } from '../data/fius-data'

const posicoes: Record<string, { x: number; y: number }> = {
  MG: { x: 310, y: 290 },
  SP: { x: 270, y: 345 },
  RJ: { x: 340, y: 360 },
  GO: { x: 260, y: 240 },
  MT: { x: 185, y: 215 },
  ES: { x: 375, y: 295 },
  DF: { x: 275, y: 255 },
  PR: { x: 240, y: 395 },
  MS: { x: 210, y: 300 },
  RS: { x: 215, y: 455 },
  SC: { x: 230, y: 425 },
  BA: { x: 360, y: 215 },
  PE: { x: 390, y: 160 },
  CE: { x: 380, y: 125 },
  PA: { x: 260, y: 120 },
  AM: { x: 155, y: 105 },
  MA: { x: 330, y: 135 },
  PI: { x: 350, y: 155 },
  RN: { x: 405, y: 145 },
  PB: { x: 400, y: 157 },
  AL: { x: 395, y: 175 },
  SE: { x: 390, y: 195 },
  TO: { x: 295, y: 175 },
  RO: { x: 155, y: 175 },
  AC: { x: 115, y: 160 },
  RR: { x: 175, y: 65 },
  AP: { x: 300, y: 80 },
}

const maxTotal = Math.max(...processosPorEstado.map(e => e.total))

export default function MapaBrasil() {
  return (
    <div className="glass rounded-xl p-5 border border-white/5">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-bold text-white">Distribuição Geográfica</h3>
          <p className="text-xs text-gray-400 mt-0.5">Processos por estado · bolha proporcional ao volume</p>
        </div>
        <div className="flex gap-3 text-xs">
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500 inline-block" /> Total</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" /> Proced.</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500 inline-block" /> Improc.</span>
        </div>
      </div>

      <div className="relative">
        <svg viewBox="0 0 500 520" className="w-full" style={{ maxHeight: 400 }}>
          {/* silhueta simplificada do Brasil */}
          <path
            d="M175 65 L205 55 L240 60 L270 55 L300 75 L340 70 L380 90 L410 110 L425 135 L420 160 L410 185 L400 210 L390 235 L370 260 L360 290 L350 320 L345 360 L340 390 L320 420 L295 445 L265 455 L235 460 L210 455 L195 435 L185 410 L175 385 L165 355 L160 320 L155 285 L150 250 L145 215 L140 180 L140 145 L145 115 L150 90 L160 70 Z"
            fill="rgba(255,255,255,0.03)"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1.5"
          />

          {/* bubbles por estado */}
          {processosPorEstado.filter(e => e.sigla !== '—' && posicoes[e.sigla]).map(e => {
            const pos = posicoes[e.sigla]
            const r = Math.max(10, (e.total / maxTotal) * 48)
            return (
              <g key={e.sigla}>
                <circle
                  cx={pos.x} cy={pos.y} r={r}
                  fill="rgba(38,81,255,0.18)"
                  stroke="rgba(80,123,255,0.5)"
                  strokeWidth="1.5"
                />
                <circle
                  cx={pos.x} cy={pos.y} r={r * (e.procedentes / e.total)}
                  fill="rgba(34,197,94,0.25)"
                  stroke="rgba(34,197,94,0.4)"
                  strokeWidth="1"
                />
                <text x={pos.x} y={pos.y - 1} textAnchor="middle" fill="white" fontSize="9" fontWeight="700">{e.sigla}</text>
                <text x={pos.x} y={pos.y + 10} textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="8">{e.total.toLocaleString('pt-BR')}</text>
              </g>
            )
          })}
        </svg>
      </div>

      {/* tabela abaixo */}
      <div className="mt-3 space-y-2">
        {processosPorEstado.slice(0, 6).map(e => {
          const taxaP = ((e.procedentes / e.total) * 100).toFixed(0)
          return (
            <div key={e.sigla} className="flex items-center gap-3">
              <span className="w-7 text-xs font-bold text-gray-300">{e.sigla}</span>
              <div className="flex-1 h-1.5 bg-gray-800 rounded-full overflow-hidden flex">
                <div className="bg-emerald-500 h-full" style={{ width: `${(e.procedentes / e.total) * 100}%` }} />
                <div className="bg-amber-500 h-full" style={{ width: `5%` }} />
                <div className="bg-red-500 h-full" style={{ width: `${(e.improcedentes / e.total) * 100}%` }} />
              </div>
              <span className="text-xs text-gray-400 w-10 text-right">{e.total.toLocaleString('pt-BR')}</span>
              <span className="text-xs text-emerald-400 w-8 text-right">{taxaP}%</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
