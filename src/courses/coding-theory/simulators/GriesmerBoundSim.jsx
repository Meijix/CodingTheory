import { useState } from 'react'
import { BarChart3 } from 'lucide-react'
import SimulatorCard from '@/platform/components/SimulatorCard'
import ParamSlider from '@/platform/components/ParamSlider'

function griesmer(k, d) {
  let sum = 0
  for (let i = 0; i < k; i++) sum += Math.ceil(d / Math.pow(2, i))
  return sum
}

export default function GriesmerBoundSim() {
  const [k, setK] = useState(4)
  const [d, setD] = useState(3)

  const n_min = griesmer(k, d)
  const terms = Array.from({ length: k }, (_, i) => ({
    i,
    divisor: Math.pow(2, i),
    fraction: d / Math.pow(2, i),
    ceil: Math.ceil(d / Math.pow(2, i)),
  }))

  return (
    <SimulatorCard title="Cota de Griesmer" icon={BarChart3} color="indigo">
      <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
        Para un código binario (n, k, d): <strong>n ≥ Σ ⌈d/2ⁱ⌉</strong> para i = 0, …, k−1.
      </p>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <ParamSlider label="Dimensión k" value={k} min={1} max={10} onChange={setK} />
        <ParamSlider label="Distancia d" value={d} min={1} max={20} onChange={setD} />
      </div>

      <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
        <div className="text-center mb-4">
          <span className="text-3xl font-bold text-indigo-700 dark:text-indigo-300">n ≥ {n_min}</span>
        </div>

        <table className="w-full text-sm">
          <thead>
            <tr className="text-slate-500 dark:text-slate-400 text-xs">
              <th className="text-left py-1">i</th>
              <th className="text-center">2ⁱ</th>
              <th className="text-center">d / 2ⁱ</th>
              <th className="text-center">⌈d / 2ⁱ⌉</th>
              <th className="text-right">Visual</th>
            </tr>
          </thead>
          <tbody>
            {terms.map(t => (
              <tr key={t.i} className="border-t border-slate-200 dark:border-slate-600">
                <td className="py-1.5 font-mono font-bold text-slate-600 dark:text-slate-300">{t.i}</td>
                <td className="text-center font-mono text-slate-500 dark:text-slate-400">{t.divisor}</td>
                <td className="text-center font-mono text-slate-500 dark:text-slate-400">{t.fraction.toFixed(2)}</td>
                <td className="text-center font-mono font-bold text-indigo-700 dark:text-indigo-300">{t.ceil}</td>
                <td className="text-right">
                  <div className="inline-flex gap-px">
                    {Array.from({ length: t.ceil }, (_, j) => (
                      <span key={j} className="w-2 h-4 rounded-sm bg-indigo-400 dark:bg-indigo-500" />
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-slate-300 dark:border-slate-500 font-bold">
              <td colSpan={3} className="py-2 text-right text-slate-600 dark:text-slate-300">Total =</td>
              <td className="text-center text-indigo-700 dark:text-indigo-300 text-lg">{n_min}</td>
              <td />
            </tr>
          </tfoot>
        </table>

        <div className="mt-3 text-xs text-slate-500 dark:text-slate-400 text-center">
          Un código binario ({n_min}, {k}, {d}) necesita al menos <strong>{n_min}</strong> bits de longitud.
          {n_min === d + k - 1 && <span className="text-emerald-600 dark:text-emerald-400 font-bold ml-1">Coincide con Singleton.</span>}
        </div>
      </div>
    </SimulatorCard>
  )
}
