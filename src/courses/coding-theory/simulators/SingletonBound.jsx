import { useState } from 'react'
import { singletonBoundK } from '@/courses/coding-theory/lib/combinatorics'
import ParamSlider from '@/platform/components/ParamSlider'

export default function SingletonBound() {
  const [n, setN] = useState(15)
  const [d, setD] = useState(5)
  const k = singletonBoundK(n, d)

  return (
    <div className="border-t border-slate-200 pt-6">
      <h3 className="text-lg font-bold text-slate-800 mb-4">Simulador Límite (Singleton)</h3>
      <div className="flex flex-col md:flex-row gap-8 items-center bg-slate-50 p-6 rounded-xl border border-slate-200">
        <div className="flex-1 w-full space-y-6">
          <ParamSlider label="Longitud (n)" value={n} min={5} max={40} onChange={setN} />
          <ParamSlider label="Distancia (d)" value={d} min={3} max={n} onChange={setD} />
        </div>
        <div className="flex-1 flex justify-center w-full">
          <div className="relative p-6 bg-white border border-slate-200 rounded-2xl shadow-md w-full max-w-xs text-center flex flex-col justify-center items-center">
            <div className="absolute -top-3 bg-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
              Máxima Capacidad (k)
            </div>
            <span className="text-6xl font-black text-slate-800 my-4">{k}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
