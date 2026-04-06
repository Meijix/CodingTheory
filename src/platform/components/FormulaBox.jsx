export default function FormulaBox({ children, className = '' }) {
  return (
    <div className={`bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 py-3 rounded text-center ${className}`}>
      {children}
    </div>
  )
}
