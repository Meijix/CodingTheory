export default function ProgressBar({ value, label, className = '', color = 'indigo', size = 'sm' }) {
  const heights = { xs: 'h-1', sm: 'h-1.5', md: 'h-2.5', lg: 'h-3.5' }
  const barColors = {
    indigo: 'bg-indigo-500 dark:bg-indigo-400',
    emerald: 'bg-emerald-500 dark:bg-emerald-400',
    amber: 'bg-amber-500 dark:bg-amber-400',
    red: 'bg-red-500 dark:bg-red-400',
  }

  return (
    <div className={className}>
      {label && (
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">{label}</span>
          <span className="text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400">{value}%</span>
        </div>
      )}
      <div className={`${heights[size]} bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden`}>
        <div
          className={`h-full ${barColors[color] || barColors.indigo} rounded-full transition-all duration-500`}
          style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        />
      </div>
    </div>
  )
}
