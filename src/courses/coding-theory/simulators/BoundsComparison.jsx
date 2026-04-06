import { useState, useMemo } from 'react'
import { getAllBoundsCurves } from '@/courses/coding-theory/lib/information'
import TeX from '@/platform/components/TeX'

const BOUNDS = [
  { key: 'singleton', label: 'Singleton', color: '#6366f1', dash: '' },
  { key: 'plotkin', label: 'Plotkin', color: '#f59e0b', dash: '' },
  { key: 'hamming', label: 'Hamming', color: '#0ea5e9', dash: '' },
  { key: 'eliasBassalygo', label: 'Elias-Bassalygo', color: '#ec4899', dash: '' },
  { key: 'gv', label: 'Gilbert-Varshamov', color: '#10b981', dash: '6,3' },
]

function BoundsChart({ curves, hover, onHover }) {
  const W = 520
  const H = 340
  const pad = { top: 25, right: 25, bottom: 40, left: 50 }
  const w = W - pad.left - pad.right
  const h = H - pad.top - pad.bottom

  const toX = (delta) => pad.left + (delta / 0.5) * w
  const toY = (R) => pad.top + (1 - R) * h

  const makePath = (points) =>
    points
      .filter((p) => p.R >= 0)
      .map((p, i) => `${i === 0 ? 'M' : 'L'}${toX(p.delta).toFixed(1)},${toY(p.R).toFixed(1)}`)
      .join(' ')

  // Región factible (entre GV por abajo y EB por arriba)
  const gvPoints = curves.gv.filter((p) => p.R > 0)
  const ebPoints = curves.eliasBassalygo.filter((p) => p.R > 0)

  const fillPath = gvPoints.length > 0
    ? `M${toX(0)},${toY(1)} ` +
      ebPoints.map((p) => `L${toX(p.delta).toFixed(1)},${toY(p.R).toFixed(1)}`).join(' ') +
      ` L${toX(0.5)},${toY(0)} ` +
      [...gvPoints].reverse().map((p) => `L${toX(p.delta).toFixed(1)},${toY(p.R).toFixed(1)}`).join(' ') +
      ' Z'
    : ''

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="w-full"
      role="img"
      aria-label="Gráfico de cotas asintóticas: Singleton, Plotkin, Hamming, Elias-Bassalygo y Gilbert-Varshamov en el plano R vs delta"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        const x = (e.clientX - rect.left) / rect.width * W
        const delta = Math.max(0, Math.min(0.5, ((x - pad.left) / w) * 0.5))
        onHover(delta)
      }}
      onMouseLeave={() => onHover(null)}
    >
      {/* Ejes */}
      <line x1={pad.left} y1={toY(0)} x2={pad.left + w} y2={toY(0)} stroke="#94a3b8" />
      <line x1={pad.left} y1={toY(0)} x2={pad.left} y2={toY(1)} stroke="#94a3b8" />

      {/* Grid */}
      {[0.2, 0.4, 0.6, 0.8, 1].map((v) => (
        <g key={`y${v}`}>
          <line x1={pad.left} y1={toY(v)} x2={pad.left + w} y2={toY(v)} stroke="#e2e8f0" strokeWidth="0.5" strokeDasharray="4" />
          <text x={pad.left - 5} y={toY(v) + 3} textAnchor="end" fontSize="9" fill="#64748b">{v}</text>
        </g>
      ))}
      {[0.1, 0.2, 0.3, 0.4, 0.5].map((v) => (
        <g key={`x${v}`}>
          <line x1={toX(v)} y1={toY(0)} x2={toX(v)} y2={toY(1)} stroke="#e2e8f0" strokeWidth="0.5" strokeDasharray="4" />
          <text x={toX(v)} y={toY(0) + 14} textAnchor="middle" fontSize="9" fill="#64748b">{v}</text>
        </g>
      ))}

      <text x={toX(0.25)} y={H - 3} textAnchor="middle" fontSize="11" fill="#475569" fontWeight="bold">
        Distancia relativa (δ)
      </text>
      <text x={12} y={toY(0.5)} textAnchor="middle" fontSize="11" fill="#475569" fontWeight="bold"
        transform={`rotate(-90, 12, ${toY(0.5)})`}>
        Tasa (R)
      </text>

      {/* Región factible */}
      {fillPath && <path d={fillPath} fill="#10b981" opacity="0.08" />}

      {/* Curvas */}
      {BOUNDS.map((b) => (
        <path
          key={b.key}
          d={makePath(curves[b.key])}
          fill="none"
          stroke={b.color}
          strokeWidth={b.key === 'gv' ? 2.5 : 2}
          strokeDasharray={b.dash}
        />
      ))}

      {/* Hover line */}
      {hover !== null && (
        <>
          <line x1={toX(hover)} y1={toY(0)} x2={toX(hover)} y2={toY(1)} stroke="#475569" strokeWidth="1" strokeDasharray="3" opacity="0.6" />
          {BOUNDS.map((b) => {
            const idx = Math.round((hover / 0.5) * 200)
            const point = curves[b.key][Math.min(idx, curves[b.key].length - 1)]
            if (!point || point.R <= 0) return null
            return (
              <circle key={b.key} cx={toX(point.delta)} cy={toY(point.R)} r="4" fill={b.color} stroke="white" strokeWidth="1.5" />
            )
          })}
        </>
      )}

      {/* Leyenda */}
      <rect x={W - 160} y={8} width={148} height={BOUNDS.length * 16 + 10} rx="4" fill="white" fillOpacity="0.95" stroke="#e2e8f0" />
      {BOUNDS.map((b, i) => (
        <g key={b.key}>
          <line x1={W - 150} y1={22 + i * 16} x2={W - 130} y2={22 + i * 16} stroke={b.color} strokeWidth="2.5" strokeDasharray={b.dash} />
          <text x={W - 125} y={26 + i * 16} fontSize="9" fill="#475569">{b.label}</text>
        </g>
      ))}
    </svg>
  )
}

