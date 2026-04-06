import { useState, useMemo } from 'react'
import { Cpu } from 'lucide-react'
import { toBinString, dotProductMod2 } from '@/courses/coding-theory/lib/gf2'
import TeX from '@/platform/components/TeX'

export default function HadamardVisualizer() {
  const [msg, setMsg] = useState('101')
  const k = msg.length || 1
  const n = Math.pow(2, k)

  const codeword = useMemo(() => {
    const cw = []
    for (let i = 0; i < n; i++) {
      const r = toBinString(i, k)
      cw.push({ r, bit: dotProductMod2(msg, r) })
    }
    return cw
  }, [k, msg, n])

  return (
    <div className="bg-indigo-50 p-6 rounded-xl shadow-inner border border-indigo-200 mb-6">
      <h3 className="font-bold text-indigo-900 mb-3 flex items-center">
        <Cpu className="mr-2" size={18} /> Simulador Hadamard
      </h3>
      <div className="flex gap-4 mb-4 items-center">
        <label className="text-sm font-bold text-indigo-800">
          Mensaje <TeX>x</TeX>:
        </label>
        <input
          type="text"
          value={msg}
          onChange={(e) => setMsg(e.target.value.replace(/[^01]/g, '').slice(0, 5))}
          className="border rounded p-1 font-mono w-24 text-center outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <span className="text-xs text-indigo-600 bg-indigo-100 px-2 py-1 rounded">
          Longitud n = {n}
        </span>
      </div>
      <div className="max-h-48 overflow-y-auto bg-slate-900 rounded p-2 text-white font-mono text-xs">
        {codeword.map((item, idx) => (
          <div key={idx} className="flex gap-4 border-b border-slate-800 py-1 px-2 hover:bg-slate-800">
            <span className="text-slate-500 w-8">i={idx}</span>
            <span className="text-blue-400 w-16">r={item.r}</span>
            <span>
              <TeX>{'\\langle x, r \\rangle'}</TeX> ={' '}
              <strong className={item.bit === 1 ? 'text-green-400 text-base' : 'text-slate-400 text-base'}>
                {item.bit}
              </strong>
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
