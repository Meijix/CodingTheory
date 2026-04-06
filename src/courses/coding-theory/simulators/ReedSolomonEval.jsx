import { useState, useMemo } from 'react'
import { FunctionSquare } from 'lucide-react'
import { reedSolomonEncode } from '@/courses/coding-theory/lib/galoisField'
import SimulatorCard from '@/platform/components/SimulatorCard'
import TeX from '@/platform/components/TeX'

export default function ReedSolomonEval() {
  const [m0, setM0] = useState(2)
  const [m1, setM1] = useState(4)
  const q = 7

  const rsCodeword = useMemo(() => reedSolomonEncode([m0, m1], q), [m0, m1])

  return (
    <SimulatorCard
      title={<>Simulador: Evaluador Reed-Solomon en <TeX>{'\\mathbb{F}_7'}</TeX></>}
      icon={FunctionSquare}
      color="emerald"
    >
      <p className="text-sm text-slate-600 mb-4">
        Construyamos un código RS con <TeX>k=2</TeX> y <TeX>n=6</TeX>. El mensaje es{' '}
        <TeX>{'(m_0, m_1)'}</TeX>. Modifica los coeficientes (valores de 0 a 6):
      </p>

      <div className="flex gap-4 items-center mb-6 bg-slate-50 p-4 rounded-lg border">
        <div className="flex flex-col items-center">
          <label className="text-xs font-bold text-slate-500"><TeX>m_0</TeX></label>
          <input
            type="number"
            min="0"
            max="6"
            value={m0}
            onChange={(e) => setM0(((Number(e.target.value) % q) + q) % q)}
            className="w-16 h-10 text-center border rounded font-bold"
          />
        </div>
        <div className="text-xl font-bold">+</div>
        <div className="flex flex-col items-center">
          <label className="text-xs font-bold text-slate-500"><TeX>m_1</TeX></label>
          <input
            type="number"
            min="0"
            max="6"
            value={m1}
            onChange={(e) => setM1(((Number(e.target.value) % q) + q) % q)}
            className="w-16 h-10 text-center border rounded font-bold"
          />
        </div>
        <div className="text-xl font-bold"><TeX>x</TeX></div>
        <div className="ml-4 pl-4 border-l-2 text-emerald-800 font-bold bg-emerald-100 px-3 py-1 rounded">
          <TeX>{`P(x) = ${m0} + ${m1}x \\pmod 7`}</TeX>
        </div>
      </div>

      <h4 className="text-sm font-bold text-slate-600 mb-2">Evaluación y Palabra Código Generada:</h4>
      <div className="overflow-x-auto">
        <table className="w-full text-center border-collapse">
          <thead>
            <tr className="bg-slate-100 border-b">
              <th className="p-2 border-r"><TeX>x</TeX> (Nodo)</th>
              {[1, 2, 3, 4, 5, 6].map((x) => (
                <th key={x} className="p-2 font-mono text-slate-500 border-r">{x}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-2 font-bold bg-slate-50 border-r"><TeX>P(x)</TeX></td>
              {rsCodeword.map((val, i) => (
                <td key={i} className="p-2 border-r font-mono font-bold text-lg text-emerald-700 bg-emerald-50">
                  {val}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-xs text-slate-400 mt-2 text-center">
        Nota cómo cambiar un coeficiente altera casi todos los símbolos (alta distancia).
      </p>
    </SimulatorCard>
  )
}
