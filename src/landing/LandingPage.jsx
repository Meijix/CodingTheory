import { Link } from 'react-router-dom'
import { Binary, Network, GraduationCap, Sun, Moon } from 'lucide-react'
import { useState, useEffect } from 'react'

const courses = [
  {
    id: 'coding-theory',
    slug: '/ct',
    title: 'Teoría de Códigos',
    subtitle: 'Essential Coding Theory — Guruswami, Rudra, Sudan',
    desc: 'Codificación para corrección de errores: desde Shannon y Hamming hasta Reed-Solomon y códigos expansores.',
    icon: Binary,
    color: 'indigo',
    chapters: 11,
    status: 'Completo',
  },
  {
    id: 'distributed-computing',
    slug: '/dc',
    title: 'Cómputo Distribuido',
    subtitle: 'Distributed Computing Through Combinatorial Topology — Herlihy, Kozlov, Rajsbaum',
    desc: 'Topología combinatoria aplicada al cómputo distribuido: complejos simpliciales, consenso, wait-free computability.',
    icon: Network,
    color: 'emerald',
    chapters: 16,
    status: 'En desarrollo',
  },
]

const colorMap = {
  indigo: {
    bg: 'bg-indigo-50 dark:bg-indigo-900/20',
    border: 'border-indigo-200 dark:border-indigo-800',
    hover: 'hover:border-indigo-400 dark:hover:border-indigo-600',
    icon: 'bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400',
    badge: 'bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300',
  },
  emerald: {
    bg: 'bg-emerald-50 dark:bg-emerald-900/20',
    border: 'border-emerald-200 dark:border-emerald-800',
    hover: 'hover:border-emerald-400 dark:hover:border-emerald-600',
    icon: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400',
    badge: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300',
  },
}

export default function LandingPage() {
  const [dark, setDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' ||
        (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)
    }
    return false
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200">
      <div className="max-w-4xl mx-auto px-4 py-12 sm:py-20">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-800 dark:text-white tracking-tight">
              Laboratorio Interactivo
            </h1>
            <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm sm:text-base">
              Plataforma de estudio para posgrado en ciencias de la computación
            </p>
          </div>
          <button
            type="button"
            onClick={() => setDark(!dark)}
            className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label={dark ? 'Modo claro' : 'Modo oscuro'}
          >
            {dark ? <Sun size={18} className="text-slate-400" /> : <Moon size={18} className="text-slate-500" />}
          </button>
        </div>

        {/* Course Cards */}
        <div className="space-y-6">
          <h2 className="text-sm font-bold uppercase tracking-widest text-slate-400">Cursos disponibles</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {courses.map((course) => {
              const c = colorMap[course.color]
              return (
                <Link
                  key={course.id}
                  to={course.slug}
                  className={`group block p-6 rounded-2xl border-2 ${c.border} ${c.hover} bg-white dark:bg-slate-800 shadow-sm hover:shadow-lg transition-all`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${c.icon}`}>
                      <course.icon size={24} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-lg text-slate-800 dark:text-white group-hover:text-slate-900 dark:group-hover:text-white">
                          {course.title}
                        </h3>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${c.badge}`}>
                          {course.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mb-2 leading-relaxed">
                        {course.subtitle}
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {course.desc}
                      </p>
                      <div className="flex items-center gap-3 mt-3 text-xs text-slate-400">
                        <span className="flex items-center gap-1">
                          <GraduationCap size={13} /> Nivel maestría
                        </span>
                        <span>{course.chapters} capítulos</span>
                      </div>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 text-center text-xs text-slate-400 dark:text-slate-500">
          PCIC — Posgrado en Ciencia e Ingeniería de la Computación
        </div>
      </div>
    </div>
  )
}
