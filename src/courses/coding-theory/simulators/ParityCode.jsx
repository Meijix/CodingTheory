import { useState, useMemo, useEffect } from 'react'
import TeX from '@/platform/components/TeX'

export default function ParityCode() {
  const [parityInput, setParityInput] = useState('1011')

  const parityCw = useMemo(() => {
    const ones = parityInput.split('').filter((c) => c === '1').length
    return parityInput + (ones % 2 === 0 ? '0' : '1')
  }, [parityInput])

  const [received, setReceived] = useState(parityCw.split(''))
  useEffect(() => { setReceived(parityCw.split('')) }, [parityCw])

  const onesInReceived = received.filter((b) => b === '1').length
  const errorDetected = onesInReceived % 2 !== 0

  return (
    <div className="bg-emerald-50 border border-emerald-200 p-5 rounded-xl shadow-sm">
      <h4 className="font-bold text-emerald-800 text-lg mb-2">Código de Paridad (Par)</h4>
      <p className="text-sm text-emerald-900 mb-4">
        Añade 1 bit para peso par. <TeX>{'[k+1, k, 2]'}</TeX>.
      </p>
      <div className="space-y-4">
        <div>
          <label className="text-xs font-bold text-emerald-700 uppercase">Mensaje</label>
          <input
            type="text"
            value={parityInput}
            onChange={(e) => setParityInput(e.target.value.replace(/[^01]/g, '').slice(0, 8))}
            className="w-full border border-emerald-300 p-2 rounded font-mono outline-none focus:ring-2"
          />
        </div>
        <div>
          <label className="text-xs font-bold text-emerald-700 uppercase mb-1 block">
            Recibido (Clic para inyectar error)
          </label>
          <div className="flex gap-1 flex-wrap">
            {received.map((b, i) => (
              <button
                key={i}
                onClick={() => {
                  const arr = [...received]
                  arr[i] = arr[i] === '1' ? '0' : '1'
                  setReceived(arr)
                }}
                className={`w-8 h-8 flex items-center justify-center font-mono font-bold rounded border ${
                  parityCw[i] !== b
                    ? 'bg-red-500 text-white'
                    : i === received.length - 1
                      ? 'bg-indigo-200 text-indigo-900'
                      : 'bg-white text-slate-800'
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>
        <div
          className={`p-3 rounded-lg border text-center font-bold ${
            errorDetected
              ? 'bg-red-100 border-red-300 text-red-800'
              : 'bg-emerald-100 border-emerald-300 text-emerald-800'
          }`}
        >
          {errorDetected ? 'Error Detectado' : 'Paridad Correcta'}
        </div>
      </div>
    </div>
  )
}
