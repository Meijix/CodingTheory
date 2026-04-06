import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { ClipboardCheck, Menu, X, Sun, Moon, Home, ArrowLeft } from 'lucide-react'
import ProgressBar from './ProgressBar'
import PageNavigation from './PageNavigation'
import useProgress from '@/platform/hooks/useProgress'

export default function Layout({ title = 'Laboratorio', subtitle = '', color = 'indigo', chapters, basePath = '', children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [dark, setDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' ||
        (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)
    }
    return false
  })
  const location = useLocation()
  const { totalProgress, chapterProgress } = useProgress(chapters)

  useEffect(() => { setSidebarOpen(false) }, [location.pathname])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  const sidebar = (
    <>
      {/* Course header — links to course index (relative ".") */}
      <NavLink to={basePath} end className="block p-6 border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
        <h1 className="text-xl font-extrabold text-slate-800 dark:text-white tracking-tight">{title}</h1>
        <p className="text-xs text-slate-400 mt-1 font-medium tracking-wide">{subtitle}</p>
        <ProgressBar value={totalProgress} label="Progreso general" className="mt-3" />
      </NavLink>

      <nav className="flex-1 overflow-y-auto py-2">
        {/* Back to landing */}
        <Link
          to="/"
          className="flex items-center gap-2 px-4 py-2 mx-2 rounded-lg text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 border border-transparent hover:border-indigo-200 dark:hover:border-indigo-800 transition-colors"
        >
          <ArrowLeft size={14} />
          Todos los cursos
        </Link>

        {/* Course index */}
        <NavLink
          to={basePath}
          end
          className={({ isActive }) =>
            `flex items-center gap-3 px-4 py-2.5 mx-2 mb-2 rounded-lg text-sm font-semibold transition-colors ${
              isActive
                ? 'bg-slate-800 text-white dark:bg-indigo-600'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`
          }
        >
          <Home size={16} />
          Índice General
        </NavLink>

        <div className="border-t border-slate-200 dark:border-slate-700 mx-4 mb-2" />

        {chapters.map((ch) => {
          const cp = chapterProgress(ch)
          return (
            <div key={ch.path}>
              <NavLink
                to={`${basePath}/${ch.path}`}
                className={({ isActive }) =>
                  `flex items-start gap-3 px-4 py-3 mx-2 rounded-lg text-sm transition-colors ${
                    isActive
                      ? 'bg-slate-800 text-white dark:bg-indigo-600'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center mt-0.5 relative ${
                      isActive ? 'bg-slate-700 dark:bg-indigo-500' : 'bg-slate-100 dark:bg-slate-700'
                    }`}>
                      {ch.icon && <ch.icon size={16} className={isActive ? 'text-white' : 'text-slate-500 dark:text-slate-400'} />}
                      {cp.isComplete && !isActive && (
                        <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-white dark:border-slate-800 bg-emerald-500" />
                      )}
                      {cp.visited && !cp.isComplete && !isActive && (
                        <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-white dark:border-slate-800 bg-indigo-400" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
                        {ch.tag}
                      </span>
                      <span className={`block font-semibold leading-snug ${
                        isActive ? 'text-white' : 'text-slate-700 dark:text-slate-200'
                      }`}>
                        {ch.label}
                      </span>
                    </div>
                  </>
                )}
              </NavLink>

              {ch.quiz && (
                <NavLink
                  to={`${basePath}/${ch.quiz}`}
                  className={({ isActive }) =>
                    `flex items-center gap-2 ml-16 mr-4 mb-1 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
                        : 'text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-amber-600'
                    }`
                  }
                >
                  <ClipboardCheck size={13} />
                  Evaluación
                  {cp.quizDone && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                </NavLink>
              )}
            </div>
          )
        })}
      </nav>

      <div className="p-3 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
        <span className="text-[10px] text-slate-400 font-medium tracking-wide">LABORATORIO INTERACTIVO</span>
        <button
          type="button"
          onClick={() => setDark(!dark)}
          className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors"
          aria-label={dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
        >
          {dark ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </>
  )

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex w-72 bg-white dark:bg-slate-800/50 border-r border-slate-200 dark:border-slate-700 flex-col shadow-sm z-20">
        {sidebar}
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-30 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-72 bg-white dark:bg-slate-800 flex flex-col shadow-xl">
            <div className="absolute right-2 top-2 z-10">
              <button type="button" onClick={() => setSidebarOpen(false)} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700" aria-label="Cerrar menú">
                <X size={20} className="text-slate-500" />
              </button>
            </div>
            {sidebar}
          </aside>
        </div>
      )}

      {/* Main content */}
      <main id="main-content" className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-900 relative">
        {/* Mobile header */}
        <div className="sticky top-0 z-10 lg:hidden bg-white/90 dark:bg-slate-800/90 backdrop-blur border-b border-slate-200 dark:border-slate-700 px-4 py-3 flex items-center gap-3">
          <Link to="/" className="p-1.5 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/20" aria-label="Todos los cursos">
            <ArrowLeft size={18} className="text-slate-500 dark:text-slate-400" />
          </Link>
          <button type="button" onClick={() => setSidebarOpen(true)} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700" aria-label="Abrir menú">
            <Menu size={22} className="text-slate-700 dark:text-slate-300" />
          </button>
          <span className="font-bold text-slate-800 dark:text-white text-sm flex-1">{title}</span>
          <span className="text-[10px] font-mono font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 px-2 py-1 rounded-full">
            {totalProgress}%
          </span>
        </div>

        <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8">
          {children}
          <PageNavigation chapters={chapters} basePath={basePath} />
        </div>
      </main>
    </div>
  )
}
