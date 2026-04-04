import { useState, useCallback } from 'react'
import { CheckCircle, XCircle, RotateCcw, Trophy } from 'lucide-react'
import TeX from './TeX'

function RichText({ text }) {
  const parts = text.split(/(\$[^$]+\$)/)
  return parts.map((part, i) =>
    part.startsWith('$') && part.endsWith('$')
      ? <TeX key={i}>{part.slice(1, -1)}</TeX>
      : <span key={i}>{part}</span>
  )
}

function QuestionCard({ question, index, selected, onSelect, revealed }) {
  const isCorrect = selected === question.answer

  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
      <p className="font-semibold text-slate-800 mb-3">
        <span className="text-indigo-600 mr-2">{index + 1}.</span>
        <RichText text={question.question} />
      </p>

      <div className="space-y-2">
        {question.options.map((option, i) => {
          const letter = String.fromCharCode(65 + i)
          const isThis = selected === i
          const isAnswer = question.answer === i

          let style = 'border-slate-200 hover:border-indigo-300 hover:bg-indigo-50'
          if (revealed && isAnswer) {
            style = 'border-emerald-400 bg-emerald-50 text-emerald-800'
          } else if (revealed && isThis && !isCorrect) {
            style = 'border-red-400 bg-red-50 text-red-800'
          } else if (!revealed && isThis) {
            style = 'border-indigo-400 bg-indigo-50 text-indigo-800'
          }

          return (
            <button
              key={i}
              onClick={() => !revealed && onSelect(i)}
              disabled={revealed}
              className={`w-full text-left p-3 rounded-lg border transition-colors flex items-start gap-2 ${style} ${revealed ? 'cursor-default' : 'cursor-pointer'}`}
            >
              <span className="font-mono font-bold text-sm mt-0.5 shrink-0">{letter}.</span>
              <span className="text-sm"><RichText text={option} /></span>
              {revealed && isAnswer && <CheckCircle className="ml-auto shrink-0 text-emerald-500" size={18} />}
              {revealed && isThis && !isCorrect && <XCircle className="ml-auto shrink-0 text-red-500" size={18} />}
            </button>
          )
        })}
      </div>

      {revealed && question.explanation && (
        <div className="mt-3 p-3 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-700">
          <span className="font-semibold">Explicación: </span>
          <RichText text={question.explanation} />
        </div>
      )}
    </div>
  )
}

export default function Quiz({ title, questions }) {
  const [answers, setAnswers] = useState({})
  const [revealed, setRevealed] = useState(false)

  const score = Object.entries(answers).reduce(
    (acc, [qi, ai]) => acc + (questions[qi].answer === ai ? 1 : 0),
    0
  )

  const allAnswered = Object.keys(answers).length === questions.length

  const handleSelect = useCallback((qi, ai) => {
    setAnswers(prev => ({ ...prev, [qi]: ai }))
  }, [])

  const reset = () => {
    setAnswers({})
    setRevealed(false)
  }

  const pct = Math.round((score / questions.length) * 100)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-slate-700">{title}</h3>
        <span className="text-sm text-slate-500">{questions.length} preguntas</span>
      </div>

      <div className="space-y-4">
        {questions.map((q, i) => (
          <QuestionCard
            key={i}
            question={q}
            index={i}
            selected={answers[i]}
            onSelect={(ai) => handleSelect(i, ai)}
            revealed={revealed}
          />
        ))}
      </div>

      <div className="flex items-center gap-3 pt-2">
        {!revealed ? (
          <button
            onClick={() => setRevealed(true)}
            disabled={!allAnswered}
            className={`px-5 py-2.5 rounded-lg font-semibold text-white transition-colors ${
              allAnswered
                ? 'bg-indigo-600 hover:bg-indigo-700'
                : 'bg-slate-300 cursor-not-allowed'
            }`}
          >
            Verificar respuestas
          </button>
        ) : (
          <>
            <div className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-bold ${
              pct >= 70 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
            }`}>
              <Trophy size={18} />
              {score}/{questions.length} ({pct}%)
            </div>
            <button
              onClick={reset}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg font-semibold text-slate-600 border border-slate-300 hover:bg-slate-50 transition-colors"
            >
              <RotateCcw size={16} />
              Reintentar
            </button>
          </>
        )}
      </div>
    </div>
  )
}
