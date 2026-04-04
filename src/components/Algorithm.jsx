export default function Algorithm({ id, title, children }) {
  return (
    <div className="bg-slate-900 rounded-lg shadow-md overflow-hidden">
      <div className="bg-slate-800 px-4 py-2 flex items-center gap-2">
        <div className="flex gap-1.5">
          <span className="w-3 h-3 rounded-full bg-red-500" />
          <span className="w-3 h-3 rounded-full bg-yellow-500" />
          <span className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <span className="text-slate-300 text-sm font-bold ml-2">
          Algoritmo{id ? ` ${id}` : ''}{title ? `: ${title}` : ''}
        </span>
      </div>
      <div className="p-4 text-sm text-slate-200 font-mono leading-relaxed">
        {children}
      </div>
    </div>
  )
}
