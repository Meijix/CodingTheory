export default function ParamSlider({ label, value, min, max, onChange }) {
  return (
    <div>
      <label className="flex justify-between text-sm font-bold text-slate-700 dark:text-slate-300">
        <span>{label}</span>
        <span>{value}</span>
      </label>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full mt-2"
      />
    </div>
  )
}
