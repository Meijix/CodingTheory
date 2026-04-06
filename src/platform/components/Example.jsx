import { useState } from 'react'

export default function Example({ title, children, steps }) {
  const [step, setStep] = useState(0)

  // Simple mode: just a styled example box
  if (!steps) {
    return (
      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-4 my-3">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-500">Ejemplo</span>
          {title && <span className="text-sm font-bold text-indigo-800 dark:text-indigo-300">{title}</span>}
        </div>
        <div className="text-sm text-slate-700 dark:text-slate-300">{children}</div>
      </div>
    )
  }

  // Animated step-through mode
  const current = steps[step]
  return (
    <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg overflow-hidden my-3">
      <div className="flex items-center justify-between px-4 py-2 bg-indigo-100 dark:bg-indigo-900/40 border-b border-indigo-200 dark:border-indigo-800">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-500">Ejemplo paso a paso</span>
          {title && <span className="text-sm font-bold text-indigo-800 dark:text-indigo-300">— {title}</span>}
        </div>
        <span className="text-xs font-mono text-indigo-500">{step + 1}/{steps.length}</span>
      </div>

      <div className="p-4 min-h-[100px]">
        <div className="text-sm text-slate-700 dark:text-slate-300" key={step}>
          {current}
        </div>
      </div>

      <div className="flex items-center gap-2 px-4 py-2 border-t border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-900/30">
        <button
          type="button"
          onClick={() => setStep(Math.max(0, step - 1))}
          disabled={step === 0}
          className="px-3 py-1 rounded text-xs font-bold bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 disabled:opacity-30 hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors"
        >
          Anterior
        </button>
        <div className="flex gap-1 flex-1 justify-center">
          {steps.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setStep(i)}
              className={`w-2 h-2 rounded-full transition-colors ${i === step ? 'bg-indigo-500' : 'bg-indigo-200 dark:bg-indigo-700'}`}
              aria-label={`Paso ${i + 1}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => setStep(Math.min(steps.length - 1, step + 1))}
          disabled={step === steps.length - 1}
          className="px-3 py-1 rounded text-xs font-bold bg-indigo-600 text-white disabled:opacity-30 hover:bg-indigo-700 transition-colors"
        >
          Siguiente
        </button>
      </div>
    </div>
  )
}
