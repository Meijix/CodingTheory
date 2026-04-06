import { useMemo } from 'react'
import { BarChart3 } from 'lucide-react'
import { allHamming74Codewords, weightDistribution74 } from '@/courses/coding-theory/lib/gf2'
import SimulatorCard from '@/platform/components/SimulatorCard'
import TeX from '@/platform/components/TeX'

export default function WeightEnumerator() {
  const dist = useMemo(() => weightDistribution74(), [])
  const all = useMemo(() => allHamming74Codewords(), [])
  const maxCount = Math.max(...Object.values(dist))

  const entries = []
  for (let w = 0; w <= 7; w++) {
    entries.push({ w, count: dist[w] || 0 })
  }

  // Polinomio enumerador de pesos
  const polyTerms = entries
    .filter((e) => e.count > 0)
    .map((e) => (e.count === 1 ? '' : e.count) + (e.w === 0 ? '1' : `z^{${e.w}}`))
    .join(' + ')

  return (
    <SimulatorCard title="Distribución de Pesos — Hamming [7,4,3]" icon={BarChart3} color="indigo">
      <p className="text-sm text-slate-600 mb-3">
        El <strong>polinomio enumerador de pesos</strong> <TeX>{'W_C(z)'}</TeX> cuenta cuántas
        palabras código tienen cada peso. Para un código lineal, la distancia mínima es el menor
        exponente no nulo.
      </p>

      <div className="bg-slate-50 border py-2 px-3 rounded text-center mb-4 text-sm">
        <TeX block>{`W_C(z) = ${polyTerms}`}</TeX>
      </div>

      {/* Gráfico de barras */}
      <div className="flex items-end gap-2 h-40 mb-4 px-4">
        {entries.map(({ w, count }) => (
          <div key={w} className="flex-1 flex flex-col items-center">
            <span className="text-xs font-bold text-slate-700 mb-1">{count}</span>
            <div
              className={`w-full rounded-t transition-all ${count > 0 ? 'bg-indigo-500' : 'bg-slate-200'}`}
              style={{ height: `${count > 0 ? (count / maxCount) * 100 : 4}%`, minHeight: count > 0 ? 8 : 2 }}
            />
            <span className="text-xs text-slate-500 mt-1">w={w}</span>
          </div>
        ))}
      </div>

      {/* Tabla de todas las codewords agrupadas por peso */}
      <details className="bg-slate-50 rounded border p-3">
        <summary className="text-sm font-bold text-slate-700 cursor-pointer">
          Ver las 16 palabras código (clic para expandir)
        </summary>
        <div className="mt-2 max-h-64 overflow-y-auto">
          <table className="w-full text-xs text-center font-mono">
            <thead className="sticky top-0 bg-slate-100">
              <tr>
                <th className="p-1 border">Mensaje</th>
                <th className="p-1 border">Palabra código</th>
                <th className="p-1 border">Peso</th>
              </tr>
            </thead>
            <tbody>
              {all.map(({ msg, codeword, weight }, i) => (
                <tr key={i} className={weight === 0 ? 'bg-slate-100' : weight === 3 ? 'bg-amber-50' : ''}>
                  <td className="p-1 border">{msg}</td>
                  <td className="p-1 border">
                    {codeword.map((b, j) => (
                      <span key={j} className={b === 1 ? 'text-indigo-700 font-bold' : 'text-slate-300'}>{b}</span>
                    ))}
                  </td>
                  <td className="p-1 border font-bold">{weight}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>

      <div className="mt-3 bg-indigo-50 border border-indigo-200 p-3 rounded text-xs text-indigo-800">
        <strong>Observaciones:</strong> (1) Solo 1 codeword tiene peso 0 (la nula).
        (2) No hay codewords de peso 1 ni 2 — confirma <TeX>{'d = 3'}</TeX>.
        (3) El código tiene 7 codewords de peso 3 y 7 de peso 4 — simetría respecto al complemento.
      </div>
    </SimulatorCard>
  )
}
