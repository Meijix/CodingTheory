import { useState } from 'react'
import { Layers } from 'lucide-react'
import SimulatorCard from '@/platform/components/SimulatorCard'
import TeX from '@/platform/components/TeX'

export default function SetAgreement() {
  const [n, setN] = useState(4)
  const [k, setK] = useState(2)
  const [t, setT] = useState(1)

  const kSetSolvable = t < k
  const consensusSolvable = t < 1

  return (
    <SimulatorCard title={<>Solubilidad de <TeX>k</TeX>-Set Agreement</>} icon={Layers} color="emerald">
      <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
        En <TeX>k</TeX>-set agreement, los procesos deben decidir a lo sumo <TeX>k</TeX> valores
        distintos. Consenso = 1-set agreement.
      </p>

      <div className="flex gap-4 items-center mb-4 bg-slate-50 dark:bg-slate-800 p-3 rounded-lg border dark:border-slate-700">
        <div>
          <label className="text-xs font-bold text-slate-600 dark:text-slate-400">Procesos (n+1)</label>
          <select value={n} onChange={(e) => setN(Number(e.target.value))} className="ml-1 border rounded p-1 text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white">
            {[2, 3, 4, 5, 6, 7].map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs font-bold text-slate-600 dark:text-slate-400">k</label>
          <select value={k} onChange={(e) => setK(Number(e.target.value))} className="ml-1 border rounded p-1 text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white">
            {Array.from({ length: n }, (_, i) => i + 1).map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs font-bold text-slate-600 dark:text-slate-400">Fallas (t)</label>
          <select value={t} onChange={(e) => setT(Number(e.target.value))} className="ml-1 border rounded p-1 text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white">
            {Array.from({ length: n }, (_, i) => i).map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
        <div className={`p-3 rounded-lg border text-center ${
          kSetSolvable
            ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-300 dark:border-emerald-700'
            : 'bg-red-50 dark:bg-red-900/20 border-red-300 dark:border-red-700'
        }`}>
          <div className="text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">
            <TeX>{`${k}`}</TeX>-set agreement
          </div>
          <div className={`text-lg font-bold ${kSetSolvable ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}`}>
            {kSetSolvable ? 'RESOLUBLE' : 'IMPOSIBLE'}
          </div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">
            <TeX>{`t = ${t} ${kSetSolvable ? '<' : '\\ge'} k = ${k}`}</TeX>
          </div>
        </div>

        <div className={`p-3 rounded-lg border text-center ${
          consensusSolvable
            ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-300 dark:border-emerald-700'
            : 'bg-red-50 dark:bg-red-900/20 border-red-300 dark:border-red-700'
        }`}>
          <div className="text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">Consenso (k=1)</div>
          <div className={`text-lg font-bold ${consensusSolvable ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}`}>
            {consensusSolvable ? 'RESOLUBLE' : 'IMPOSIBLE'}
          </div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">
            <TeX>{`t = ${t} ${consensusSolvable ? '< 1' : '\\ge 1'}`}</TeX>
          </div>
        </div>

        <div className="p-3 rounded-lg border bg-indigo-50 dark:bg-indigo-900/20 border-indigo-300 dark:border-indigo-700 text-center">
          <div className="text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">Wait-free (t=n-1)</div>
          <div className={`text-lg font-bold ${n - 1 < k ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}`}>
            {n - 1 < k ? 'RESOLUBLE' : 'IMPOSIBLE'}
          </div>
          <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">
            <TeX>{`t = n{-}1 = ${n - 1} ${n - 1 < k ? '<' : '\\ge'} k = ${k}`}</TeX>
          </div>
        </div>
      </div>

      <div className="bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-lg p-3 text-xs text-slate-600 dark:text-slate-400">
        <strong>Teorema:</strong> El <TeX>k</TeX>-set agreement para <TeX>{`${n}`}</TeX> procesos es
        resoluble <TeX>t</TeX>-resilientemente si y solo si <TeX>{`t < k`}</TeX>.
        La obstrucción topológica: el complejo de salida del <TeX>k</TeX>-set agreement es el{' '}
        <TeX>{`(k{-}1)`}</TeX>-esqueleto del simplex, que tiene un hoyo en dimensión <TeX>{`k{-}1`}</TeX>.
      </div>
    </SimulatorCard>
  )
}
