import { useState, useMemo } from 'react'
import { Scale } from 'lucide-react'
import SimulatorCard from '@/platform/components/SimulatorCard'
import TeX from '@/platform/components/TeX'

export default function OmissionConsensus() {
  const [vA, setVA] = useState(1)
  const [vB, setVB] = useState(0)
  const [pAB, setPAB] = useState(0.8)
  const [runs, setRuns] = useState(0)

  const result = useMemo(() => {
    if (runs === 0) return null
    let agreements = 0
    let total = runs
    for (let i = 0; i < total; i++) {
      const dA = vA // leader always decides own value
      const msgReceived = Math.random() < pAB
      const dB = msgReceived ? vA : vB
      if (dA === dB) agreements++
    }
    return { agreements, total, rate: (agreements / total * 100).toFixed(1) }
  }, [runs, vA, vB, pAB])

  const theoreticalError = vA === vB ? 0 : (1 - pAB)

  return (
    <SimulatorCard title="Consenso por Omisión — Dominio del Más Fuerte" icon={Scale} color="emerald">
      <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
        A es líder (siempre decide su valor). B sigue a A si recibe su mensaje.
        Probabilidad del canal A→B: <TeX>{`p_{AB} = ${pAB}`}</TeX>.
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4 bg-slate-50 dark:bg-slate-800 p-3 rounded-lg border dark:border-slate-700">
        <div>
          <label className="text-xs font-bold text-slate-600 dark:text-slate-400">v_A</label>
          <select value={vA} onChange={(e) => { setVA(Number(e.target.value)); setRuns(0) }} className="w-full border rounded p-1 text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white">
            <option value={0}>0</option><option value={1}>1</option>
          </select>
        </div>
        <div>
          <label className="text-xs font-bold text-slate-600 dark:text-slate-400">v_B</label>
          <select value={vB} onChange={(e) => { setVB(Number(e.target.value)); setRuns(0) }} className="w-full border rounded p-1 text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white">
            <option value={0}>0</option><option value={1}>1</option>
          </select>
        </div>
        <div className="col-span-2">
          <label className="text-xs font-bold text-slate-600 dark:text-slate-400">p_AB = {pAB}</label>
          <input type="range" min="0.1" max="1" step="0.05" value={pAB}
            onChange={(e) => { setPAB(Number(e.target.value)); setRuns(0) }} className="w-full" />
        </div>
      </div>

      <div className="flex gap-2 mb-4">
        <button type="button" onClick={() => setRuns(100)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded text-sm font-bold">
          Simular 100 ejecuciones
        </button>
        <button type="button" onClick={() => setRuns(1000)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded text-sm font-bold">
          Simular 1000
        </button>
        <button type="button" onClick={() => setRuns(0)}
          className="bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-4 py-2 rounded text-sm font-bold">
          Reset
        </button>
      </div>

      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="bg-slate-50 dark:bg-slate-800 rounded p-3 border dark:border-slate-700">
          <div className="text-xs text-slate-500">Error teórico</div>
          <div className="font-bold text-lg text-slate-800 dark:text-white">{(theoreticalError * 100).toFixed(1)}%</div>
          <div className="text-[10px] text-slate-400"><TeX>{vA === vB ? '0' : `1 - p_{AB}`}</TeX></div>
        </div>
        <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded p-3 border border-emerald-200 dark:border-emerald-800">
          <div className="text-xs text-emerald-600">Acuerdos</div>
          <div className="font-bold text-lg text-emerald-800 dark:text-emerald-300">{result ? result.agreements : '—'}</div>
        </div>
        <div className="bg-slate-50 dark:bg-slate-800 rounded p-3 border dark:border-slate-700">
          <div className="text-xs text-slate-500">Tasa de acuerdo</div>
          <div className="font-bold text-lg text-slate-800 dark:text-white">{result ? `${result.rate}%` : '—'}</div>
        </div>
      </div>
    </SimulatorCard>
  )
}
