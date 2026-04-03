export default function FormulaBox({ children, className = '' }) {
  return (
    <div className={`bg-slate-50 border py-3 rounded text-center ${className}`}>
      {children}
    </div>
  )
}
