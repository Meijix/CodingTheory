import { useState, useCallback } from 'react'
import Chapter from '@/platform/components/Chapter'
import Section from '@/platform/components/Section'
import Definition from '@/platform/components/Definition'
import Theorem from '@/platform/components/Theorem'
import Proof from '@/platform/components/Proof'
import Remark from '@/platform/components/Remark'
import Example from '@/platform/components/Example'
import Algorithm from '@/platform/components/Algorithm'
import FormulaBox from '@/platform/components/FormulaBox'
import TeX from '@/platform/components/TeX'
import StudyQuestions from '@/platform/components/StudyQuestions'

/*
 * RenamingSimSim
 * n processes (slider 2-5) must pick distinct names from namespace M (slider).
 * Shows if M >= 2n-1 (the wait-free lower bound for n processes is 2(n-1)+1 = 2n-1).
 * Processes randomly pick names, highlights collisions. Button to "run" the protocol.
 */
function RenamingSimSim() {
  const [n, setN] = useState(3)
  const [mSlider, setMSlider] = useState(7)
  const [assignments, setAssignments] = useState(null)
  const [round, setRound] = useState(0)

  // Wait-free lower bound: M >= 2n-1 for n processes (i.e., 2(n-1)+1)
  const lowerBound = 2 * n - 1
  const meetsLowerBound = mSlider >= lowerBound

  const runProtocol = useCallback(() => {
    // Simulate: each process picks a random name from {0, ..., M-1}
    // using the rank+view heuristic with randomized arrival order
    const M = mSlider
    const processIds = Array.from({ length: n }, (_, i) => i)

    // Simulate random snapshot order
    const shuffled = [...processIds].sort(() => Math.random() - 0.5)
    const arrivalOrder = {}
    shuffled.forEach((pid, idx) => { arrivalOrder[pid] = idx })

    const names = []
    for (let i = 0; i < n; i++) {
      const pid = i
      // Number of processes this one "sees" (simulate partial view)
      const viewSize = Math.min(n, Math.floor(Math.random() * n) + 1)
      // Rank among seen processes
      const rank = Math.min(arrivalOrder[pid], viewSize - 1)
      // Name = rank + viewSize - 1 (capped at M-1)
      const name = Math.min(rank + viewSize - 1, M - 1)
      names.push(name)
    }

    setAssignments(names)
    setRound(prev => prev + 1)
  }, [n, mSlider])

  const reset = () => {
    setAssignments(null)
    setRound(0)
  }

  // Detect collisions
  const collisions = new Set()
  if (assignments) {
    const seen = {}
    assignments.forEach((name, i) => {
      if (seen[name] !== undefined) {
        collisions.add(i)
        collisions.add(seen[name])
      }
      seen[name] = i
    })
  }

  const hasCollision = collisions.size > 0

  const processBg = [
    'bg-red-400 dark:bg-red-600',
    'bg-blue-400 dark:bg-blue-600',
    'bg-emerald-400 dark:bg-emerald-600',
    'bg-amber-400 dark:bg-amber-600',
    'bg-purple-400 dark:bg-purple-600',
  ]

  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-4 my-6">
      <h4 className="font-bold text-emerald-700 dark:text-emerald-300 mb-2 text-sm">
        Simulador: Protocolo de Renaming
      </h4>
      <p className="text-xs text-slate-600 dark:text-slate-400 mb-3">
        Ajusta el numero de procesos y el tamano del namespace. Ejecuta el protocolo para ver si los procesos
        logran nombres distintos. La cota inferior teorica es M &ge; 2n-1.
      </p>

      {/* Sliders */}
      <div className="flex flex-wrap gap-6 mb-4">
        <label className="text-sm text-slate-700 dark:text-slate-300">
          Procesos (n): <strong>{n}</strong>
          <input type="range" min={2} max={5} value={n} onChange={e => { setN(Number(e.target.value)); setAssignments(null) }}
            className="block w-40 mt-1" />
        </label>
        <label className="text-sm text-slate-700 dark:text-slate-300">
          Namespace (M): <strong>{mSlider}</strong>
          <input type="range" min={2} max={15} value={mSlider} onChange={e => { setMSlider(Number(e.target.value)); setAssignments(null) }}
            className="block w-40 mt-1" />
        </label>
      </div>

      {/* Lower bound check */}
      <div className={`p-2 rounded text-xs font-semibold mb-4 ${meetsLowerBound
        ? 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-200'
        : 'bg-red-100 dark:bg-red-900/50 text-red-800 dark:text-red-200'
      }`}>
        Cota inferior: M &ge; 2n-1 = {lowerBound}.
        {meetsLowerBound
          ? ` M={mSlider} >= ${lowerBound}: renaming wait-free ES posible.`
          : ` M=${mSlider} < ${lowerBound}: renaming wait-free NO es posible (namespace demasiado pequeno).`
        }
      </div>

      {/* Namespace visualization */}
      <div className="mb-4">
        <p className="text-xs text-slate-600 dark:text-slate-400 mb-1 font-semibold">Namespace [0, {mSlider - 1}]:</p>
        <div className="flex flex-wrap gap-1">
          {Array.from({ length: mSlider }, (_, i) => {
            const assignedProcesses = assignments
              ? assignments.map((name, pi) => name === i ? pi : -1).filter(x => x >= 0)
              : []
            const isCollision = assignedProcesses.length > 1
            return (
              <div key={i} className={`w-10 h-10 rounded border-2 flex flex-col items-center justify-center text-xs transition-all
                ${isCollision ? 'border-red-500 bg-red-100 dark:bg-red-900/50' :
                  assignedProcesses.length === 1 ? `border-emerald-400 ${processBg[assignedProcesses[0]]} text-white` :
                  'border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-700 text-slate-500 dark:text-slate-400'}`}>
                <span className="font-bold">{i}</span>
                {assignedProcesses.length > 0 && (
                  <span className="text-[8px] leading-none">
                    {assignedProcesses.map(p => `P${p}`).join(',')}
                  </span>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Process list */}
      {assignments && (
        <div className="mb-4">
          <table className="text-xs border-collapse w-full max-w-md">
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-700">
                <th className="border dark:border-slate-600 p-1.5">Proceso</th>
                <th className="border dark:border-slate-600 p-1.5">Nombre asignado</th>
                <th className="border dark:border-slate-600 p-1.5">Estado</th>
              </tr>
            </thead>
            <tbody>
              {assignments.map((name, i) => (
                <tr key={i}>
                  <td className="border dark:border-slate-600 p-1.5">
                    <span className={`inline-block w-4 h-4 rounded mr-1 align-middle ${processBg[i]}`} />
                    P{i}
                  </td>
                  <td className="border dark:border-slate-600 p-1.5 font-bold text-center">{name}</td>
                  <td className={`border dark:border-slate-600 p-1.5 text-center font-semibold ${collisions.has(i) ? 'text-red-600 dark:text-red-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
                    {collisions.has(i) ? 'COLISION' : 'OK'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Result summary */}
      {assignments && (
        <div className={`p-2 rounded text-xs font-semibold mb-4 ${hasCollision
          ? 'bg-red-100 dark:bg-red-900/50 text-red-800 dark:text-red-200'
          : 'bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-200'
        }`}>
          Ronda {round}: {hasCollision
            ? `Colisiones detectadas. ${!meetsLowerBound ? 'El namespace es demasiado pequeno para garantizar exito.' : 'Intenta de nuevo (la aleatoriedad puede causar colisiones en una ronda).'}`
            : 'Todos los nombres son distintos. Renaming exitoso.'
          }
        </div>
      )}

      {/* Buttons */}
      <div className="flex gap-2">
        <button
          onClick={runProtocol}
          className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-xs font-semibold transition"
        >
          Ejecutar protocolo
        </button>
        <button
          onClick={reset}
          className="px-3 py-1.5 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 rounded text-xs hover:bg-slate-300 dark:hover:bg-slate-600 transition"
        >
          Reiniciar
        </button>
      </div>
    </div>
  )
}

export default function Ch12Renaming() {
  return (
    <Chapter title="Capítulo 12: Renaming y Variedades Orientadas">

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">12.1 El Problema de Renaming</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          En muchos sistemas distribuidos, los procesos necesitan asignarse identificadores únicos de un espacio
          de nombres compacto. El problema de <strong>renaming</strong> captura esta necesidad: dados{' '}
          <TeX>{'n+1'}</TeX> procesos con identificadores iniciales arbitrariamente grandes, cada proceso debe
          decidir un nuevo nombre de un espacio de tamaño <TeX>M</TeX>, de forma que no haya colisiones.
        </p>

        <Definition title="Definición 12.1.1 — Problema de Renaming">
          <p className="text-sm text-slate-700">
            Sean <TeX>{'p_0, p_1, \\ldots, p_n'}</TeX> procesos con identificadores iniciales distintos del
            conjunto <TeX>{'\\{1, 2, \\ldots, N\\}'}</TeX> donde <TeX>{'N \\gg n'}</TeX>. El problema de{' '}
            <strong><TeX>M</TeX>-renaming</strong> requiere que cada proceso que no falle decida un valor
            en <TeX>{'\\{0, 1, \\ldots, M-1\\}'}</TeX>, y que todos los valores decididos sean distintos.
            Formalmente, la tarea es <TeX>{'(\\mathcal{I}, \\mathcal{O}, \\Delta)'}</TeX> donde{' '}
            <TeX>{'\\mathcal{I}'}</TeX> tiene todos los simplices de IDs distintos, <TeX>{'\\mathcal{O}'}</TeX>{' '}
            tiene todos los simplices de nombres distintos en <TeX>{'\\{0,\\ldots,M-1\\}'}</TeX>, y{' '}
            <TeX>{'\\Delta'}</TeX> asocia a cada simplex de entrada el subcomplejo de salidas con los mismos
            procesos participantes.
          </p>
        </Definition>

        <Remark title="Motivación práctica">
          <p>En un cluster donde procesos se unen y salen dinámicamente, los PIDs originales pueden provenir
            de un espacio enorme. Renaming permite compactarlos a un rango proporcional al número de procesos
            activos, facilitando la asignación eficiente de recursos como arreglos compartidos indexados por PID.</p>
        </Remark>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">12.2 La Cota Inferior: <TeX>{'M \\geq 2n+1'}</TeX></h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          Un resultado fundamental establece que no es posible hacer renaming wait-free con un espacio de
          nombres demasiado pequeño. La barrera exacta es <TeX>{'M = 2n+1'}</TeX>.
        </p>

        <Theorem id="12.2.1" title="Cota inferior para renaming wait-free">
          <p>Para <TeX>{'n+1'}</TeX> procesos, no existe un protocolo wait-free que resuelva{' '}
            <TeX>M</TeX>-renaming si <TeX>{'M < 2n+1'}</TeX>. Es decir, se requiere{' '}
            <TeX>{'M \\geq 2n+1'}</TeX>.</p>
        </Theorem>

        <Proof title="Idea de la demostración (cota inferior)." variant="theorem">
          <p>La prueba utiliza herramientas topológicas. El complejo de entrada <TeX>{'\\mathcal{I}'}</TeX>{' '}
            es una esfera de dimensión <TeX>n</TeX> (cada simplex corresponde a un conjunto de IDs distintos).
            El complejo de protocolo <TeX>{'\\mathcal{P}'}</TeX> es una subdivisión cromática de{' '}
            <TeX>{'\\mathcal{I}'}</TeX>, que preserva la conectividad.</p>
          <p>Si <TeX>{'M \\leq 2n'}</TeX>, el complejo de salida <TeX>{'\\mathcal{O}'}</TeX> tiene dimensión
            topológica insuficiente: no existe un mapa simplicial cromático de <TeX>{'\\mathcal{P}'}</TeX>{' '}
            a <TeX>{'\\mathcal{O}'}</TeX> que sea compatible con <TeX>{'\\Delta'}</TeX>. Esto se demuestra
            usando el Lema del Índice y propiedades de grado de mapas entre variedades orientadas.</p>
        </Proof>

        <FormulaBox>
          <TeX displayMode>{'M_{\\min}^{\\text{wait-free}} = 2n + 1'}</TeX>
        </FormulaBox>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">12.3 El Lema del Índice</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          El <strong>Lema del Índice</strong> (Index Lemma) es la herramienta topológica central para demostrar
          cotas inferiores en renaming. Conecta la estructura combinatoria de los complejos simpliciales
          cromáticos con restricciones sobre mapas admisibles.
        </p>

        <Theorem id="12.3.1" title="Lema del Índice">
          <p>Sea <TeX>{'\\delta: \\mathcal{P} \\to \\mathcal{O}'}</TeX> un mapa de decisión simplicial y
            cromático para renaming. Para cada vértice <TeX>v</TeX> de <TeX>{'\\mathcal{P}'}</TeX> con
            color (proceso) <TeX>{'i'}</TeX>, el nombre <TeX>{'\\delta(v)'}</TeX> satisface{' '}
            <TeX>{'\\delta(v) \\geq \\text{index}(v)'}</TeX>, donde <TeX>{'\\text{index}(v)'}</TeX> es el
            número de procesos que <TeX>v</TeX> ve con ID menor al suyo en su vista local.</p>
        </Theorem>

        <Remark title="Intuición del Lema del Índice">
          <p>El índice de un proceso mide cuántos competidores con IDs menores "conoce". Si un proceso ve{' '}
            <TeX>k</TeX> procesos con IDs menores, no puede elegir un nombre menor que <TeX>k</TeX> sin
            arriesgar una colisión. Esto fuerza una separación mínima entre nombres elegidos, lo que
            impone la cota <TeX>{'M \\geq 2n+1'}</TeX>.</p>
        </Remark>

        <Example title="Index Lemma con 3 procesos">
          <p>Con procesos <TeX>{'p_0, p_1, p_2'}</TeX> (IDs <TeX>{'1 < 5 < 9'}</TeX>): en una ejecución
            donde todos se ven entre sí, los índices son <TeX>{'\\text{index}(p_0) = 0'}</TeX>,{' '}
            <TeX>{'\\text{index}(p_1) = 1'}</TeX>, <TeX>{'\\text{index}(p_2) = 2'}</TeX>. Así{' '}
            <TeX>{'p_2'}</TeX> debe elegir un nombre <TeX>{'\\geq 2'}</TeX>. En ejecuciones parciales donde
            solo se ven subconjuntos, las restricciones se relajan pero siguen imponiendo{' '}
            <TeX>{'M \\geq 5 = 2(2)+1'}</TeX>.</p>
        </Example>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">12.4 Conexión con Variedades Orientadas</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          La prueba de la cota inferior revela una conexión profunda con la topología de variedades. El complejo
          de salida del renaming, cuando <TeX>{'M = 2n+1'}</TeX>, tiene la estructura de una{' '}
          <strong>variedad orientada</strong>.
        </p>

        <Definition title="Definición 12.4.1 — Variedad orientada combinatoria">
          <p className="text-sm text-slate-700">
            Un complejo simplicial <TeX>K</TeX> de dimensión <TeX>n</TeX> es una <strong>variedad
            combinatoria orientada</strong> (sin frontera) si: (1) cada <TeX>{'(n-1)'}</TeX>-simplex es cara
            de exactamente dos <TeX>n</TeX>-simplices, y (2) existe una elección consistente de orientación
            para todos los <TeX>n</TeX>-simplices tal que simplices adyacentes inducen orientaciones opuestas
            en su cara común.
          </p>
        </Definition>

        <Theorem id="12.4.1" title="Complejo de salida como variedad orientada">
          <p>El complejo de salida <TeX>{'\\mathcal{O}'}</TeX> del <TeX>{'(2n+1)'}</TeX>-renaming para{' '}
            <TeX>{'n+1'}</TeX> procesos es una variedad orientada de dimensión <TeX>n</TeX> sin frontera.
            Su realización geométrica es homeomorfa a la esfera <TeX>{'S^n'}</TeX>.</p>
        </Theorem>

        <Proof title="Idea de la demostración." variant="lemma">
          <p>Un <TeX>n</TeX>-simplex de <TeX>{'\\mathcal{O}'}</TeX> es un conjunto de <TeX>{'n+1'}</TeX>{' '}
            nombres distintos en <TeX>{'\\{0,\\ldots,2n\\}'}</TeX>, asignados a los <TeX>{'n+1'}</TeX>{' '}
            colores. La condición de variedad se verifica directamente: cada <TeX>{'(n-1)'}</TeX>-cara
            (donde un proceso "falta") es compartida por exactamente dos <TeX>n</TeX>-simplices (el
            proceso faltante puede tomar exactamente dos nombres restantes). La orientabilidad se hereda
            del orden natural de los nombres.</p>
        </Proof>

        <Remark title="Significado de la orientabilidad">
          <p>La orientabilidad permite definir un <strong>grado</strong> para mapas entre el complejo de
            protocolo y el de salida. Este grado es un invariante topológico: si es distinto de cero, el mapa
            es sobreyectivo. El argumento de la cota inferior muestra que cualquier mapa de decisión válido
            tiene grado no nulo, lo que fuerza <TeX>{'M \\geq 2n+1'}</TeX>.</p>
        </Remark>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">12.5 Algoritmo Óptimo de Renaming</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          La cota inferior <TeX>{'M = 2n+1'}</TeX> es alcanzable. Existe un algoritmo wait-free que logra{' '}
          <TeX>{'(2n+1)'}</TeX>-renaming usando snapshots atómicos.
        </p>

        <Algorithm id="12.5.1" title="Renaming óptimo wait-free">
          <p>1. Cada proceso <TeX>{'p_i'}</TeX> escribe su ID en la memoria compartida.</p>
          <p>2. Toma un snapshot y obtiene el conjunto <TeX>S</TeX> de IDs visibles.</p>
          <p>3. Calcula su <em>rango</em> <TeX>{'r_i = |\\{j \\in S : \\text{id}_j < \\text{id}_i\\}|'}</TeX>.</p>
          <p>4. Calcula su <em>vista</em> <TeX>{'v_i = |S|'}</TeX> (cuántos procesos ve).</p>
          <p>5. Decide el nombre <TeX>{'\\text{name}_i = r_i + v_i - 1'}</TeX>.</p>
          <p className="text-yellow-300 mt-2">-- Corrección: los nombres caen en [0, 2n] y son distintos.</p>
        </Algorithm>
      </Section>

      {/* ===== SIMULADOR INTERACTIVO ===== */}
      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">Simulador Interactivo: Protocolo de Renaming</h3>
        <RenamingSimSim />
      </Section>

      <StudyQuestions title="Preguntas de Estudio — Capítulo 12" questions={[
        {
          type: 'conceptual',
          question: <span>¿Por qué el renaming con <TeX>{'M = n+1'}</TeX> (espacio mínimo) no es posible wait-free?</span>,
          answer: <span>Con <TeX>{'M = n+1'}</TeX>, los procesos deben elegir una permutación de <TeX>{'\\{0,\\ldots,n\\}'}</TeX>. Esto es equivalente al consenso simétrico, que es imposible wait-free. El complejo de salida no tiene la conectividad necesaria para admitir un mapa simplicial cromático desde el complejo de protocolo subdividido.</span>,
        },
        {
          type: 'proof',
          question: <span>Explica la intuición detrás del Lema del Índice.</span>,
          answer: <span>El Lema del Índice dice que un proceso que ve <TeX>k</TeX> procesos con IDs menores debe elegir un nombre al menos <TeX>k</TeX>. Esto refleja que, sin saber si hay más procesos con IDs aún menores que no ha visto, el proceso debe "dejar espacio" para evitar colisiones. Esta restricción local, aplicada a todos los procesos simultáneamente, fuerza que el espacio total necesario sea al menos <TeX>{'2n+1'}</TeX>.</span>,
        },
        {
          type: 'conceptual',
          question: <span>¿Qué papel juega la orientabilidad del complejo de salida en la prueba de la cota inferior?</span>,
          answer: <span>La orientabilidad permite definir el grado topológico de un mapa simplicial del complejo de protocolo al de salida. Si el complejo de salida fuese no orientable (como una botella de Klein), el grado no estaría bien definido y el argumento colapsaría. La orientabilidad del complejo de <TeX>{'(2n+1)'}</TeX>-renaming es esencial para concluir que cualquier mapa de decisión tiene grado no nulo.</span>,
        },
      ]} />
    </Chapter>
  )
}
