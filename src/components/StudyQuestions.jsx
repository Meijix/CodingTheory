import { useState } from 'react'
import TeX from './TeX'

function Question({ number, question, answer, type = 'conceptual' }) {
  const [open, setOpen] = useState(false)
  const typeColors = {
    conceptual: 'border-indigo-300 bg-indigo-50',
    computational: 'border-emerald-300 bg-emerald-50',
    proof: 'border-amber-300 bg-amber-50',
  }
  const typeLabels = {
    conceptual: 'Conceptual',
    computational: 'Cálculo',
    proof: 'Demostración',
  }

  return (
    <div className={`border rounded-lg overflow-hidden ${typeColors[type] || typeColors.conceptual}`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left p-3 flex items-start gap-3 hover:opacity-90"
      >
        <span className="bg-slate-800 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
          {number}
        </span>
        <div className="flex-1">
          <span className={`text-[10px] font-bold uppercase tracking-wider ${
            type === 'conceptual' ? 'text-indigo-600' : type === 'computational' ? 'text-emerald-600' : 'text-amber-600'
          }`}>{typeLabels[type]}</span>
          <div className="text-sm text-slate-800 mt-0.5">{question}</div>
        </div>
        <span className="text-slate-400 text-lg shrink-0">{open ? '−' : '+'}</span>
      </button>
      {open && (
        <div className="border-t bg-white p-3 text-sm text-slate-700 space-y-2">
          <div className="font-bold text-xs text-slate-500 uppercase">Respuesta:</div>
          {answer}
        </div>
      )}
    </div>
  )
}

export default function StudyQuestions({ title, questions }) {
  const [allOpen, setAllOpen] = useState(false)

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-slate-800">
          {title || 'Preguntas de Estudio'}
        </h3>
        <button
          onClick={() => setAllOpen(!allOpen)}
          className="text-xs text-slate-500 hover:text-slate-700 underline"
        >
          {allOpen ? 'Ocultar todas' : 'Mostrar todas'}
        </button>
      </div>
      <div className="space-y-2">
        {questions.map((q, i) => (
          <Question key={i} number={i + 1} {...q} />
        ))}
      </div>
    </div>
  )
}
