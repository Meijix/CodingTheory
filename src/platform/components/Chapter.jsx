export default function Chapter({ title, children }) {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-extrabold text-slate-800 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2">{title}</h2>
      {children}
    </div>
  )
}
