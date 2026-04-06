import { useState, useCallback } from 'react'
import { Radio } from 'lucide-react'
import SimulatorCard from '@/platform/components/SimulatorCard'
import TeX from '@/platform/components/TeX'

export default function BSCChannel() {
  const [p, setP] = useState(0.1)
  const [transmitted, setTransmitted] = useState([1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 1])
  const [received, setReceived] = useState([])
  const [errors, setErrors] = useState(new Set())
  const [stats, setStats] = useState(null)

  const transmit = useCallback(() => {
    const rx = []
    const errs = new Set()
    for (let i = 0; i < transmitted.length; i++) {
      if (Math.random() < p) {
        rx.push(1 - transmitted[i])
        errs.add(i)
      } else {
        rx.push(transmitted[i])
      }
    }
    setReceived(rx)
    setErrors(errs)
    setStats({
      total: transmitted.length,
      errCount: errs.size,
      empiricalP: (errs.size / transmitted.length).toFixed(3),
    })
  }, [p, transmitted])

  const randomize = () => {
    const bits = Array.from({ length: 16 }, () => Math.random() < 0.5 ? 1 : 0)
    setTransmitted(bits)
    setReceived([])
    setErrors(new Set())
    setStats(null)
  }

  return (
    <SimulatorCard title="Canal Binario Simétrico (BSC)" icon={Radio} color="indigo">
      <p className="text-sm text-slate-600 mb-4">
        Cada bit cruza el canal y se invierte con probabilidad <TeX>p</TeX>.
        Observa cómo el ruido corrompe la transmisión.
      </p>

      <div className="flex gap-4 items-center mb-4 bg-slate-50 p-3 rounded-lg border">
        <label className="text-sm font-bold text-slate-700 whitespace-nowrap">
          Probabilidad <TeX>p</TeX> =
        </label>
        <input
          type="range" min="0" max="0.5" step="0.01" value={p}
          onChange={(e) => setP(Number(e.target.value))}
          className="flex-1"
        />
        <span className="font-mono font-bold text-indigo-700 w-12 text-right">{p.toFixed(2)}</span>
      </div>

      <div className="space-y-3 mb-4">
        <div>
          <span className="text-xs font-bold text-slate-500 uppercase block mb-1">Transmitido</span>
          <div className="flex gap-1 flex-wrap">
            {transmitted.map((b, i) => (
              <span key={i} className="w-7 h-7 flex items-center justify-center font-mono font-bold text-sm rounded border bg-indigo-100 text-indigo-800 border-indigo-200">
                {b}
              </span>
            ))}
          </div>
        </div>

        {received.length > 0 && (
          <div>
            <span className="text-xs font-bold text-slate-500 uppercase block mb-1">Recibido</span>
            <div className="flex gap-1 flex-wrap">
              {received.map((b, i) => (
                <span key={i} className={`w-7 h-7 flex items-center justify-center font-mono font-bold text-sm rounded border ${
                  errors.has(i)
                    ? 'bg-red-500 text-white border-red-600 animate-pulse'
                    : 'bg-emerald-100 text-emerald-800 border-emerald-200'
                }`}>
                  {b}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-2 mb-4">
        <button onClick={transmit} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded text-sm font-bold shadow-sm">
          Transmitir por BSC
        </button>
        <button onClick={randomize} className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-4 py-2 rounded text-sm font-bold shadow-sm">
          Nuevo mensaje
        </button>
      </div>

      {stats && (
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="bg-slate-50 rounded p-2 border">
            <div className="text-xs text-slate-500">Bits enviados</div>
            <div className="font-bold text-slate-800">{stats.total}</div>
          </div>
          <div className="bg-red-50 rounded p-2 border border-red-100">
            <div className="text-xs text-red-600">Errores</div>
            <div className="font-bold text-red-700">{stats.errCount}</div>
          </div>
          <div className="bg-indigo-50 rounded p-2 border border-indigo-100">
            <div className="text-xs text-indigo-600"><TeX>{'\\hat{p}'}</TeX> empírica</div>
            <div className="font-bold text-indigo-700">{stats.empiricalP}</div>
          </div>
        </div>
      )}
    </SimulatorCard>
  )
}
