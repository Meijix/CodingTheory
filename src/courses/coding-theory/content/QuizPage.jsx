import Chapter from '@/platform/components/Chapter'
import Section from '@/platform/components/Section'
import Quiz from '@/platform/components/Quiz'
import {
  quizCh1, quizCh2, quizCh3, quizCh4,
  quizAppA, quizAppB, quizAppC, quizAppD, quizAppE, quizAppF,
  quizTarea3_ej1, quizTarea3_ej2, quizTarea3_ej3, quizTarea3_ej4, quizTarea3_ej5,
} from '@/courses/coding-theory/lib/quizData'

const quizTarea3 = [...quizTarea3_ej1, ...quizTarea3_ej2, ...quizTarea3_ej3, ...quizTarea3_ej4, ...quizTarea3_ej5]

const quizzes = {
  'quiz-introduccion': { title: 'Quiz — Cap. 1: Introducción y Modelos de Error', data: quizCh1 },
  'quiz-lineales': { title: 'Quiz — Cap. 2: Códigos Lineales y Matrices', data: quizCh2 },
  'quiz-limites': { title: 'Quiz — Cap. 3: Límites de Códigos', data: quizCh3 },
  'quiz-algebraicos': { title: 'Quiz — Cap. 4: Códigos Algebraicos (MDS)', data: quizCh4 },
  'quiz-distancias': { title: 'Quiz — Apéndice A: Distancias y Códigos Básicos', data: quizAppA },
  'quiz-fundamentos': { title: 'Quiz — Apéndice B: Fundamentos Formales', data: quizAppB },
  'quiz-hadamard': { title: 'Quiz — Apéndice C: Análisis de Hadamard', data: quizAppC },
  'quiz-decodificacion': { title: 'Quiz — Apéndice D: Decodificación Local', data: quizAppD },
  'quiz-repeat-accumulate': { title: 'Quiz — Apéndice E: Repeat-Accumulate', data: quizAppE },
  'quiz-complejidad': { title: 'Quiz — Apéndice F: Frontera de Complejidad', data: quizAppF },
  'quiz-tarea3': { title: 'Quiz — Tarea 3: Ejercicios de Teoría de Códigos', data: quizTarea3 },
}

export default function QuizPage({ quizId }) {
  const quiz = quizzes[quizId]
  if (!quiz) return null

  return (
    <Chapter title={quiz.title}>
      <Section>
        <p className="text-slate-600 dark:text-slate-400 mb-4">
          Responde todas las preguntas y presiona <strong>Verificar respuestas</strong> para ver tu resultado.
        </p>
        <Quiz title="Evaluación" questions={quiz.data} />
      </Section>
    </Chapter>
  )
}
