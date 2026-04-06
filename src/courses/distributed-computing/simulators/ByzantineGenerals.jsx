import { useState } from 'react'
import { Shield } from 'lucide-react'
import SimulatorCard from '@/platform/components/SimulatorCard'
import TeX from '@/platform/components/TeX'

export default function ByzantineGenerals() {
  const [n, setN] = useState(4)
  const [f, setF] = useState(1)
  const [traitor, setTraitor] = useState(0)
  const [round, setRound] = useState(0)

  const canSolve = n >= 3 * f + 1
  const processes = Array.from({ length: n }, (_, i) => ({
    id: i,
    name: `P${i}`,
    isTraitor: i === traitor && f > 0,
    input: i % 2, // alternating inputs
  }))

  // Simulate round 1: each process sends its value to all others
  const messages = round >= 1 ? processes.map((p) => {
    return processes.map((q) => {
      if (p.id === q.id) return null
      if (p.isTraitor) {
        // Traitor sends different values to different processes
        return q.id % 2 === 0 ? 1 : 0
      }
      return p.input
    })
  }) : null

  return (
    <SimulatorCard title="Generales Bizantinos" icon={Shield} color="emerald">
      <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
        <TeX>{`n = ${n}`}</TeX> procesos, <TeX>{`f = ${f}`}</TeX> fallas bizantinas.
        Condición necesaria: <TeX>{'n \\ge 3f + 1'}</TeX>.
        {canSolve
          ? <span className="ml-2 text-emerald-600 dark:text-emerald-400 font-bold">Acuerdo posible.</span>
          : <span className="ml-2 text-red-600 dark:text-red-400 font-bold">Acuerdo imposible.</span>}
      </p>

      <div className="flex gap-4 items-center mb-4 bg-slate-50 dark:bg-slate-800 p-3 rounded-lg border dark:border-slate-700">
        <div>
          <label className="text-xs font-bold text-slate-600 dark:text-slate-400">n</label>
          <select value={n} onChange={(e) => { setN(Number(e.target.value)); setRound(0) }} className="ml-1 border rounded p-1 text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white">
            {[3, 4, 5, 6, 7].map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs font-bold text-slate-600 dark:text-slate-400">f</label>
          <select value={f} onChange={(e) => { setF(Number(e.target.value)); setRound(0) }} className="ml-1 border rounded p-1 text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white">
            {[0, 1, 2].filter((v) => v < n).map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs font-bold text-slate-600 dark:text-slate-400">Traidor</label>
          <select value={traitor} onChange={(e) => setTraitor(Number(e.target.value))} className="ml-1 border rounded p-1 text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white">
            {processes.map((p) => <option key={p.id} value={p.id}>P{p.id}</option>)}
          </select>
        </div>
      </div>

      {/* Process visualization */}
      <div className="flex justify-center gap-3 mb-4 flex-wrap">
        {processes.map((p) => (
          <div key={p.id} className={`w-16 text-center p-2 rounded-lg border-2 ${
            p.isTraitor
              ? 'border-red-400 bg-red-50 dark:bg-red-900/20 dark:border-red-700'
              : 'border-emerald-300 bg-emerald-50 dark:bg-emerald-900/20 dark:border-emerald-700'
          }`}>
            <div className={`text-xs font-bold ${p.isTraitor ? 'text-red-700 dark:text-red-400' : 'text-emerald-700 dark:text-emerald-400'}`}>
              {p.name}
            </div>
            <div className="text-lg font-black text-slate-800 dark:text-white">{p.input}</div>
            <div className="text-[9px] text-slate-500">
              {p.isTraitor ? 'TRAIDOR' : 'correcto'}
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-2 mb-4">
        <button type="button" onClick={() => setRound(Math.min(1, round + 1))}
          disabled={round >= 1}
          className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 dark:disabled:bg-slate-600 text-white px-3 py-1.5 rounded text-sm font-bold">
          Ejecutar Ronda 1
        </button>
        <button type="button" onClick={() => setRound(0)}
          className="bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 px-3 py-1.5 rounded text-sm font-bold">
          Reset
        </button>
      </div>

      {/* Messages after round 1 */}
      {messages && (
        <div className="bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-lg p-3">
          <h4 className="text-xs font-bold text-slate-600 dark:text-slate-400 mb-2">Mensajes recibidos en Ronda 1:</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-center border-collapse">
              <thead>
                <tr className="bg-slate-100 dark:bg-slate-700">
                  <th className="border dark:border-slate-600 p-1.5">Receptor ↓ / Emisor →</th>
                  {processes.map((p) => (
                    <th key={p.id} className={`border dark:border-slate-600 p-1.5 ${p.isTraitor ? 'text-red-600 dark:text-red-400' : ''}`}>
                      {p.name}{p.isTraitor ? '*' : ''}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {processes.map((receiver, ri) => (
                  <tr key={ri}>
                    <td className="border dark:border-slate-600 p-1.5 font-bold">{receiver.name}</td>
                    {processes.map((sender, si) => (
                      <td key={si} className={`border dark:border-slate-600 p-1.5 font-mono ${
                        sender.isTraitor && messages[si] && messages[si][ri] !== sender.input
                          ? 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 font-bold'
                          : ''
                      }`}>
                        {si === ri ? '—' : messages[si]?.[ri] ?? '?'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {f > 0 && (
            <p className="text-[10px] text-red-600 dark:text-red-400 mt-2">
              * {processes[traitor].name} es traidor: envía valores inconsistentes (celdas rojas).
            </p>
          )}
        </div>
      )}

      <div className={`mt-4 p-3 rounded-lg text-center text-sm font-bold ${
        canSolve
          ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700'
          : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 border border-red-300 dark:border-red-700'
      }`}>
        <TeX>{`n = ${n} ${canSolve ? '\\ge' : '<'} 3f + 1 = ${3 * f + 1}`}</TeX>
        {' → '}
        {canSolve ? 'Acuerdo bizantino es posible' : 'Acuerdo bizantino es IMPOSIBLE'}
      </div>
    </SimulatorCard>
  )
}
