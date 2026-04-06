import { useState } from 'react'
import { CheckCircle, Circle, Eye, BookOpen, Trophy, RotateCcw, ChevronDown } from 'lucide-react'
import ProgressBar from './ProgressBar'

export default function ProgressPanel({ chapters, stats, chapterProgress, resetProgress, basePath }) {
  const [expanded, setExpanded] = useState(false)

  if (stats.totalProgress === 0) return null

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
      {/* Summary header */}
      <div className="p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold text-slate-800 dark:text-white">Tu progreso</h2>
          <button
            type="button"
            onClick={resetProgress}
            className="text-[10px] text-slate-400 hover:text-red-500 dark:hover:text-red-400 flex items-center gap-1 transition-colors"
            title="Reiniciar progreso"
          >
            <RotateCcw size={10} />
            Reiniciar
          </button>
        </div>

        <ProgressBar value={stats.totalProgress} size="md" className="mb-4" />

        <div className="grid grid-cols-3 gap-3">
          <div className="text-center">
            <div className="flex items-center justify-center gap-1.5 text-slate-500 dark:text-slate-400 mb-1">
              <Eye size={13} />
              <span className="text-[10px] font-bold uppercase tracking-wider">Leídos</span>
            </div>
            <div className="text-lg font-black text-slate-800 dark:text-white">
              {stats.visitedCount}<span className="text-xs font-normal text-slate-400">/{stats.totalChapters}</span>
            </div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1.5 text-slate-500 dark:text-slate-400 mb-1">
              <BookOpen size={13} />
              <span className="text-[10px] font-bold uppercase tracking-wider">Quizzes</span>
            </div>
            <div className="text-lg font-black text-slate-800 dark:text-white">
              {stats.quizDoneCount}<span className="text-xs font-normal text-slate-400">/{stats.quizTotal}</span>
            </div>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center gap-1.5 text-slate-500 dark:text-slate-400 mb-1">
              <Trophy size={13} />
              <span className="text-[10px] font-bold uppercase tracking-wider">Completos</span>
            </div>
            <div className="text-lg font-black text-slate-800 dark:text-white">
              {chapters.filter((ch) => chapterProgress(ch).isComplete).length}
              <span className="text-xs font-normal text-slate-400">/{stats.totalChapters}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Expandable detail */}
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="w-full px-5 py-2 bg-slate-50 dark:bg-slate-700/50 border-t border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center justify-center gap-1 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
      >
        {expanded ? 'Ocultar detalle' : 'Ver detalle por capítulo'}
        <ChevronDown size={14} className={`transition-transform ${expanded ? 'rotate-180' : ''}`} />
      </button>

      {expanded && (
        <div className="border-t border-slate-200 dark:border-slate-700">
          <div className="divide-y divide-slate-100 dark:divide-slate-700">
            {chapters.map((ch) => {
              const cp = chapterProgress(ch)
              return (
                <div key={ch.path} className="px-5 py-2.5 flex items-center gap-3">
                  {/* Status icon */}
                  {cp.isComplete ? (
                    <CheckCircle size={16} className="text-emerald-500 shrink-0" />
                  ) : cp.visited ? (
                    <Circle size={16} className="text-indigo-400 shrink-0" />
                  ) : (
                    <Circle size={16} className="text-slate-300 dark:text-slate-600 shrink-0" />
                  )}

                  {/* Chapter info */}
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-semibold text-slate-700 dark:text-slate-200 truncate">
                      {ch.tag}: {ch.label}
                    </div>
                    {cp.visited && (
                      <div className="flex items-center gap-3 mt-0.5">
                        {/* Scroll depth mini bar */}
                        <div className="flex items-center gap-1.5">
                          <span className="text-[9px] text-slate-400 w-12">Lectura</span>
                          <div className="w-16 h-1 bg-slate-200 dark:bg-slate-600 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-indigo-400 rounded-full"
                              style={{ width: `${cp.scrollDepth}%` }}
                            />
                          </div>
                          <span className="text-[9px] font-mono text-slate-400">{cp.scrollDepth}%</span>
                        </div>

                        {/* Quiz score */}
                        {ch.quiz && (
                          <div className="flex items-center gap-1">
                            <span className="text-[9px] text-slate-400">Quiz:</span>
                            {cp.quizDone ? (
                              <span className={`text-[9px] font-bold ${
                                cp.quizPct != null && cp.quizPct >= 70
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : cp.quizPct != null
                                    ? 'text-amber-600 dark:text-amber-400'
                                    : 'text-slate-500'
                              }`}>
                                {cp.quizPct != null ? `${cp.quizPct}%` : 'Hecho'}
                              </span>
                            ) : (
                              <span className="text-[9px] text-slate-400">—</span>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Visit date */}
                  {cp.visitDate && (
                    <span className="text-[9px] text-slate-400 shrink-0">
                      {new Date(cp.visitDate).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' })}
                    </span>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
