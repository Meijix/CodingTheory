import { useState, useMemo } from 'react'
import { Grid3X3 } from 'lucide-react'
import { encodeHamming74, getHamming74Generator } from '@/courses/coding-theory/lib/gf2'
import SimulatorCard from '@/platform/components/SimulatorCard'
import BitInput from '@/platform/components/BitInput'
import TeX from '@/platform/components/TeX'

export default function HammingEncoder() {
  const [msg, setMsg] = useState('1011')
  const codeword = useMemo(() => encodeHamming74(msg), [msg])
  const G = getHamming74Generator()

  return (
    <SimulatorCard title="Simulador: Multiplicación Matricial (Código Hamming [7,4])" icon={Grid3X3} color="indigo">
      <p className="text-sm text-slate-600 mb-4">
        Ingresa 4 bits de mensaje. El sistema realizará el producto de matrices en{' '}
        <TeX>{'\\mathbb{F}_2'}</TeX> (módulo 2) para generar la palabra código de 7 bits.
      </p>

      <div className="flex flex-col md:flex-row items-center gap-6 overflow-x-auto pb-4">
        <BitInput value={msg} length={4} onChange={setMsg} label={<TeX>m</TeX>} />

        <div className="text-xl font-bold text-slate-400">&times;</div>

        <div className="flex flex-col items-center">
          <span className="text-sm font-bold text-slate-500 mb-2">
            <TeX>G</TeX> (Matriz Generatriz)
          </span>
          <div className="border-l-2 border-r-2 border-slate-800 px-2 py-1 bg-slate-50 text-center font-mono text-sm leading-relaxed text-slate-600">
            {G.map((row, i) => (
              <div key={i}>
                {row.slice(0, 4).join(' ')}{' '}
                <span className="text-amber-600">{row.slice(4).join(' ')}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="text-xl font-bold text-slate-400">=</div>

        <div className="flex flex-col items-center">
          <span className="text-sm font-bold text-slate-500 mb-2">
            <TeX>c</TeX> (Palabra Código)
          </span>
          <div className="border-l-2 border-r-2 border-slate-800 px-2 flex gap-1 py-1 bg-slate-50">
            {codeword.map((bit, idx) => (
              <div
                key={idx}
                className={`w-8 h-8 flex items-center justify-center font-mono font-bold rounded shadow-sm border ${
                  idx < 4
                    ? 'bg-indigo-100 text-indigo-800 border-indigo-200'
                    : 'bg-amber-100 text-amber-800 border-amber-200'
                }`}
              >
                {bit}
              </div>
            ))}
          </div>
          <span className="text-[10px] text-slate-400 mt-2">Azul: Datos | Naranja: Paridad</span>
        </div>
      </div>
    </SimulatorCard>
  )
}
