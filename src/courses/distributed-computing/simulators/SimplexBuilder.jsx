import { useState } from 'react'
import { Hexagon } from 'lucide-react'
import SimulatorCard from '@/platform/components/SimulatorCard'
import TeX from '@/platform/components/TeX'

export default function SimplexBuilder() {
  const [vertices, setVertices] = useState(['a', 'b', 'c'])
  const [edges, setEdges] = useState([['a', 'b'], ['b', 'c'], ['a', 'c']])
  const [triangles, setTriangles] = useState([['a', 'b', 'c']])
  const [newVertex, setNewVertex] = useState('')

  const addVertex = () => {
    if (newVertex && !vertices.includes(newVertex)) {
      setVertices([...vertices, newVertex])
      setNewVertex('')
    }
  }

  const toggleEdge = (v1, v2) => {
    const exists = edges.some((e) => (e[0] === v1 && e[1] === v2) || (e[0] === v2 && e[1] === v1))
    if (exists) {
      setEdges(edges.filter((e) => !((e[0] === v1 && e[1] === v2) || (e[0] === v2 && e[1] === v1))))
      // Remove triangles that used this edge
      setTriangles(triangles.filter((t) => !(t.includes(v1) && t.includes(v2))))
    } else {
      setEdges([...edges, [v1, v2]])
    }
  }

  const toggleTriangle = (v1, v2, v3) => {
    const exists = triangles.some((t) => t.includes(v1) && t.includes(v2) && t.includes(v3))
    if (exists) {
      setTriangles(triangles.filter((t) => !(t.includes(v1) && t.includes(v2) && t.includes(v3))))
    } else {
      // Must have all 3 edges
      const has12 = edges.some((e) => (e.includes(v1) && e.includes(v2)))
      const has23 = edges.some((e) => (e.includes(v2) && e.includes(v3)))
      const has13 = edges.some((e) => (e.includes(v1) && e.includes(v3)))
      if (has12 && has23 && has13) {
        setTriangles([...triangles, [v1, v2, v3]])
      }
    }
  }

  const dimension = triangles.length > 0 ? 2 : edges.length > 0 ? 1 : vertices.length > 0 ? 0 : -1

  // Compute star and link for first vertex
  const v0 = vertices[0]
  const star = v0 ? edges.filter((e) => e.includes(v0)).concat(triangles.filter((t) => t.includes(v0))) : []
  const link = v0 ? edges.filter((e) => e.includes(v0)).map((e) => e.filter((v) => v !== v0)[0]) : []

  return (
    <SimulatorCard title="Constructor de Complejos Simpliciales" icon={Hexagon} color="emerald">
      <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
        Construye un complejo simplicial agregando vértices, aristas y triángulos.
        Observa cómo cambian las propiedades topológicas.
      </p>

      {/* Add vertex */}
      <div className="flex gap-2 items-center mb-4">
        <input type="text" value={newVertex} onChange={(e) => setNewVertex(e.target.value.slice(0, 3))}
          placeholder="Vértice" maxLength={3}
          className="border dark:border-slate-600 rounded p-1.5 text-sm w-20 dark:bg-slate-700 dark:text-white"
          onKeyDown={(e) => e.key === 'Enter' && addVertex()} />
        <button type="button" onClick={addVertex}
          className="bg-emerald-600 text-white px-3 py-1.5 rounded text-sm font-bold hover:bg-emerald-700">
          + Vértice
        </button>
        <button type="button" onClick={() => { setVertices(['a', 'b', 'c']); setEdges([['a', 'b'], ['b', 'c'], ['a', 'c']]); setTriangles([['a', 'b', 'c']]) }}
          className="bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 px-3 py-1.5 rounded text-sm font-bold">
          Reset
        </button>
      </div>

      {/* Vertices */}
      <div className="mb-3">
        <span className="text-xs font-bold text-slate-600 dark:text-slate-400">Vértices ({vertices.length}):</span>
        <div className="flex gap-1.5 mt-1 flex-wrap">
          {vertices.map((v) => (
            <span key={v} className="px-2 py-1 bg-emerald-100 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-700 rounded font-mono text-xs font-bold text-emerald-800 dark:text-emerald-300">
              {v}
            </span>
          ))}
        </div>
      </div>

      {/* Edge toggles */}
      <div className="mb-3">
        <span className="text-xs font-bold text-slate-600 dark:text-slate-400">Aristas (clic para toggle):</span>
        <div className="flex gap-1 mt-1 flex-wrap">
          {vertices.map((v1, i) =>
            vertices.slice(i + 1).map((v2) => {
              const active = edges.some((e) => (e[0] === v1 && e[1] === v2) || (e[0] === v2 && e[1] === v1))
              return (
                <button key={`${v1}-${v2}`} type="button" onClick={() => toggleEdge(v1, v2)}
                  className={`px-2 py-1 rounded text-xs font-mono font-bold border ${
                    active
                      ? 'bg-indigo-100 dark:bg-indigo-900/30 border-indigo-300 dark:border-indigo-700 text-indigo-800 dark:text-indigo-300'
                      : 'bg-slate-100 dark:bg-slate-700 border-slate-200 dark:border-slate-600 text-slate-400'
                  }`}>
                  {'{' + v1 + ',' + v2 + '}'}
                </button>
              )
            })
          )}
        </div>
      </div>

      {/* Triangle toggles */}
      {vertices.length >= 3 && (
        <div className="mb-4">
          <span className="text-xs font-bold text-slate-600 dark:text-slate-400">Triángulos (clic para toggle):</span>
          <div className="flex gap-1 mt-1 flex-wrap">
            {vertices.map((v1, i) =>
              vertices.slice(i + 1).map((v2, j) =>
                vertices.slice(i + j + 2).map((v3) => {
                  const active = triangles.some((t) => t.includes(v1) && t.includes(v2) && t.includes(v3))
                  return (
                    <button key={`${v1}-${v2}-${v3}`} type="button" onClick={() => toggleTriangle(v1, v2, v3)}
                      className={`px-2 py-1 rounded text-xs font-mono font-bold border ${
                        active
                          ? 'bg-amber-100 dark:bg-amber-900/30 border-amber-300 dark:border-amber-700 text-amber-800 dark:text-amber-300'
                          : 'bg-slate-100 dark:bg-slate-700 border-slate-200 dark:border-slate-600 text-slate-400'
                      }`}>
                      {'{' + v1 + ',' + v2 + ',' + v3 + '}'}
                    </button>
                  )
                })
              )
            )}
          </div>
        </div>
      )}

      {/* Properties */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
        <div className="bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded p-2">
          <div className="text-[10px] text-slate-500 dark:text-slate-400">Dimensión</div>
          <div className="font-bold text-slate-800 dark:text-white">{dimension}</div>
        </div>
        <div className="bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded p-2">
          <div className="text-[10px] text-slate-500 dark:text-slate-400">Vértices</div>
          <div className="font-bold text-slate-800 dark:text-white">{vertices.length}</div>
        </div>
        <div className="bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded p-2">
          <div className="text-[10px] text-slate-500 dark:text-slate-400">Aristas</div>
          <div className="font-bold text-slate-800 dark:text-white">{edges.length}</div>
        </div>
        <div className="bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 rounded p-2">
          <div className="text-[10px] text-slate-500 dark:text-slate-400">Triángulos</div>
          <div className="font-bold text-slate-800 dark:text-white">{triangles.length}</div>
        </div>
      </div>

      {v0 && (
        <div className="mt-3 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-700 rounded p-3 text-xs">
          <strong>Star({v0}):</strong> {star.length} simplices que contienen a {v0}.{' '}
          <strong>Link({v0}):</strong> [{link.join(', ')}] — simplices opuestos a {v0}.
        </div>
      )}
    </SimulatorCard>
  )
}
