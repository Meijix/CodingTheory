import { useState, useMemo } from 'react'

export default function RepeatAccumulate() {
  const [msg, setMsg] = useState('101')
  const repeats = 3

  const processRA = useMemo(() => {
    const s1 = []
    msg.split('').forEach((b) => {
      for (let i = 0; i < repeats; i++) s1.push(parseInt(b))
    })

    const s2 = [...s1]
    let seed = 42
    const r = () => {
      const x = Math.sin(seed++) * 10000
      return x - Math.floor(x)
    }
    s2.sort(() => r() - 0.5)

    const s3 = []
    let acc = 0
    s2.forEach((b) => {
      acc = (acc + b) % 2
      s3.push(acc)
    })

    return { s1, s2, s3 }
  }, [msg])

  const stages = [
    { label: '1. Repeat:', color: 'indigo', data: processRA.s1 },
    { label: '2. Shuffle:', color: 'emerald', data: processRA.s2 },
    { label: '3. Accum:', color: 'amber', data: processRA.s3 },
  ]

  return (
    <div className="bg-slate-50 p-6 rounded-xl shadow-inner border border-slate-200 mt-4">
      <h3 className="font-bold text-slate-800 mb-4">Pipeline Visual RA</h3>
      <input
        type="text"
        value={msg}
        onChange={(e) => setMsg(e.target.value.replace(/[^01]/g, '').slice(0, 5))}
        className="border p-2 font-mono rounded w-32 mb-4"
        placeholder="Mensaje"
      />

      <div className="space-y-4">
        {stages.map((stage) => (
          <div key={stage.label} className="flex gap-4 items-center">
            <div className={`w-24 text-sm font-bold text-${stage.color}-700`}>{stage.label}</div>
            <div className="flex gap-1 flex-wrap">
              {stage.data.map((b, i) => (
                <span
                  key={i}
                  className={`flex items-center justify-center border rounded text-xs ${
                    stage.label.includes('Accum')
                      ? `w-8 h-8 font-bold shadow-sm ${
                          b === 1
                            ? 'bg-amber-400 border-amber-500 text-amber-900'
                            : 'bg-white text-slate-300'
                        }`
                      : `w-6 h-6 bg-${stage.color}-100 text-${stage.color}-800 border-${stage.color}-200`
                  }`}
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
