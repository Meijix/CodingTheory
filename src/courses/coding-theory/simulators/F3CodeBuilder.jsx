import { useState } from 'react'
import { Grid3X3 } from 'lucide-react'
import SimulatorCard from '@/platform/components/SimulatorCard'

function mod3(x) { return ((x % 3) + 3) % 3 }

function allMessages(q, k) {
  const msgs = []
  const total = Math.pow(q, k)
  for (let i = 0; i < total; i++) {
    const m = []
    let val = i
    for (let j = 0; j < k; j++) { m.push(val % q); val = Math.floor(val / q) }
    msgs.push(m)
  }
  return msgs
}

function encode(msg, G, q) {
  const n = G[0].length
  const k = G.length
  const cw = new Array(n).fill(0)
  for (let j = 0; j < n; j++) {
    let sum = 0
    for (let i = 0; i < k; i++) sum += msg[i] * G[i][j]
    cw[j] = ((sum % q) + q) % q
  }
  return cw
}

function weight(cw) { return cw.filter(v => v !== 0).length }

export default function F3CodeBuilder() {
  const [a, setA] = useState(1)
  const [b, setB] = useState(1)
  const [c, setC] = useState(1)
  const [d, setD] = useState(2)

  const G = [
    [1, 0, a, b],
    [0, 1, c, d],
  ]

  const msgs = allMessages(3, 2)
  const codewords = msgs.map(m => encode(m, G, 3))
  const nonZero = codewords.filter(cw => cw.some(v => v !== 0))
  const minWeight = nonZero.length > 0 ? Math.min(...nonZero.map(weight)) : 0

  const CycleButton = ({ value, onChange, label }) => (
    <div className="text-center">
      <span className="block text-[10px] text-slate-400 mb-0.5">{label}</span>
      <button
        onClick={() => onChange((value + 1) % 3)}
        className="w-10 h-10 rounded-lg border-2 font-mono font-bold text-lg bg-white dark:bg-slate-700 dark:border-slate-600 border-indigo-300 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/20"
      >
        {value}
      </button>
    </div>
  )

  return (
    <SimulatorCard title="Constructor de Código sobre F₃" icon={Grid3X3} color="amber">
      <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
        Construye un código (4, 2, d) sobre F₃ eligiendo los valores de la submatriz de redundancia P.
        La meta es lograr <strong>d = 3</strong> (código MDS).
      </p>

      <div className="mb-4">
        <p className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-2">Matriz generadora G = [I₂ | P] (haz clic para cambiar valores en F₃)</p>
        <div className="flex items-center gap-1 font-mono text-lg">
          <span className="text-slate-400 text-2xl">(</span>
          <div className="grid grid-cols-4 gap-1">
            <span className="w-10 h-10 flex items-center justify-center rounded bg-slate-200 dark:bg-slate-600 font-bold">1</span>
            <span className="w-10 h-10 flex items-center justify-center rounded bg-slate-200 dark:bg-slate-600 font-bold">0</span>
            <CycleButton value={a} onChange={setA} label="a" />
            <CycleButton value={b} onChange={setB} label="b" />
            <span className="w-10 h-10 flex items-center justify-center rounded bg-slate-200 dark:bg-slate-600 font-bold">0</span>
            <span className="w-10 h-10 flex items-center justify-center rounded bg-slate-200 dark:bg-slate-600 font-bold">1</span>
            <CycleButton value={c} onChange={setC} label="c" />
            <CycleButton value={d} onChange={setD} label="d" />
          </div>
          <span className="text-slate-400 text-2xl">)</span>
        </div>
      </div>

      <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300">
            Todas las 3² − 1 = 8 palabras no nulas
          </h4>
          <span className={`px-3 py-1 rounded-full text-sm font-bold ${minWeight >= 3 ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300' : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300'}`}>
            d = {minWeight} {minWeight >= 3 ? '✓ MDS' : '✗'}
          </span>
        </div>

        <div className="space-y-1 text-sm font-mono">
          {msgs.map((m, idx) => {
            const cw = codewords[idx]
            const w = weight(cw)
            const isZero = m.every(v => v === 0)
            if (isZero) return null
            return (
              <div key={idx} className="flex items-center gap-2">
                <span className="text-slate-400 w-16">({m.join(',')})</span>
                <span className="text-slate-400">→</span>
                <span className="flex gap-0.5">
                  {cw.map((v, j) => (
                    <span key={j} className={`w-6 h-6 flex items-center justify-center rounded text-xs font-bold ${v === 0 ? 'bg-slate-200 dark:bg-slate-600 text-slate-400' : 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300'}`}>{v}</span>
                  ))}
                </span>
                <span className={`text-xs ${w < 3 ? 'text-red-600 dark:text-red-400 font-bold' : 'text-slate-400'}`}>wt={w}</span>
              </div>
            )
          })}
        </div>
      </div>
    </SimulatorCard>
  )
}
