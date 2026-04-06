import { useState, useMemo } from 'react'
import { Layers } from 'lucide-react'
import SimulatorCard from '@/platform/components/SimulatorCard'
import TeX from '@/platform/components/TeX'

export default function ImmediateSnapshot() {
  const [n] = useState(3)
  const processNames = ['P', 'Q', 'R']
  const [schedule, setSchedule] = useState([0, 1, 2]) // order of write-snapshot

  const execution = useMemo(() => {
    const mem = Array(n).fill(null)
    const views = []

    schedule.forEach((pid) => {
      mem[pid] = processNames[pid].toLowerCase() // write
      views.push({
        pid,
        name: processNames[pid],
        wrote: processNames[pid].toLowerCase(),
        snapshot: mem.filter((v) => v !== null).join(', '),
        snapshotSet: mem.filter((v) => v !== null),
      })
    })

    return views
  }, [schedule, n])

  const schedules = [
    { label: 'Secuencial: P, Q, R', order: [0, 1, 2] },
    { label: 'Secuencial: R, Q, P', order: [2, 1, 0] },
    { label: 'P primero, Q y R juntos', order: [0, 1, 2], concurrent: [1, 2] },
    { label: 'Todos simultáneos', order: [0, 1, 2], concurrent: [0, 1, 2] },
  ]

  const [selectedSchedule, setSelectedSchedule] = useState(0)

  const handleScheduleChange = (idx) => {
    setSelectedSchedule(idx)
    setSchedule(schedules[idx].order)
  }

  return (
    <SimulatorCard title="Protocolo de Immediate Snapshot" icon={Layers} color="emerald">
      <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
        Cada proceso escribe su valor y luego toma un snapshot atómico.
        El <strong>orden de ejecución</strong> determina qué ve cada proceso.
        El conjunto de todas las ejecuciones posibles forma el <strong>complejo de protocolo</strong>.
      </p>

      <div className="mb-4">
        <label className="text-xs font-bold text-slate-600 dark:text-slate-400 block mb-2">Scheduling:</label>
        <div className="flex gap-2 flex-wrap">
          {schedules.map((s, i) => (
            <button key={i} type="button" onClick={() => handleScheduleChange(i)}
              className={`px-3 py-1.5 rounded text-xs font-bold ${
                selectedSchedule === i
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
              }`}>
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Execution timeline */}
      <div className="bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-lg p-4 mb-4">
        <h4 className="text-xs font-bold text-slate-600 dark:text-slate-400 mb-3">Ejecución paso a paso:</h4>
        <div className="space-y-2">
          {execution.map((step, i) => (
            <div key={i} className="flex items-center gap-3 text-sm">
              <span className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold shrink-0">
                {i + 1}
              </span>
              <span className="font-bold text-emerald-700 dark:text-emerald-400 w-8">{step.name}</span>
              <span className="text-slate-500 dark:text-slate-400">escribe</span>
              <span className="font-mono bg-white dark:bg-slate-700 px-2 py-0.5 rounded border dark:border-slate-600 text-xs">{step.wrote}</span>
              <span className="text-slate-500 dark:text-slate-400">→ ve</span>
              <span className="font-mono bg-emerald-100 dark:bg-emerald-900/30 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-700 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                {'{' + step.snapshot + '}'}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Resulting configuration */}
      <div className="bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded-lg p-4">
        <h4 className="text-xs font-bold text-slate-600 dark:text-slate-400 mb-2">Configuración final (simplex del complejo de protocolo):</h4>
        <div className="flex gap-2 justify-center">
          {execution.map((step) => (
            <div key={step.pid} className="bg-white dark:bg-slate-700 border dark:border-slate-600 rounded-lg p-3 text-center min-w-[80px]">
              <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">{step.name}</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">
                vista: {'{' + step.snapshot + '}'}
              </div>
            </div>
          ))}
        </div>
        <p className="text-[10px] text-slate-500 dark:text-slate-400 text-center mt-2">
          Este simplex es un vértice/arista/triángulo en <TeX>{'\\text{Ch}(\\mathcal{I})'}</TeX>.
          Cada scheduling diferente produce un simplex diferente del complejo de protocolo.
        </p>
      </div>
    </SimulatorCard>
  )
}
