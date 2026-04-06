import { useMemo } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Home } from 'lucide-react'

export default function PageNavigation({ chapters }) {
  const location = useLocation()

  const { prev, next, currentIndex } = useMemo(() => {
    // Extract the last segment(s) of the path to match against chapter paths
    const segments = location.pathname.split('/').filter(Boolean)
    // The chapter path is the last segment (e.g., "introduccion" from "/CodingTheory/ct/introduccion")
    const currentSegment = segments[segments.length - 1] || ''

    const pages = []
    chapters.forEach((ch) => {
      pages.push({ path: ch.path, label: ch.label, tag: ch.tag })
      if (ch.quiz) {
        pages.push({ path: ch.quiz, label: `Evaluación — ${ch.label}`, tag: 'Quiz' })
      }
    })

    const idx = pages.findIndex((p) => p.path === currentSegment)
    return {
      prev: idx > 0 ? pages[idx - 1] : null,
      next: idx >= 0 && idx < pages.length - 1 ? pages[idx + 1] : null,
      currentIndex: idx,
    }
  }, [location.pathname, chapters])

  if (currentIndex < 0) return null

  return (
    <nav className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-700" aria-label="Navegación entre páginas">
      <div className="flex items-center gap-3">
        {prev ? (
          <Link
            to={`../${prev.path}`}
            relative="path"
            className="flex-1 group flex items-center gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
          >
            <ChevronLeft size={18} className="text-slate-400 group-hover:text-indigo-500 shrink-0 transition-colors" />
            <div className="min-w-0">
              <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">Anterior</span>
              <span className="block text-sm font-semibold text-slate-700 dark:text-slate-200 truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {prev.label}
              </span>
            </div>
          </Link>
        ) : (
          <div className="flex-1" />
        )}

        <Link
          to="."
          className="shrink-0 w-10 h-10 rounded-full border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-600 transition-colors"
          aria-label="Ir al índice del curso"
          title="Índice del curso"
        >
          <Home size={16} className="text-slate-500 dark:text-slate-400" />
        </Link>

        {next ? (
          <Link
            to={`../${next.path}`}
            relative="path"
            className="flex-1 group flex items-center justify-end gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors text-right"
          >
            <div className="min-w-0">
              <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-400">Siguiente</span>
              <span className="block text-sm font-semibold text-slate-700 dark:text-slate-200 truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {next.label}
              </span>
            </div>
            <ChevronRight size={18} className="text-slate-400 group-hover:text-indigo-500 shrink-0 transition-colors" />
          </Link>
        ) : (
          <div className="flex-1" />
        )}
      </div>
    </nav>
  )
}
