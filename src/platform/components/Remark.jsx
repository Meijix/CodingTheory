export default function Remark({ title, children }) {
  return (
    <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-full bg-amber-400" />
      <div className="pl-2">
        {title && <h4 className="font-bold text-amber-900 mb-1 text-sm">{title}</h4>}
        <div className="text-sm text-amber-900">{children}</div>
      </div>
    </div>
  )
}
