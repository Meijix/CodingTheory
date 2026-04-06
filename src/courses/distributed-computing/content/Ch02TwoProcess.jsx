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

function ConsensusGraphSim() {
  const [task, setTask] = useState('consensus')

  const nodeStyle = (color, label) => ({
    color,
    label,
  })

  const consensusInput = [
    { id: 'p0_0', label: '(0,0)', color: 'bg-rose-500', x: 0 },
    { id: 'p0_1', label: '(0,1)', color: 'bg-rose-500', x: 2 },
    { id: 'p1_0', label: '(1,0)', color: 'bg-sky-500', x: 1 },
    { id: 'p1_1', label: '(1,1)', color: 'bg-sky-500', x: 3 },
  ]
  const consensusInputEdges = [
    ['p0_0', 'p1_0'], ['p0_0', 'p1_1'], ['p0_1', 'p1_0'], ['p0_1', 'p1_1'],
  ]
  const consensusOutput = [
    { id: 'o0_0', label: '(0,0)', color: 'bg-rose-500', x: 0 },
    { id: 'o1_0', label: '(1,0)', color: 'bg-sky-500', x: 1 },
    { id: 'o0_1', label: '(0,1)', color: 'bg-rose-500', x: 3 },
    { id: 'o1_1', label: '(1,1)', color: 'bg-sky-500', x: 4 },
  ]
  const consensusOutputEdges = [
    ['o0_0', 'o1_0'], ['o0_1', 'o1_1'],
  ]

  const approxInput = [
    { id: 'a0_0', label: '(0,0.0)', color: 'bg-rose-500', x: 0 },
    { id: 'a0_1', label: '(0,1.0)', color: 'bg-rose-500', x: 2 },
    { id: 'a1_0', label: '(1,0.0)', color: 'bg-sky-500', x: 1 },
    { id: 'a1_1', label: '(1,1.0)', color: 'bg-sky-500', x: 3 },
  ]
  const approxInputEdges = [
    ['a0_0', 'a1_0'], ['a0_0', 'a1_1'], ['a0_1', 'a1_0'], ['a0_1', 'a1_1'],
  ]
  const approxOutput = [
    { id: 'b0_0', label: '(0,0.0)', color: 'bg-rose-500', x: 0 },
    { id: 'b1_0', label: '(1,0.0)', color: 'bg-sky-500', x: 1 },
    { id: 'b0_m', label: '(0,0.5)', color: 'bg-rose-500', x: 2 },
    { id: 'b1_m', label: '(1,0.5)', color: 'bg-sky-500', x: 3 },
    { id: 'b0_1', label: '(0,1.0)', color: 'bg-rose-500', x: 4 },
    { id: 'b1_1', label: '(1,1.0)', color: 'bg-sky-500', x: 5 },
  ]
  const approxOutputEdges = [
    ['b0_0', 'b1_0'], ['b0_0', 'b1_m'], ['b0_m', 'b1_0'], ['b0_m', 'b1_m'], ['b0_m', 'b1_1'], ['b0_1', 'b1_m'], ['b0_1', 'b1_1'],
  ]

  const inputNodes = task === 'consensus' ? consensusInput : approxInput
  const inputEdges = task === 'consensus' ? consensusInputEdges : approxInputEdges
  const outputNodes = task === 'consensus' ? consensusOutput : approxOutput
  const outputEdges = task === 'consensus' ? consensusOutputEdges : approxOutputEdges

  function renderGraph(nodes, edges, label) {
    const maxX = Math.max(...nodes.map(n => n.x))
    const width = maxX + 1
    return (
      <div>
        <h5 className="text-xs font-bold text-slate-600 dark:text-slate-400 mb-2 text-center">{label}</h5>
        <div className="relative" style={{ height: '80px' }}>
          {/* edges */}
          <svg className="absolute inset-0 w-full h-full" viewBox={`-0.5 -0.5 ${width + 1} 2`} preserveAspectRatio="xMidYMid meet">
            {edges.map(([a, b], i) => {
              const na = nodes.find(n => n.id === a)
              const nb = nodes.find(n => n.id === b)
              return (
                <line
                  key={i}
                  x1={na.x + 0.5}
                  y1={0.8}
                  x2={nb.x + 0.5}
                  y2={0.8}
                  stroke="currentColor"
                  className="text-slate-400 dark:text-slate-500"
                  strokeWidth="0.05"
                />
              )
            })}
          </svg>
          {/* nodes */}
          <div className="relative flex justify-around items-center h-full" style={{ maxWidth: `${width * 70}px`, margin: '0 auto' }}>
            {nodes.map(n => (
              <div key={n.id} className="flex flex-col items-center z-10">
                <div className={`w-6 h-6 rounded-full ${n.color} border-2 border-white dark:border-slate-900`} />
                <span className="text-xs mt-1 text-slate-700 dark:text-slate-300 font-mono whitespace-nowrap">{n.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  const isConsensus = task === 'consensus'

  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-4 my-6">
      <h4 className="font-bold text-emerald-700 dark:text-emerald-400 mb-3 text-sm">
        Simulador Interactivo: Grafos de Entrada/Salida para 2 Procesos
      </h4>

      <div className="flex items-center gap-3 mb-4">
        <label className="text-sm text-slate-700 dark:text-slate-300 font-medium">Tarea:</label>
        <select
          value={task}
          onChange={e => setTask(e.target.value)}
          className="px-3 py-1.5 rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-sm text-slate-700 dark:text-slate-300"
        >
          <option value="consensus">Consenso binario</option>
          <option value="approximate">Acuerdo aproximado</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div className="bg-slate-50 dark:bg-slate-900/50 rounded p-3 border border-slate-200 dark:border-slate-700">
          {renderGraph(inputNodes, inputEdges, 'Grafo de Entrada (I)')}
          <p className="text-xs text-center text-slate-500 dark:text-slate-400 mt-2">
            <span className="inline-block w-3 h-3 rounded-full bg-rose-500 align-middle mr-1" /> P0 &nbsp;
            <span className="inline-block w-3 h-3 rounded-full bg-sky-500 align-middle mr-1" /> P1
          </p>
          <p className="text-xs text-center text-emerald-700 dark:text-emerald-400 mt-1 font-medium">Conexo</p>
        </div>
        <div className="bg-slate-50 dark:bg-slate-900/50 rounded p-3 border border-slate-200 dark:border-slate-700">
          {renderGraph(outputNodes, outputEdges, 'Grafo de Salida (O)')}
          <p className="text-xs text-center text-slate-500 dark:text-slate-400 mt-2">
            {isConsensus ? 'Dos componentes: decision 0 y decision 1' : 'Una componente conexa: valores cercanos se conectan'}
          </p>
          <p className={`text-xs text-center mt-1 font-medium ${isConsensus ? 'text-red-600 dark:text-red-400' : 'text-emerald-700 dark:text-emerald-400'}`}>
            {isConsensus ? 'Disconexo (2 componentes)' : 'Conexo'}
          </p>
        </div>
      </div>

      <div className={`p-3 rounded text-sm ${
        isConsensus
          ? 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-300'
          : 'bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300'
      }`}>
        {isConsensus ? (
          <>
            <strong>Imposible:</strong> El grafo de entrada es conexo pero el de salida es disconexo.
            Ningun mapa simplicial puede enviar un grafo conexo a un grafo disconexo respetando la
            validez (entrada (0,0) debe ir a componente 0 y entrada (1,1) a componente 1).
            Cualquier subdivision del grafo de entrada sigue siendo conexa.
          </>
        ) : (
          <>
            <strong>Resoluble:</strong> El grafo de salida es conexo. Despues de suficientes rondas de
            subdivision, las vistas de los procesos estan suficientemente cerca para mapear al grafo
            de salida respetando que las decisiones difieran en menos de epsilon.
          </>
        )}
      </div>
    </div>
  )
}

export default function Ch02TwoProcess() {
  return (
    <Chapter title="Capítulo 2: Sistemas de Dos Procesos">

      {/* ===== 2.1 TEORÍA ELEMENTAL DE GRAFOS ===== */}
      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">2.1 Teoría Elemental de Grafos</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          El caso de dos procesos es el punto de partida natural para la teoría topológica del cómputo
          distribuido. Aquí los complejos simpliciales se reducen a <strong>grafos</strong> (complejos
          simpliciales de dimensión 1), lo cual permite desarrollar la intuición antes de generalizar.
        </p>

        <div className="space-y-4">
          <Definition title="Definición 2.1.1 — Grafo">
            <p className="text-sm text-slate-700">
              Un <strong>grafo</strong> <TeX>{'G = (V, E)'}</TeX> consiste en un conjunto finito de
              vértices <TeX>V</TeX> y un conjunto de aristas <TeX>{'E \\subseteq \\binom{V}{2}'}</TeX>.
              Un grafo es un complejo simplicial de dimensión a lo más 1: los vértices son 0-símplices
              y las aristas son 1-símplices.
            </p>
          </Definition>

          <Definition title="Definición 2.1.2 — Grafo cromático">
            <p className="text-sm text-slate-700">
              Un <strong>grafo cromático</strong> es un grafo <TeX>{'G = (V, E)'}</TeX> junto con una
              función de coloración <TeX>{'\\chi: V \\to \\{0, 1\\}'}</TeX> (los nombres de los dos
              procesos) tal que cada arista <TeX>{'\\{u, v\\} \\in E'}</TeX> satisface{' '}
              <TeX>{'\\chi(u) \\neq \\chi(v)'}</TeX>. Es decir, cada arista conecta vértices de
              colores distintos. Los vértices de color <TeX>i</TeX> representan las posibles vistas
              locales del proceso <TeX>i</TeX>.
            </p>
          </Definition>

          <Definition title="Definición 2.1.3 — Mapa simplicial">
            <p className="text-sm text-slate-700">
              Un <strong>mapa simplicial</strong> <TeX>{'\\mu: G \\to H'}</TeX> entre grafos cromáticos
              es una función sobre vértices <TeX>{'\\mu: V(G) \\to V(H)'}</TeX> que:
            </p>
            <ol className="list-decimal pl-5 text-sm text-slate-700 mt-1 space-y-1">
              <li>Preserva color: <TeX>{'\\chi_H(\\mu(v)) = \\chi_G(v)'}</TeX> para todo vértice <TeX>v</TeX>.</li>
              <li>Preserva aristas: si <TeX>{'\\{u, v\\} \\in E(G)'}</TeX>, entonces <TeX>{'\\mu(u) = \\mu(v)'}</TeX> o{' '}
                <TeX>{'\\{\\mu(u), \\mu(v)\\} \\in E(H)'}</TeX>.</li>
            </ol>
          </Definition>

          <Definition title="Definición 2.1.4 — Carrier map">
            <p className="text-sm text-slate-700">
              Un <strong>carrier map</strong> <TeX>{'\\Xi: G \\to 2^H'}</TeX> asigna a cada símplice
              de <TeX>G</TeX> un subgrafo de <TeX>H</TeX>. Formalmente, a cada vértice <TeX>v</TeX> le
              asigna un subgrafo <TeX>{'\\Xi(v) \\subseteq H'}</TeX> y a cada arista <TeX>{'\\{u,v\\}'}</TeX> un
              subgrafo <TeX>{'\\Xi(\\{u,v\\})'}</TeX> tal que <TeX>{'\\Xi(u) \\cup \\Xi(v) \\subseteq \\Xi(\\{u,v\\})'}</TeX>.
              Un carrier map es <strong>rígido</strong> si la inclusión es igualdad.
            </p>
          </Definition>

          <Remark title="Grafos como complejos simpliciales 1-dimensionales">
            <p>
              Cuando trabajamos con dos procesos, toda la maquinaria topológica se simplifica:
              un complejo simplicial de dimensión 1 es simplemente un grafo. Los símplices de
              dimensión 0 son vértices y los de dimensión 1 son aristas. La <em>conectividad</em> del
              grafo captura toda la información topológica relevante.
            </p>
          </Remark>
        </div>
      </Section>

      {/* ===== 2.2 TAREAS ===== */}
      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">2.2 Tareas para Dos Procesos</h3>

        <div className="space-y-4">
          <Definition title="Definición 2.2.1 — Tarea para dos procesos">
            <p className="text-sm text-slate-700">
              Una <strong>tarea</strong> para dos procesos es una tripleta{' '}
              <TeX>{'(\\mathcal{I}, \\mathcal{O}, \\Delta)'}</TeX> donde:
            </p>
            <ul className="list-disc pl-5 text-sm text-slate-700 mt-1 space-y-1">
              <li><TeX>{'\\mathcal{I}'}</TeX> es un grafo cromático de <strong>entradas</strong>.</li>
              <li><TeX>{'\\mathcal{O}'}</TeX> es un grafo cromático de <strong>salidas</strong>.</li>
              <li><TeX>{'\\Delta: \\mathcal{I} \\to 2^{\\mathcal{O}}'}</TeX> es un carrier map que especifica,
                para cada configuración de entrada, qué configuraciones de salida son legales.</li>
            </ul>
          </Definition>

          <Example title="Ejemplo 2.2.2 — Ataque coordinado como tarea" steps={[
            <div key="s1">
              <p><strong>Grafo de entrada <TeX>{'\\mathcal{I}'}</TeX>:</strong> Cada proceso tiene una entrada
                en <TeX>{'\\{0, 1\\}'}</TeX> (atacar o no). Los vértices son <TeX>{'(i, v)'}</TeX> donde{' '}
                <TeX>{'i \\in \\{0,1\\}'}</TeX> es el proceso y <TeX>{'v \\in \\{0,1\\}'}</TeX> la entrada.
                Las aristas conectan pares con entradas posiblemente distintas.</p>
            </div>,
            <div key="s2">
              <p><strong>Grafo de salida <TeX>{'\\mathcal{O}'}</TeX>:</strong> Ambos procesos deben decidir el
                mismo valor. Hay dos aristas: <TeX>{'\\{(0,0), (1,0)\\}'}</TeX> (ambos deciden 0) y{' '}
                <TeX>{'\\{(0,1), (1,1)\\}'}</TeX> (ambos deciden 1). El grafo es <strong>disconexo</strong>.</p>
            </div>,
            <div key="s3">
              <p><strong>Carrier map <TeX>{'\\Delta'}</TeX>:</strong> Si ambos tienen entrada 0, solo pueden
                decidir 0. Si ambos tienen entrada 1, solo pueden decidir 1. Si tienen entradas distintas,
                pueden decidir 0 o 1 (pero ambos lo mismo).</p>
            </div>,
          ]} />

          <Definition title="Definición 2.2.3 — Consenso binario">
            <p className="text-sm text-slate-700">
              En el problema de <strong>consenso binario</strong>, cada proceso <TeX>{'p_i'}</TeX> tiene
              una entrada <TeX>{'x_i \\in \\{0, 1\\}'}</TeX> y debe producir una salida{' '}
              <TeX>{'y_i \\in \\{0, 1\\}'}</TeX> tal que:
            </p>
            <ul className="list-disc pl-5 text-sm text-slate-700 mt-1 space-y-1">
              <li><strong>Acuerdo:</strong> <TeX>{'y_0 = y_1'}</TeX>.</li>
              <li><strong>Validez:</strong> Si <TeX>{'x_0 = x_1 = v'}</TeX>, entonces <TeX>{'y_0 = y_1 = v'}</TeX>.</li>
              <li><strong>Terminación:</strong> Todo proceso correcto decide eventualmente.</li>
            </ul>
            <p className="text-sm text-slate-700 mt-2">
              El grafo de salida <TeX>{'\\mathcal{O}'}</TeX> tiene dos componentes conexas (una para decisión 0,
              otra para decisión 1), mientras que el grafo de entrada <TeX>{'\\mathcal{I}'}</TeX> es conexo.
            </p>
          </Definition>

          <Definition title="Definición 2.2.4 — Acuerdo aproximado (ε-agreement)">
            <p className="text-sm text-slate-700">
              En el <strong>acuerdo aproximado</strong> con parámetro <TeX>{'\\varepsilon > 0'}</TeX>,
              cada proceso <TeX>{'p_i'}</TeX> recibe <TeX>{'x_i \\in [0,1]'}</TeX> y produce{' '}
              <TeX>{'y_i \\in [0,1]'}</TeX> tal que:
            </p>
            <ul className="list-disc pl-5 text-sm text-slate-700 mt-1 space-y-1">
              <li><strong>Acuerdo:</strong> <TeX>{'|y_0 - y_1| < \\varepsilon'}</TeX>.</li>
              <li><strong>Validez:</strong> <TeX>{'\\min(x_0, x_1) \\leq y_i \\leq \\max(x_0, x_1)'}</TeX>.</li>
            </ul>
          </Definition>
        </div>
      </Section>

      {/* ===== 2.3 MODELOS DE COMPUTACIÓN ===== */}
      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">2.3 Modelos de Computación</h3>

        <div className="space-y-4">
          <Definition title="Definición 2.3.1 — Grafo de protocolo">
            <p className="text-sm text-slate-700">
              Dado un protocolo <TeX>{'\\Pi'}</TeX> y un grafo de entrada <TeX>{'\\mathcal{I}'}</TeX>,
              el <strong>grafo de protocolo</strong> <TeX>{'\\mathcal{P}(\\Pi, \\mathcal{I})'}</TeX> es
              el grafo cromático cuyos vértices son las posibles vistas finales de cada proceso, y cuyas
              aristas conectan pares de vistas que ocurren en la misma ejecución.
            </p>
          </Definition>

          <Definition title="Definición 2.3.2 — Paso de mensajes alternante">
            <p className="text-sm text-slate-700">
              En el modelo de <strong>paso de mensajes alternante</strong> para dos procesos, en cada
              ronda los procesos intercambian mensajes, pero los mensajes pueden perderse. Una ejecución
              de <TeX>r</TeX> rondas se describe por un string <TeX>{'s \\in \\{0, 1, 01\\}^r'}</TeX>: en
              cada ronda, el mensaje de <TeX>{'p_0'}</TeX> llega (<TeX>0</TeX>), el de{' '}
              <TeX>{'p_1'}</TeX> llega (<TeX>1</TeX>), o ambos llegan (<TeX>01</TeX>).
            </p>
          </Definition>

          <Definition title="Definición 2.3.3 — Immediate snapshot (lectura-escritura)">
            <p className="text-sm text-slate-700">
              En el modelo de <strong>immediate snapshot</strong>, cada proceso ejecuta{' '}
              <TeX>{'\\texttt{write}(x_i)'}</TeX> seguido de <TeX>{'\\texttt{snapshot}()'}</TeX> de
              forma atómica. En una ronda, los procesos se dividen en grupos concurrentes: un grupo
              escribe primero y luego el otro. El resultado es que cada proceso ve su propio valor
              más los valores de procesos que escribieron antes o concurrentemente.
            </p>
          </Definition>

          <Remark title="Equivalencia de modelos">
            <p>
              Para dos procesos, todos estos modelos producen grafos de protocolo con la misma estructura
              topológica (homeomorfos). La diferencia es solo en el nivel de detalle de la simulación.
              Lo crucial es que después de <TeX>r</TeX> rondas, el grafo de protocolo es una{' '}
              <strong>subdivisión</strong> del grafo de entrada.
            </p>
          </Remark>

          <Example title="Ejemplo 2.3.4 — Protocolo de 1 ronda con immediate snapshot">
            <p>
              Dos procesos <TeX>{'p_0'}</TeX> y <TeX>{'p_1'}</TeX> con entradas <TeX>{'x_0, x_1'}</TeX>.
              En una ronda de immediate snapshot hay tres ejecuciones posibles:
            </p>
            <ul className="list-disc pl-5 text-sm text-slate-700 mt-2 space-y-1">
              <li><TeX>{'p_0'}</TeX> escribe primero: <TeX>{'p_0'}</TeX> ve solo <TeX>{'\\{x_0\\}'}</TeX>,
                luego <TeX>{'p_1'}</TeX> ve <TeX>{'\\{x_0, x_1\\}'}</TeX>.</li>
              <li><TeX>{'p_1'}</TeX> escribe primero: <TeX>{'p_1'}</TeX> ve solo <TeX>{'\\{x_1\\}'}</TeX>,
                luego <TeX>{'p_0'}</TeX> ve <TeX>{'\\{x_0, x_1\\}'}</TeX>.</li>
              <li>Ambos concurrentes: ambos ven <TeX>{'\\{x_0, x_1\\}'}</TeX>.</li>
            </ul>
            <p className="mt-2 text-sm text-slate-700">
              El grafo de protocolo para una arista de entrada se subdivide en un camino con 3 aristas:
              esto es la <strong>subdivisión cromática estándar</strong> de una arista.
            </p>
          </Example>
        </div>
      </Section>

      {/* ===== 2.4 ACUERDO APROXIMADO ===== */}
      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">2.4 Acuerdo Aproximado</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          A diferencia del consenso, el acuerdo aproximado sí es resoluble para dos procesos. La
          clave es que no se exige que las salidas coincidan exactamente, sino que estén a
          distancia menor que <TeX>{'\\varepsilon'}</TeX>.
        </p>

        <Algorithm id="2.4.1" title="Algoritmo iterativo de acuerdo aproximado">
          <div className="space-y-1">
            <p><span className="text-blue-400">Entrada:</span> <span className="text-green-400">Cada proceso <TeX>{'p_i'}</TeX> tiene valor <TeX>{'x_i \\in [0,1]'}</TeX></span></p>
            <p><span className="text-blue-400">Parámetro:</span> <span className="text-green-400"><TeX>{'\\varepsilon > 0'}</TeX></span></p>
            <p className="mt-2">1. <span className="text-yellow-300">Repetir</span> durante <TeX>{'r = \\lceil \\log_2(1/\\varepsilon) \\rceil + 1'}</TeX> rondas:</p>
            <p className="pl-4">a. Ejecutar immediate snapshot con valor actual <TeX>{'v_i'}</TeX>.</p>
            <p className="pl-4">b. Sea <TeX>{'S_i'}</TeX> el snapshot obtenido por <TeX>{'p_i'}</TeX>.</p>
            <p className="pl-4">c. Actualizar: <TeX>{'v_i \\leftarrow \\text{promedio de los valores en } S_i'}</TeX>.</p>
            <p className="mt-2">2. Decidir <TeX>{'y_i = v_i'}</TeX>.</p>
          </div>
        </Algorithm>

        <Theorem id="2.4.2" title="Convergencia del acuerdo aproximado">
          <p>
            El algoritmo iterativo resuelve el acuerdo aproximado con parámetro <TeX>{'\\varepsilon'}</TeX> en{' '}
            <TeX>{'r = \\lceil \\log_2(1/\\varepsilon) \\rceil + 1'}</TeX> rondas para dos procesos.
          </p>
        </Theorem>

        <Proof title="Demostración." variant="proposition">
          <p>
            Sea <TeX>{'D_r = |v_0^{(r)} - v_1^{(r)}|'}</TeX> la diferencia de valores después de la ronda{' '}
            <TeX>r</TeX>. Inicialmente <TeX>{'D_0 = |x_0 - x_1| \\leq 1'}</TeX>. En cada ronda, si ambos
            procesos se ven mutuamente, <TeX>{'D_{r+1} = 0'}</TeX>. Si solo uno ve al otro, el que ve a ambos
            toma el promedio, y el otro mantiene su valor, así <TeX>{'D_{r+1} \\leq D_r / 2'}</TeX>. En el
            peor caso, <TeX>{'D_r \\leq D_0 / 2^r \\leq 1/2^r'}</TeX>. Para <TeX>{'r \\geq \\lceil \\log_2(1/\\varepsilon) \\rceil + 1'}</TeX>,
            tenemos <TeX>{'D_r < \\varepsilon'}</TeX>.
          </p>
          <p className="mt-2">
            <strong>Validez:</strong> En cada ronda, cada proceso toma un promedio de valores en el rango{' '}
            <TeX>{'[\\min(x_0, x_1), \\max(x_0, x_1)]'}</TeX>, así que los valores nunca salen de ese intervalo.
          </p>
        </Proof>
      </Section>

      {/* ===== 2.5 TEOREMA DE RESOLUBILIDAD ===== */}
      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">2.5 El Teorema de Resolubilidad para Dos Procesos</h3>

        <p className="mb-3 text-slate-700 dark:text-slate-300">
          El resultado central de este capítulo caracteriza exactamente cuáles tareas son resolubles
          para dos procesos. La herramienta clave es la <strong>subdivisión</strong> del grafo de
          entrada que el protocolo induce.
        </p>

        <Definition title="Definición 2.5.1 — Subdivisión de un grafo">
          <p className="text-sm text-slate-700">
            Una <strong>subdivisión</strong> de un grafo <TeX>G</TeX> se obtiene reemplazando cada arista por
            un camino finito. La <strong>subdivisión cromática estándar</strong>{' '}
            <TeX>{'\\text{Ch}(G)'}</TeX> reemplaza cada arista <TeX>{'\\{u, v\\}'}</TeX> por un camino de 3
            aristas con dos nuevos vértices intermedios. Después de <TeX>r</TeX> rondas, el grafo de
            protocolo es <TeX>{'\\text{Ch}^r(\\mathcal{I})'}</TeX>.
          </p>
        </Definition>

        <Theorem id="2.5.2" title="Teorema de resolubilidad para dos procesos">
          <FormulaBox>
            <p className="text-center">
              Una tarea <TeX>{'(\\mathcal{I}, \\mathcal{O}, \\Delta)'}</TeX> es resoluble por dos procesos
              si y solo si existe un entero <TeX>{'r \\geq 0'}</TeX> y un mapa simplicial que preserva
              colores
            </p>
            <p className="text-center mt-2">
              <TeX>{'\\delta: \\text{Ch}^r(\\mathcal{I}) \\to \\mathcal{O}'}</TeX>
            </p>
            <p className="text-center mt-2">
              tal que para todo símplice <TeX>{'\\sigma \\in \\mathcal{I}'}</TeX>,{' '}
              <TeX>{'\\delta(\\text{Ch}^r(\\sigma)) \\subseteq \\Delta(\\sigma)'}</TeX>.
            </p>
          </FormulaBox>
        </Theorem>

        <Proof title="Demostración (idea)." variant="proposition">
          <p>
            <strong>(⇒)</strong> Si la tarea es resoluble, existe un protocolo de <TeX>r</TeX> rondas y
            un mapa de decisión <TeX>{'\\delta'}</TeX>. El grafo de protocolo después de <TeX>r</TeX> rondas
            es isomorfo a <TeX>{'\\text{Ch}^r(\\mathcal{I})'}</TeX>. El mapa de decisión es simplicial (cada
            proceso decide basándose en su vista local) y respeta el carrier map.
          </p>
          <p className="mt-2">
            <strong>(⇐)</strong> Si existe tal mapa simplicial <TeX>{'\\delta'}</TeX>, construimos el protocolo:
            ejecutar <TeX>r</TeX> rondas de immediate snapshot. Cada proceso identifica su vértice en{' '}
            <TeX>{'\\text{Ch}^r(\\mathcal{I})'}</TeX> y aplica <TeX>{'\\delta'}</TeX> para decidir.
          </p>
        </Proof>

        <Example title="Ejemplo 2.5.3 — Imposibilidad del consenso para 2 procesos" steps={[
          <div key="s1">
            <p><strong>El grafo de entrada <TeX>{'\\mathcal{I}'}</TeX>:</strong> Un camino con 3 aristas (entradas{' '}
              <TeX>{'(0,0)'}</TeX>, <TeX>{'(0,1)'}</TeX>/<TeX>{'(1,0)'}</TeX>, <TeX>{'(1,1)'}</TeX>). Es un grafo <strong>conexo</strong>.</p>
          </div>,
          <div key="s2">
            <p><strong>El grafo de salida <TeX>{'\\mathcal{O}'}</TeX>:</strong> Dos aristas aisladas: <TeX>{'\\{(0,0), (1,0)\\}'}</TeX> y{' '}
              <TeX>{'\\{(0,1), (1,1)\\}'}</TeX>. Es un grafo <strong>disconexo</strong> con 2 componentes.</p>
          </div>,
          <div key="s3">
            <p><strong>¿Por qué es imposible?</strong> Cualquier subdivisión <TeX>{'\\text{Ch}^r(\\mathcal{I})'}</TeX> sigue
              siendo un grafo conexo (subdividir aristas no desconecta). Un mapa simplicial de un grafo conexo a un grafo
              disconexo tendría que enviar todo a una sola componente. Pero la validez exige que si ambos
              empiezan con 0, decidan 0 (primera componente) y si ambos empiezan con 1, decidan 1 (segunda
              componente). <strong>Contradicción.</strong></p>
          </div>,
        ]} />

        <Remark title="La intuición topológica">
          <p>
            El argumento de imposibilidad del consenso es fundamentalmente topológico: un mapa continuo
            (simplicial) de un espacio conexo no puede enviar distintos puntos a distintas componentes
            conexas del espacio de salida si esos puntos están en la misma componente del dominio.
            Esto se generaliza en dimensiones superiores: para <TeX>{'n+1'}</TeX> procesos, el
            análogo es que no existe mapa continuo del disco <TeX>{'D^n'}</TeX> a su frontera{' '}
            <TeX>{'S^{n-1}'}</TeX> que fije la frontera (teorema de no retracción de Borsuk).
          </p>
        </Remark>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">Simulador: Grafos de Consenso para 2 Procesos</h3>
        <ConsensusGraphSim />
      </Section>

      <StudyQuestions title="Preguntas de Estudio — Capítulo 2" questions={[
        {
          type: 'conceptual',
          question: <span>¿Qué es un grafo cromático y por qué es el modelo natural para dos procesos?</span>,
          answer: <span>Un grafo cromático es un grafo bipartito donde los vértices están coloreados con el identificador del proceso (0 o 1), y cada arista conecta vértices de distinto color. Es natural porque cada arista representa una ejecución completa: los dos extremos son las vistas locales de los dos procesos en esa ejecución.</span>,
        },
        {
          type: 'proof',
          question: <span>Explica por qué el acuerdo aproximado es resoluble pero el consenso no para dos procesos.</span>,
          answer: <span>El consenso requiere mapear un grafo conexo (entrada) a un grafo disconexo (salida), lo cual es imposible con un mapa simplicial. El acuerdo aproximado tiene un grafo de salida <em>conexo</em>: las salidas válidas para entradas cercanas se solapan, formando un grafo sin "huecos". El algoritmo iterativo de promedios reduce la distancia entre valores por un factor de 2 en cada ronda, convergiendo en <TeX>{'O(\\log(1/\\varepsilon))'}</TeX> rondas.</span>,
        },
        {
          type: 'conceptual',
          question: <span>¿Qué papel juega la subdivisión cromática estándar en el teorema de resolubilidad?</span>,
          answer: <span>La subdivisión cromática estándar <TeX>{'\\text{Ch}^r(\\mathcal{I})'}</TeX> es exactamente el grafo de protocolo después de <TeX>r</TeX> rondas de immediate snapshot. El teorema dice que una tarea es resoluble si y solo si existe un <TeX>r</TeX> tal que podamos definir un mapa simplicial (decisión) desde esta subdivisión al grafo de salida respetando el carrier map. Es la conexión precisa entre el modelo operacional y el modelo combinatorio.</span>,
        },
        {
          type: 'proof',
          question: <span>¿Por qué subdividir un grafo conexo siempre produce un grafo conexo?</span>,
          answer: <span>La subdivisión reemplaza cada arista por un camino finito. Si dos vértices estaban conectados por un camino en el grafo original, en la subdivisión siguen conectados: cada arista del camino original se reemplaza por un camino más fino, y la concatenación de esos caminos finos conecta los mismos vértices. Por lo tanto, la conectividad se preserva bajo subdivisión.</span>,
        },
      ]} />
    </Chapter>
  )
}
