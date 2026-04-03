const VARIANTS = {
  default: 'bg-indigo-50 border-l-4 border-indigo-500',
  emerald: 'bg-emerald-50 border-l-4 border-emerald-500',
  rose: 'bg-rose-50 border-l-4 border-rose-500',
  amber: 'bg-amber-50 border-l-4 border-amber-500',
}

export default function Definition({ title, variant = 'default', children }) {
  return (
    <div className={`${VARIANTS[variant] || VARIANTS.default} p-4 shadow-sm rounded`}>
      {title && <h3 className="font-bold text-slate-900 mb-1">{title}</h3>}
      {children}
    </div>
  )
}
