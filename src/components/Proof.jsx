import TeX from './TeX'

const VARIANTS = {
  lemma: {
    bg: 'bg-slate-50',
    border: 'border-slate-200',
    accent: 'bg-slate-800',
    titleColor: 'text-slate-800',
    iconColor: 'text-slate-600',
  },
  theorem: {
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    accent: 'bg-emerald-500',
    titleColor: 'text-emerald-900',
    iconColor: 'text-emerald-600',
  },
}

export default function Proof({ title, variant = 'lemma', children }) {
  const v = VARIANTS[variant] || VARIANTS.lemma

  return (
    <div className={`${v.bg} border ${v.border} p-6 rounded-lg shadow-sm relative overflow-hidden`}>
      <div className={`absolute top-0 left-0 w-1 h-full ${v.accent}`} />
      <h4 className={`font-bold ${v.titleColor} mb-3 text-lg`}>{title}</h4>
      <ol className="list-decimal pl-5 space-y-3 text-sm text-slate-800 font-serif">
        {children}
      </ol>
      <div className="text-right text-lg mt-2"><TeX>{'\\blacksquare'}</TeX></div>
    </div>
  )
}
