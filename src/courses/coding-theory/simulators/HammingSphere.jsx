import { useState } from 'react'
import { hammingBoundMaxWords } from '@/courses/coding-theory/lib/combinatorics'
import ParamSlider from '@/platform/components/ParamSlider'
import TeX from '@/platform/components/TeX'
import FormulaBox from '@/platform/components/FormulaBox'

export default function HammingSphere() {
  const [n, setN] = useState(7)
  const [t, setT] = useState(1)
  const maxWords = hammingBoundMaxWords(n, t)

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <h3 className="text-xl font-bold text-slate-800 mb-3">
        Esfera-Empaquetamiento (Hamming)
      </h3>
      <FormulaBox className="mb-4">
        <TeX block>{'2^k \\cdot \\sum_{i=0}^t \\binom{n}{i} \\le 2^n'}</TeX>
      </FormulaBox>
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 space-y-4">
          <ParamSlider label="Longitud (n):" value={n} min={3} max={24} onChange={setN} />
          <ParamSlider
            label="Errores (t):"
            value={t}
            min={1}
            max={Math.floor((n - 1) / 2)}
            onChange={setT}
          />
        </div>
        <div className="flex-1 bg-indigo-50 border border-indigo-200 p-4 rounded-xl text-center flex flex-col justify-center shadow-inner">
          <span className="text-sm text-indigo-800 font-bold mb-1">Máx palabras en espacio:</span>
          <span className="text-4xl font-black text-indigo-600">{maxWords}</span>
        </div>
      </div>
    </div>
  )
}
