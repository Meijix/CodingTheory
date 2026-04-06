import { useState } from 'react'
import { Table } from 'lucide-react'
import SimulatorCard from '@/platform/components/SimulatorCard'

function modq(x, q) { return ((x % q) + q) % q }

export default function ParityCheckCalculator() {
  const [q, setQ] = useState(2)
  const [k, setK] = useState(2)
  const [n, setN] = useState(3)

  const nk = n - k
  const pRows = k
  const pCols = nk

  const [P, setP] = useState([[1], [1]])

  const adjustP = (newK, newNK, newQ) => {
    const newP = []
    for (let i = 0; i < newK; i++) {
      const row = []
      for (let j = 0; j < newNK; j++) {
        const old = P[i]?.[j] ?? 1
        row.push(modq(old, newQ))
      }
      newP.push(row)
    }
    setP(newP)
  }

  const handleN = (v) => {
    const nn = Math.max(k + 1, Math.min(8, v))
    setN(nn)
    adjustP(k, nn - k, q)
  }
  const handleK = (v) => {
    const kk = Math.max(1, Math.min(n - 1, v))
    setK(kk)
    adjustP(kk, n - kk, q)
  }
  const handleQ = (v) => {
    const qq = Math.max(2, Math.min(7, v))
    setQ(qq)
    adjustP(k, nk, qq)
  }

  const cycleP = (i, j) => {
    const newP = P.map(r => [...r])
    newP[i][j] = (newP[i][j] + 1) % q
    setP(newP)
  }

  // Compute H = [-P^T | I_{n-k}] mod q
  const H = []
  for (let i = 0; i < nk; i++) {
    const row = []
    for (let j = 0; j < k; j++) row.push(modq(-(P[j]?.[i] ?? 0), q))
    for (let j = 0; j < nk; j++) row.push(i === j ? 1 : 0)
    H.push(row)
  }

  // Verify G·H^T = 0
  const G = []
  for (let i = 0; i < k; i++) {
    const row = []
    for (let j = 0; j < k; j++) row.push(i === j ? 1 : 0)
    for (let j = 0; j < nk; j++) row.push(P[i]?.[j] ?? 0)
    G.push(row)
  }

  const product = []
  let allZero = true
  for (let i = 0; i < k; i++) {
    const row = []
    for (let j = 0; j < nk; j++) {
      let sum = 0
      for (let l = 0; l < n; l++) sum += G[i][l] * H[j][l]
      const val = modq(sum, q)
      row.push(val)
      if (val !== 0) allZero = false
    }
    product.push(row)
  }

  const MatrixDisplay = ({ mat, label, editable }) => (
    <div>
      <span className="text-xs font-bold text-slate-500 dark:text-slate-400">{label}</span>
      <div className="mt-1 inline-flex items-center">
        <span className="text-2xl text-slate-300">(</span>
        <div className="grid gap-0.5" style={{ gridTemplateColumns: `repeat(${mat[0]?.length || 1}, 1.75rem)` }}>
          {mat.flat().map((v, idx) => {
            const i = Math.floor(idx / (mat[0]?.length || 1))
            const j = idx % (mat[0]?.length || 1)
            return (
              <button
                key={idx}
                disabled={!editable}
                onClick={() => editable && cycleP(i, j - 0)}
                className={`w-7 h-7 flex items-center justify-center rounded text-xs font-mono font-bold ${
                  editable
                    ? 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 cursor-pointer hover:bg-indigo-200'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 cursor-default'
                }`}
              >
                {v}
              </button>
            )
          })}
        </div>
        <span className="text-2xl text-slate-300">)</span>
      </div>
    </div>
  )

  return (
    <SimulatorCard title="Calculadora G → H" icon={Table} color="slate">
      <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
        Dada G = [I_k | P], calcula H = [−P^T | I_(n−k)] mod q y verifica G·H^T = 0.
      </p>

      <div className="flex gap-4 mb-4 text-sm">
        {[['q', q, handleQ], ['k', k, handleK], ['n', n, handleN]].map(([label, val, fn]) => (
          <div key={label} className="flex items-center gap-2">
            <span className="font-bold text-slate-600 dark:text-slate-400">{label}=</span>
            <input type="number" value={val} onChange={e => fn(Number(e.target.value))}
              className="w-14 px-2 py-1 border rounded font-mono text-center bg-white dark:bg-slate-700 dark:border-slate-600 dark:text-white" />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <MatrixDisplay mat={G} label={`G = [I${k} | P]  (${k}×${n})`} editable={false} />
        <div>
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">P (haz clic para editar)</span>
          <div className="mt-1 inline-flex items-center">
            <span className="text-2xl text-slate-300">(</span>
            <div className="grid gap-0.5" style={{ gridTemplateColumns: `repeat(${nk}, 1.75rem)` }}>
              {P.flat().map((v, idx) => {
                const i = Math.floor(idx / nk)
                const j = idx % nk
                return (
                  <button key={idx} onClick={() => cycleP(i, j)}
                    className="w-7 h-7 flex items-center justify-center rounded text-xs font-mono font-bold bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 cursor-pointer hover:bg-amber-200">
                    {v}
                  </button>
                )
              })}
            </div>
            <span className="text-2xl text-slate-300">)</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <MatrixDisplay mat={H} label={`H = [−P^T | I${nk}]  (${nk}×${n}) mod ${q}`} editable={false} />
        <div>
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400">G · H^T mod {q}</span>
          <div className="mt-1 inline-flex items-center">
            <span className="text-2xl text-slate-300">(</span>
            <div className="grid gap-0.5" style={{ gridTemplateColumns: `repeat(${nk}, 1.75rem)` }}>
              {product.flat().map((v, idx) => (
                <span key={idx} className={`w-7 h-7 flex items-center justify-center rounded text-xs font-mono font-bold ${v === 0 ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300' : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300'}`}>{v}</span>
              ))}
            </div>
            <span className="text-2xl text-slate-300">)</span>
          </div>
          <div className={`mt-2 text-xs font-bold ${allZero ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>
            {allZero ? '✓ G·H^T = 0 — Matrices ortogonales' : '✗ G·H^T ≠ 0 — Error'}
          </div>
        </div>
      </div>
    </SimulatorCard>
  )
}
