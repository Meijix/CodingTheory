const COLOR_MAP = {
  indigo: 'border-indigo-100 border-t-indigo-500',
  emerald: 'border-emerald-100 border-t-emerald-500',
  amber: 'border-amber-100 border-t-amber-500',
  slate: 'border-slate-100 border-t-slate-500',
}

export default function SimulatorCard({ title, icon: Icon, color = 'indigo', children }) {
  const colors = COLOR_MAP[color] || COLOR_MAP.indigo
  const iconColor = `text-${color}-600`

  return (
    <div className={`bg-white p-6 rounded-xl shadow-md border border-t-4 ${colors}`}>
      <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
        {Icon && <Icon className={`mr-2 ${iconColor}`} size={20} />}
        {title}
      </h3>
      {children}
    </div>
  )
}
