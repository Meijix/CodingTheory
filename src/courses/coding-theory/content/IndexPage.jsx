import { Link } from 'react-router-dom'
import {
  BookOpen, Grid3X3, TrendingUp, Gem,
  Ruler, BookText, Binary, Search, Repeat, Cpu,
  GraduationCap, Target, Route, ClipboardCheck, CheckCircle,
} from 'lucide-react'
import TeX from '@/platform/components/TeX'
import ProgressBar from '@/platform/components/ProgressBar'
import useProgress from '@/courses/coding-theory/lib/useProgress'

const allChapters = [
  { path: 'introduccion', quiz: 'quiz-introduccion' },
  { path: 'lineales', quiz: 'quiz-lineales' },
  { path: 'limites', quiz: 'quiz-limites' },
  { path: 'algebraicos', quiz: 'quiz-algebraicos' },
  { path: 'distancias', quiz: 'quiz-distancias' },
  { path: 'fundamentos', quiz: 'quiz-fundamentos' },
  { path: 'hadamard', quiz: 'quiz-hadamard' },
  { path: 'decodificacion', quiz: 'quiz-decodificacion' },
  { path: 'repeat-accumulate', quiz: 'quiz-repeat-accumulate' },
  { path: 'complejidad', quiz: 'quiz-complejidad' },
]

const modules = [
  {
    tag: 'Módulo I — Fundamentos',
    color: 'indigo',
    items: [
      {
        path: '/introduccion',
        icon: BookOpen,
        num: '01',
        title: 'Introducción y Modelos de Error',
        desc: 'Parámetros (n, k, d), tasa, distancia mínima, paradigmas de Shannon y Hamming.',
      },
      {
        path: '/lineales',
        icon: Grid3X3,
        num: '02',
        title: 'Códigos Lineales y Matrices',
        desc: 'Subespacios vectoriales, matrices G y H, síndrome y decodificación.',
      },
    ],
  },
  {
    tag: 'Módulo II — Límites y Optimalidad',
    color: 'emerald',
    items: [
      {
        path: '/limites',
        icon: TrendingUp,
        num: '03',
        title: 'Límites de Códigos',
        desc: 'Cotas de Singleton, Hamming, Plotkin, Elias-Bassalygo y Gilbert-Varshamov.',
      },
      {
        path: '/algebraicos',
        icon: Gem,
        num: '04',
        title: 'Códigos Algebraicos (MDS)',
        desc: 'Reed-Solomon, evaluación polinomial, optimalidad MDS y Berlekamp-Welch.',
      },
    ],
  },
  {
    tag: 'Módulo III — Técnicas Avanzadas',
    color: 'amber',
    items: [
      {
        path: '/distancias',
        icon: Ruler,
        num: '05',
        title: 'Distancias y Códigos Básicos',
        desc: 'Paridad, repetición, esferas de Hamming y visualización geométrica.',
      },
      {
        path: '/fundamentos',
        icon: BookText,
        num: '06',
        title: 'Fundamentos Formales',
        desc: 'Definición rigurosa de códigos, distancia relativa y análisis asintótico.',
      },
      {
        path: '/hadamard',
        icon: Binary,
        num: '07',
        title: 'Análisis de Hadamard',
        desc: 'Transformada de Hadamard, productos internos y códigos equidistantes.',
      },
      {
        path: '/decodificacion',
        icon: Search,
        num: '08',
        title: 'Decodificación Local O(1)',
        desc: 'Recuperación de bits con 2 lecturas, tolerancia a ruido y LDCs.',
      },
    ],
  },
  {
    tag: 'Módulo IV — Frontera Computacional',
    color: 'rose',
    items: [
      {
        path: '/repeat-accumulate',
        icon: Repeat,
        num: '09',
        title: 'Repeat-Accumulate',
        desc: 'Codificación lineal pragmática: repetición, permutación y acumulación.',
      },
      {
        path: '/complejidad',
        icon: Cpu,
        num: '10',
        title: 'Frontera de Complejidad',
        desc: 'Códigos expansores de Sipser-Spielman: O(n) codificación y decodificación.',
      },
    ],
  },
]

const outcomes = [
  'Comprender los parámetros fundamentales de un código y el trade-off tasa vs. distancia.',
  'Dominar la estructura algebraica de los códigos lineales: matrices G, H y decodificación por síndrome.',
  'Conocer y aplicar las cotas clásicas (Singleton, Hamming, Plotkin, GV, Elias-Bassalygo).',
  'Construir y analizar códigos Reed-Solomon y demostrar su optimalidad MDS.',
  'Entender técnicas avanzadas: Hadamard, decodificación local y Repeat-Accumulate.',
  'Apreciar la frontera de complejidad computacional y los códigos expansores.',
]

