import { useState, useMemo } from 'react'
import { Stethoscope } from 'lucide-react'
import { encodeHamming74, syndromeDecode, getHamming74ParityCheck } from '@/courses/coding-theory/lib/gf2'
import SimulatorCard from '@/platform/components/SimulatorCard'
import TeX from '@/platform/components/TeX'

export default function SyndromeDecoder() {
  const [msg, setMsg] = useState('1011')
  const [errorPos, setErrorPos] = useState(2)
  const H = getHamming74ParityCheck()

  const { original, received, result } = useMemo(() => {
    const cw = encodeHamming74(msg)
    const rx = [...cw]
    if (errorPos >= 0 && errorPos < 7) {
      rx[errorPos] = 1 - rx[errorPos]
    }
    return {
      original: cw,
      received: rx,
      result: syndromeDecode(rx),
    }
  }, [msg, errorPos])

  const syndromeColor = result.syndrome.join('') === '000'
    ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
    : 'bg-red-100 text-red-800 border-red-300'

  return (
    <SimulatorCard title="Decodificación por Síndrome (Hamming [7,4])" icon={Stethoscope} color="emerald">
      <p className="text-sm text-slate-600 mb-4">
        El síndrome <TeX>{'s = H \\cdot r^T'}</TeX> solo depende del <strong>error</strong>, no de la
        palabra original. Como un médico diagnosticando: los síntomas revelan la enfermedad.
      </p>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="text-xs font-bold text-slate-600 uppercase">Mensaje (4 bits)</label>
          <input
            type="text" value={msg} maxLength={4}
            onChange={(e) => setMsg(e.target.value.replace(/[^01]/g, '').slice(0, 4).padEnd(4, '0'))}
            className="w-full border p-2 rounded font-mono mt-1"
          />
        </div>
        <div>
          <label className="text-xs font-bold text-slate-600 uppercase">Posición del error</label>
          <select
            value={errorPos}
            onChange={(e) => setErrorPos(Number(e.target.value))}
            className="w-full border p-2 rounded mt-1"
          >
            <option value={-1}>Sin error</option>
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <option key={i} value={i}>Bit {i}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Paso 1: Transmisión */}
      <div className="space-y-3 mb-4">
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-indigo-700 w-20">Codificado:</span>
          <div className="flex gap-1">
            {original.map((b, i) => (
              <span key={i} className="w-8 h-8 flex items-center justify-center font-mono font-bold rounded border bg-indigo-100 text-indigo-800 border-indigo-200 text-sm">
                {b}
              </span>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-slate-600 w-20">Recibido:</span>
          <div className="flex gap-1">
            {received.map((b, i) => (
              <span key={i} className={`w-8 h-8 flex items-center justify-center font-mono font-bold rounded border text-sm ${
                errorPos === i
                  ? 'bg-red-500 text-white border-red-600 ring-2 ring-red-300'
                  : 'bg-slate-100 text-slate-700 border-slate-200'
              }`}>
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Paso 2: Cálculo del síndrome */}
      <div className="bg-slate-50 p-4 rounded-lg border mb-4">
        <h4 className="text-sm font-bold text-slate-700 mb-2">
          Matriz <TeX>H</TeX> y cálculo del síndrome:
        </h4>
        <div className="flex gap-4 items-center overflow-x-auto text-xs">
          <div className="font-mono bg-white p-2 rounded border text-center leading-relaxed">
            {H.map((row, i) => (
              <div key={i}>
                {row.map((v, j) => (
                  <span key={j} className={errorPos === j ? 'text-red-600 font-bold' : 'text-slate-600'}>
                    {v}{j < 6 ? ' ' : ''}
                  </span>
                ))}
              </div>
            ))}
          </div>
          <span className="text-lg text-slate-400 font-bold">·</span>
          <div className="font-mono bg-white p-2 rounded border text-center">
            {received.map((b, i) => (
              <div key={i} className={errorPos === i ? 'text-red-600 font-bold' : ''}>
                {b}
              </div>
            ))}
          </div>
          <span className="text-lg text-slate-400 font-bold">=</span>
          <div className={`font-mono p-3 rounded border text-center font-bold text-lg ${syndromeColor}`}>
            {result.syndrome.map((s, i) => <div key={i}>{s}</div>)}
          </div>
        </div>
      </div>

      {/* Paso 3: Diagnóstico */}
      <div className="space-y-2">
        {result.steps.slice(1).map((step, i) => (
          <div key={i} className={`flex items-center gap-3 p-2 rounded border text-sm ${
            step.label === 'Diagnóstico'
              ? result.errorPos >= 0
                ? 'bg-amber-50 border-amber-200'
                : 'bg-emerald-50 border-emerald-200'
              : step.label === 'Mensaje decodificado'
                ? 'bg-indigo-50 border-indigo-200'
                : 'bg-slate-50 border-slate-200'
          }`}>
            <span className="font-bold text-slate-600 w-40 shrink-0">{step.label}:</span>
            <span className="font-mono font-bold">{step.value}</span>
          </div>
        ))}
      </div>

      {result.errorPos >= 0 && result.decoded.join('') === msg.padEnd(4, '0').slice(0, 4) && (
        <div className="mt-3 p-3 bg-emerald-100 border border-emerald-300 rounded text-center font-bold text-emerald-800">
          Corrección exitosa: mensaje recuperado intacto
        </div>
      )}
    </SimulatorCard>
  )
}
