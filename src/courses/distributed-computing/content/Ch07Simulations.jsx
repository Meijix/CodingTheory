import { useState } from 'react'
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

function BGSimulationSim() {
  const [n, setN] = useState(5)
  const [t, setT] = useState(2)

  const simulators = t + 1
  const simColors = [
    'bg-rose-100 dark:bg-rose-900/40 text-rose-800 dark:text-rose-300',
    'bg-sky-100 dark:bg-sky-900/40 text-sky-800 dark:text-sky-300',
    'bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300',
    'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300',
    'bg-violet-100 dark:bg-violet-900/40 text-violet-800 dark:text-violet-300',
    'bg-pink-100 dark:bg-pink-900/40 text-pink-800 dark:text-pink-300',
    'bg-teal-100 dark:bg-teal-900/40 text-teal-800 dark:text-teal-300',
    'bg-orange-100 dark:bg-orange-900/40 text-orange-800 dark:text-orange-300',
  ]
  const simBorders = [
    'border-rose-300 dark:border-rose-700',
    'border-sky-300 dark:border-sky-700',
    'border-amber-300 dark:border-amber-700',
    'border-emerald-300 dark:border-emerald-700',
    'border-violet-300 dark:border-violet-700',
    'border-pink-300 dark:border-pink-700',
    'border-teal-300 dark:border-teal-700',
    'border-orange-300 dark:border-orange-700',
  ]

  function handleT(val) {
    const newT = parseInt(val)
    setT(newT)
    if (newT >= n) setN(newT + 1)
  }

  function handleN(val) {
    const newN = parseInt(val)
    setN(newN)
    if (t >= newN) setT(newN - 1)
  }

  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-4 my-6">
      <h4 className="font-bold text-emerald-700 dark:text-emerald-400 mb-3 text-sm">
        Simulador Interactivo: Simulacion BG
      </h4>

      <div className="flex flex-wrap items-center gap-4 mb-4">
        <div className="flex items-center gap-2">
          <label className="text-sm text-slate-700 dark:text-slate-300 font-medium">n (procesos virtuales):</label>
          <input
            type="range" min={2} max={8} value={n}
            onChange={e => handleN(e.target.value)}
            className="w-24"
          />
          <span className="text-sm font-mono font-bold text-slate-700 dark:text-slate-300 w-4">{n}</span>
        </div>
        <div className="flex items-center gap-2">
          <label className="text-sm text-slate-700 dark:text-slate-300 font-medium">t (fallas toleradas):</label>
          <input
            type="range" min={1} max={7} value={t}
            onChange={e => handleT(e.target.value)}
            className="w-24"
          />
          <span className="text-sm font-mono font-bold text-slate-700 dark:text-slate-300 w-4">{t}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4 text-center">
        <div className="bg-slate-50 dark:bg-slate-900/50 rounded p-3 border border-slate-200 dark:border-slate-700">
          <div className="text-2xl font-bold text-indigo-700 dark:text-indigo-400">{n}</div>
          <div className="text-xs text-slate-600 dark:text-slate-400">Procesos virtuales</div>
        </div>
        <div className="bg-slate-50 dark:bg-slate-900/50 rounded p-3 border border-slate-200 dark:border-slate-700">
          <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">{t}</div>
          <div className="text-xs text-slate-600 dark:text-slate-400">Fallas toleradas (t)</div>
        </div>
        <div className="bg-slate-50 dark:bg-slate-900/50 rounded p-3 border border-slate-200 dark:border-slate-700">
          <div className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">{simulators}</div>
          <div className="text-xs text-slate-600 dark:text-slate-400">Simuladores (t+1) wait-free</div>
        </div>
      </div>

      <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
        Cada simulador ejecuta los pasos de <strong>todos</strong> los {n} procesos virtuales. La tabla muestra la asignacion:
      </p>

      <div className="overflow-x-auto border border-slate-200 dark:border-slate-700 rounded">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-100 dark:bg-slate-700">
              <th className="px-3 py-2 text-left text-slate-700 dark:text-slate-300">Proceso virtual</th>
              <th className="px-3 py-2 text-center text-slate-700 dark:text-slate-300">Simulado por</th>
              <th className="px-3 py-2 text-center text-slate-700 dark:text-slate-300">Estado</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: n }, (_, j) => (
              <tr key={j} className="border-t border-slate-200 dark:border-slate-700">
                <td className="px-3 py-2 font-mono font-bold text-slate-700 dark:text-slate-300">
                  p<sub>{j}</sub>
                </td>
                <td className="px-3 py-2">
                  <div className="flex flex-wrap gap-1 justify-center">
                    {Array.from({ length: simulators }, (_, s) => (
                      <span
                        key={s}
                        className={`px-2 py-0.5 rounded text-xs font-medium border ${simColors[s % simColors.length]} ${simBorders[s % simBorders.length]}`}
                      >
                        s<sub>{s}</sub>
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-3 py-2 text-center">
                  <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                    Todos coordinan via safe-agreement
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 p-3 bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded text-sm text-indigo-800 dark:text-indigo-300">
        <strong>Clave:</strong> Con {simulators} simuladores wait-free, a lo mas {t} pueden fallar,
        dejando al menos 1 activo para completar la simulacion de los {n} procesos virtuales.
        Esto demuestra que t-resiliencia con n={n} es equivalente a wait-freedom con t+1={simulators}.
      </div>
    </div>
  )
}

export default function Ch07Simulations() {
  return (
    <Chapter title="Capitulo 7: Simulaciones y Reducciones">

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">7.1 Simulaciones entre Modelos</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          Una de las herramientas mas poderosas en computabilidad distribuida es la capacidad de
          <strong> simular</strong> un modelo dentro de otro. Si un modelo <TeX>A</TeX> puede
          simular al modelo <TeX>B</TeX>, entonces toda tarea resoluble en <TeX>B</TeX> es
          automaticamente resoluble en <TeX>A</TeX>. Las simulaciones permiten transferir
          resultados de imposibilidad y algoritmos entre modelos aparentemente distintos.
        </p>

        <Definition title="Definicion 7.1.1 — Simulacion">
          <p className="text-sm text-slate-700">
            Decimos que el modelo <TeX>A</TeX> <strong>simula</strong> al modelo <TeX>B</TeX> si
            existe un protocolo en <TeX>A</TeX> tal que, para cualquier protocolo <TeX>{'\\Pi_B'}</TeX>{' '}
            disenado para <TeX>B</TeX>, podemos construir un protocolo <TeX>{'\\Pi_A'}</TeX> en{' '}
            <TeX>A</TeX> que produce las mismas salidas que <TeX>{'\\Pi_B'}</TeX> para todas las
            entradas posibles.
          </p>
          <FormulaBox className="mt-2">
            <TeX block>{'A \\text{ simula } B \\implies \\text{Solvable}(B) \\subseteq \\text{Solvable}(A)'}</TeX>
          </FormulaBox>
        </Definition>

        <Definition title="Definicion 7.1.2 — Equivalencia de modelos">
          <p className="text-sm text-slate-700">
            Dos modelos <TeX>A</TeX> y <TeX>B</TeX> son <strong>computacionalmente equivalentes</strong>{' '}
            si <TeX>A</TeX> simula <TeX>B</TeX> y <TeX>B</TeX> simula <TeX>A</TeX>. En
            este caso, ambos modelos resuelven exactamente el mismo conjunto de tareas.
          </p>
          <FormulaBox className="mt-2">
            <TeX block>{'A \\equiv B \\iff \\text{Solvable}(A) = \\text{Solvable}(B)'}</TeX>
          </FormulaBox>
        </Definition>

        <Remark title="Analogia con reducciones en complejidad">
          <p>Las simulaciones en computacion distribuida son analogas a las reducciones en
            teoria de complejidad: si podemos reducir el problema B al problema A, entonces A es
            al menos tan dificil como B. De manera similar, si el modelo A simula al modelo B,
            entonces A es al menos tan poderoso como B.</p>
        </Remark>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">7.2 La Simulacion BG (Borowsky-Gafni)</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          La simulacion de Borowsky-Gafni (1993) es uno de los resultados mas profundos en
          computabilidad distribuida. Demuestra que el modelo <TeX>t</TeX>-resiliente con{' '}
          <TeX>n</TeX> procesos puede ser simulado por <TeX>{'t + 1'}</TeX> procesos wait-free.
        </p>

        <Theorem id="7.2.1" title="Simulacion BG (Borowsky-Gafni)">
          <p>
            Para cualquier tarea <TeX>T</TeX> y cualquier protocolo <TeX>{'\\Pi'}</TeX> que
            resuelve <TeX>T</TeX> de forma wait-free con <TeX>n</TeX> procesos, existe un
            protocolo <TeX>{'\\Pi\''}</TeX> que resuelve <TeX>T</TeX> de forma{' '}
            <TeX>t</TeX>-resiliente usando <TeX>{'t + 1'}</TeX> procesos.
          </p>
          <FormulaBox className="mt-2">
            <TeX block>{'\\text{WF}(n) \\text{ resuelve } T \\implies \\text{t-res}(t+1) \\text{ resuelve } T'}</TeX>
          </FormulaBox>
        </Theorem>

        <Definition title="Definicion 7.2.2 — Idea de la simulacion BG">
          <p className="text-sm text-slate-700">
            Los <TeX>{'t + 1'}</TeX> procesos reales (llamados <strong>simuladores</strong>)
            colaboran para simular los <TeX>n</TeX> procesos virtuales. Cada simulador ejecuta
            los pasos de todos los <TeX>n</TeX> procesos virtuales. La clave es un mecanismo
            de <strong>acuerdo seguro</strong> (safe agreement) que garantiza:
          </p>
          <ul className="list-disc pl-5 text-sm text-slate-700 mt-1 space-y-1">
            <li>Si un simulador falla, los demas pueden continuar simulando al proceso virtual.</li>
            <li>Todos los simuladores activos coinciden en los pasos que toma cada proceso virtual.</li>
            <li>Como a lo mas <TeX>t</TeX> simuladores fallan, al menos uno sobrevive y completa la simulacion.</li>
          </ul>
        </Definition>

        <Algorithm id="7.2.3" title="Estructura de la Simulacion BG">
          <p className="mb-2 text-yellow-300">{'// t+1 simuladores (s_0, ..., s_t) simulan n procesos virtuales (p_0, ..., p_{n-1})'}</p>
          <p className="mb-1"><span className="text-sky-400">Para cada simulador s_i:</span></p>
          <p className="pl-4 mb-1">Mantener estado local de los n procesos virtuales</p>
          <p className="pl-4 mb-1"><span className="text-pink-400">Repetir</span> hasta que algun p_j virtual decida:</p>
          <p className="pl-8 mb-1">Elegir el siguiente proceso virtual p_j a simular</p>
          <p className="pl-8 mb-1">Ejecutar el siguiente paso de p_j:</p>
          <p className="pl-12 mb-1">Si p_j escribe: publicar el valor en memoria compartida</p>
          <p className="pl-12 mb-1">Si p_j lee (snapshot):</p>
          <p className="pl-16 mb-1">Usar <span className="text-emerald-400">safe-agreement</span> entre simuladores</p>
          <p className="pl-16 mb-1">para acordar que valor ve p_j</p>
          <p className="pl-4 mb-1">Adoptar la decision de p_j como propia</p>
        </Algorithm>

        <Remark title="El rol del safe agreement">
          <p>El objeto de <strong>safe agreement</strong> es una version debilitada de consenso
            que es resoluble wait-free. Cada simulador propone un valor para el snapshot del
            proceso virtual. Si todos los simuladores activos participan, acuerdan un valor.
            Si un simulador falla durante el protocolo, los demas pueden adoptar cualquier valor
            consistente. Esto evita la imposibilidad de FLP porque relajamos el requerimiento
            de acuerdo cuando hay fallas concurrentes.</p>
        </Remark>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">7.3 Implicaciones de la Simulacion BG</h3>

        <Theorem id="7.3.1" title="Corolario principal de BG" variant="proposition">
          <p>
            Una tarea <TeX>T</TeX> para <TeX>n</TeX> procesos es resoluble{' '}
            <TeX>t</TeX>-resilientemente si y solo si es resoluble wait-free por{' '}
            <TeX>{'t + 1'}</TeX> procesos.
          </p>
          <FormulaBox className="mt-2">
            <TeX block>{'T \\in \\text{Solvable}_{t\\text{-res}}(n) \\iff T \\in \\text{Solvable}_{\\text{WF}}(t+1)'}</TeX>
          </FormulaBox>
        </Theorem>

        <Proof title="Demostracion." variant="proposition">
          <p>
            <strong>Direccion <TeX>{'\\Rightarrow'}</TeX>:</strong> Si <TeX>T</TeX> es resoluble{' '}
            <TeX>t</TeX>-resilientemente por <TeX>n</TeX> procesos, podemos ejecutar el protocolo
            con <TeX>{'t + 1'}</TeX> procesos wait-free: como a lo mas <TeX>t</TeX> fallan,
            al menos uno sobrevive, lo cual es exactamente wait-free con <TeX>{'t + 1'}</TeX>.
          </p>
          <p className="mt-2">
            <strong>Direccion <TeX>{'\\Leftarrow'}</TeX>:</strong> Si <TeX>T</TeX> es resoluble
            wait-free por <TeX>{'t + 1'}</TeX> procesos, la simulacion BG permite que{' '}
            <TeX>n</TeX> procesos <TeX>t</TeX>-resilientes simulen los <TeX>{'t + 1'}</TeX>{' '}
            procesos wait-free y obtengan el resultado.
          </p>
        </Proof>

        <Example title="Aplicacion: k-set agreement via BG" steps={[
          <div key="s1">
            <p><strong>Pregunta:</strong> Es resoluble 2-set agreement con <TeX>{'n = 5'}</TeX> procesos
              y <TeX>{'t = 1'}</TeX>?</p>
          </div>,
          <div key="s2">
            <p><strong>Reduccion via BG:</strong> Por el Teorema 7.3.1, esto equivale a preguntar si
              2-set agreement es resoluble wait-free con <TeX>{'t + 1 = 2'}</TeX> procesos.</p>
          </div>,
          <div key="s3">
            <p><strong>Respuesta:</strong> Con 2 procesos wait-free, 2-set agreement es trivial
              (cada proceso decide su propia entrada; hay a lo mas 2 valores distintos). Por lo
              tanto, <strong>si es resoluble</strong>.</p>
          </div>,
        ]} />

        <Remark title="Poder de la reduccion">
          <p>La simulacion BG reduce el estudio de la computabilidad <TeX>t</TeX>-resiliente
            al caso wait-free, que es topologicamente mas limpio. En lugar de analizar complejos
            de protocolo de <TeX>n</TeX> procesos con <TeX>t</TeX> fallas, basta estudiar
            complejos wait-free de <TeX>{'t + 1'}</TeX> procesos.</p>
        </Remark>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">7.4 Equivalencia Memoria Compartida y Paso de Mensajes</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          Otro resultado clasico de simulacion establece que los modelos de memoria compartida y
          paso de mensajes son computacionalmente equivalentes (bajo las condiciones apropiadas).
        </p>

        <Theorem id="7.4.1" title="Equivalencia SM - MP">
          <p>
            Para <TeX>n</TeX> procesos con fallas de crash, el modelo de{' '}
            <strong>memoria compartida</strong> (read/write) y el modelo de{' '}
            <strong>paso de mensajes</strong> (con canales confiables) son computacionalmente
            equivalentes. Resuelven exactamente el mismo conjunto de tareas.
          </p>
        </Theorem>

        <Proof title="Idea de las simulaciones." variant="theorem">
          <p>
            <strong>SM simula MP:</strong> Para simular el envio de un mensaje de <TeX>{'p_i'}</TeX>{' '}
            a <TeX>{'p_j'}</TeX>, el proceso <TeX>{'p_i'}</TeX> escribe el mensaje en una
            posicion de memoria compartida dedicada al canal <TeX>{'(i, j)'}</TeX>. El proceso{' '}
            <TeX>{'p_j'}</TeX> lee periodicamente esa posicion.
          </p>
          <p className="mt-2">
            <strong>MP simula SM:</strong> Para simular un registro compartido, cada proceso
            mantiene una copia local. Cuando <TeX>{'p_i'}</TeX> escribe, envia el nuevo valor
            a todos y espera <TeX>{'n - t'}</TeX> confirmaciones. Cuando <TeX>{'p_i'}</TeX>{' '}
            lee, consulta a todos y toma el valor con la marca de tiempo mas reciente entre
            las <TeX>{'n - t'}</TeX> respuestas recibidas. Con <TeX>{'n > 2t'}</TeX>, los
            quorums de escritura y lectura se intersectan, garantizando consistencia.
          </p>
        </Proof>

        <Remark title="Condicion sobre n y t">
          <p>La simulacion de memoria compartida sobre paso de mensajes requiere{' '}
            <TeX>{'n > 2t'}</TeX> (mayorias). En el modelo wait-free (<TeX>{'t = n - 1'}</TeX>),
            esto no se cumple, asi que la equivalencia es para <TeX>{'t < n/2'}</TeX>.
            Para <TeX>{'t \\ge n/2'}</TeX>, se necesitan objetos mas poderosos (como consenso)
            para la simulacion.</p>
        </Remark>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">7.5 Preservacion Topologica de las Simulaciones</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          Un aspecto fundamental de las simulaciones es que preservan las propiedades topologicas
          de los complejos de protocolo. Esto es lo que permite transferir resultados de
          imposibilidad entre modelos.
        </p>

        <Theorem id="7.5.1" title="Preservacion topologica">
          <p>
            Si el modelo <TeX>A</TeX> simula al modelo <TeX>B</TeX>, entonces el complejo de
            protocolo de <TeX>A</TeX> contiene (como subespacio) una copia topologicamente
            equivalente del complejo de protocolo de <TeX>B</TeX>. En particular, la simulacion
            preserva la conectividad:
          </p>
          <FormulaBox className="mt-2">
            <TeX block>{'\\text{conn}(\\mathcal{P}_A) \\ge \\text{conn}(\\mathcal{P}_B)'}</TeX>
          </FormulaBox>
        </Theorem>

        <Example title="Preservacion en la simulacion BG">
          <p>
            Cuando <TeX>{'t + 1'}</TeX> procesos wait-free simulan <TeX>n</TeX> procesos
            <TeX>t</TeX>-resilientes via BG, el complejo de protocolo de los simuladores
            (un complejo <TeX>t</TeX>-dimensional) produce un complejo de salida que es
            topologicamente equivalente al que producirian los <TeX>n</TeX> procesos
            <TeX>t</TeX>-resilientes. Las caras del complejo simulado corresponden exactamente
            a ejecuciones legales del modelo original.
          </p>
        </Example>

        <Definition title="Definicion 7.5.2 — Mapa de simulacion">
          <p className="text-sm text-slate-700">
            Un <strong>mapa de simulacion</strong> es un mapa simplicial{' '}
            <TeX>{'\\sigma: \\mathcal{P}_A \\to \\mathcal{P}_B'}</TeX> que asocia cada ejecucion
            del modelo <TeX>A</TeX> con la ejecucion correspondiente del modelo <TeX>B</TeX>{' '}
            que esta siendo simulada. Para que la simulacion sea correcta, <TeX>{'\\sigma'}</TeX>{' '}
            debe ser un mapa simplicial que preserve la estructura combinatoria del complejo.
          </p>
        </Definition>

        <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 p-4 rounded-lg mt-4">
          <h4 className="font-bold text-emerald-800 dark:text-emerald-300 mb-2 text-sm">Resumen de simulaciones clave:</h4>
          <div className="space-y-3">
            <div className="bg-white dark:bg-slate-800 p-3 rounded border border-slate-200 dark:border-slate-700">
              <h5 className="font-bold text-sm text-indigo-800 dark:text-indigo-300">BG Simulation</h5>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                <TeX>{'t+1'}</TeX> procesos WF simulan <TeX>n</TeX> procesos <TeX>t</TeX>-resilientes.
                Reduce <TeX>t</TeX>-resilencia a wait-freedom.
              </p>
            </div>
            <div className="bg-white dark:bg-slate-800 p-3 rounded border border-slate-200 dark:border-slate-700">
              <h5 className="font-bold text-sm text-indigo-800 dark:text-indigo-300">SM a MP</h5>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Memoria compartida simula paso de mensajes usando escrituras en registros compartidos
                como canales de comunicacion.
              </p>
            </div>
            <div className="bg-white dark:bg-slate-800 p-3 rounded border border-slate-200 dark:border-slate-700">
              <h5 className="font-bold text-sm text-indigo-800 dark:text-indigo-300">MP a SM</h5>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                Paso de mensajes simula memoria compartida usando quorums de mayoria.
                Requiere <TeX>{'n > 2t'}</TeX>.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">Simulador: Simulacion BG</h3>
        <BGSimulationSim />
      </Section>

      <StudyQuestions title="Preguntas de Estudio — Capitulo 7" questions={[
        {
          type: 'conceptual',
          question: <span>Explica por que la simulacion BG implica que el estudio de la computabilidad <TeX>t</TeX>-resiliente se reduce al caso wait-free.</span>,
          answer: <span>La simulacion BG muestra que una tarea es resoluble <TeX>t</TeX>-resilientemente por <TeX>n</TeX> procesos si y solo si es resoluble wait-free por <TeX>{'t+1'}</TeX> procesos. Esto significa que para determinar que es computable en el modelo <TeX>t</TeX>-resiliente, basta estudiar el modelo wait-free con un numero apropiado de procesos. Los resultados de imposibilidad wait-free se transfieren directamente, y los algoritmos wait-free se implementan via la simulacion inversa.</span>,
        },
        {
          type: 'proof',
          question: <span>Describe como la simulacion de memoria compartida sobre paso de mensajes usa quorums para garantizar consistencia.</span>,
          answer: <span>Cada escritura se difunde a todos los procesos y espera confirmacion de al menos <TeX>{'n - t'}</TeX> procesos (un quorum de escritura). Cada lectura consulta a al menos <TeX>{'n - t'}</TeX> procesos y toma el valor mas reciente. Como <TeX>{'(n-t) + (n-t) = 2(n-t) > n'}</TeX> (cuando <TeX>{'n > 2t'}</TeX>), cualquier quorum de lectura se intersecta con cualquier quorum de escritura. Esto garantiza que toda lectura ve al menos una copia actualizada del valor mas reciente escrito.</span>,
        },
        {
          type: 'conceptual',
          question: <span>Por que es importante que las simulaciones preserven las propiedades topologicas del complejo de protocolo?</span>,
          answer: <span>La solubilidad de tareas en computacion distribuida depende de propiedades topologicas del complejo de protocolo (conectividad, homologia, etc.). Si una simulacion no preservara estas propiedades, un algoritmo que funciona en el modelo original podria fallar en el modelo simulado, o un resultado de imposibilidad podria no transferirse. La preservacion topologica garantiza que simular es equivalente a computar: los mismos argumentos de imposibilidad aplican en ambos modelos, y los algoritmos se transfieren correctamente.</span>,
        },
      ]} />
    </Chapter>
  )
}
