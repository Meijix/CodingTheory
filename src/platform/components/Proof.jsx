import TeX from './TeX'

const VARIANTS = {
  lemma: {
    bg: 'bg-slate-50 dark:bg-slate-800/50',
    border: 'border-slate-200 dark:border-slate-700',
    accent: 'bg-slate-800 dark:bg-slate-400',
    titleColor: 'text-slate-800 dark:text-slate-200',
  },
  theorem: {
    bg: 'bg-emerald-50 dark:bg-emerald-900/20',
    border: 'border-emerald-200 dark:border-emerald-800',
    accent: 'bg-emerald-500 dark:bg-emerald-400',
    titleColor: 'text-emerald-900 dark:text-emerald-300',
  },
  proposition: {
    bg: 'bg-sky-50 dark:bg-sky-900/20',
    border: 'border-sky-200 dark:border-sky-800',
    accent: 'bg-sky-600 dark:bg-sky-400',
    titleColor: 'text-sky-900 dark:text-sky-300',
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
      <div className="text-sm text-slate-800 dark:text-slate-200 font-serif space-y-2">
        {children}
      </div>
      <div className="text-right text-lg mt-2"><TeX>{'\\blacksquare'}</TeX></div>
    </div>
  )
}
