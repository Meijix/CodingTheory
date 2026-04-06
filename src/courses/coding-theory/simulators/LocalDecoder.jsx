import { useState, useEffect, useCallback } from 'react'
import { Zap } from 'lucide-react'
import { dotProductMod2, toBinString } from '@/courses/coding-theory/lib/gf2'
import TeX from '@/platform/components/TeX'

export default function LocalDecoder() {
  const [msg, setMsg] = useState('110')
  const [targetBit, setTargetBit] = useState(0)
  const [errorRate, setErrorRate] = useState(0.1)

  const k = msg.length
  const n = Math.pow(2, k)

  const [corruptedCw, setCorruptedCw] = useState([])
  const [errSet, setErrSet] = useState(new Set())
  const [result, setResult] = useState(null)

  const inject = useCallback(() => {
    const cw = []
    const errs = new Set()
    for (let i = 0; i < n; i++) {
      let bit = dotProductMod2(msg, toBinString(i, k))
      if (Math.random() < errorRate) {
        bit = 1 - bit
        errs.add(i)
      }
      cw.push(bit)
    }
    setCorruptedCw(cw)
    setErrSet(errs)
    setResult(null)
  }, [msg, k, n, errorRate])

  useEffect(() => {
    if (msg) inject()
  }, [inject])

  const decode = () => {
    const rInt = Math.floor(Math.random() * n)
    const eiInt = Math.pow(2, k - 1 - targetBit)
    const rPlusEInt = rInt ^ eiInt

    const val1 = corruptedCw[rInt]
    const val2 = corruptedCw[rPlusEInt]
    const decoded = (val1 + val2) % 2
    setResult({
      rInt,
      rPlusEInt,
      val1,
      val2,
      decoded,
      success: decoded === parseInt(msg[targetBit]),
    })
  }

  return (
    <div className="bg-emerald-50 border border-emerald-200 p-6 rounded-xl shadow-inner mb-4">
      <h3 className="font-bold text-emerald-900 mb-4 flex items-center">
        <Zap className="mr-2" size={18} /> Prueba de Decodificación Estocástica
      </h3>
      <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
        <div>
          <label className="font-bold text-emerald-800">Mensaje:</label>
          <input
            type="text"
            value={msg}
            onChange={(e) => setMsg(e.target.value.replace(/[^01]/g, '').slice(0, 4))}
            className="w-full border p-1 rounded font-mono"
          />
        </div>
        <div>
          <label className="font-bold text-emerald-800">
            Extraer bit índ. <TeX>i</TeX>:
          </label>
          <select
            value={targetBit}
            onChange={(e) => { setTargetBit(Number(e.target.value)); setResult(null) }}
            className="w-full border p-1 rounded"
          >
            {msg.split('').map((_, i) => (
              <option key={i} value={i}>Índice {i} (Real: {msg[i]})</option>
            ))}
          </select>
        </div>
        <div>
          <label className="font-bold text-emerald-800">
            Tasa de Ruido <TeX>{'\\delta'}</TeX>:
          </label>
          <input
            type="range"
            min="0"
            max="0.4"
            step="0.05"
            value={errorRate}
            onChange={(e) => setErrorRate(Number(e.target.value))}
            className="w-full"
          />
        </div>
      </div>

      <div className="flex gap-2 mb-4">
        <button
          onClick={inject}
          className="bg-emerald-200 hover:bg-emerald-300 text-emerald-900 px-3 py-1 rounded text-sm font-bold shadow-sm"
        >
          Generar Ruido
        </button>
        <button
          onClick={decode}
          className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1 rounded text-sm font-bold shadow-sm"
        >
          Consultar 2 bits
        </button>
      </div>

      <div className="flex flex-wrap gap-1 mb-4">
        {corruptedCw.map((b, i) => (
          <div
            key={i}
            className={`w-5 h-5 flex items-center justify-center text-[10px] rounded font-mono border ${
              errSet.has(i)
                ? 'bg-red-200 border-red-300 text-red-900'
                : 'bg-white text-slate-400 border-slate-200'
            } ${
              result && (i === result.rInt || i === result.rPlusEInt)
                ? 'ring-2 ring-emerald-500 font-black scale-125 z-10 text-emerald-900 bg-emerald-100'
                : ''
            }`}
          >
            {b}
          </div>
        ))}
      </div>

      {result && (
        <div
          className={`p-3 rounded border text-center font-bold ${
            result.success
              ? 'bg-green-100 border-green-300 text-green-900'
              : 'bg-red-100 border-red-300 text-red-900'
          }`}
        >
          C(r) &oplus; C(r+e_i) = {result.val1} &oplus; {result.val2} ={' '}
          <span className="text-xl mx-2">{result.decoded}</span>
          {result.success ? ' Éxito' : ' Falla por ruido'}
        </div>
      )}
    </div>
  )
}
