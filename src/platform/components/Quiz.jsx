import { useCallback } from 'react'
import { CheckCircle, XCircle, RotateCcw, Trophy } from 'lucide-react'
import TeX from './TeX'
import useLocalStorage from '@/platform/hooks/useLocalStorage'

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
    <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
      <p className="font-semibold text-slate-800 dark:text-slate-100 mb-3">
        <span className="text-indigo-600 dark:text-indigo-400 mr-2">{index + 1}.</span>
        <RichText text={question.question} />
      </p>

      <div className="space-y-2">
        {question.options.map((option, i) => {
          const letter = String.fromCharCode(65 + i)
          const isThis = selected === i
          const isAnswer = question.answer === i

          let style = 'border-slate-200 dark:border-slate-600 hover:border-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/20'
          if (revealed && isAnswer) {
            style = 'border-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300'
          } else if (revealed && isThis && !isCorrect) {
            style = 'border-red-400 bg-red-50 dark:bg-red-900/30 text-red-800 dark:text-red-300'
          } else if (!revealed && isThis) {
            style = 'border-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-800 dark:text-indigo-300'
          }

          return (
            <button
              key={i}
              type="button"
              onClick={() => !revealed && onSelect(i)}
              disabled={revealed}
              className={`w-full text-left p-3 rounded-lg border transition-colors flex items-start gap-2 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 ${style} ${revealed ? 'cursor-default' : 'cursor-pointer'}`}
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
        <div className="mt-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-sm text-slate-700 dark:text-slate-300">
          <span className="font-semibold">Explicación: </span>
          <RichText text={question.explanation} />
        </div>
      )}
    </div>
  )
}

export default function Quiz({ id, title, questions }) {
  const storageKey = `quiz-${id || title}`
  const [answers, setAnswers] = useLocalStorage(`${storageKey}-answers`, {})
  const [revealed, setRevealed] = useLocalStorage(`${storageKey}-revealed`, false)

  const score = Object.entries(answers).reduce(
    (acc, [qi, ai]) => acc + (questions[qi]?.answer === ai ? 1 : 0),
    0
  )

  const allAnswered = Object.keys(answers).length === questions.length

  const handleSelect = useCallback((qi, ai) => {
    setAnswers(prev => ({ ...prev, [qi]: ai }))
  }, [setAnswers])

  // Save score when revealed
  const handleReveal = () => {
    setRevealed(true)
    try {
      localStorage.setItem(`${storageKey}-score`, JSON.stringify({ correct: score, total: questions.length }))
    } catch { /* ignore */ }
  }

  const reset = () => {
    setAnswers({})
    setRevealed(false)
    try { localStorage.removeItem(`${storageKey}-score`) } catch { /* ignore */ }
  }

  const pct = Math.round((score / questions.length) * 100)

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-slate-700 dark:text-slate-200">{title}</h3>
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
            type="button"
            onClick={handleReveal}
            disabled={!allAnswered}
            aria-disabled={!allAnswered}
            title={!allAnswered ? 'Responde todas las preguntas primero' : 'Verificar respuestas'}
            className={`px-5 py-2.5 rounded-lg font-semibold text-white transition-colors focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 ${
              allAnswered
                ? 'bg-indigo-600 hover:bg-indigo-700'
                : 'bg-slate-300 dark:bg-slate-600 cursor-not-allowed'
            }`}
          >
            Verificar respuestas
          </button>
        ) : (
          <>
            <div className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-bold ${
              pct >= 70 ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300' : 'bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300'
            }`}>
              <Trophy size={18} />
              {score}/{questions.length} ({pct}%)
            </div>
            <button
              type="button"
              onClick={reset}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg font-semibold text-slate-600 dark:text-slate-300 border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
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
