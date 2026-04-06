import { useState, useMemo } from 'react'
import { Ruler } from 'lucide-react'
import { allHamming74Codewords } from '@/courses/coding-theory/lib/gf2'
import SimulatorCard from '@/platform/components/SimulatorCard'
import TeX from '@/platform/components/TeX'

export default function DistanceCalculator() {
  const all = useMemo(() => allHamming74Codewords(), [])
  const [sel1, setSel1] = useState(0)
  const [sel2, setSel2] = useState(1)

  const c1 = all[sel1].codeword
  const c2 = all[sel2].codeword
  const dist = c1.reduce((d, b, i) => d + (b !== c2[i] ? 1 : 0), 0)

  // Matriz de distancias (16x16) — encontrar mínima
  const distMatrix = useMemo(() => {
    let minDist = Infinity
    const pairs = []
    for (let i = 0; i < all.length; i++) {
      for (let j = i + 1; j < all.length; j++) {
        const d = all[i].codeword.reduce((s, b, k) => s + (b !== all[j].codeword[k] ? 1 : 0), 0)
        if (d < minDist) minDist = d
        if (d <= 3) pairs.push({ i, j, d })
      }
    }
    return { minDist, closestPairs: pairs.slice(0, 10) }
  }, [all])

  return (
    <SimulatorCard title="Explorador de Distancias — Hamming [7,4]" icon={Ruler} color="indigo">
      <p className="text-sm text-slate-600 mb-3">
        Selecciona dos palabras código y observa su distancia bit a bit. La distancia mínima entre
        cualesquiera dos codewords distintas es <TeX>{`d = ${distMatrix.minDist}`}</TeX>.
      </p>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="text-xs font-bold text-indigo-700">Palabra 1:</label>
          <select value={sel1} onChange={(e) => setSel1(Number(e.target.value))} className="w-full border rounded p-1 font-mono text-sm mt-1">
            {all.map((c, i) => <option key={i} value={i}>{c.msg} → {c.codeword.join('')}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs font-bold text-emerald-700">Palabra 2:</label>
          <select value={sel2} onChange={(e) => setSel2(Number(e.target.value))} className="w-full border rounded p-1 font-mono text-sm mt-1">
            {all.map((c, i) => <option key={i} value={i}>{c.msg} → {c.codeword.join('')}</option>)}
          </select>
        </div>
      </div>

      {/* Comparación bit a bit */}
      <div className="bg-slate-50 p-4 rounded border mb-4">
        <div className="flex justify-center gap-0.5 mb-1">
          {c1.map((b, i) => (
            <div key={i} className="w-10 text-center">
              <span className="text-[10px] text-slate-400">pos {i}</span>
            </div>
          ))}
        </div>
        <div className="flex justify-center gap-0.5 mb-1">
          {c1.map((b, i) => (
            <div key={i} className={`w-10 h-10 flex items-center justify-center font-mono font-bold rounded border ${
              b !== c2[i] ? 'bg-red-100 border-red-300 text-red-700' : 'bg-indigo-50 border-indigo-200 text-indigo-700'
            }`}>{b}</div>
          ))}
        </div>
        <div className="flex justify-center gap-0.5 mb-1">
          {c2.map((b, i) => (
            <div key={i} className={`w-10 h-10 flex items-center justify-center font-mono font-bold rounded border ${
              b !== c1[i] ? 'bg-red-100 border-red-300 text-red-700' : 'bg-emerald-50 border-emerald-200 text-emerald-700'
            }`}>{b}</div>
          ))}
        </div>
        <div className="flex justify-center gap-0.5">
          {c1.map((b, i) => (
            <div key={i} className="w-10 text-center">
              {b !== c2[i]
                ? <span className="text-red-600 font-bold text-xs">≠</span>
                : <span className="text-emerald-500 text-xs">=</span>}
            </div>
          ))}
        </div>
      </div>

      <div className="text-center mb-4">
        <span className="text-lg font-bold text-slate-800">
          <TeX>{`\\Delta(c_1, c_2) = ${dist}`}</TeX>
        </span>
        {sel1 === sel2 && <span className="text-xs text-slate-400 ml-2">(misma palabra)</span>}
      </div>

      {/* Pares más cercanos */}
      <details className="bg-slate-50 rounded border p-3">
        <summary className="text-sm font-bold text-slate-700 cursor-pointer">
          Pares a distancia mínima (d={distMatrix.minDist})
        </summary>
        <div className="mt-2 space-y-1 text-xs font-mono">
          {distMatrix.closestPairs.filter((p) => p.d === distMatrix.minDist).map((p, i) => (
            <div key={i} className="flex gap-2 items-center bg-white p-1 rounded border">
              <span className="text-indigo-700">{all[p.i].codeword.join('')}</span>
              <span className="text-slate-400">↔</span>
              <span className="text-emerald-700">{all[p.j].codeword.join('')}</span>
              <span className="text-red-600 font-bold">Δ={p.d}</span>
            </div>
          ))}
        </div>
      </details>
    </SimulatorCard>
  )
}
