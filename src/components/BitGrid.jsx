export default function BitGrid({ bits, onClick, highlight = new Set(), colorSplit = -1 }) {
  return (
    <div className="flex flex-wrap gap-1">
      {bits.map((bit, i) => {
        const isHighlighted = highlight.has(i)
        const isData = colorSplit > 0 && i < colorSplit
        const isParity = colorSplit > 0 && i >= colorSplit

        let colorClass = 'bg-white text-slate-400 border-slate-200'
        if (isHighlighted) colorClass = 'bg-red-200 border-red-300 text-red-900'
        else if (isData) colorClass = 'bg-indigo-100 text-indigo-800 border-indigo-200'
        else if (isParity) colorClass = 'bg-amber-100 text-amber-800 border-amber-200'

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
