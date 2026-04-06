import { useState } from 'react'
import Chapter from '@/platform/components/Chapter'
import Section from '@/platform/components/Section'
import Definition from '@/platform/components/Definition'
import Theorem from '@/platform/components/Theorem'
import Remark from '@/platform/components/Remark'
import Example from '@/platform/components/Example'
import FormulaBox from '@/platform/components/FormulaBox'
import TeX from '@/platform/components/TeX'
import StudyQuestions from '@/platform/components/StudyQuestions'

function MuddyChildrenSim() {
  const [numChildren, setNumChildren] = useState(2)
  const [muddy, setMuddy] = useState([true, true])
  const [round, setRound] = useState(0)
  const [history, setHistory] = useState([])

  const names = ['Alice', 'Bob', 'Carol', 'Dave']
  const colors = [
    'bg-rose-500 dark:bg-rose-600',
    'bg-sky-500 dark:bg-sky-600',
    'bg-amber-500 dark:bg-amber-600',
    'bg-emerald-500 dark:bg-emerald-600',
  ]
  const cleanColors = [
    'bg-rose-200 dark:bg-rose-900',
    'bg-sky-200 dark:bg-sky-900',
    'bg-amber-200 dark:bg-amber-900',
    'bg-emerald-200 dark:bg-emerald-900',
  ]

  const muddyCount = muddy.filter(Boolean).length

  function reset(newCount) {
    const c = newCount || numChildren
    setNumChildren(c)
    setMuddy(Array.from({ length: c }, () => true))
    setRound(0)
    setHistory([])
  }

  function toggleMud(idx) {
    if (round > 0) return
    const next = [...muddy]
    next[idx] = !next[idx]
    if (next.filter(Boolean).length === 0) return
    setMuddy(next)
  }

  function advanceRound() {
    const r = round + 1
    const raised = []
    for (let i = 0; i < numChildren; i++) {
      if (!muddy[i]) continue
      const othersIMuddy = muddy.filter((m, j) => j !== i && m).length
      if (othersIMuddy < r) {
        raised.push(i)
      }
    }
    setHistory([...history, { round: r, raised }])
    setRound(r)
  }

  const allResolved = muddyCount > 0 && round >= muddyCount

  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-4 my-6">
      <h4 className="font-bold text-emerald-700 dark:text-emerald-400 mb-3 text-sm">
        Simulador Interactivo: Muddy Children
      </h4>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <label className="text-sm text-slate-700 dark:text-slate-300 font-medium">Numero de ninos:</label>
        {[2, 3, 4].map(n => (
          <button
            key={n}
            onClick={() => reset(n)}
            className={`px-3 py-1 rounded text-sm font-medium transition ${
              numChildren === n
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
            }`}
          >
            {n}
          </button>
        ))}
      </div>

      <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
        {round === 0 ? 'Haz clic en un nino para alternar si tiene lodo. Luego avanza las rondas.' : 'Observa quien levanta la mano en cada ronda.'}
      </p>

      <div className="flex flex-wrap gap-4 justify-center mb-4">
        {muddy.map((hasMud, i) => (
          <button
            key={i}
            onClick={() => toggleMud(i)}
            disabled={round > 0}
            className={`flex flex-col items-center p-3 rounded-lg border-2 transition w-24 ${
              round > 0 ? 'cursor-default' : 'cursor-pointer hover:scale-105'
            } ${hasMud
              ? 'border-amber-500 dark:border-amber-400'
              : 'border-slate-300 dark:border-slate-600'
            }`}
          >
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg ${hasMud ? colors[i] : cleanColors[i]}`}>
              <span className={hasMud ? 'text-white' : 'text-slate-600 dark:text-slate-300'}>{names[i][0]}</span>
            </div>
            <span className="text-xs mt-1 font-medium text-slate-700 dark:text-slate-300">{names[i]}</span>
            <span className={`text-xs mt-0.5 font-bold ${hasMud ? 'text-amber-600 dark:text-amber-400' : 'text-slate-400 dark:text-slate-500'}`}>
              {hasMud ? 'Con lodo' : 'Limpio'}
            </span>
          </button>
        ))}
      </div>

      <div className="text-center text-sm text-slate-600 dark:text-slate-400 mb-3">
        El padre anuncia: <em>"Al menos uno de ustedes tiene lodo."</em>
        <span className="ml-2 font-medium">({muddyCount} con lodo)</span>
      </div>

      <div className="flex gap-2 justify-center mb-4">
        <button
          onClick={advanceRound}
          disabled={allResolved}
          className={`px-4 py-2 rounded font-medium text-sm transition ${
            allResolved
              ? 'bg-slate-200 dark:bg-slate-700 text-slate-400 dark:text-slate-500 cursor-not-allowed'
              : 'bg-emerald-600 hover:bg-emerald-700 text-white'
          }`}
        >
          {allResolved ? 'Resuelto' : `Avanzar a Ronda ${round + 1}`}
        </button>
        <button
          onClick={() => reset()}
          className="px-4 py-2 rounded font-medium text-sm bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-600 transition"
        >
          Reiniciar
        </button>
      </div>

      {history.length > 0 && (
        <div className="border border-slate-200 dark:border-slate-700 rounded overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-700">
                <th className="px-3 py-2 text-left text-slate-700 dark:text-slate-300">Ronda</th>
                {muddy.map((_, i) => (
                  <th key={i} className="px-3 py-2 text-center text-slate-700 dark:text-slate-300">{names[i]}</th>
                ))}
                <th className="px-3 py-2 text-left text-slate-700 dark:text-slate-300">Resultado</th>
              </tr>
            </thead>
            <tbody>
              {history.map((h) => (
                <tr key={h.round} className="border-t border-slate-200 dark:border-slate-700">
                  <td className="px-3 py-2 font-mono font-bold text-slate-700 dark:text-slate-300">{h.round}</td>
                  {muddy.map((hasMud, i) => {
                    const raised = h.raised.includes(i)
                    return (
                      <td key={i} className="px-3 py-2 text-center">
                        {!hasMud ? (
                          <span className="text-slate-400">-</span>
                        ) : raised ? (
                          <span className="text-emerald-600 dark:text-emerald-400 font-bold">Levanta mano</span>
                        ) : (
                          <span className="text-slate-500 dark:text-slate-400">Espera...</span>
                        )}
                      </td>
                    )
                  })}
                  <td className="px-3 py-2 text-slate-600 dark:text-slate-400 text-xs">
                    {h.raised.length > 0
                      ? `${h.raised.map(i => names[i]).join(', ')} saben que tienen lodo`
                      : 'Nadie levanta la mano'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {allResolved && (
        <div className="mt-3 p-3 bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800 rounded text-sm text-emerald-800 dark:text-emerald-300">
          Todos los ninos con lodo han identificado su estado en la ronda {muddyCount}. Con <strong>{muddyCount}</strong> ninos con lodo se necesitan exactamente <strong>{muddyCount}</strong> rondas.
        </div>
      )}
    </div>
  )
}

export default function Ch01Introduction() {
  return (
    <Chapter title="Capítulo 1: Introducción">

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">1.1 Concurrencia en Todas Partes</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          Los sistemas computacionales modernos son inherentemente concurrentes: procesadores multicore,
          bases de datos distribuidas, redes peer-to-peer, la nube. El desafío es diseñar algoritmos
          correctos cuando los procesos se ejecutan a velocidades impredecibles y pueden fallar en
          cualquier momento.
        </p>

        <Remark title="La idea central del libro">
          <p>La computación distribuida es esencialmente una forma de <strong>estirar un objeto
            geométrico</strong> (el complejo de entrada) para hacerlo caber en otro (el complejo de
            salida). La topología combinatoria proporciona el lenguaje preciso para entender qué tareas
            se pueden resolver y cuáles no.</p>
        </Remark>

        <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 p-4 rounded-lg mt-4">
          <h4 className="font-bold text-emerald-800 dark:text-emerald-300 mb-2 text-sm">Dos formas de pensar la concurrencia:</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="bg-white dark:bg-slate-800 p-3 rounded border border-slate-200 dark:border-slate-700">
              <h5 className="font-bold text-sm text-indigo-800 dark:text-indigo-300">Operacional</h5>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Procesos ejecutan pasos, intercalan operaciones, se comunican. Razonamos sobre
                secuencias de eventos y sus posibles entrelazamientos.
              </p>
            </div>
            <div className="bg-white dark:bg-slate-800 p-3 rounded border border-slate-200 dark:border-slate-700">
              <h5 className="font-bold text-sm text-emerald-800 dark:text-emerald-300">Topológica</h5>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Todas las ejecuciones posibles forman un objeto geométrico (complejo simplicial).
                Las propiedades de ese objeto determinan qué se puede computar.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">1.2 Cómputo Distribuido: Conceptos Básicos</h3>

        <div className="space-y-4">
          <Definition title="Definición 1.2.1 — Sistema distribuido">
            <p className="text-sm text-slate-700">
              Un <strong>sistema distribuido</strong> es una colección de entidades computacionales
              secuenciales llamadas <strong>procesos</strong> que cooperan para resolver un problema
              llamado <strong>tarea</strong>. Los procesos se comunican mediante paso de mensajes
              o memoria compartida.
            </p>
          </Definition>

          <Definition title="Definición 1.2.2 — Protocolo">
            <p className="text-sm text-slate-700">
              Un <strong>protocolo</strong> es un programa finito ejecutado por cada proceso. Cada proceso
              comienza en un estado inicial, toma pasos (que involucran cómputo local y comunicación),
              y eventualmente se detiene con un valor de decisión. Los procesos son <strong>deterministas</strong>:
              cada transición está determinada por el estado actual y el estado del entorno.
            </p>
          </Definition>

          <Definition title="Definición 1.2.3 — Comunicación">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
              <div className="bg-white dark:bg-slate-800 p-3 rounded border">
                <h5 className="font-bold text-sm text-slate-700 dark:text-slate-200">Paso de Mensajes</h5>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Cada proceso envía mensajes a otros y recibe los suyos. En protocolo de{' '}
                  <strong>información completa</strong>, cada proceso envía todo su estado local
                  a todos los demás en cada ronda.
                </p>
              </div>
              <div className="bg-white dark:bg-slate-800 p-3 rounded border">
                <h5 className="font-bold text-sm text-slate-700 dark:text-slate-200">Memoria Compartida</h5>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Procesos comunican leyendo y escribiendo en un arreglo compartido. El modelo
                  de <strong>snapshot atómico</strong> permite leer todo el arreglo de forma atómica.
                </p>
              </div>
            </div>
          </Definition>

          <Definition title="Definición 1.2.4 — Fallas">
            <p className="text-sm text-slate-700">Tipos de fallas en orden creciente de severidad:</p>
            <ul className="list-disc pl-5 text-sm text-slate-700 mt-1 space-y-1">
              <li><strong>Crash:</strong> El proceso se detiene y no toma más pasos. Los demás no pueden distinguirlo de uno lento.</li>
              <li><strong>Omisión:</strong> El proceso falla en enviar o recibir algunos mensajes.</li>
              <li><strong>Bizantina:</strong> El proceso exhibe comportamiento arbitrario (puede mentir, enviar mensajes inconsistentes).</li>
            </ul>
          </Definition>

          <Definition title="Definición 1.2.5 — Modelos de tolerancia">
            <p className="text-sm text-slate-700">
              Un protocolo <strong>wait-free</strong> funciona correctamente cuando <em>cualquier número</em> de
              procesos puede fallar. Un protocolo <strong><TeX>t</TeX>-resiliente</strong> tolera hasta{' '}
              <TeX>t</TeX> fallas. El caso <TeX>{'t = 0'}</TeX> (sin fallas) es trivial; <TeX>{'t = n-1'}</TeX> es wait-free.
            </p>
          </Definition>

          <Definition title="Definición 1.2.6 — Tarea">
            <p className="text-sm text-slate-700">
              Una <strong>tarea</strong> para <TeX>n</TeX> procesos es una especificación de la forma{' '}
              <TeX>{'(\\mathcal{I}, \\mathcal{O}, \\Delta)'}</TeX> donde:
            </p>
            <ul className="list-disc pl-5 text-sm text-slate-700 mt-1 space-y-1">
              <li><TeX>{'\\mathcal{I}'}</TeX>: complejo de <strong>entradas</strong> (posibles configuraciones iniciales)</li>
              <li><TeX>{'\\mathcal{O}'}</TeX>: complejo de <strong>salidas</strong> (decisiones válidas)</li>
              <li><TeX>{'\\Delta'}</TeX>: <strong>carrier map</strong> de <TeX>{'\\mathcal{I}'}</TeX> a{' '}
                <TeX>{'\\mathcal{O}'}</TeX> (qué salidas son legales para cada entrada)</li>
            </ul>
          </Definition>
        </div>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">1.3 Dos Problemas Clásicos</h3>

        <h4 className="font-bold text-slate-800 dark:text-slate-200 mt-4 mb-2">1.3.1 El Problema de los Niños con Lodo (Muddy Children)</h4>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          Un grupo de niños juega al aire libre. Algunos tienen lodo en la frente (visible para los demás
          pero no para sí mismos). El padre anuncia: "al menos uno de ustedes tiene lodo". ¿Cómo puede
          cada niño determinar si tiene lodo?
        </p>

        <Example title="Muddy Children con 2 niños" steps={[
          <div key="s1">
            <p><strong>Setup:</strong> Dos niños, Alice y Bob. Ambos tienen lodo, pero cada uno solo ve al otro.</p>
            <p className="mt-2">El padre dice: "Al menos uno tiene lodo."</p>
          </div>,
          <div key="s2">
            <p><strong>Ronda 1:</strong> Alice ve que Bob tiene lodo. Piensa: "Si yo NO tuviera lodo, Bob
              vería que solo él tiene lodo (por el anuncio del padre) y levantaría la mano." Pero Bob no levanta la mano.</p>
          </div>,
          <div key="s3">
            <p><strong>Ronda 2:</strong> Alice razona: "Bob no levantó la mano, así que él también ve lodo en mí.
              Conclusión: <strong>yo tengo lodo</strong>." Bob hace el mismo razonamiento simétrico.</p>
            <p className="mt-2">Ambos levantan la mano en la ronda 2. Con <TeX>k</TeX> niños con lodo,
              se necesitan exactamente <TeX>k</TeX> rondas.</p>
          </div>,
        ]} />

        <h4 className="font-bold text-slate-800 dark:text-slate-200 mt-6 mb-2">1.3.2 El Problema del Ataque Coordinado</h4>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          Dos generales al mando de ejércitos separados necesitan coordinar un ataque simultáneo. Solo pueden
          comunicarse mediante mensajeros que cruzan territorio enemigo — cualquier mensaje puede perderse.
        </p>

        <Theorem id="1.3.1" title="Imposibilidad del ataque coordinado">
          <p>No existe un protocolo que resuelva el ataque coordinado con comunicación no confiable,
            incluso si solo se pierde un mensaje.</p>
        </Theorem>

        <Example title="¿Por qué es imposible?">
          <p>
            Supongamos que existe un protocolo que funciona en <TeX>k</TeX> rondas. El General A envía
            "atacar al amanecer". Si B recibe, envía ACK. Si A recibe el ACK, envía ACK-ACK, etc.
          </p>
          <p className="mt-2">
            En la última ronda <TeX>k</TeX>, quien envía el último mensaje no puede distinguir si fue
            recibido o no. Si decide atacar sin confirmación, su decisión no depende del último mensaje
            — así que el protocolo funcionaría igual con <TeX>{'k-1'}</TeX> rondas. Por inducción,
            funcionaría con 0 rondas — pero eso es claramente imposible (los generales no saben el plan del otro).
            <strong> Contradicción.</strong>
          </p>
        </Example>

        <Remark title="Conexión con topología">
          <p>Este resultado es el primer ejemplo de imposibilidad en cómputo distribuido. La demostración
            usa un argumento de indistinguibilidad que luego se formaliza topológicamente: las ejecuciones
            donde el mensaje se pierde y donde llega son "adyacentes" en el complejo de protocolo —
            están conectadas, así que el protocolo no puede distinguirlas.</p>
        </Remark>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">1.4 Hacia la Topología</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          La idea clave: representamos todas las vistas locales posibles de los procesos como un objeto
          geométrico estático — un <strong>complejo simplicial</strong>. La comunicación transforma ese
          complejo: lo estira, subdivide, y posiblemente lo rasga.
        </p>

        <div className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 rounded-lg">
          <h4 className="font-bold text-slate-700 dark:text-slate-200 mb-2 text-sm">El enfoque en tres pasos:</h4>
          <ol className="list-decimal pl-5 text-sm text-slate-700 dark:text-slate-300 space-y-2">
            <li><strong>Modelar:</strong> Las entradas de los procesos forman un complejo de entrada <TeX>{'\\mathcal{I}'}</TeX>.
              Las salidas válidas forman un complejo de salida <TeX>{'\\mathcal{O}'}</TeX>.</li>
            <li><strong>Computar:</strong> Un protocolo de <TeX>r</TeX> rondas transforma <TeX>{'\\mathcal{I}'}</TeX> en un
              complejo de protocolo <TeX>{'\\mathcal{P}'}</TeX> (subdivisión de <TeX>{'\\mathcal{I}'}</TeX>).</li>
            <li><strong>Decidir:</strong> Existe un mapa simplicial de <TeX>{'\\mathcal{P}'}</TeX> a{' '}
              <TeX>{'\\mathcal{O}'}</TeX> que respeta la especificación <TeX>{'\\Delta'}</TeX>. Si tal mapa
              no puede existir (por obstrucciones topológicas), la tarea es <strong>irresoluble</strong>.</li>
          </ol>
        </div>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">Simulador: Muddy Children</h3>
        <MuddyChildrenSim />
      </Section>

      <StudyQuestions title="Preguntas de Estudio — Capítulo 1" questions={[
        {
          type: 'conceptual',
          question: <span>¿Cuál es la diferencia entre un modelo wait-free y uno <TeX>t</TeX>-resiliente?</span>,
          answer: <span>Wait-free tolera que fallen <em>todos</em> los procesos excepto uno (<TeX>{'t = n-1'}</TeX>). Un modelo <TeX>t</TeX>-resiliente solo tolera hasta <TeX>t</TeX> fallas. Wait-free es el modelo más adversarial — si un algoritmo funciona wait-free, funciona en cualquier modelo de crash.</span>,
        },
        {
          type: 'conceptual',
          question: <span>¿Por qué el problema de ataque coordinado es imposible pero el de Muddy Children no?</span>,
          answer: <span>Muddy Children usa comunicación confiable (todos escuchan al padre y pueden observar a los demás). El ataque coordinado usa comunicación <em>no confiable</em>. La clave es que en Muddy Children, cada ronda de "no levantar la mano" es información confiable que llega a todos. En el ataque coordinado, no hay forma de confirmar que el último mensaje llegó.</span>,
        },
        {
          type: 'proof',
          question: <span>Explica informalmente por qué la imposibilidad del ataque coordinado se puede ver como un argumento topológico.</span>,
          answer: <span>Las ejecuciones posibles forman una cadena: E₀ (0 mensajes entregados), E₁ (1 mensaje), E₂ (2 mensajes), etc. Ejecuciones adyacentes son indistinguibles para uno de los generales. Si el protocolo decide "atacar" en alguna ejecución, debe decidir lo mismo en todas las ejecuciones adyacentes (por indistinguibilidad). Transitivamente, decide lo mismo en <em>todas</em> las ejecuciones — incluyendo E₀ donde ningún mensaje llegó. Pero en E₀ los generales no saben nada, así que no pueden coordinar. Topológicamente: el complejo de protocolo es <strong>conexo</strong>, y cualquier mapa continuo de un espacio conexo a {'{'} atacar, no atacar {'}'} debe ser constante.</span>,
        },
      ]} />
    </Chapter>
  )
}
