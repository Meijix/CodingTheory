import { useMemo, useState } from 'react'
import { Table2 } from 'lucide-react'
import { standardArray74 } from '@/courses/coding-theory/lib/gf2'
import SimulatorCard from '@/platform/components/SimulatorCard'
import TeX from '@/platform/components/TeX'

export default function StandardArrayView() {
  const cosets = useMemo(() => standardArray74(), [])
  const [highlight, setHighlight] = useState(null)

  return (
    <SimulatorCard title="Standard Array — Cosets de Hamming [7,4]" icon={Table2} color="slate">
      <p className="text-sm text-slate-600 mb-3">
        El <strong>standard array</strong> organiza <TeX>{'\\mathbb{F}_2^7'}</TeX> (128 vectores) en{' '}
        <TeX>{'2^{n-k} = 8'}</TeX> cosets. Cada fila es un coset <TeX>{'e + C'}</TeX>.
        El <strong>coset leader</strong> (primera columna) es el patrón de error de menor peso.
        La decodificación por síndrome equivale a encontrar la fila del vector recibido.
      </p>

      <div className="overflow-x-auto">
        <table className="text-[10px] font-mono border-collapse">
          <thead>
            <tr>
              <th className="p-1 border bg-slate-200 text-left sticky left-0 z-10">Líder (error)</th>
              {cosets[0]?.row.slice(0, 8).map((_, i) => (
                <th key={i} className="p-1 border bg-slate-100">cw {i}</th>
              ))}
              <th className="p-1 border bg-slate-100">...</th>
            </tr>
          </thead>
          <tbody>
            {cosets.map((coset, ci) => {
              const leaderW = coset.leader.reduce((s, b) => s + b, 0)
              return (
                <tr key={ci}
                  className={ci === 0 ? 'bg-indigo-50' : ''}
                  onMouseEnter={() => setHighlight(ci)}
                  onMouseLeave={() => setHighlight(null)}>
                  <td className={`p-1 border font-bold sticky left-0 z-10 ${
                    ci === 0 ? 'bg-indigo-100 text-indigo-800' : 'bg-amber-50 text-amber-800'
                  }`}>
                    {coset.leader.join('')}
                    <span className="text-slate-400 ml-1">(w={leaderW})</span>
                  </td>
                  {coset.row.slice(0, 8).map((vec, vi) => (
                    <td key={vi} className={`p-1 border ${
                      highlight === ci ? 'bg-indigo-50' : ''
                    }`}>
                      {vec.map((b, bi) => (
                        <span key={bi} className={
                          coset.leader[bi] === 1 ? 'text-red-600 font-bold' : b === 1 ? 'text-slate-700' : 'text-slate-300'
                        }>{b}</span>
                      ))}
                    </td>
                  ))}
                  <td className="p-1 border text-slate-400">+{coset.row.length - 8}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3 text-xs">
        <div className="bg-indigo-50 border border-indigo-200 p-2 rounded">
          <strong>Fila 0:</strong> Las 16 palabras código (coset del vector nulo). Síndrome = (000).
        </div>
        <div className="bg-amber-50 border border-amber-200 p-2 rounded">
          <strong>Filas 1-7:</strong> Patrones de 1 error. Cada líder tiene peso 1.
          El síndrome identifica la fila.
        </div>
      </div>
    </SimulatorCard>
  )
}
