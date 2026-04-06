import { useState, useEffect } from 'react'
import TeX from '@/platform/components/TeX'

export default function RepetitionCode() {
  const [repBit, setRepBit] = useState('1')
  const [repR, setRepR] = useState(3)
  const [received, setReceived] = useState(Array(3).fill('1'))

  useEffect(() => { setReceived(Array(repR).fill(repBit)) }, [repBit, repR])

  const onesCount = received.filter((b) => b === '1').length
  const majorityVote = onesCount > repR / 2 ? '1' : '0'
  const isCorrect = majorityVote === repBit

  return (
    <div className="bg-amber-50 border border-amber-200 p-5 rounded-xl shadow-sm">
      <h4 className="font-bold text-amber-800 text-lg mb-2">Código de Repetición</h4>
      <p className="text-sm text-amber-900 mb-4">
        Transmite bit <TeX>r</TeX> veces. Voto mayoritario.
      </p>
      <div className="space-y-4">
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="text-xs font-bold text-amber-700 uppercase">Bit</label>
            <select
              value={repBit}
              onChange={(e) => setRepBit(e.target.value)}
              className="w-full border p-2 rounded"
            >
              <option value="0">0</option>
              <option value="1">1</option>
            </select>
          </div>
          <div className="flex-1">
            <label className="text-xs font-bold text-amber-700 uppercase">Repeticiones</label>
            <select
              value={repR}
              onChange={(e) => setRepR(Number(e.target.value))}
              className="w-full border p-2 rounded"
            >
              <option value="3">3</option>
              <option value="5">5</option>
              <option value="7">7</option>
            </select>
          </div>
        </div>
        <div>
          <label className="text-xs font-bold text-amber-700 uppercase mb-1 block">
            Recibido (Clic inyectar)
          </label>
          <div className="flex flex-wrap gap-1">
            {received.map((b, i) => (
              <button
                key={i}
                onClick={() => {
                  const arr = [...received]
                  arr[i] = arr[i] === '1' ? '0' : '1'
                  setReceived(arr)
                }}
                className={`w-8 h-8 font-mono font-bold rounded border ${
                  repBit !== b ? 'bg-red-500 text-white' : 'bg-white text-slate-800'
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>
        <div
          className={`p-3 rounded-lg border text-center font-bold ${
            isCorrect
              ? 'bg-emerald-100 text-emerald-800'
              : 'bg-red-100 text-red-800'
          }`}
        >
          Veredicto Mayoría: {majorityVote}
        </div>
      </div>
    </div>
  )
}
