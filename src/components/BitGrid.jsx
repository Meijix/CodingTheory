export default function BitGrid({ bits, onClick, highlight = new Set(), colorSplit = -1 }) {
  return (
    <div className="flex flex-wrap gap-1">
      {bits.map((bit, i) => {
        const isHighlighted = highlight.has(i)
        const isData = colorSplit > 0 && i < colorSplit
        const isParity = colorSplit > 0 && i >= colorSplit

        let colorClass = 'bg-white dark:bg-slate-700 text-slate-400 dark:text-slate-300 border-slate-200 dark:border-slate-600'
        if (isHighlighted) colorClass = 'bg-red-200 dark:bg-red-900/50 border-red-300 dark:border-red-700 text-red-900 dark:text-red-300'
        else if (isData) colorClass = 'bg-indigo-100 dark:bg-indigo-900/40 text-indigo-800 dark:text-indigo-300 border-indigo-200 dark:border-indigo-700'
        else if (isParity) colorClass = 'bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-700'

        return (
          <button
            key={i}
            onClick={() => onClick?.(i)}
            disabled={!onClick}
            className={`w-8 h-8 flex items-center justify-center font-mono font-bold rounded border shadow-sm ${colorClass} ${onClick ? 'cursor-pointer hover:opacity-80' : 'cursor-default'}`}
          >
            {bit}
          </button>
        )
      })}
    </div>
  )
}
