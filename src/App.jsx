import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import SearchDialog from './components/SearchDialog'
import {
  BookOpen, Grid3X3, TrendingUp, Gem,
  Ruler, BookText, Binary, Search, Repeat, Cpu,
  ClipboardCheck, FlaskConical,
} from 'lucide-react'

const IndexPage = lazy(() => import('./content/IndexPage'))
const Ch1Introduction = lazy(() => import('./content/Ch1Introduction'))
const Ch2LinearCodes = lazy(() => import('./content/Ch2LinearCodes'))
const Ch3Bounds = lazy(() => import('./content/Ch3Bounds'))
const Ch4AlgebraicCodes = lazy(() => import('./content/Ch4AlgebraicCodes'))
const AppendixA_Distances = lazy(() => import('./content/AppendixA_Distances'))
const AppendixB_Fundamentals = lazy(() => import('./content/AppendixB_Fundamentals'))
const AppendixC_Hadamard = lazy(() => import('./content/AppendixC_Hadamard'))
const AppendixD_Decoding = lazy(() => import('./content/AppendixD_Decoding'))
const AppendixE_RA = lazy(() => import('./content/AppendixE_RA'))
const AppendixF_Complexity = lazy(() => import('./content/AppendixF_Complexity'))
const QuizPage = lazy(() => import('./content/QuizPage'))
const Tarea3Exercises = lazy(() => import('./content/Tarea3Exercises'))

const chapters = [
  { path: 'introduccion', tag: 'Capítulo 01', label: 'Introducción y Modelos de Error', icon: BookOpen, component: Ch1Introduction, quiz: 'quiz-introduccion' },
  { path: 'lineales', tag: 'Capítulo 02', label: 'Códigos Lineales y Matrices', icon: Grid3X3, component: Ch2LinearCodes, quiz: 'quiz-lineales' },
  { path: 'limites', tag: 'Capítulo 03', label: 'Límites de Códigos', icon: TrendingUp, component: Ch3Bounds, quiz: 'quiz-limites' },
  { path: 'algebraicos', tag: 'Capítulo 04', label: 'Códigos Algebraicos (MDS)', icon: Gem, component: Ch4AlgebraicCodes, quiz: 'quiz-algebraicos' },
  { path: 'distancias', tag: 'Apéndice A', label: 'Distancias y Códigos Básicos', icon: Ruler, component: AppendixA_Distances, quiz: 'quiz-distancias' },
  { path: 'fundamentos', tag: 'Apéndice B', label: 'Fundamentos Formales', icon: BookText, component: AppendixB_Fundamentals, quiz: 'quiz-fundamentos' },
  { path: 'hadamard', tag: 'Apéndice C', label: 'Análisis de Hadamard', icon: Binary, component: AppendixC_Hadamard, quiz: 'quiz-hadamard' },
  { path: 'decodificacion', tag: 'Apéndice D', label: 'Decodificación Local', icon: Search, component: AppendixD_Decoding, quiz: 'quiz-decodificacion' },
  { path: 'repeat-accumulate', tag: 'Apéndice E', label: 'Repeat-Accumulate', icon: Repeat, component: AppendixE_RA, quiz: 'quiz-repeat-accumulate' },
  { path: 'complejidad', tag: 'Apéndice F', label: 'Frontera de Complejidad', icon: Cpu, component: AppendixF_Complexity, quiz: 'quiz-complejidad' },
  { path: 'tarea3', tag: 'Ejercicios', label: 'Tarea 3: Ejercicios a Profundidad', icon: FlaskConical, component: Tarea3Exercises, quiz: 'quiz-tarea3' },
]

function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-700" />
    </div>
  )
}

export default function App() {
  return (
    <>
      <Layout chapters={chapters}>
        <Suspense fallback={<LoadingSpinner />}>
          <Routes>
            <Route path="/" element={<IndexPage />} />
            {chapters.map((ch) => (
              <Route key={ch.path} path={`/${ch.path}`} element={<ch.component />} />
            ))}
            {chapters.map((ch) => (
              <Route key={ch.quiz} path={`/${ch.quiz}`} element={<QuizPage quizId={ch.quiz} />} />
            ))}
          </Routes>
        </Suspense>
      </Layout>
      <SearchDialog />
    </>
  )
}
