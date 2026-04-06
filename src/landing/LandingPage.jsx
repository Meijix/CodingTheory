import { Link } from 'react-router-dom'
import { Binary, Network, GraduationCap, Sun, Moon, BookOpen, FlaskConical, ArrowRight, Layers } from 'lucide-react'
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
    simulators: 25,
    modules: 4,
    status: 'Completo',
    topics: ['Códigos lineales', 'Hamming & Reed-Solomon', 'Cotas y optimalidad', 'Decodificación local'],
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
    simulators: 0,
    modules: 4,
    status: 'En desarrollo',
    topics: ['Complejos simpliciales', 'Wait-free computing', 'Resiliencia bizantina', 'Loop agreement'],
  },
]

const colorMap = {
  indigo: {
    border: 'border-indigo-200 dark:border-indigo-800/60',
    hoverBorder: 'group-hover:border-indigo-400 dark:group-hover:border-indigo-600',
    icon: 'bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400',
    badge: 'bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300',
    tag: 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400',
    arrow: 'text-indigo-500 dark:text-indigo-400',
    stat: 'text-indigo-600 dark:text-indigo-400',
  },
  emerald: {
    border: 'border-emerald-200 dark:border-emerald-800/60',
    hoverBorder: 'group-hover:border-emerald-400 dark:group-hover:border-emerald-600',
    icon: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400',
    badge: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300',
    tag: 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400',
    arrow: 'text-emerald-500 dark:text-emerald-400',
    stat: 'text-emerald-600 dark:text-emerald-400',
  },
}

const features = [
  {
    icon: FlaskConical,
    title: 'Simuladores interactivos',
    desc: 'Visualiza algoritmos y estructuras matemáticas en tiempo real.',
  },
  {
    icon: BookOpen,
    title: 'Contenido riguroso',
    desc: 'Basado en textos de referencia de nivel posgrado.',
  },
  {
    icon: Layers,
    title: 'Progreso por capítulo',
    desc: 'Seguimiento automático de avance y evaluaciones integradas.',
  },
]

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
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Nav */}
        <nav className="flex items-center justify-between py-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
              <GraduationCap size={16} className="text-white" />
            </div>
            <span className="font-semibold text-sm tracking-tight text-slate-700 dark:text-slate-300">
              Laboratorio Interactivo
            </span>
          </div>
          <button
            type="button"
            onClick={() => setDark(!dark)}
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label={dark ? 'Modo claro' : 'Modo oscuro'}
          >
            {dark ? <Sun size={16} className="text-slate-400" /> : <Moon size={16} className="text-slate-500" />}
          </button>
        </nav>

        {/* Hero */}
        <header className="pt-12 pb-16 sm:pt-20 sm:pb-20">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
            Matemáticas avanzadas,<br />
            <span className="text-indigo-600 dark:text-indigo-400">explicadas interactivamente.</span>
          </h1>
          <p className="mt-5 text-lg sm:text-xl text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
            Plataforma de estudio para posgrado en ciencias de la computación.
            Teoría formal acompañada de simuladores, visualizaciones y evaluaciones.
          </p>
        </header>

        {/* Course Cards */}
        <section>
          <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-5">
            Cursos disponibles
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {courses.map((course) => {
              const c = colorMap[course.color]
              return (
                <Link
                  key={course.id}
                  to={course.slug}
                  className={`group block rounded-2xl border ${c.border} ${c.hoverBorder} bg-white dark:bg-slate-800/80 hover:shadow-lg transition-all`}
                >
                  <div className="p-6">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${c.icon}`}>
                        <course.icon size={22} />
                      </div>
                      <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${c.badge}`}>
                        {course.status}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <h3 className="font-bold text-xl text-slate-800 dark:text-white mb-1">
                      {course.title}
                    </h3>
                    <p className="text-xs text-slate-400 dark:text-slate-500 mb-3 leading-relaxed">
                      {course.subtitle}
                    </p>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {course.desc}
                    </p>

                    {/* Topics */}
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {course.topics.map((topic) => (
                        <span
                          key={topic}
                          className={`text-[11px] font-medium px-2 py-0.5 rounded-md ${c.tag}`}
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Footer stats */}
                  <div className={`flex items-center justify-between px-6 py-3.5 border-t ${c.border} bg-slate-50/50 dark:bg-slate-800/40 rounded-b-2xl`}>
                    <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                      <span className="flex items-center gap-1">
                        <BookOpen size={12} />
                        {course.chapters} capítulos
                      </span>
                      {course.simulators > 0 && (
                        <span className="flex items-center gap-1">
                          <FlaskConical size={12} />
                          {course.simulators} simuladores
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <Layers size={12} />
                        {course.modules} módulos
                      </span>
                    </div>
                    <ArrowRight size={16} className={`${c.arrow} opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all`} />
                  </div>
                </Link>
              )
            })}
          </div>
        </section>

        {/* Features */}
        <section className="mt-20 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className="flex items-start gap-3">
                <div className="shrink-0 w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400">
                  <f.icon size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200">{f.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="py-10 border-t border-slate-200 dark:border-slate-800 mt-10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400 dark:text-slate-500">
            <span>PCIC — Posgrado en Ciencia e Ingeniería de la Computación, UNAM</span>
            <span>Hecho con React, KaTeX y Tailwind CSS</span>
          </div>
        </footer>
      </div>
    </div>
  )
}
