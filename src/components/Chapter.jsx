export default function Chapter({ title, children }) {
  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-3xl font-extrabold text-slate-800 border-b pb-2">{title}</h2>
      {children}
    </div>
  )
}
