import { useState, useMemo } from 'react'
import { Activity } from 'lucide-react'
import { binaryEntropy } from '@/courses/coding-theory/lib/information'
import { hammingSphereVolume } from '@/courses/coding-theory/lib/combinatorics'
import SimulatorCard from '@/platform/components/SimulatorCard'
import TeX from '@/platform/components/TeX'

export default function EntropyVisualizer() {
  const [n, setN] = useState(20)
  const [p, setP] = useState(0.2)

  const exactVol = useMemo(() => hammingSphereVolume(n, Math.floor(p * n), 2), [n, p])
  const entropyApprox = useMemo(() => Math.pow(2, binaryEntropy(p) * n), [n, p])
  const ratio = exactVol > 0 ? (entropyApprox / exactVol).toFixed(2) : '—'

  // Tabla comparativa para varios n
  const comparisons = useMemo(() => {
    const ns = [5, 10, 15, 20, 30, 50]
    return ns.map((ni) => {
      const t = Math.floor(p * ni)
      const exact = hammingSphereVolume(ni, t, 2)
      const approx = Math.pow(2, binaryEntropy(p) * ni)
      return { n: ni, t, exact, approx: Math.round(approx), ratio: (approx / exact).toFixed(2) }
    })
  }, [p])

  return (
    <SimulatorCard title={<>Entropía y Volumen de Bola: <TeX>{'\\text{Vol} \\approx 2^{H(p) \\cdot n}'}</TeX></>} icon={Activity} color="amber">
      <p className="text-sm text-slate-600 mb-3">
        La Proposición 3.3.3 dice que <TeX>{'\\text{Vol}_2(pn, n) \\approx 2^{H_2(p) \\cdot n}'}</TeX>.
        Verifica aquí qué tan buena es la aproximación para distintos valores de <TeX>n</TeX>.
      </p>

      <div className="flex gap-6 items-center mb-4 bg-slate-50 p-3 rounded border">
        <div className="flex-1">
          <label className="text-xs font-bold text-slate-600 flex justify-between">
            <span><TeX>p</TeX> (fracción de radio)</span>
            <span>{p.toFixed(2)}</span>
          </label>
          <input type="range" min="0.01" max="0.49" step="0.01" value={p}
            onChange={(e) => setP(Number(e.target.value))} className="w-full" />
        </div>
        <div className="text-center">
          <div className="text-xs text-amber-600 font-bold"><TeX>{'H_2(p)'}</TeX></div>
          <div className="text-2xl font-black text-amber-800">{binaryEntropy(p).toFixed(4)}</div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs text-center border-collapse">
          <thead>
            <tr className="bg-slate-100">
              <th className="border p-1.5"><TeX>n</TeX></th>
              <th className="border p-1.5"><TeX>{'t = \\lfloor pn \\rfloor'}</TeX></th>
              <th className="border p-1.5"><TeX>{'\\text{Vol}(t,n)'}</TeX> exacto</th>
              <th className="border p-1.5"><TeX>{'2^{H(p) \\cdot n}'}</TeX> aprox</th>
              <th className="border p-1.5">Ratio</th>
            </tr>
          </thead>
          <tbody>
            {comparisons.map((row) => (
              <tr key={row.n} className={row.n === n ? 'bg-amber-50 font-bold' : ''}>
                <td className="border p-1.5">{row.n}</td>
                <td className="border p-1.5">{row.t}</td>
                <td className="border p-1.5 font-mono">{row.exact.toLocaleString()}</td>
                <td className="border p-1.5 font-mono">{row.approx.toLocaleString()}</td>
                <td className={`border p-1.5 font-mono ${
                  Math.abs(Number(row.ratio) - 1) < 0.5 ? 'text-emerald-700' : 'text-amber-700'
                }`}>{row.ratio}×</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-3 bg-amber-50 border border-amber-200 p-3 rounded text-xs text-amber-800">
        <strong>Observación:</strong> El ratio converge a 1 conforme <TeX>n</TeX> crece — la aproximación
        por entropía se vuelve cada vez más precisa. Para <TeX>{'n \\ge 30'}</TeX>, el error es menor
        que un factor de 10. Esto justifica usar <TeX>{'H_q(p)'}</TeX> en las cotas asintóticas.
      </div>
    </SimulatorCard>
  )
}
