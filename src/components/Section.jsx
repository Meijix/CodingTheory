export default function Section({ children, className = '' }) {
  return (
    <div className={`bg-white p-6 rounded-xl shadow-sm border border-slate-200 ${className}`}>
      {children}
    </div>
  )
}
