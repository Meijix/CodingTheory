import { useState, useMemo, useCallback } from 'react'
import { ShieldCheck } from 'lucide-react'
import { reedSolomonEncode, reedSolomonDecodeBruteForce } from '@/courses/coding-theory/lib/galoisField'
import SimulatorCard from '@/platform/components/SimulatorCard'
import TeX from '@/platform/components/TeX'

export default function RSDecoder() {
  const [m0, setM0] = useState(2)
  const [m1, setM1] = useState(4)
  const q = 7
  const k = 2
  const n = q - 1 // 6
  const t = Math.floor((n - k) / 2) // 2

  const original = useMemo(() => reedSolomonEncode([m0, m1], q), [m0, m1])
  const [received, setReceived] = useState(null)
  const [decodingResult, setDecodingResult] = useState(null)

  const injectErrors = useCallback((numErrors) => {
    const rx = [...original]
    const positions = []
    const available = Array.from({ length: n }, (_, i) => i)

    for (let e = 0; e < numErrors && available.length > 0; e++) {
      const idx = Math.floor(Math.random() * available.length)
      const pos = available.splice(idx, 1)[0]
      positions.push(pos)
      // Cambiar a un valor diferente en F_7
      let newVal
      do { newVal = Math.floor(Math.random() * q) } while (newVal === rx[pos])
      rx[pos] = newVal
    }

    setReceived({ word: rx, errorPositions: new Set(positions), numErrors })
    setDecodingResult(null)
  }, [original, n, q])

  const decode = useCallback(() => {
    if (!received) return
    const result = reedSolomonDecodeBruteForce(received.word, k, q)
    setDecodingResult(result)
  }, [received, k, q])

  return (
    <SimulatorCard title={<>Decodificador Reed-Solomon sobre <TeX>{'\\mathbb{F}_7'}</TeX></>} icon={ShieldCheck} color="emerald">
      <p className="text-sm text-slate-600 mb-4">
        RS[6, 2] tiene distancia <TeX>{'d = n - k + 1 = 5'}</TeX> y corrige hasta{' '}
        <TeX>{'t = \\lfloor (d-1)/2 \\rfloor = 2'}</TeX> errores.
        Inyecta errores y observa la decodificación ML (fuerza bruta sobre 49 candidatos).
      </p>

      {/* Mensaje original */}
      <div className="flex gap-4 items-center mb-4 bg-slate-50 p-3 rounded-lg border">
        <div className="flex flex-col items-center">
          <label className="text-xs font-bold text-slate-500"><TeX>m_0</TeX></label>
          <input type="number" min="0" max="6" value={m0}
            onChange={(e) => { setM0(((Number(e.target.value) % q) + q) % q); setReceived(null); setDecodingResult(null) }}
            className="w-14 h-9 text-center border rounded font-bold" />
        </div>
        <span className="font-bold">+</span>
        <div className="flex flex-col items-center">
          <label className="text-xs font-bold text-slate-500"><TeX>m_1</TeX></label>
          <input type="number" min="0" max="6" value={m1}
            onChange={(e) => { setM1(((Number(e.target.value) % q) + q) % q); setReceived(null); setDecodingResult(null) }}
            className="w-14 h-9 text-center border rounded font-bold" />
        </div>
        <span className="font-bold"><TeX>x</TeX></span>
        <div className="ml-2 text-sm text-emerald-800 bg-emerald-100 px-3 py-1 rounded font-bold">
          <TeX>{`P(x) = ${m0} + ${m1}x`}</TeX>
        </div>
      </div>

      {/* Codeword original */}
      <div className="mb-3">
        <span className="text-xs font-bold text-slate-500 uppercase">Palabra código original:</span>
        <div className="flex gap-2 mt-1">
          {original.map((v, i) => (
            <div key={i} className="flex flex-col items-center">
              <span className="text-[10px] text-slate-400">x={i + 1}</span>
              <span className="w-9 h-9 flex items-center justify-center font-mono font-bold rounded border bg-emerald-100 text-emerald-800 border-emerald-200">
                {v}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Botones de inyección */}
      <div className="flex gap-2 mb-4 flex-wrap">
        {[1, 2, 3, 4].map((ne) => (
          <button key={ne} onClick={() => injectErrors(ne)}
            className={`px-3 py-1.5 rounded text-sm font-bold shadow-sm ${
              ne <= t
                ? 'bg-amber-100 hover:bg-amber-200 text-amber-800'
                : 'bg-red-100 hover:bg-red-200 text-red-800'
            }`}>
            Inyectar {ne} error{ne > 1 ? 'es' : ''}
            {ne <= t ? '' : ' (> t)'}
          </button>
        ))}
      </div>

      {/* Palabra recibida */}
      {received && (
        <div className="mb-3">
          <span className="text-xs font-bold text-slate-500 uppercase">
            Recibido ({received.numErrors} error{received.numErrors > 1 ? 'es' : ''}):
          </span>
          <div className="flex gap-2 mt-1">
            {received.word.map((v, i) => (
              <div key={i} className="flex flex-col items-center">
                <span className="text-[10px] text-slate-400">x={i + 1}</span>
                <span className={`w-9 h-9 flex items-center justify-center font-mono font-bold rounded border ${
                  received.errorPositions.has(i)
                    ? 'bg-red-500 text-white border-red-600 ring-2 ring-red-300'
                    : 'bg-slate-100 text-slate-700 border-slate-200'
                }`}>
                  {v}
                </span>
              </div>
            ))}
          </div>

          <button onClick={decode}
            className="mt-3 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded text-sm font-bold shadow-sm">
            Decodificar (ML / Fuerza Bruta)
          </button>
        </div>
      )}

      {/* Resultado de decodificación */}
      {decodingResult && (
        <div className="mt-4 space-y-3">
          <div className="bg-slate-50 p-3 rounded border">
            <h4 className="text-sm font-bold text-slate-700 mb-2">Proceso de decodificación:</h4>
            {decodingResult.steps.map((step, i) => (
              <div key={i} className="flex gap-2 text-sm py-1 border-b border-slate-100 last:border-0">
                <span className="font-bold text-slate-500 w-40 shrink-0">{step.label}:</span>
                <span className="font-mono">{step.value}</span>
              </div>
            ))}
          </div>

          {/* Top candidatos */}
          <div className="bg-slate-50 p-3 rounded border">
            <h4 className="text-sm font-bold text-slate-700 mb-2">Candidatos más cercanos:</h4>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-center">
                <thead>
                  <tr className="border-b">
                    <th className="p-1">Polinomio</th>
                    <th className="p-1">Palabra código</th>
                    <th className="p-1">Distancia</th>
                  </tr>
                </thead>
                <tbody>
                  {decodingResult.allCandidates.slice(0, 5).map((c, i) => (
                    <tr key={i} className={i === 0 ? 'bg-emerald-50 font-bold' : ''}>
                      <td className="p-1 font-mono">
                        {c.coeffs[0]} + {c.coeffs[1]}x
                      </td>
                      <td className="p-1 font-mono">({c.codeword.join(', ')})</td>
                      <td className="p-1">
                        <span className={`px-2 py-0.5 rounded ${
                          c.distance <= decodingResult.radius
                            ? 'bg-emerald-200 text-emerald-800'
                            : 'bg-red-200 text-red-800'
                        }`}>
                          {c.distance}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className={`p-3 rounded border text-center font-bold ${
            decodingResult.correctable
              ? 'bg-emerald-100 border-emerald-300 text-emerald-800'
              : 'bg-red-100 border-red-300 text-red-800'
          }`}>
            {decodingResult.correctable
              ? `Corrección exitosa: P(x) = ${decodingResult.decoded[0]} + ${decodingResult.decoded[1]}x`
              : `Decodificación falló: ${decodingResult.distance} errores exceden el radio t = ${decodingResult.radius}`
            }
          </div>
        </div>
      )}
    </SimulatorCard>
  )
}
