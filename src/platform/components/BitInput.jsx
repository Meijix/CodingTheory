export default function BitInput({ value, length, onChange, label }) {
  return (
    <div className="flex flex-col items-center">
      {label && <span className="text-sm font-bold text-slate-500 dark:text-slate-400 mb-2">{label}</span>}
      <div className="border-l-2 border-r-2 border-slate-800 dark:border-slate-400 px-2 flex gap-1 bg-slate-50 dark:bg-slate-700">
        {Array.from({ length }, (_, i) => (
          <input
            key={i}
            type="text"
            value={value[i] || '0'}
            onChange={(e) => {
              const chars = value.split('')
              chars[i] = e.target.value.replace(/[^01]/g, '') || '0'
              onChange(chars.join('').substring(0, length))
            }}
            className="w-8 h-8 text-center border rounded font-mono font-bold text-indigo-700 dark:text-indigo-300 bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-600 focus:ring-2 outline-none"
            maxLength="1"
          />
        ))}
      </div>
    </div>
  )
}
