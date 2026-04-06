import { useState } from 'react'
import { Cake } from 'lucide-react'
import SimulatorCard from '@/platform/components/SimulatorCard'

const ALL_DATES = [
  { month: 'May', day: 15 }, { month: 'May', day: 16 }, { month: 'May', day: 19 },
  { month: 'Jun', day: 17 }, { month: 'Jun', day: 18 },
  { month: 'Jul', day: 14 }, { month: 'Jul', day: 16 },
  { month: 'Ago', day: 14 }, { month: 'Ago', day: 15 }, { month: 'Ago', day: 17 },
]

export default function BirthdayPuzzle() {
  const [step, setStep] = useState(0)

  const eliminated = [
    new Set(), // step 0: nothing eliminated
    new Set([0, 1, 2, 3, 4]), // step 1: eliminate May and Jun (Alice knows Bob doesn't know)
    new Set([0, 1, 2, 3, 4, 5, 7]), // step 2: eliminate day 14 (Jul 14, Ago 14)
    new Set([0, 1, 2, 3, 4, 5, 7, 8, 9]), // step 3: eliminate Ago (Alice would have 2 options)
  ]

  const currentEliminated = eliminated[Math.min(step, 3)]

  return (
    <SimulatorCard title="Cumpleaños de Carla — Eliminación por Conocimiento" icon={Cake} color="emerald">
      <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
        Alice sabe el mes. Bob sabe el día. Cada afirmación elimina fechas.
        Haz clic en los pasos para ver cómo se reduce el espacio.
      </p>

      {/* Date grid */}
      <div className="grid grid-cols-5 sm:grid-cols-10 gap-2 mb-4">
        {ALL_DATES.map((d, i) => (
          <div key={i} className={`p-2 rounded-lg border text-center text-xs font-mono transition-all ${
            currentEliminated.has(i)
              ? 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-400 line-through opacity-50'
              : step === 3 && i === 6
                ? 'bg-emerald-100 dark:bg-emerald-900/30 border-emerald-400 dark:border-emerald-600 text-emerald-800 dark:text-emerald-300 font-bold ring-2 ring-emerald-400'
                : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
          }`}>
            <div className="font-bold">{d.month}</div>
            <div className="text-lg">{d.day}</div>
          </div>
        ))}
      </div>

      {/* Steps */}
      <div className="space-y-2 mb-4">
        {[
          { label: 'Inicio', desc: '10 fechas posibles. Alice sabe el mes, Bob sabe el día.', color: 'slate' },
          { label: 'Alice: "Sé que Bob no sabe"', desc: 'Elimina Mayo (tiene 19 único) y Junio (tiene 18 único). Quedan 5 fechas.', color: 'indigo' },
          { label: 'Bob: "Ahora sí sé"', desc: 'Bob puede deducir la fecha → elimina día 14 (ambiguo entre Jul y Ago). Quedan 3.', color: 'amber' },
          { label: 'Alice: "Ahora yo también sé"', desc: 'Si fuera Agosto, Alice tendría 2 opciones. Como sabe → es Julio. Jul 16.', color: 'emerald' },
        ].map((s, i) => (
          <button key={i} type="button" onClick={() => setStep(i)}
            className={`w-full text-left p-3 rounded-lg border transition-colors ${
              step === i
                ? `bg-${s.color}-50 dark:bg-${s.color}-900/20 border-${s.color}-300 dark:border-${s.color}-700`
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}>
            <div className="flex items-center gap-2">
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                i <= step ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-600 text-slate-500 dark:text-slate-400'
              }`}>{i}</span>
              <span className="font-bold text-sm text-slate-800 dark:text-slate-200">{s.label}</span>
            </div>
            {step === i && <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 ml-8">{s.desc}</p>}
          </button>
        ))}
      </div>

      <div className="text-center text-sm text-slate-500 dark:text-slate-400">
        Fechas restantes: <strong>{ALL_DATES.length - currentEliminated.size}</strong>
        {step === 3 && <span className="ml-2 text-emerald-600 dark:text-emerald-400 font-bold">→ Jul 16</span>}
      </div>
    </SimulatorCard>
  )
}
