const COLOR_MAP = {
  indigo: { border: 'border-indigo-100 border-t-indigo-500', icon: 'text-indigo-600' },
  emerald: { border: 'border-emerald-100 border-t-emerald-500', icon: 'text-emerald-600' },
  amber: { border: 'border-amber-100 border-t-amber-500', icon: 'text-amber-600' },
  slate: { border: 'border-slate-100 border-t-slate-500', icon: 'text-slate-600' },
}

export default function SimulatorCard({ title, icon: Icon, color = 'indigo', children }) {
  const c = COLOR_MAP[color] || COLOR_MAP.indigo

  return (
    <div className={`bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md border border-t-4 ${c.border}`}>
      <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4 flex items-center">
        {Icon && <Icon className={`mr-2 ${c.icon}`} size={20} />}
        {title}
      </h3>
      {children}
    </div>
  )
}
