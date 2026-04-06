import { useState, useMemo } from 'react'
import { TrendingUp } from 'lucide-react'
import { binaryEntropy, bscCapacity } from '@/courses/coding-theory/lib/information'
import SimulatorCard from '@/platform/components/SimulatorCard'
import TeX from '@/platform/components/TeX'

function SVGChart({ p }) {
  const W = 400
  const H = 220
  const pad = { top: 20, right: 20, bottom: 35, left: 45 }
  const w = W - pad.left - pad.right
  const h = H - pad.top - pad.bottom

  const toX = (val) => pad.left + val * w
  const toY = (val) => pad.top + (1 - val) * h

  // Curvas de entropía y capacidad
  const steps = 100
  const entPath = []
  const capPath = []
  for (let i = 0; i <= steps; i++) {
    const px = i / steps * 0.5
    const ent = binaryEntropy(px)
    const cap = bscCapacity(px)
    const cmd = i === 0 ? 'M' : 'L'
    entPath.push(`${cmd}${toX(px * 2).toFixed(1)},${toY(ent).toFixed(1)}`)
    capPath.push(`${cmd}${toX(px * 2).toFixed(1)},${toY(cap).toFixed(1)}`)
  }

  const cap = bscCapacity(p)
  const ent = binaryEntropy(p)

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-w-md mx-auto" role="img" aria-label="Gráfico de capacidad del canal BSC y entropía binaria en función de la probabilidad de error p">
      {/* Ejes */}
      <line x1={pad.left} y1={toY(0)} x2={pad.left + w} y2={toY(0)} stroke="#94a3b8" strokeWidth="1" />
      <line x1={pad.left} y1={toY(0)} x2={pad.left} y2={toY(1)} stroke="#94a3b8" strokeWidth="1" />

      {/* Grid */}
      {[0.25, 0.5, 0.75, 1].map((v) => (
        <g key={v}>
          <line x1={pad.left} y1={toY(v)} x2={pad.left + w} y2={toY(v)} stroke="#e2e8f0" strokeWidth="0.5" strokeDasharray="4" />
          <text x={pad.left - 5} y={toY(v) + 3} textAnchor="end" fontSize="9" fill="#64748b">{v}</text>
        </g>
      ))}
      {[0.1, 0.2, 0.3, 0.4, 0.5].map((v) => (
        <text key={v} x={toX(v * 2)} y={toY(0) + 12} textAnchor="middle" fontSize="9" fill="#64748b">{v}</text>
      ))}

      {/* Labels */}
      <text x={toX(0.5)} y={H - 2} textAnchor="middle" fontSize="10" fill="#475569">p (probabilidad de error)</text>
      <text x={8} y={toY(0.5)} textAnchor="middle" fontSize="10" fill="#475569" transform={`rotate(-90, 8, ${toY(0.5)})`}>valor</text>

      {/* Curvas */}
      <path d={entPath.join(' ')} fill="none" stroke="#f59e0b" strokeWidth="2" />
      <path d={capPath.join(' ')} fill="none" stroke="#6366f1" strokeWidth="2.5" />

      {/* Punto actual */}
      <line x1={toX(p * 2)} y1={toY(0)} x2={toX(p * 2)} y2={toY(1)} stroke="#6366f1" strokeWidth="1" strokeDasharray="3" opacity="0.5" />
      <circle cx={toX(p * 2)} cy={toY(cap)} r="5" fill="#6366f1" stroke="white" strokeWidth="2" />
      <circle cx={toX(p * 2)} cy={toY(ent)} r="4" fill="#f59e0b" stroke="white" strokeWidth="2" />

      {/* Leyenda */}
      <rect x={W - 130} y={5} width={120} height={38} rx="4" fill="white" stroke="#e2e8f0" />
      <line x1={W - 122} y1={16} x2={W - 105} y2={16} stroke="#6366f1" strokeWidth="2.5" />
      <text x={W - 100} y={19} fontSize="9" fill="#475569">C = 1 - H(p)</text>
      <line x1={W - 122} y1={32} x2={W - 105} y2={32} stroke="#f59e0b" strokeWidth="2" />
      <text x={W - 100} y={35} fontSize="9" fill="#475569">H(p) entropía</text>
    </svg>
  )
}

export default function ShannonCapacity() {
  const [p, setP] = useState(0.11)
  const cap = useMemo(() => bscCapacity(p), [p])
  const ent = useMemo(() => binaryEntropy(p), [p])

  return (
    <SimulatorCard title="Capacidad del Canal de Shannon" icon={TrendingUp} color="indigo">
      <p className="text-sm text-slate-600 mb-2">
        La <strong>capacidad</strong> del BSC con parámetro <TeX>p</TeX> es la tasa máxima <TeX>R</TeX> a la que se puede comunicar con probabilidad de error arbitrariamente pequeña:
      </p>
      <div className="bg-slate-50 border py-2 rounded text-center mb-4">
        <TeX block>{'C_{BSC}(p) = 1 - H_2(p) = 1 + p\\log_2 p + (1-p)\\log_2(1-p)'}</TeX>
      </div>

      <SVGChart p={p} />

      <div className="flex gap-4 items-center mt-4 bg-slate-50 p-3 rounded-lg border">
        <label className="text-sm font-bold text-slate-700 whitespace-nowrap"><TeX>p</TeX> =</label>
        <input
          type="range" min="0.001" max="0.499" step="0.001" value={p}
          onChange={(e) => setP(Number(e.target.value))}
          className="flex-1"
        />
        <span className="font-mono font-bold text-indigo-700 w-12 text-right">{p.toFixed(3)}</span>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-3 text-center">
        <div className="bg-amber-50 rounded p-3 border border-amber-200">
          <div className="text-xs text-amber-700 font-bold">Entropía <TeX>{'H_2(p)'}</TeX></div>
          <div className="text-2xl font-black text-amber-800">{ent.toFixed(4)}</div>
        </div>
        <div className="bg-indigo-50 rounded p-3 border border-indigo-200">
          <div className="text-xs text-indigo-700 font-bold">Capacidad <TeX>C</TeX></div>
          <div className="text-2xl font-black text-indigo-800">{cap.toFixed(4)}</div>
        </div>
      </div>
    </SimulatorCard>
  )
}
