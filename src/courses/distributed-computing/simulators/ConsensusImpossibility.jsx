import { useState } from 'react'
import { Ban } from 'lucide-react'
import SimulatorCard from '@/platform/components/SimulatorCard'
import TeX from '@/platform/components/TeX'

export default function ConsensusImpossibility() {
  const [n, setN] = useState(3)
  const [round, setRound] = useState(0)

  // Simulate chromatic subdivision growth
  const vertices = round === 0 ? n : n * Math.pow(3, round)
  const simplices = round === 0 ? 1 : Math.pow(3, round)

  // Show the key argument: connected protocol complex vs disconnected output
  const outputComponents = 2 // always 2 for binary consensus

  return (
    <SimulatorCard title="Imposibilidad del Consenso — Argumento Topológico" icon={Ban} color="emerald">
      <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
        El consenso binario para <TeX>{'n+1'}</TeX> procesos es imposible wait-free.
        La razón: el complejo de protocolo es <strong>conexo</strong> pero el de salida es <strong>desconexo</strong>.
      </p>

      <div className="flex gap-4 items-center mb-4 bg-slate-50 dark:bg-slate-800 p-3 rounded-lg border dark:border-slate-700">
        <div>
          <label className="text-xs font-bold text-slate-600 dark:text-slate-400">Procesos</label>
          <select value={n} onChange={(e) => { setN(Number(e.target.value)); setRound(0) }} className="ml-2 border rounded p-1 text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white">
            {[2, 3, 4, 5].map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs font-bold text-slate-600 dark:text-slate-400">Rondas IS</label>
          <div className="flex gap-1 ml-2">
            {[0, 1, 2, 3].map((r) => (
              <button key={r} type="button" onClick={() => setRound(r)}
                className={`w-8 h-8 rounded text-sm font-bold ${round === r ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'}`}>
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        {/* Protocol complex */}
        <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-lg p-4 text-center">
          <h4 className="text-sm font-bold text-emerald-800 dark:text-emerald-300 mb-2">
            Complejo de Protocolo <TeX>{'\\text{Ch}^{' + round + '}(\\mathcal{I})'}</TeX>
          </h4>
          <div className="text-3xl font-black text-emerald-700 dark:text-emerald-400 mb-1">{vertices}</div>
          <div className="text-xs text-emerald-600 dark:text-emerald-400">vértices</div>
          <div className="mt-2 px-3 py-1 bg-emerald-200 dark:bg-emerald-800 rounded-full text-xs font-bold text-emerald-800 dark:text-emerald-200 inline-block">
            CONEXO
          </div>
          <p className="text-[10px] text-emerald-600 dark:text-emerald-400 mt-1">
            La subdivisión cromática siempre produce un complejo conexo
          </p>
        </div>

        {/* Output complex */}
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 text-center">
          <h4 className="text-sm font-bold text-red-800 dark:text-red-300 mb-2">
            Complejo de Salida <TeX>{'\\mathcal{O}'}</TeX>
          </h4>
          <div className="text-3xl font-black text-red-700 dark:text-red-400 mb-1">{outputComponents}</div>
          <div className="text-xs text-red-600 dark:text-red-400">componentes</div>
          <div className="mt-2 px-3 py-1 bg-red-200 dark:bg-red-800 rounded-full text-xs font-bold text-red-800 dark:text-red-200 inline-block">
            DESCONEXO
          </div>
          <p className="text-[10px] text-red-600 dark:text-red-400 mt-1">
            {"{"} todos deciden 0 {"}"} y {"{"} todos deciden 1 {"}"} están separados
          </p>
        </div>
      </div>

      <div className="bg-slate-800 dark:bg-slate-950 text-white p-4 rounded-lg text-center">
        <p className="text-sm font-bold mb-1">No existe mapa simplicial continuo</p>
        <p className="text-xs text-slate-300">
          <TeX>{'\\delta: \\text{Ch}^r(\\mathcal{I}) \\to \\mathcal{O}'}</TeX> portado por <TeX>{'\\Delta'}</TeX>
        </p>
        <p className="text-xs text-slate-400 mt-2">
          Un espacio conexo no puede mapearse a uno desconexo respetando las restricciones de borde.
          Sin importar cuántas rondas (<TeX>{'r = ' + round}</TeX>), la subdivisión sigue siendo conexa.
        </p>
      </div>
    </SimulatorCard>
  )
}
