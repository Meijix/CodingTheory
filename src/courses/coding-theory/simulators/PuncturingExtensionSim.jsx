import { useState } from 'react'
import { Scissors } from 'lucide-react'
import SimulatorCard from '@/platform/components/SimulatorCard'

function hammingWeight(v) { return v.filter(b => b !== 0).length }

function minDist(codewords) {
  let min = Infinity
  for (let i = 0; i < codewords.length; i++)
    for (let j = i + 1; j < codewords.length; j++) {
      let d = 0
      for (let k = 0; k < codewords[i].length; k++)
        if (codewords[i][k] !== codewords[j][k]) d++
      if (d > 0 && d < min) min = d
    }
  return min === Infinity ? 0 : min
}

export default function PuncturingExtensionSim() {
  const [mode, setMode] = useState('puncture')

  // Example: Hamming [7,4,3] codewords (a subset for illustration)
  const original = [
    [0,0,0,0,0,0,0],
    [1,0,0,0,1,1,0],
    [0,1,0,0,1,0,1],
    [1,1,0,0,0,1,1],
    [0,0,1,0,0,1,1],
    [1,0,1,0,1,0,1],
    [0,1,1,0,1,1,0],
    [1,1,1,0,0,0,0],
  ]

  const [posIdx, setPosIdx] = useState(4) // position to puncture

  if (mode === 'puncture') {
    const punctured = original.map(cw => cw.filter((_, i) => i !== posIdx))
    const dOrig = minDist(original)
    const dPunct = minDist(punctured)

    return (
      <SimulatorCard title="Perforación y Extensión de Códigos" icon={Scissors} color="emerald">
        <div className="flex gap-2 mb-4">
          <button onClick={() => setMode('puncture')} className="px-3 py-1.5 rounded-lg text-sm font-semibold bg-emerald-600 text-white">Perforación</button>
          <button onClick={() => setMode('extend')} className="px-3 py-1.5 rounded-lg text-sm font-semibold bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200" >Extensión</button>
        </div>

        <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
          Selecciona la posición a eliminar. Un código <strong>(n, k, d)</strong> se convierte en <strong>(n−1, k, d−1)</strong>.
        </p>

        <div className="flex gap-2 mb-4">
          {Array.from({ length: 7 }, (_, i) => (
            <button key={i} onClick={() => setPosIdx(i)}
              className={`w-8 h-8 rounded font-mono text-sm font-bold border ${posIdx === i ? 'bg-red-500 text-white border-red-600' : 'bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300'}`}>
              {i + 1}
            </button>
          ))}
          <span className="text-xs self-center text-slate-500 dark:text-slate-400 ml-1">← posición a eliminar</span>
        </div>

        <div className="grid grid-cols-2 gap-4 text-xs font-mono">
          <div>
            <h4 className="font-bold text-sm text-slate-700 dark:text-slate-300 mb-2">Original (7, 4, {dOrig})</h4>
            {original.map((cw, i) => (
              <div key={i} className="flex gap-0.5 mb-0.5">
                {cw.map((b, j) => (
                  <span key={j} className={`w-5 h-5 flex items-center justify-center rounded ${j === posIdx ? 'bg-red-200 dark:bg-red-900/40 text-red-700 dark:text-red-300 line-through' : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300'}`}>{b}</span>
                ))}
              </div>
            ))}
          </div>
          <div>
            <h4 className="font-bold text-sm text-slate-700 dark:text-slate-300 mb-2">Perforado (6, 4, {dPunct})</h4>
            {punctured.map((cw, i) => (
              <div key={i} className="flex gap-0.5 mb-0.5">
                {cw.map((b, j) => (
                  <span key={j} className="w-5 h-5 flex items-center justify-center rounded bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300">{b}</span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </SimulatorCard>
    )
  }

  // Extension mode: add parity bit
  const base = [
    [0,0,0,0,0],
    [1,1,0,0,1],
    [0,1,1,0,1],
    [1,0,1,0,0],
    [0,0,1,1,1],
    [1,1,1,1,0],
  ]
  const extended = base.map(cw => {
    const parity = cw.reduce((a, b) => a ^ b, 0)
    return [...cw, parity]
  })
  const dBase = minDist(base)
  const dExt = minDist(extended)

  return (
    <SimulatorCard title="Perforación y Extensión de Códigos" icon={Scissors} color="emerald">
      <div className="flex gap-2 mb-4">
        <button onClick={() => setMode('puncture')} className="px-3 py-1.5 rounded-lg text-sm font-semibold bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200">Perforación</button>
        <button onClick={() => setMode('extend')} className="px-3 py-1.5 rounded-lg text-sm font-semibold bg-emerald-600 text-white">Extensión</button>
      </div>

      <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
        Se añade un bit de paridad para que todas las palabras tengan peso par. Un código <strong>(n−1, k, d−1)</strong> se convierte en <strong>(n, k, d)</strong> cuando d es par.
      </p>

      <div className="grid grid-cols-2 gap-4 text-xs font-mono">
        <div>
          <h4 className="font-bold text-sm text-slate-700 dark:text-slate-300 mb-2">Original (5, k, {dBase})</h4>
          {base.map((cw, i) => (
            <div key={i} className="flex gap-0.5 mb-0.5">
              {cw.map((b, j) => (
                <span key={j} className="w-5 h-5 flex items-center justify-center rounded bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300">{b}</span>
              ))}
              <span className="text-slate-400 self-center ml-1">wt={hammingWeight(cw)}</span>
            </div>
          ))}
        </div>
        <div>
          <h4 className="font-bold text-sm text-slate-700 dark:text-slate-300 mb-2">Extendido (6, k, {dExt})</h4>
          {extended.map((cw, i) => (
            <div key={i} className="flex gap-0.5 mb-0.5">
              {cw.slice(0, -1).map((b, j) => (
                <span key={j} className="w-5 h-5 flex items-center justify-center rounded bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300">{b}</span>
              ))}
              <span className="w-5 h-5 flex items-center justify-center rounded bg-amber-200 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 font-bold">{cw[cw.length - 1]}</span>
              <span className="text-slate-400 self-center ml-1">wt={hammingWeight(cw)}</span>
            </div>
          ))}
        </div>
      </div>
    </SimulatorCard>
  )
}
