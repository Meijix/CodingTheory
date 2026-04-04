const VARIANTS = {
  default: 'bg-indigo-50 dark:bg-indigo-900/20 border-l-4 border-indigo-500',
  emerald: 'bg-emerald-50 dark:bg-emerald-900/20 border-l-4 border-emerald-500',
  rose: 'bg-rose-50 dark:bg-rose-900/20 border-l-4 border-rose-500',
  amber: 'bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500',
}

export default function Definition({ title, variant = 'default', children }) {
  return (
    <div className={`${VARIANTS[variant] || VARIANTS.default} p-4 shadow-sm rounded`}>
      {title && <h3 className="font-bold text-slate-900 dark:text-slate-100 mb-1">{title}</h3>}
      <div className="text-slate-800 dark:text-slate-200">{children}</div>
    </div>
  )
}
