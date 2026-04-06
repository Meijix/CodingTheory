import { useState, useEffect, useRef, useCallback } from 'react'
import { useNavigate, useResolvedPath } from 'react-router-dom'
import { Search, X } from 'lucide-react'

export default function SearchDialog({ index = [] }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const inputRef = useRef(null)
  const navigate = useNavigate()
  const basePath = useResolvedPath('.').pathname.replace(/\/$/, '')

  const results = query.trim().length > 1
    ? index.filter((item) => {
        const q = query.toLowerCase()
        return item.title.toLowerCase().includes(q) || item.keywords.toLowerCase().includes(q)
      })
    : []

  const handleKeyDown = useCallback((e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault()
      setOpen(true)
    }
    if (e.key === 'Escape') setOpen(false)
  }, [])

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50)
      setQuery('')
    }
  }, [open])

  const go = (path) => {
    navigate(`${basePath}/${path}`)
    setOpen(false)
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setOpen(false)} />
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-700">
          <Search size={18} className="text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar tema, definición, teorema..."
            className="flex-1 bg-transparent outline-none text-slate-800 dark:text-white placeholder-slate-400 text-sm"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && results.length > 0) go(results[0].path)
            }}
          />
          <button type="button" onClick={() => setOpen(false)} className="text-slate-400 hover:text-slate-600" aria-label="Cerrar búsqueda">
            <X size={18} />
          </button>
        </div>

        {query.trim().length > 1 && (
          <div className="max-h-64 overflow-y-auto">
            {results.length === 0 ? (
              <div className="p-4 text-sm text-slate-500 text-center">Sin resultados para "{query}"</div>
            ) : (
              results.map((item) => (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => go(item.path)}
                  className="w-full text-left px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-700 border-b border-slate-100 dark:border-slate-700 last:border-0 transition-colors"
                >
                  <div className="text-sm font-bold text-slate-800 dark:text-white">{item.title}</div>
                  <div className="text-xs text-slate-500 truncate">{item.path}</div>
                </button>
              ))
            )}
          </div>
        )}

        <div className="px-4 py-2 bg-slate-50 dark:bg-slate-900 text-[10px] text-slate-400 flex gap-4">
          <span><kbd className="px-1 py-0.5 bg-white dark:bg-slate-700 border rounded text-[9px]">Enter</kbd> para ir</span>
          <span><kbd className="px-1 py-0.5 bg-white dark:bg-slate-700 border rounded text-[9px]">Esc</kbd> para cerrar</span>
        </div>
      </div>
    </div>
  )
}
