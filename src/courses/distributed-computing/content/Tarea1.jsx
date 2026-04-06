import Chapter from '@/platform/components/Chapter'
import Section from '@/platform/components/Section'
import Definition from '@/platform/components/Definition'
import Theorem from '@/platform/components/Theorem'
import Proof from '@/platform/components/Proof'
import LoveGraph from '@/courses/distributed-computing/simulators/LoveGraph'
import ProtocolSubdivision from '@/courses/distributed-computing/simulators/ProtocolSubdivision'
import FlowerAlgorithm from '@/courses/distributed-computing/simulators/FlowerAlgorithm'
import BirthdayPuzzle from '@/courses/distributed-computing/simulators/BirthdayPuzzle'
import Remark from '@/platform/components/Remark'
import Example from '@/platform/components/Example'
import Algorithm from '@/platform/components/Algorithm'
import FormulaBox from '@/platform/components/FormulaBox'
import TeX from '@/platform/components/TeX'

export default function Tarea1() {
  return (
    <Chapter title="Tarea 1: Grafos de Entrada, Protocolos y Conocimiento">

      {/* === EJERCICIO 1 === */}
      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">Ejercicio 1: Grafo de Entrada — Intensidades de Amor</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          Dos agentes A y B se aman con intensidades <TeX>a</TeX> y <TeX>b</TeX> respectivamente, donde{' '}
          <TeX>{'a, b \\in \\{0, 1, \\ldots, M\\}'}</TeX>. Dibuja la gráfica de entrada.
        </p>

        <Definition title="Configuración de entrada">
          <p className="text-sm text-slate-700">
            Cada vértice del grafo de entrada representa un par <TeX>{'(a, b)'}</TeX> donde <TeX>a</TeX> es
            la intensidad con que A ama a B y <TeX>b</TeX> es la intensidad con que B ama a A.
            Los vértices se colorean: <strong>negro</strong> para A (primera coordenada) y{' '}
            <strong>blanco</strong> para B (segunda coordenada).
          </p>
        </Definition>

        <Example title="Construcción del grafo para M general" steps={[
          <div key="s1">
            <p><strong>Vértices:</strong> Para cada agente, los posibles valores de intensidad son{' '}
              <TeX>{'\\{0, 1, \\ldots, M\\}'}</TeX>. Tenemos:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Vértices negros (A): <TeX>{'A_0, A_1, \\ldots, A_M'}</TeX> — cada uno representa la intensidad con que A ama a B</li>
              <li>Vértices blancos (B): <TeX>{'B_0, B_1, \\ldots, B_M'}</TeX> — cada uno representa la intensidad con que B ama a A</li>
            </ul>
            <p className="mt-2">Total: <TeX>{'2(M+1)'}</TeX> vértices.</p>
          </div>,
          <div key="s2">
            <p><strong>Aristas:</strong> Cada par <TeX>{'(A_a, B_b)'}</TeX> es una arista del grafo, pues cualquier
              combinación de intensidades puede coexistir. La primera coordenada es la intensidad con que A ama a B,
              la segunda es la intensidad con que B ama a A.</p>
            <p className="mt-2">Pares posibles: <TeX>{'(A_0, B_0), (A_0, B_1), \\ldots, (A_M, B_M)'}</TeX>.</p>
            <p className="mt-2">Total: <TeX>{'(M+1)^2'}</TeX> aristas.</p>
          </div>,
          <div key="s3">
            <p><strong>Resultado:</strong> El grafo de entrada es un <strong>grafo bipartito completo</strong>{' '}
              <TeX>{'K_{M+1, M+1}'}</TeX>. Todo vértice negro se conecta con todo vértice blanco.</p>
            <p className="mt-2">Para <TeX>{'M = 2'}</TeX>: <TeX>{'K_{3,3}'}</TeX> con 6 vértices y 9 aristas.</p>
          </div>,
        ]} />
      </Section>

      <LoveGraph />

      {/* === EJERCICIO 2 === */}
      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">Ejercicio 2: Grafo de Protocolo — Modelo WF con Pérdida de Mensajes</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          Modelo wait-free donde en cada ronda se puede perder el mensaje de un proceso al otro
          (pero no ambos). Describir la gráfica de protocolo después de 1 y 2 rondas.
        </p>

        <Definition title="Modelo de comunicación">
          <p className="text-sm text-slate-700">
            En cada ronda, se puede perder: (1) el mensaje de A a B, (2) el mensaje de B a A, o (3) ninguno.
            <strong> No se pierden ambos simultáneamente.</strong> Esto produce 3 escenarios por ronda.
          </p>
        </Definition>

        <Example title="Grafo de protocolo — Ronda 1" steps={[
          <div key="s1">
            <p><strong>Arista original <TeX>{'(A_a, B_b)'}</TeX>:</strong> Después de una ronda, esta arista se
              subdivide en 3 aristas, correspondientes a los 3 escenarios de comunicación:</p>
          </div>,
          <div key="s2">
            <p><strong>Escenario 1:</strong> A recibe mensaje de B, B no recibe de A.</p>
            <p className="mt-1">A sabe: <TeX>{'(a, b)'}</TeX>. B sabe: <TeX>{'(?, b)'}</TeX> → solo conoce su valor.</p>
            <p><strong>Escenario 2:</strong> Ambos reciben.</p>
            <p className="mt-1">A sabe: <TeX>{'(a, b)'}</TeX>. B sabe: <TeX>{'(a, b)'}</TeX>.</p>
            <p><strong>Escenario 3:</strong> B recibe mensaje de A, A no recibe de B.</p>
            <p className="mt-1">A sabe: <TeX>{'(a, ?)'}</TeX> → solo conoce su valor. B sabe: <TeX>{'(a, b)'}</TeX>.</p>
          </div>,
          <div key="s3">
            <p><strong>Resultado:</strong> Cada arista original se subdivide en una cadena de 3 aristas.
              El grafo de protocolo después de 1 ronda tiene <TeX>{'3(M+1)^2'}</TeX> aristas.</p>
            <p className="mt-2">Después de 2 rondas: cada arista de ronda 1 se subdivide nuevamente en 3,
              produciendo <TeX>{'9(M+1)^2'}</TeX> aristas. El grafo se refina exponencialmente,
              reduciendo la indistinguibilidad.</p>
          </div>,
        ]} />
      </Section>

      <ProtocolSubdivision />

      {/* === EJERCICIO 3 === */}
      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">Ejercicio 3: Conocimiento Acumulado</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          Describe el conocimiento que tiene cada agente después de 1 ronda y después de 2 rondas.
        </p>

        <Example title="Análisis de conocimiento para la arista (A_a, B_b)" steps={[
          <div key="s1">
            <p><strong>Notación:</strong> Usamos <TeX>{'(x, y)'}</TeX> donde <TeX>x</TeX> es lo que el agente
              sabe sobre su propio estado y <TeX>y</TeX> lo que sabe del otro.</p>
            <p className="mt-2">Cada nodo representa el estado acumulado de conocimiento tras las rondas de comunicación,
              incluyendo su propio valor junto con lo que escuchó (o no) del otro agente.</p>
          </div>,
          <div key="s2">
            <p><strong>Después de Ronda 1 — Caso: A→B (A envía a B, B no envía a A):</strong></p>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>B recibe: <TeX>{'B: (a,b)'}</TeX> — conoce ambos valores (Nodo 3)</li>
              <li>A no recibe: <TeX>{'A: (a, \\bot)'}</TeX> — solo sabe su valor (Nodo 4)</li>
            </ul>
            <p className="mt-2"><strong>Caso: B→A:</strong></p>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>A recibe: <TeX>{'A: (a,b)'}</TeX> — conoce ambos (Nodo 2)</li>
              <li>B no recibe: <TeX>{'B: (\\bot, b)'}</TeX> — solo sabe su valor (Nodo 1)</li>
            </ul>
          </div>,
          <div key="s3">
            <p><strong>Después de Ronda 2:</strong> El conocimiento se refina. Cada nodo de ronda 1 se
              subdivide en más nodos según el resultado de la segunda ronda de comunicación.</p>
            <p className="mt-2">La clave: el caso <TeX>{'A: (a, \\bot), B: (\\bot, b)'}</TeX> (ambos aislados)
              <strong> no es posible</strong> en nuestro modelo, porque asumimos que no se pierden ambos mensajes.
              Esto elimina estados y es la razón por la que el grafo de protocolo sigue siendo conexo.</p>
          </div>,
        ]} />

        <Remark title="Observación clave">
          <p>Para todas las aristas, el análisis es análogo: la estructura del conocimiento depende
            solo de qué mensajes se perdieron, no de los valores específicos <TeX>a</TeX> y <TeX>b</TeX>.
            La topología del grafo de protocolo captura esta incertidumbre de forma uniforme.</p>
        </Remark>
      </Section>

      {/* === EJERCICIO 4 === */}
      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">Ejercicio 4: Algoritmo de las Flores (Acuerdo Aproximado)</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          A y B deben acordar regalarse flores: 0, 1 o 2. La cantidad que cada uno regala,{' '}
          <TeX>x</TeX> e <TeX>y</TeX>, debe satisfacer <TeX>{'|x - y| \\le 1'}</TeX>.
        </p>

        <Algorithm id="4.1" title="Algoritmo de Flores">
          <div className="space-y-1">
            <p><span className="text-blue-400">Entrada:</span> <span className="text-green-400">intensidad propia a (o b)</span></p>
            <p><span className="text-blue-400">Salida:</span> <span className="text-green-400">número de flores x (o y)</span></p>
            <p className="mt-2"><span className="text-yellow-300">Después de una ronda de comunicación:</span></p>
            <p><strong>Caso 1:</strong> El agente sabe ambos valores (a, b)</p>
            <p className="pl-4">Si a = b = 0: regalar 0 flores</p>
            <p className="pl-4">Si a = b = M: regalar 2 flores</p>
            <p className="pl-4">Cualquier otro caso: regalar 1 flor</p>
            <p className="mt-1"><strong>Caso 2:</strong> El agente solo sabe su propio valor v</p>
            <p className="pl-4">Si v = 0: regalar 0 flores</p>
            <p className="pl-4">Si v = M: regalar 2 flores</p>
            <p className="pl-4">Si v ∈ {'{'} 1, ..., M-1 {'}'}: regalar 1 flor</p>
          </div>
        </Algorithm>

        <Proof title="Correctez: verificamos |x - y| ≤ 1 para todos los estados." variant="theorem">
          <p><strong>Estado 1: a = b = 0.</strong> Ambos saben 0 → x = y = 0. <TeX>{'|0-0| = 0 \\le 1'}</TeX>. ✓</p>
          <p className="mt-2"><strong>Estado 2: a = b = M.</strong> Ambos saben M → x = y = 2. <TeX>{'|2-2| = 0 \\le 1'}</TeX>. ✓</p>
          <p className="mt-2"><strong>Estado 3: a = 0, b = M.</strong></p>
          <ul className="list-disc pl-5 mt-1">
            <li>Ambos saben → x = 1, y = 1. ✓</li>
            <li>A sabe (0,M) → x = 1. B sabe M → y = 2. <TeX>{'|1-2| = 1 \\le 1'}</TeX>. ✓</li>
            <li>A sabe 0 → x = 0. B sabe (0,M) → y = 1. <TeX>{'|0-1| = 1 \\le 1'}</TeX>. ✓</li>
          </ul>
          <p className="mt-2"><strong>Estado 4: a = M, b = 0.</strong> Simétrico al estado 3. ✓</p>
          <p className="mt-2"><strong>Estado 5: a ∈ {'{'} 1,...,M-1 {'}'}, b = 0.</strong></p>
          <ul className="list-disc pl-5 mt-1">
            <li>Ambos saben → x = y = 1. ✓</li>
            <li>A sabe (a,0) → x = 1. B sabe 0 → y = 0. <TeX>{'|1-0| = 1 \\le 1'}</TeX>. ✓</li>
            <li>A sabe a → x = 1. B sabe (a,0) → y = 1. <TeX>{'|1-1| = 0 \\le 1'}</TeX>. ✓</li>
          </ul>
          <p className="mt-2"><strong>Estado 6: a ∈ {'{'} 1,...,M-1 {'}'}, b = M.</strong> Análogo. ✓</p>
          <p className="mt-2">Para todos los <TeX>{'2(M+1)'}</TeX> estados posibles, el mapeo a flores cumple{' '}
            <TeX>{'|x - y| \\le 1'}</TeX>.</p>
        </Proof>
      </Section>

      <FlowerAlgorithm />

      {/* === EJERCICIO 5 === */}
      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">Ejercicio 5: El Cumpleaños de Carla</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          Alice y Bob conocen a Carla y quieren saber su cumpleaños. Carla les da 10 fechas posibles.
          Luego dice a Alice el <strong>mes</strong> y a Bob el <strong>día</strong>, en privado.
        </p>

        <div className="bg-slate-50 dark:bg-slate-800 border dark:border-slate-700 p-4 rounded-lg mb-4">
          <h4 className="font-bold text-sm text-slate-700 dark:text-slate-200 mb-2">Las 10 fechas posibles:</h4>
          <div className="grid grid-cols-5 gap-2 text-center text-xs font-mono">
            {['May 15', 'May 16', 'May 19', 'Jun 17', 'Jun 18', 'Jul 14', 'Jul 16', 'Ago 14', 'Ago 15', 'Ago 17'].map((d) => (
              <span key={d} className="bg-white dark:bg-slate-700 border dark:border-slate-600 rounded px-2 py-1.5">{d}</span>
            ))}
          </div>
        </div>

        <Example title="Razonamiento por eliminación — 3 afirmaciones" steps={[
          <div key="s1">
            <p><strong>Afirmación 1 de Alice:</strong> "No sé cuándo es el cumpleaños de Carla, pero sé que Bob tampoco sabe."</p>
            <p className="mt-2"><strong>Análisis:</strong> Alice conoce el mes. Si Bob supiera la fecha completa,
              el día debería ser único en la lista. Los días únicos son: 18 (solo Jun 18) y 19 (solo May 19).
              Alice afirma que Bob NO sabe, así que Alice está segura de que el día no es 18 ni 19.</p>
            <p className="mt-2">Esto descarta los meses que <em>contienen</em> días únicos: <strong>Mayo</strong> (tiene 19)
              y <strong>Junio</strong> (tiene 18). Quedan: Jul 14, Jul 16, Ago 14, Ago 15, Ago 17.</p>
          </div>,
          <div key="s2">
            <p><strong>Afirmación 2 de Bob:</strong> "Antes no sabía, ahora sí lo sé."</p>
            <p className="mt-2"><strong>Análisis:</strong> Bob conoce el día. Ahora que Bob sabe que el mes es
              Julio o Agosto (por la afirmación de Alice), puede deducir la fecha. Esto significa que
              el día de Bob identifica <em>una única fecha</em> entre las restantes.</p>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>Día 14: Jul 14 y Ago 14 — <strong>ambiguo</strong>. Bob no sabría.</li>
              <li>Día 15: solo Ago 15 — <strong>único</strong>.</li>
              <li>Día 16: solo Jul 16 — <strong>único</strong>.</li>
              <li>Día 17: solo Ago 17 — <strong>único</strong>.</li>
            </ul>
            <p className="mt-2">Descartamos las fechas con día 14. Quedan: Jul 16, Ago 15, Ago 17.</p>
          </div>,
          <div key="s3">
            <p><strong>Afirmación 3 de Alice:</strong> "Ahora yo también lo sé."</p>
            <p className="mt-2"><strong>Análisis:</strong> Alice conoce el mes. Si el mes fuera Agosto,
              Alice tendría dos opciones (Ago 15 y Ago 17) y NO podría saber. Pero dice que sí sabe.</p>
            <p className="mt-2">Esto descarta Agosto. Solo queda <strong>Julio 16</strong>.</p>
            <p className="mt-3 text-lg font-bold text-emerald-700 dark:text-emerald-400">
              ∴ El cumpleaños de Carla es el 16 de Julio.
            </p>
          </div>,
        ]} />

      <BirthdayPuzzle />

        <Remark title="Conexión con cómputo distribuido">
          <p>Este problema es un ejemplo clásico de <strong>conocimiento común</strong> (common knowledge).
            Cada afirmación pública actualiza el conocimiento de ambos agentes simultáneamente.
            El grafo de entrada se reduce en cada ronda de comunicación pública, eliminando aristas
            que son inconsistentes con las afirmaciones. La solución emerge cuando el grafo colapsa
            a un solo punto — exactamente como en la eliminación de indistinguibilidad del modelo topológico.</p>
        </Remark>
      </Section>
    </Chapter>
  )
}
