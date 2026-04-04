import TeX from './TeX'

const VARIANTS = {
  lemma: {
    bg: 'bg-slate-50',
    border: 'border-slate-200',
    accent: 'bg-slate-800',
    titleColor: 'text-slate-800',
  },
  theorem: {
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    accent: 'bg-emerald-500',
    titleColor: 'text-emerald-900',
  },
  proposition: {
    bg: 'bg-sky-50',
    border: 'border-sky-200',
    accent: 'bg-sky-600',
    titleColor: 'text-sky-900',
  },
}

export default function Proof({ title, variant = 'lemma', children }) {
  const v = VARIANTS[variant] || VARIANTS.lemma

  return (
    <div className={`${v.bg} border ${v.border} p-5 rounded-lg shadow-sm relative overflow-hidden`}>
      <div className={`absolute top-0 left-0 w-1 h-full ${v.accent}`} />
      <h4 className={`font-bold ${v.titleColor} mb-3 text-sm italic`}>
        {title || 'Demostración.'}
      </h4>
      <div className="text-sm text-slate-800 font-serif space-y-2">
        {children}
      </div>
      <div className="text-right text-lg mt-2"><TeX>{'\\blacksquare'}</TeX></div>
    </div>
  )
}
