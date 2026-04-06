import { useState } from 'react'
import { Triangle } from 'lucide-react'
import SimulatorCard from '@/platform/components/SimulatorCard'

function hammingDist(a, b) {
  let d = 0
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) d++
  return d
}

export default function TriangleInequalitySim() {
  const [x, setX] = useState('1010')
  const [y, setY] = useState('1100')
  const [z, setZ] = useState('0110')

  const n = Math.max(x.length, y.length, z.length)
  const pad = (s) => s.padEnd(n, '0').slice(0, n)
  const px = pad(x), py = pad(y), pz = pad(z)

  const dxy = hammingDist(px, py)
  const dxz = hammingDist(px, pz)
  const dzy = hammingDist(pz, py)
  const holds = dxy <= dxz + dzy

  return (
    <SimulatorCard title="Desigualdad Triangular de Hamming" icon={Triangle} color="indigo">
      <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
        Ingresa tres vectores binarios y verifica que <strong>Δ(x, y) ≤ Δ(x, z) + Δ(z, y)</strong>.
      </p>

      <div className="grid grid-cols-3 gap-3 mb-4">
        {[['x', x, setX], ['y', y, setY], ['z', z, setZ]].map(([label, val, set]) => (
          <div key={label}>
            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1">{label}</label>
            <input
              type="text"
              value={val}
              onChange={(e) => set(e.target.value.replace(/[^01]/g, ''))}
              className="w-full px-3 py-2 border rounded-lg font-mono text-center bg-white dark:bg-slate-700 dark:border-slate-600 dark:text-white"
              placeholder="1010"
            />
          </div>
        ))}
      </div>

      <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4 space-y-2">
        <div className="grid grid-cols-3 gap-2 text-center text-sm">
          <div className="p-2 rounded bg-indigo-100 dark:bg-indigo-900/30">
            <span className="block text-xs text-slate-500 dark:text-slate-400">Δ(x, y)</span>
            <span className="text-xl font-bold text-indigo-700 dark:text-indigo-300">{dxy}</span>
          </div>
          <div className="p-2 rounded bg-amber-100 dark:bg-amber-900/30">
            <span className="block text-xs text-slate-500 dark:text-slate-400">Δ(x, z)</span>
            <span className="text-xl font-bold text-amber-700 dark:text-amber-300">{dxz}</span>
          </div>
          <div className="p-2 rounded bg-emerald-100 dark:bg-emerald-900/30">
            <span className="block text-xs text-slate-500 dark:text-slate-400">Δ(z, y)</span>
            <span className="text-xl font-bold text-emerald-700 dark:text-emerald-300">{dzy}</span>
          </div>
        </div>

        <div className={`text-center p-3 rounded-lg font-bold ${holds ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300' : 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300'}`}>
          {dxy} ≤ {dxz} + {dzy} = {dxz + dzy} → {holds ? 'Se cumple ✓' : 'No se cumple ✗'}
        </div>

        {/* Per-coordinate breakdown */}
        <div className="mt-3">
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400 mb-2">Desglose por coordenada: δ(xᵢ, yᵢ) ≤ δ(xᵢ, zᵢ) + δ(zᵢ, yᵢ)</p>
          <div className="flex flex-wrap gap-1">
            {Array.from({ length: n }, (_, i) => {
              const dxy_i = px[i] !== py[i] ? 1 : 0
              const dxz_i = px[i] !== pz[i] ? 1 : 0
              const dzy_i = pz[i] !== py[i] ? 1 : 0
              return (
                <div key={i} className="text-[10px] font-mono p-1.5 rounded border bg-white dark:bg-slate-700 dark:border-slate-600 text-center leading-tight">
                  <div className="text-slate-400">i={i + 1}</div>
                  <div>{px[i]} {py[i]} {pz[i]}</div>
                  <div className="text-indigo-600 dark:text-indigo-400">{dxy_i}≤{dxz_i}+{dzy_i}</div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </SimulatorCard>
  )
}
