import { useState, useMemo } from 'react'
import { Calculator } from 'lucide-react'
import SimulatorCard from '@/platform/components/SimulatorCard'
import TeX from '@/platform/components/TeX'

function mod(a, q) {
  return ((a % q) + q) % q
}

function inverse(a, q) {
  for (let i = 1; i < q; i++) {
    if (mod(a * i, q) === 1) return i
  }
  return null
}

export default function GaloisFieldCalc() {
  const [q, setQ] = useState(7)

  const addTable = useMemo(() => {
    const t = []
    for (let i = 0; i < q; i++) {
      const row = []
      for (let j = 0; j < q; j++) row.push(mod(i + j, q))
      t.push(row)
    }
    return t
  }, [q])

  const mulTable = useMemo(() => {
    const t = []
    for (let i = 0; i < q; i++) {
      const row = []
      for (let j = 0; j < q; j++) row.push(mod(i * j, q))
      t.push(row)
    }
    return t
  }, [q])

  const inverses = useMemo(() => {
    const inv = []
    for (let i = 0; i < q; i++) {
      inv.push({ el: i, addInv: mod(-i, q), mulInv: i === 0 ? '—' : inverse(i, q) })
    }
    return inv
  }, [q])

  const [showTable, setShowTable] = useState('mul')

  const table = showTable === 'add' ? addTable : mulTable

  return (
    <SimulatorCard title={<>Aritmética de <TeX>{`\\mathbb{F}_{${q}}`}</TeX></>} icon={Calculator} color="amber">
      <p className="text-sm text-slate-600 mb-3">
        Explora las tablas de operaciones del campo finito. Todo es módulo <TeX>{`${q}`}</TeX>.
        Verifica que cada elemento no nulo tiene inverso multiplicativo.
      </p>

      <div className="flex gap-3 items-center mb-4">
        <label className="text-sm font-bold text-slate-700">Campo:</label>
        {[2, 3, 5, 7, 11].map((p) => (
          <button key={p} onClick={() => setQ(p)}
            className={`px-3 py-1 rounded text-sm font-bold ${q === p ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
            <TeX>{`\\mathbb{F}_{${p}}`}</TeX>
          </button>
        ))}
      </div>

      <div className="flex gap-2 mb-3">
        <button onClick={() => setShowTable('add')}
          className={`px-3 py-1 rounded text-sm font-bold ${showTable === 'add' ? 'bg-indigo-600 text-white' : 'bg-slate-100'}`}>
          Suma (+)
        </button>
        <button onClick={() => setShowTable('mul')}
          className={`px-3 py-1 rounded text-sm font-bold ${showTable === 'mul' ? 'bg-indigo-600 text-white' : 'bg-slate-100'}`}>
          Producto (·)
        </button>
      </div>

      {/* Tabla de operación */}
      <div className="overflow-x-auto mb-4">
        <table className="text-xs text-center font-mono border-collapse">
          <thead>
            <tr>
              <th className="p-1.5 border bg-slate-200 font-bold">{showTable === 'add' ? '+' : '·'}</th>
              {Array.from({ length: q }, (_, j) => (
                <th key={j} className="p-1.5 border bg-slate-100 font-bold">{j}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.map((row, i) => (
              <tr key={i}>
                <td className="p-1.5 border bg-slate-100 font-bold">{i}</td>
                {row.map((val, j) => (
                  <td key={j} className={`p-1.5 border ${
                    showTable === 'mul' && val === 1 && i !== 0 && j !== 0
                      ? 'bg-emerald-100 text-emerald-800 font-bold'
                      : showTable === 'add' && val === 0 && (i !== 0 || j !== 0)
                        ? 'bg-amber-100 text-amber-800 font-bold'
                        : ''
                  }`}>
                    {val}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Tabla de inversos */}
      <div className="bg-slate-50 border rounded p-3">
        <h4 className="text-sm font-bold text-slate-700 mb-2">Inversos en <TeX>{`\\mathbb{F}_{${q}}`}</TeX>:</h4>
        <div className="overflow-x-auto">
          <table className="text-xs text-center font-mono border-collapse w-full">
            <thead>
              <tr className="bg-slate-100">
                <th className="p-1.5 border"><TeX>a</TeX></th>
                {inverses.map((inv) => <th key={inv.el} className="p-1.5 border">{inv.el}</th>)}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-1.5 border font-bold bg-slate-50"><TeX>{'-a'}</TeX></td>
                {inverses.map((inv) => <td key={inv.el} className="p-1.5 border">{inv.addInv}</td>)}
              </tr>
              <tr>
                <td className="p-1.5 border font-bold bg-slate-50"><TeX>{'a^{-1}'}</TeX></td>
                {inverses.map((inv) => (
                  <td key={inv.el} className={`p-1.5 border ${inv.mulInv !== '—' && inv.el !== 0 ? 'bg-emerald-50 font-bold' : ''}`}>
                    {inv.mulInv}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </SimulatorCard>
  )
}
