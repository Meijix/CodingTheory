import { Link } from 'react-router-dom'
import {
  BookOpen, GitBranch, Hexagon, Shuffle,
  Layers, Shield, RotateCcw, Workflow,
  Globe, Link2, Binary, Cpu,
  Grid3X3, CircleDot, Boxes, Camera,
  GraduationCap, Target, ClipboardCheck,
} from 'lucide-react'
import ProgressBar from '@/platform/components/ProgressBar'
import useProgress from '@/platform/hooks/useProgress'

const allChapters = [
  { path: 'introduccion', quiz: 'quiz-01' },
  { path: 'dos-procesos', quiz: 'quiz-02' },
  { path: 'topologia', quiz: 'quiz-03' },
  { path: 'wait-free', quiz: 'quiz-04' },
  { path: 'modelos', quiz: 'quiz-05' },
  { path: 'bizantino', quiz: 'quiz-06' },
  { path: 'simulaciones', quiz: 'quiz-07' },
  { path: 'read-write', quiz: 'quiz-08' },
  { path: 'manifold', quiz: 'quiz-09' },
  { path: 'conectividad', quiz: 'quiz-10' },
  { path: 'computabilidad', quiz: 'quiz-11' },
  { path: 'renaming', quiz: 'quiz-12' },
  { path: 'solubilidad-modelos', quiz: 'quiz-13' },
  { path: 'reducciones-color', quiz: 'quiz-14' },
  { path: 'loop-agreement', quiz: 'quiz-15' },
  { path: 'subdivisions', quiz: 'quiz-16' },
]

const modules = [
  {
    tag: 'Parte I — Fundamentos',
    color: 'indigo',
    items: [
      { path: 'introduccion', icon: BookOpen, num: '01', title: 'Introducción', desc: 'Concurrencia, procesos, comunicación, fallas, tareas. Muddy children y ataque coordinado.' },
      { path: 'dos-procesos', icon: GitBranch, num: '02', title: 'Sistemas de Dos Procesos', desc: 'Grafos cromáticos, consenso, approximate agreement, modelos de cómputo.' },
      { path: 'topologia', icon: Hexagon, num: '03', title: 'Topología Combinatoria', desc: 'Complejos simpliciales, mapeos, carrier maps, conectividad, subdivisiones.' },
    ],
  },
  {
    tag: 'Parte II — Tareas Sin Color',
    color: 'emerald',
    items: [
      { path: 'wait-free', icon: Shuffle, num: '04', title: 'Computación Wait-Free Sin Color', desc: 'Immediate snapshot, protocol complex, tareas colorless.' },
      { path: 'modelos', icon: Layers, num: '05', title: 'Solubilidad en Distintos Modelos', desc: 't-resiliente, síncrono, asíncrono, k-set agreement.' },
      { path: 'bizantino', icon: Shield, num: '06', title: 'Resiliencia Bizantina', desc: 'Fallas arbitrarias, generales bizantinos, acuerdo bizantino.' },
      { path: 'simulaciones', icon: RotateCcw, num: '07', title: 'Simulaciones y Reducciones', desc: 'BG simulation, equivalencias entre modelos.' },
    ],
  },
  {
    tag: 'Parte III — Tareas Generales',
    color: 'amber',
    items: [
      { path: 'read-write', icon: Workflow, num: '08', title: 'Protocolos Read-Write', desc: 'Tareas generales con colores, complejos cromáticos.' },
      { path: 'manifold', icon: Globe, num: '09', title: 'Protocolos sobre Variedades', desc: 'Lema de Sperner, subdivisiones, orientabilidad.' },
      { path: 'conectividad', icon: Link2, num: '10', title: 'Conectividad', desc: 'Hoyos en complejos, imposibilidad del consenso.' },
      { path: 'computabilidad', icon: Binary, num: '11', title: 'Computabilidad Wait-Free General', desc: 'Asynchronous Computability Theorem.' },
    ],
  },
  {
    tag: 'Parte IV — Temas Avanzados',
    color: 'rose',
    items: [
      { path: 'renaming', icon: Cpu, num: '12', title: 'Renaming', desc: 'Variedades orientadas, Index Lemma.' },
      { path: 'solubilidad-modelos', icon: Grid3X3, num: '13', title: 'Solubilidad en Modelos Generales', desc: 'Shellability, clasificación de tareas.' },
      { path: 'reducciones-color', icon: CircleDot, num: '14', title: 'Reducciones para Tareas con Color', desc: 'Simulaciones y equivalencias.' },
      { path: 'loop-agreement', icon: Boxes, num: '15', title: 'Loop Agreement', desc: 'Word problem, grupo fundamental.' },
      { path: 'subdivisions', icon: Camera, num: '16', title: 'Subdivisiones de Snapshot', desc: 'Diagramas de Schlegel, propiedades topológicas.' },
    ],
  },
]

