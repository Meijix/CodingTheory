import { useState } from 'react'
import { Heart } from 'lucide-react'
import SimulatorCard from '@/platform/components/SimulatorCard'
import TeX from '@/platform/components/TeX'

export default function LoveGraph() {
  const [M, setM] = useState(3)
  const vertices = M + 1
  const edges = vertices * vertices

  return (
    <SimulatorCard title="Grafo de Entrada — Intensidades de Amor" icon={Heart} color="emerald">
      <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
        A ama a B con intensidad <TeX>{'a \\in \\{0,\\ldots,M\\}'}</TeX> y viceversa.
        El grafo de entrada es el bipartito completo <TeX>{`K_{${vertices},${vertices}}`}</TeX>.
      </p>

      <div className="flex gap-4 items-center mb-4 bg-slate-50 dark:bg-slate-800 p-3 rounded-lg border dark:border-slate-700">
        <label className="text-xs font-bold text-slate-600 dark:text-slate-400">M =</label>
        <input type="range" min="1" max="6" value={M} onChange={(e) => setM(Number(e.target.value))} className="flex-1" />
        <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400 w-6 text-right">{M}</span>
      </div>

      {/* Bipartite visualization */}
      <div className="bg-white dark:bg-slate-900 border dark:border-slate-700 rounded-lg p-4 mb-4">
        <div className="flex justify-between items-start">
          {/* Column A */}
          <div className="flex flex-col gap-2 items-center">
            <span className="text-xs font-bold text-slate-500 mb-1">Agente A</span>
            {Array.from({ length: vertices }, (_, i) => (
              <div key={i} className="w-10 h-10 rounded-full bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-800 flex items-center justify-center text-xs font-bold">
                A{i}
              </div>
            ))}
          </div>

          {/* Edges (SVG) */}
          <svg viewBox={`0 0 200 ${vertices * 48}`} className="flex-1 mx-2" style={{ maxHeight: vertices * 48 }}>
            {Array.from({ length: vertices }, (_, a) =>
              Array.from({ length: vertices }, (_, b) => (
                <line
                  key={`${a}-${b}`}
                  x1="10" y1={a * 48 + 24}
                  x2="190" y2={b * 48 + 24}
                  stroke={a === b ? '#10b981' : '#cbd5e1'}
                  strokeWidth={a === b ? 1.5 : 0.5}
                  opacity={a === b ? 0.8 : 0.3}
                />
              ))
            )}
          </svg>

          {/* Column B */}
          <div className="flex flex-col gap-2 items-center">
            <span className="text-xs font-bold text-slate-500 mb-1">Agente B</span>
            {Array.from({ length: vertices }, (_, i) => (
              <div key={i} className="w-10 h-10 rounded-full bg-white dark:bg-slate-700 border-2 border-slate-300 dark:border-slate-500 text-slate-700 dark:text-slate-200 flex items-center justify-center text-xs font-bold">
                B{i}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 text-center text-sm">
        <div className="bg-slate-50 dark:bg-slate-800 rounded p-2 border dark:border-slate-700">
          <div className="text-xs text-slate-500">Vértices</div>
          <div className="font-bold text-slate-800 dark:text-white text-xl">{2 * vertices}</div>
        </div>
        <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded p-2 border border-emerald-200 dark:border-emerald-800">
          <div className="text-xs text-emerald-600">Aristas</div>
          <div className="font-bold text-emerald-800 dark:text-emerald-300 text-xl">{edges}</div>
        </div>
        <div className="bg-slate-50 dark:bg-slate-800 rounded p-2 border dark:border-slate-700">
          <div className="text-xs text-slate-500">Tipo</div>
          <div className="font-bold text-slate-800 dark:text-white"><TeX>{`K_{${vertices},${vertices}}`}</TeX></div>
        </div>
      </div>
    </SimulatorCard>
  )
}
