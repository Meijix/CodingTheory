import { NavLink } from 'react-router-dom'
import { ClipboardCheck } from 'lucide-react'

export default function Layout({ chapters, children }) {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 text-slate-800">
      <aside className="w-72 bg-white border-r border-slate-200 flex flex-col shadow-sm z-10">
        <NavLink to="/" className="block p-6 border-b border-slate-200 hover:bg-slate-50 transition-colors">
          <h1 className="text-xl font-extrabold text-slate-800 tracking-tight">Teoría de Códigos</h1>
          <p className="text-xs text-slate-400 mt-1 font-medium tracking-wide">NIVEL MAESTRÍA</p>
        </NavLink>

        <nav className="flex-1 overflow-y-auto py-2">
          {chapters.map((ch) => (
            <div key={ch.path}>
              {/* Chapter link */}
              <NavLink
                to={`/${ch.path}`}
                className={({ isActive }) =>
                  `flex items-start gap-3 px-4 py-3 mx-2 rounded-lg text-sm transition-colors ${
                    isActive
                      ? 'bg-slate-800 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center mt-0.5 ${
                      isActive ? 'bg-slate-700' : 'bg-slate-100'
                    }`}>
                      {ch.icon && <ch.icon size={16} className={isActive ? 'text-white' : 'text-slate-500'} />}
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
                        {ch.tag}
                      </span>
                      <span className={`block font-semibold leading-snug ${
                        isActive ? 'text-white' : 'text-slate-700'
                      }`}>
                        {ch.label}
                      </span>
                    </div>
                  </>
                )}
              </NavLink>

              {/* Quiz link right after the chapter */}
              {ch.quiz && (
                <NavLink
                  to={`/${ch.quiz}`}
                  className={({ isActive }) =>
                    `flex items-center gap-2 ml-16 mr-4 mb-1 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-amber-50 text-amber-700'
                        : 'text-slate-400 hover:bg-slate-50 hover:text-amber-600'
                    }`
                  }
                >
                  <ClipboardCheck size={13} />
                  Evaluación
                </NavLink>
              )}
            </div>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-200 text-[10px] text-slate-400 text-center font-medium tracking-wide">
          LABORATORIO INTERACTIVO INTEGRAL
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
