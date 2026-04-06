import { useState, useMemo } from 'react'
import { Target } from 'lucide-react'
import SimulatorCard from '@/platform/components/SimulatorCard'
import TeX from '@/platform/components/TeX'

export default function KApproxAgreement() {
  const [k, setK] = useState(9)
  const [vA, setVA] = useState(0)
  const [vB, setVB] = useState(9)
  const [round, setRound] = useState(0)

  const history = useMemo(() => {
    const h = [{ a: vA, b: vB, diam: Math.abs(vA - vB) }]
    let a = vA, b = vB
    for (let r = 0; r < 5; r++) {
      // Simplicial map: move to barycenter of what you see
      // 3 scenarios: A sees both, B sees both, both see both
      // Worst case: each moves to midpoint of their view
      const mid = (a + b) / 2
      const newA = (a + mid) / 2 // A sees [a, mid] → takes center
      const newB = (mid + b) / 2 // B sees [mid, b] → takes center
      a = newA
      b = newB
      h.push({ a, b, diam: Math.abs(a - b) })
    }
    return h
  }, [vA, vB])

  const current = history[Math.min(round, history.length - 1)]
  const requiredRounds = Math.ceil(Math.log(k) / Math.log(3))

  return (
    <SimulatorCard title={<>k-Acuerdo Aproximado — Convergencia por Factor 3</>} icon={Target} color="emerald">
      <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
        Dos procesos con valores iniciales convergen al centro. Cada ronda reduce
        el diámetro por factor ~3. Se necesitan <TeX>{`\\lceil \\log_3(${k}) \\rceil = ${requiredRounds}`}</TeX> rondas.
      </p>

      <div className="grid grid-cols-3 gap-3 mb-4 bg-slate-50 dark:bg-slate-800 p-3 rounded-lg border dark:border-slate-700">
        <div>
          <label className="text-xs font-bold text-slate-600 dark:text-slate-400">k = {k}</label>
          <input type="range" min="3" max="27" value={k} onChange={(e) => { setK(Number(e.target.value)); setRound(0) }} className="w-full" />
        </div>
        <div>
          <label className="text-xs font-bold text-slate-600 dark:text-slate-400">v_A = {vA}</label>
          <input type="range" min="0" max={k} value={vA} onChange={(e) => { setVA(Number(e.target.value)); setRound(0) }} className="w-full" />
        </div>
        <div>
          <label className="text-xs font-bold text-slate-600 dark:text-slate-400">v_B = {vB}</label>
          <input type="range" min="0" max={k} value={vB} onChange={(e) => { setVB(Number(e.target.value)); setRound(0) }} className="w-full" />
        </div>
      </div>

      {/* Visual number line */}
      <div className="bg-white dark:bg-slate-900 border dark:border-slate-700 rounded-lg p-4 mb-4">
        <div className="relative h-12 mb-2">
          <div className="absolute inset-x-0 top-1/2 h-0.5 bg-slate-200 dark:bg-slate-600" />
          {/* A marker */}
          <div className="absolute top-0 transition-all duration-500"
            style={{ left: `${(current.a / k) * 100}%`, transform: 'translateX(-50%)' }}>
            <div className="w-8 h-8 rounded-full bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-800 flex items-center justify-center text-[10px] font-bold">A</div>
            <div className="text-[9px] text-center font-mono text-slate-500 mt-0.5">{current.a.toFixed(1)}</div>
          </div>
          {/* B marker */}
          <div className="absolute top-0 transition-all duration-500"
            style={{ left: `${(current.b / k) * 100}%`, transform: 'translateX(-50%)' }}>
            <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px] font-bold">B</div>
            <div className="text-[9px] text-center font-mono text-slate-500 mt-0.5">{current.b.toFixed(1)}</div>
          </div>
        </div>
        <div className="flex justify-between text-[10px] text-slate-400">
          <span>0</span><span>{k}</span>
        </div>
      </div>

      {/* Round controls */}
      <div className="flex gap-2 mb-4 items-center">
        <span className="text-xs font-bold text-slate-600 dark:text-slate-400">Ronda:</span>
        {[0, 1, 2, 3, 4, 5].map((r) => (
          <button key={r} type="button" onClick={() => setRound(r)}
            className={`w-8 h-8 rounded text-xs font-bold ${round === r ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'}`}>
            {r}
          </button>
        ))}
      </div>

      {/* Convergence table */}
      <div className="overflow-x-auto">
        <table className="w-full text-xs text-center border-collapse">
          <thead><tr className="bg-slate-100 dark:bg-slate-700">
            <th className="border dark:border-slate-600 p-1.5">Ronda</th>
            <th className="border dark:border-slate-600 p-1.5">A</th>
            <th className="border dark:border-slate-600 p-1.5">B</th>
            <th className="border dark:border-slate-600 p-1.5">Diámetro</th>
            <th className="border dark:border-slate-600 p-1.5">Reducción</th>
          </tr></thead>
          <tbody>
            {history.slice(0, 6).map((h, i) => (
              <tr key={i} className={i === round ? 'bg-emerald-50 dark:bg-emerald-900/20 font-bold' : ''}>
                <td className="border dark:border-slate-600 p-1.5">{i}</td>
                <td className="border dark:border-slate-600 p-1.5 font-mono">{h.a.toFixed(2)}</td>
                <td className="border dark:border-slate-600 p-1.5 font-mono">{h.b.toFixed(2)}</td>
                <td className="border dark:border-slate-600 p-1.5 font-mono">{h.diam.toFixed(2)}</td>
                <td className="border dark:border-slate-600 p-1.5">
                  {i > 0 ? `×${(history[i - 1].diam / Math.max(h.diam, 0.001)).toFixed(1)}` : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SimulatorCard>
  )
}
