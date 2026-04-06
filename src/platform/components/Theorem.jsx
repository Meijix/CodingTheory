import TeX from './TeX'

const VARIANTS = {
  theorem: {
    bg: 'bg-indigo-50',
    border: 'border-indigo-300',
    accent: 'bg-indigo-600',
    titleColor: 'text-indigo-900',
    label: 'Teorema',
  },
  proposition: {
    bg: 'bg-sky-50',
    border: 'border-sky-300',
    accent: 'bg-sky-600',
    titleColor: 'text-sky-900',
    label: 'Proposición',
  },
  lemma: {
    bg: 'bg-slate-50',
    border: 'border-slate-300',
    accent: 'bg-slate-600',
    titleColor: 'text-slate-900',
    label: 'Lema',
  },
  corollary: {
    bg: 'bg-violet-50',
    border: 'border-violet-300',
    accent: 'bg-violet-600',
    titleColor: 'text-violet-900',
    label: 'Corolario',
  },
}

export default function Theorem({ id, title, variant = 'theorem', children }) {
  const v = VARIANTS[variant] || VARIANTS.theorem
  const displayTitle = title
    ? `${v.label} ${id ? id + ' ' : ''}(${title})`
    : `${v.label}${id ? ' ' + id : ''}`

  return (
    <div className={`${v.bg} border ${v.border} rounded-lg shadow-sm relative overflow-hidden`}>
      <div className={`absolute top-0 left-0 w-1.5 h-full ${v.accent}`} />
      <div className="p-5 pl-6">
        <h4 className={`font-bold ${v.titleColor} mb-2 text-base`}>{displayTitle}</h4>
        <div className="text-sm text-slate-800">{children}</div>
      </div>
    </div>
  )
}
