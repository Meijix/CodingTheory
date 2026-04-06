import { useState, useMemo } from 'react'
import { Flower2 } from 'lucide-react'
import SimulatorCard from '@/platform/components/SimulatorCard'
import TeX from '@/platform/components/TeX'

export default function FlowerAlgorithm() {
  const [M, setM] = useState(4)
  const [a, setA] = useState(2)
  const [b, setB] = useState(3)
  const [scenario, setScenario] = useState('both') // 'both', 'a_only', 'b_only'

  const result = useMemo(() => {
    const decide = (knows_own, knows_other, own, other, max) => {
      if (knows_other) {
        if (own === 0 && other === 0) return 0
        if (own === max && other === max) return 2
        return 1
      }
      if (own === 0) return 0
      if (own === max) return 2
      return 1
    }

    let xA, xB
    if (scenario === 'both') {
      xA = decide(true, true, a, b, M)
      xB = decide(true, true, b, a, M)
    } else if (scenario === 'a_only') {
      xA = decide(true, true, a, b, M)
      xB = decide(true, false, b, null, M)
    } else {
      xA = decide(true, false, a, null, M)
      xB = decide(true, true, b, a, M)
    }

    return { xA, xB, diff: Math.abs(xA - xB), valid: Math.abs(xA - xB) <= 1 }
  }, [a, b, M, scenario])

  const flowers = (n) => n === 0 ? '🌑' : n === 1 ? '🌸' : '🌸🌸'

  return (
    <SimulatorCard title="Algoritmo de Flores — Acuerdo Aproximado" icon={Flower2} color="emerald">
      <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
        A y B regalan flores (0, 1 o 2) cumpliendo <TeX>{'|x - y| \\le 1'}</TeX>.
        Prueba diferentes combinaciones y escenarios de comunicación.
      </p>

      <div className="grid grid-cols-3 gap-3 mb-4 bg-slate-50 dark:bg-slate-800 p-3 rounded-lg border dark:border-slate-700">
        <div>
          <label className="text-xs font-bold text-slate-600 dark:text-slate-400">M</label>
          <input type="range" min="1" max="8" value={M} onChange={(e) => setM(Number(e.target.value))} className="w-full" />
          <span className="text-xs font-mono">{M}</span>
        </div>
        <div>
          <label className="text-xs font-bold text-slate-600 dark:text-slate-400">a (A→B)</label>
          <input type="range" min="0" max={M} value={a} onChange={(e) => setA(Number(e.target.value))} className="w-full" />
          <span className="text-xs font-mono">{a}</span>
        </div>
        <div>
          <label className="text-xs font-bold text-slate-600 dark:text-slate-400">b (B→A)</label>
          <input type="range" min="0" max={M} value={b} onChange={(e) => setB(Number(e.target.value))} className="w-full" />
          <span className="text-xs font-mono">{b}</span>
        </div>
      </div>

      <div className="flex gap-2 mb-4">
        {[
          { key: 'both', label: 'Ambos reciben' },
          { key: 'a_only', label: 'Solo A recibe' },
          { key: 'b_only', label: 'Solo B recibe' },
        ].map((s) => (
          <button key={s.key} type="button" onClick={() => setScenario(s.key)}
            className={`px-3 py-1.5 rounded text-xs font-bold ${scenario === s.key ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'}`}>
            {s.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-white dark:bg-slate-900 border dark:border-slate-700 rounded-lg p-4 text-center">
          <div className="text-xs font-bold text-slate-500 mb-1">A regala</div>
          <div className="text-3xl mb-1">{flowers(result.xA)}</div>
          <div className="font-bold text-xl text-slate-800 dark:text-white">{result.xA} flor{result.xA !== 1 ? 'es' : ''}</div>
          <div className="text-[10px] text-slate-400 mt-1">
            {scenario === 'b_only' ? `Solo sabe a=${a}` : `Sabe a=${a}, b=${b}`}
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 border dark:border-slate-700 rounded-lg p-4 text-center">
          <div className="text-xs font-bold text-slate-500 mb-1">B regala</div>
          <div className="text-3xl mb-1">{flowers(result.xB)}</div>
          <div className="font-bold text-xl text-slate-800 dark:text-white">{result.xB} flor{result.xB !== 1 ? 'es' : ''}</div>
          <div className="text-[10px] text-slate-400 mt-1">
            {scenario === 'a_only' ? `Solo sabe b=${b}` : `Sabe a=${a}, b=${b}`}
          </div>
        </div>
      </div>

      <div className={`p-3 rounded-lg text-center text-sm font-bold ${
        result.valid
          ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700'
          : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 border border-red-300 dark:border-red-700'
      }`}>
        <TeX>{`|x_A - x_B| = |${result.xA} - ${result.xB}| = ${result.diff} ${result.valid ? '\\le' : '>'} 1`}</TeX>
        {' '}{result.valid ? '✓ Válido' : '✗ Inválido'}
      </div>
    </SimulatorCard>
  )
}
