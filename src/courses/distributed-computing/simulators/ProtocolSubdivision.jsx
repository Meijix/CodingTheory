import { useState } from 'react'
import { GitBranch } from 'lucide-react'
import SimulatorCard from '@/platform/components/SimulatorCard'
import TeX from '@/platform/components/TeX'

export default function ProtocolSubdivision() {
  const [rounds, setRounds] = useState(1)
  const edgesPerOriginal = Math.pow(3, rounds)
  const scenarios = ['A→B pierde', 'Ambos llegan', 'B→A pierde']

  return (
    <SimulatorCard title="Subdivisión del Grafo de Protocolo" icon={GitBranch} color="emerald">
      <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
        Cada ronda subdivide cada arista en 3 (3 escenarios de comunicación).
        Después de <TeX>{`r = ${rounds}`}</TeX> rondas, cada arista original se convierte en{' '}
        <TeX>{`3^{${rounds}} = ${edgesPerOriginal}`}</TeX> aristas.
      </p>

      <div className="flex gap-2 mb-4">
        {[1, 2, 3].map((r) => (
          <button key={r} type="button" onClick={() => setRounds(r)}
            className={`px-4 py-2 rounded text-sm font-bold ${rounds === r ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'}`}>
            {r} ronda{r > 1 ? 's' : ''}
          </button>
        ))}
      </div>

      {/* Subdivision visualization */}
      <div className="bg-white dark:bg-slate-900 border dark:border-slate-700 rounded-lg p-4 mb-4">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center text-xs font-bold">A</div>
          <span className="text-xs text-slate-400">Arista original</span>
          <div className="flex-1 h-0.5 bg-slate-300 dark:bg-slate-600" />
          <div className="w-8 h-8 rounded-full bg-white dark:bg-slate-700 border-2 border-slate-300 text-slate-700 dark:text-slate-200 flex items-center justify-center text-xs font-bold">B</div>
        </div>

        <div className="text-center text-slate-400 text-lg mb-3">↓ Ronda {rounds} ↓</div>

        <div className="flex items-center gap-1 overflow-x-auto pb-2">
          <div className="w-6 h-6 rounded-full bg-slate-800 text-white flex items-center justify-center text-[9px] font-bold shrink-0">A</div>
          {Array.from({ length: edgesPerOriginal }, (_, i) => {
            const scenario = scenarios[i % 3]
            const colors = ['bg-red-100 dark:bg-red-900/30 border-red-200 dark:border-red-800',
              'bg-emerald-100 dark:bg-emerald-900/30 border-emerald-200 dark:border-emerald-800',
              'bg-amber-100 dark:bg-amber-900/30 border-amber-200 dark:border-amber-800']
            return (
              <div key={i} className={`shrink-0 px-1.5 py-0.5 rounded border text-[8px] font-mono ${colors[i % 3]}`}
                title={scenario}>
                {i % 3 === 0 ? '←' : i % 3 === 1 ? '↔' : '→'}
              </div>
            )
          })}
          <div className="w-6 h-6 rounded-full bg-white dark:bg-slate-700 border-2 border-slate-300 text-slate-700 dark:text-slate-200 flex items-center justify-center text-[9px] font-bold shrink-0">B</div>
        </div>

        <div className="flex gap-3 mt-3 text-[10px]">
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-red-200 dark:bg-red-800 border border-red-300" /> A→B pierde</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-emerald-200 dark:bg-emerald-800 border border-emerald-300" /> Ambos llegan</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-amber-200 dark:bg-amber-800 border border-amber-300" /> B→A pierde</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 text-center text-sm">
        <div className="bg-slate-50 dark:bg-slate-800 rounded p-2 border dark:border-slate-700">
          <div className="text-xs text-slate-500">Aristas por original</div>
          <div className="font-bold text-slate-800 dark:text-white text-xl"><TeX>{`3^{${rounds}} = ${edgesPerOriginal}`}</TeX></div>
        </div>
        <div className="bg-slate-50 dark:bg-slate-800 rounded p-2 border dark:border-slate-700">
          <div className="text-xs text-slate-500">Nodos intermedios</div>
          <div className="font-bold text-slate-800 dark:text-white text-xl">{edgesPerOriginal + 1}</div>
        </div>
      </div>
    </SimulatorCard>
  )
}
