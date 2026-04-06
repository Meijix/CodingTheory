import { useState, useEffect } from 'react'
import Chapter from './Chapter'
import Section from './Section'
import Quiz from './Quiz'

export default function QuizPage({ quizId, courseId }) {
  const [quizData, setQuizData] = useState(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    async function load() {
      try {
        const mod = await import(`@/courses/${courseId}/lib/quizData.js`)
        // quizData exports named exports like quizCh1, quizAppA, etc.
        // We need to find the right one based on quizId
        const allQuizzes = mod.quizRegistry || {}
        const quiz = allQuizzes[quizId]
        if (quiz) {
          setQuizData(quiz)
        } else {
          setError(true)
        }
      } catch (e) {
        console.error('Failed to load quiz:', e)
        setError(true)
      }
    }
    load()
  }, [quizId, courseId])

  if (error) {
    return (
      <Chapter title="Quiz no encontrado">
        <Section>
          <p className="text-slate-500">No se encontró el quiz "{quizId}" para el curso "{courseId}".</p>
        </Section>
      </Chapter>
    )
  }

  if (!quizData) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-700" />
      </div>
    )
  }

  return (
    <Chapter title={quizData.title}>
      <Section>
        <p className="text-slate-600 dark:text-slate-400 mb-4">
          Responde todas las preguntas y presiona <strong>Verificar respuestas</strong> para ver tu resultado.
        </p>
        <Quiz id={quizId} title="Evaluación" questions={quizData.questions} />
      </Section>
    </Chapter>
  )
}
