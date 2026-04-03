import { NavLink } from 'react-router-dom'
import TeX from './TeX'

export default function Layout({ chapters, children }) {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 text-slate-800">
      <aside className="w-72 bg-white border-r border-slate-200 flex flex-col shadow-sm z-10">
        <div className="p-6 border-b border-slate-200">
          <h1 className="text-xl font-bold text-indigo-700 tracking-tight">Teoría de Códigos</h1>
          <p className="text-sm text-slate-500 mt-1 flex items-center">
            Nivel Maestría <TeX>{'(\\mathbb{F}_q)'}</TeX>
          </p>
        </div>
        <nav className="flex-1 overflow-y-auto py-4">
          {chapters.map((ch) => (
            <NavLink
              key={ch.path}
              to={`/${ch.path}`}
              className={({ isActive }) =>
                `w-full block text-left px-6 py-3 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700 border-r-4 border-indigo-700'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-600'
                }`
              }
            >
              {ch.label}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-200 text-xs text-slate-400 text-center">
          Laboratorio Interactivo Integral
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto bg-slate-50 p-8 relative">
        <div className="max-w-4xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  )
}