export default function BoundsComparison() {
  const curves = useMemo(() => getAllBoundsCurves(200), [])
  const [hover, setHover] = useState(null)

  const hoverValues = useMemo(() => {
    if (hover === null) return null
    const idx = Math.round((hover / 0.5) * 200)
    return BOUNDS.reduce((acc, b) => {
      const pt = curves[b.key][Math.min(idx, curves[b.key].length - 1)]
      acc[b.key] = pt ? pt.R : 0
      return acc
    }, { delta: hover })
  }, [hover, curves])

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <h3 className="text-xl font-bold text-slate-800 mb-2">
        Mapa de Cotas Asintóticas: <TeX>R</TeX> vs <TeX>{'\\delta'}</TeX>
      </h3>
      <p className="text-sm text-slate-600 mb-4">
        Este gráfico resume <strong>todo el Capítulo 3</strong>. Las cotas superiores (Singleton, Plotkin,
        Hamming, Elias-Bassalygo) delimitan lo <em>imposible</em>. La cota inferior (Gilbert-Varshamov)
        garantiza lo <em>alcanzable</em>. La zona verde es la región de incertidumbre activa.
      </p>

      <BoundsChart curves={curves} hover={hover} onHover={setHover} />

      {hoverValues && (
        <div className="mt-3 grid grid-cols-3 md:grid-cols-6 gap-2 text-center text-xs">
          <div className="bg-slate-100 rounded p-1 border">
            <div className="text-slate-500">δ</div>
            <div className="font-bold font-mono">{hoverValues.delta.toFixed(3)}</div>
          </div>
          {BOUNDS.map((b) => (
            <div key={b.key} className="rounded p-1 border" style={{ backgroundColor: b.color + '15', borderColor: b.color + '40' }}>
              <div className="truncate" style={{ color: b.color }}>{b.label}</div>
              <div className="font-bold font-mono">{hoverValues[b.key] > 0 ? hoverValues[b.key].toFixed(3) : '—'}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
