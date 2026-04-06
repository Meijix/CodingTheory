import { useState, useCallback } from 'react'
import { Layers } from 'lucide-react'
import SimulatorCard from '@/platform/components/SimulatorCard'
import TeX from '@/platform/components/TeX'

function hammingDist(a, b) {
  let d = 0
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) d++
  return d
}

export default function GVGreedyDemo() {
  const [n, setN] = useState(5)
  const [d, setD] = useState(3)
  const [code, setCode] = useState([])
  const [step, setStep] = useState(0)
  const [rejected, setRejected] = useState([])
  const [currentVec, setCurrentVec] = useState(null)

  const total = 1 << n

  const reset = useCallback(() => {
    setCode([])
    setStep(0)
    setRejected([])
    setCurrentVec(null)
  }, [])

  const stepForward = useCallback(() => {
    let s = step
    while (s < total) {
      const vec = []
      for (let b = n - 1; b >= 0; b--) vec.push((s >> b) & 1)
      s++

      const tooClose = code.some((cw) => hammingDist(cw, vec) < d)
      setCurrentVec(vec)

      if (!tooClose) {
        setCode((prev) => [...prev, vec])
        setStep(s)
        return
      } else {
        setRejected((prev) => [...prev, vec])
      }
    }
    setStep(s)
    setCurrentVec(null)
  }, [step, code, n, d, total])

  const runAll = useCallback(() => {
    const c = []
    const rej = []
    for (let i = 0; i < total; i++) {
      const vec = []
      for (let b = n - 1; b >= 0; b--) vec.push((i >> b) & 1)
      if (c.every((cw) => hammingDist(cw, vec) >= d)) {
        c.push(vec)
      } else {
        rej.push(vec)
      }
    }
    setCode(c)
    setRejected(rej)
    setStep(total)
    setCurrentVec(null)
  }, [n, d, total])

  const gvBound = Math.ceil(total / (
    Array.from({ length: d - 1 }, (_, i) => {
      let c = 1
      for (let j = 1; j <= i; j++) c = c * (n - j + 1) / j
      return c
    }).reduce((s, v) => s + v, 1)
  ))

  return (
    <SimulatorCard title="Algoritmo Greedy de Gilbert (GV)" icon={Layers} color="emerald">
      <p className="text-sm text-slate-600 mb-3">
        Construye un código añadiendo vectores que estén a distancia <TeX>{'\\ge d'}</TeX> de todos
        los existentes. La cota GV garantiza <TeX>{`|C| \\ge ${gvBound}`}</TeX> para{' '}
        <TeX>{`n=${n}, d=${d}`}</TeX>.
      </p>

      <div className="flex gap-4 items-center mb-4 bg-slate-50 p-3 rounded border">
        <div>
          <label className="text-xs font-bold text-slate-600">n</label>
          <select value={n} onChange={(e) => { setN(Number(e.target.value)); reset() }} className="ml-1 border rounded p-1 text-sm">
            {[4, 5, 6, 7].map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs font-bold text-slate-600">d</label>
          <select value={d} onChange={(e) => { setD(Number(e.target.value)); reset() }} className="ml-1 border rounded p-1 text-sm">
            {[2, 3, 4, 5].filter((v) => v <= n).map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>
      </div>

      <div className="flex gap-2 mb-4">
        <button onClick={stepForward} disabled={step >= total}
          className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white px-3 py-1.5 rounded text-sm font-bold">
          Siguiente paso
        </button>
        <button onClick={runAll}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1.5 rounded text-sm font-bold">
          Ejecutar todo
        </button>
        <button onClick={reset}
          className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-3 py-1.5 rounded text-sm font-bold">
          Reset
        </button>
      </div>

      {/* Visualización del código construido */}
      <div className="mb-3">
        <span className="text-xs font-bold text-emerald-700 uppercase">
          Código ({code.length} palabras):
        </span>
        <div className="flex flex-wrap gap-1 mt-1">
          {code.map((cw, i) => (
            <span key={i} className="px-2 py-1 bg-emerald-100 border border-emerald-200 rounded font-mono text-xs font-bold text-emerald-800">
              {cw.join('')}
            </span>
          ))}
        </div>
      </div>

      {currentVec && (
        <div className="mb-3 p-2 bg-amber-50 border border-amber-200 rounded text-xs">
          Evaluando <span className="font-mono font-bold">{currentVec.join('')}</span>...
        </div>
      )}

      <div className="grid grid-cols-3 gap-3 text-center text-sm">
        <div className="bg-emerald-50 rounded p-2 border border-emerald-200">
          <div className="text-xs text-emerald-600">|C| construido</div>
          <div className="font-bold text-emerald-800 text-xl">{code.length}</div>
        </div>
        <div className="bg-indigo-50 rounded p-2 border border-indigo-200">
          <div className="text-xs text-indigo-600">Cota GV <TeX>{'\\ge'}</TeX></div>
          <div className="font-bold text-indigo-800 text-xl">{gvBound}</div>
        </div>
        <div className="bg-slate-50 rounded p-2 border">
          <div className="text-xs text-slate-600">Rechazados</div>
          <div className="font-bold text-slate-800 text-xl">{rejected.length}</div>
        </div>
      </div>
    </SimulatorCard>
  )
}
