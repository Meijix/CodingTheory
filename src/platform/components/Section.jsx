export default function Section({ children, className = '' }) {
  return (
    <div className={`bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 ${className}`}>
      {children}
    </div>
  )
}