const colorMap = {
  indigo: { border: 'border-indigo-200 dark:border-indigo-800', tag: 'text-indigo-700 dark:text-indigo-300 bg-indigo-100 dark:bg-indigo-900/40', icon: 'bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400', hover: 'hover:border-indigo-300 dark:hover:border-indigo-600' },
  emerald: { border: 'border-emerald-200 dark:border-emerald-800', tag: 'text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/40', icon: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400', hover: 'hover:border-emerald-300 dark:hover:border-emerald-600' },
  amber: { border: 'border-amber-200 dark:border-amber-800', tag: 'text-amber-700 dark:text-amber-300 bg-amber-100 dark:bg-amber-900/40', icon: 'bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400', hover: 'hover:border-amber-300 dark:hover:border-amber-600' },
  rose: { border: 'border-rose-200 dark:border-rose-800', tag: 'text-rose-700 dark:text-rose-300 bg-rose-100 dark:bg-rose-900/40', icon: 'bg-rose-100 dark:bg-rose-900/40 text-rose-600 dark:text-rose-400', hover: 'hover:border-rose-300 dark:hover:border-rose-600' },
}

export default function IndexPage() {
  const { totalProgress, visitedCount, quizCount, chapterProgress } = useProgress(allChapters)

  return (
    <div className="space-y-10">
      {/* Hero */}
      <div className="text-center py-8">
        <h1 className="text-4xl font-extrabold text-slate-800 dark:text-white tracking-tight">
          Teoría de Códigos
        </h1>
        <p className="text-lg text-slate-500 dark:text-slate-400 mt-3 max-w-2xl mx-auto">
          Curso interactivo de nivel maestría sobre codificación para corrección de errores.
          Desde los fundamentos de Shannon y Hamming hasta la frontera computacional moderna.
        </p>
        <div className="flex items-center justify-center gap-6 mt-6 text-sm text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1.5">
            <BookOpen size={15} /> 10 lecciones
          </span>
          <span className="flex items-center gap-1.5">
            <ClipboardCheck size={15} /> 10 evaluaciones
          </span>
          <span className="flex items-center gap-1.5">
            <GraduationCap size={15} /> Nivel posgrado
          </span>
        </div>
      </div>

      {/* Progress overview */}
      {totalProgress > 0 && (
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm p-6">
          <h2 className="text-sm font-bold text-slate-800 dark:text-white mb-3">Tu progreso</h2>
          <ProgressBar value={totalProgress} className="mb-4" />
          <div className="flex gap-6 text-xs text-slate-500 dark:text-slate-400">
            <span>{visitedCount}/10 lecciones leídas</span>
            <span>{quizCount}/10 evaluaciones completadas</span>
          </div>
        </div>
      )}

      {/* Learning Outcomes */}
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm p-6">
        <div className="flex items-center gap-2 mb-4">
          <Target size={20} className="text-indigo-600 dark:text-indigo-400" />
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">Objetivos de aprendizaje</h2>
        </div>
        <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">
          Al completar este curso serás capaz de:
        </p>
        <ol className="space-y-2">
          {outcomes.map((o, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300">
              <span className="shrink-0 w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 flex items-center justify-center text-xs font-bold mt-0.5">
                {i + 1}
              </span>
              {o}
            </li>
          ))}
        </ol>
      </div>

      {/* Prerequisites */}
      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm p-6">
        <div className="flex items-center gap-2 mb-4">
          <Route size={20} className="text-emerald-600 dark:text-emerald-400" />
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">Requisitos previos</h2>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-700 dark:text-slate-300">
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
            Álgebra lineal (espacios vectoriales, matrices)
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
            Probabilidad básica y combinatoria
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
            Aritmética modular y campos finitos <TeX>{'\\mathbb{F}_q'}</TeX>
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
            Nociones de teoría de la información
          </li>
        </ul>
      </div>

      {/* Modules */}
      <div>
        <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white mb-6">Estructura del curso</h2>

        <div className="space-y-8">
          {modules.map((mod) => {
            const c = colorMap[mod.color]
            return (
              <div key={mod.tag}>
                <span className={`inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4 ${c.tag}`}>
                  {mod.tag}
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {mod.items.map((item) => {
                    const chRef = allChapters.find((ch) => `/${ch.path}` === item.path || ch.path === item.path.replace('/', ''))
                    const cp = chRef ? chapterProgress(chRef) : null
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        className={`group block p-5 rounded-xl border ${c.border} ${c.hover} bg-white dark:bg-slate-800 dark:border-slate-700 shadow-sm transition-all hover:shadow-md`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center relative ${c.icon}`}>
                            <item.icon size={18} />
                            {cp && cp.visited && (
                              <CheckCircle size={14} className={`absolute -top-1 -right-1 ${cp.quizDone ? 'text-emerald-500' : 'text-indigo-400'}`} />
                            )}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">
                                Lección {item.num}
                              </span>
                              {cp && cp.quizDone && (
                                <span className="text-[9px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 px-1.5 py-0.5 rounded-full">Completado</span>
                              )}
                            </div>
                            <span className="block font-bold text-slate-800 dark:text-slate-100 group-hover:text-slate-900 dark:group-hover:text-white leading-snug">
                              {item.title}
                            </span>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{item.desc}</p>
                          </div>
                        </div>
                      </Link>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Expectations */}
      <div className="bg-slate-800 dark:bg-slate-800/80 dark:border dark:border-slate-700 text-white rounded-xl p-6 shadow-sm">
        <h2 className="text-xl font-bold mb-3">Expectativas y metodología</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div>
            <h3 className="font-semibold text-slate-300 mb-1">Teoría + Práctica</h3>
            <p className="text-slate-400">
              Cada lección combina definiciones rigurosas con simuladores interactivos para experimentar los conceptos.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-300 mb-1">Evaluación continua</h3>
            <p className="text-slate-400">
              Cada módulo incluye un quiz para verificar la comprensión antes de avanzar al siguiente tema.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-300 mb-1">Progresión gradual</h3>
            <p className="text-slate-400">
              El contenido avanza de conceptos fundamentales a temas de investigación actual en complejidad computacional.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