const colorMap = {
  indigo: { border: 'border-indigo-200 dark:border-indigo-800', tag: 'text-indigo-700 dark:text-indigo-300 bg-indigo-100 dark:bg-indigo-900/40', icon: 'bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400', hover: 'hover:border-indigo-300 dark:hover:border-indigo-600' },
  emerald: { border: 'border-emerald-200 dark:border-emerald-800', tag: 'text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/40', icon: 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400', hover: 'hover:border-emerald-300 dark:hover:border-emerald-600' },
  amber: { border: 'border-amber-200 dark:border-amber-800', tag: 'text-amber-700 dark:text-amber-300 bg-amber-100 dark:bg-amber-900/40', icon: 'bg-amber-100 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400', hover: 'hover:border-amber-300 dark:hover:border-amber-600' },
  rose: { border: 'border-rose-200 dark:border-rose-800', tag: 'text-rose-700 dark:text-rose-300 bg-rose-100 dark:bg-rose-900/40', icon: 'bg-rose-100 dark:bg-rose-900/40 text-rose-600 dark:text-rose-400', hover: 'hover:border-rose-300 dark:hover:border-rose-600' },
}

export default function IndexPage() {
  const { totalProgress, visitedCount, quizCount } = useProgress(allChapters)

  return (
    <div className="space-y-10">
      <div className="text-center py-8">
        <h1 className="text-4xl font-extrabold text-slate-800 dark:text-white tracking-tight">
          Cómputo Distribuido
        </h1>
        <p className="text-lg text-slate-500 dark:text-slate-400 mt-3 max-w-2xl mx-auto">
          Topología combinatoria aplicada al cómputo distribuido. Basado en Herlihy, Kozlov y Rajsbaum.
        </p>
        <div className="flex items-center justify-center gap-6 mt-6 text-sm text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1.5"><BookOpen size={15} /> 16 capítulos</span>
          <span className="flex items-center gap-1.5"><ClipboardCheck size={15} /> 16 evaluaciones</span>
          <span className="flex items-center gap-1.5"><GraduationCap size={15} /> Nivel posgrado</span>
        </div>
      </div>

      {totalProgress > 0 && (
        <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm p-6">
          <h2 className="text-sm font-bold text-slate-800 dark:text-white mb-3">Tu progreso</h2>
          <ProgressBar value={totalProgress} className="mb-4" />
          <div className="flex gap-6 text-xs text-slate-500 dark:text-slate-400">
            <span>{visitedCount}/16 capítulos leídos</span>
            <span>{quizCount}/16 evaluaciones completadas</span>
          </div>
        </div>
      )}

      <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm p-6">
        <div className="flex items-center gap-2 mb-4">
          <Target size={20} className="text-emerald-600 dark:text-emerald-400" />
          <h2 className="text-xl font-bold text-slate-800 dark:text-white">Objetivos de aprendizaje</h2>
        </div>
        <ol className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
          {[
            'Modelar sistemas distribuidos como complejos simpliciales cromáticos.',
            'Demostrar imposibilidad del consenso usando argumentos topológicos.',
            'Distinguir entre modelos wait-free, t-resiliente, síncrono y bizantino.',
            'Aplicar el Asynchronous Computability Theorem para clasificar tareas.',
            'Entender simulaciones y reducciones entre modelos computacionales.',
            'Usar el Lema de Sperner y conectividad para cotas inferiores.',
          ].map((o, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="shrink-0 w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 flex items-center justify-center text-xs font-bold mt-0.5">
                {i + 1}
              </span>
              {o}
            </li>
          ))}
        </ol>
      </div>

      <div>
        <h2 className="text-2xl font-extrabold text-slate-800 dark:text-white mb-6">Estructura del curso</h2>
        <div className="space-y-8">
          {modules.map((mod) => {
            const c = colorMap[mod.color]
            return (
              <div key={mod.tag}>
                <span className={`inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4 ${c.tag}`}>
                  {mod.tag}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {mod.items.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      className={`group block p-5 rounded-xl border ${c.border} ${c.hover} bg-white dark:bg-slate-800 dark:border-slate-700 shadow-sm transition-all hover:shadow-md`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${c.icon}`}>
                          <item.icon size={18} />
                        </div>
                        <div className="min-w-0">
                          <span className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">
                            Capítulo {item.num}
                          </span>
                          <span className="block font-bold text-slate-800 dark:text-slate-100 group-hover:text-slate-900 dark:group-hover:text-white leading-snug">
                            {item.title}
                          </span>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
