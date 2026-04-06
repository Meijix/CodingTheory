import ConsensusImpossibility from '@/courses/distributed-computing/simulators/ConsensusImpossibility'
import ImmediateSnapshot from '@/courses/distributed-computing/simulators/ImmediateSnapshot'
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

export default function Ch04WaitFree() {
  return (
    <Chapter title="Capítulo 4: Computación Wait-Free Sin Color (Colorless)">

      {/* ===== 4.1 MODELO OPERACIONAL ===== */}
      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">4.1 Modelo Operacional: Immediate Snapshot</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          En este capítulo estudiamos el cómputo wait-free para <TeX>{'n+1'}</TeX> procesos{' '}
          <TeX>{'p_0, \\ldots, p_n'}</TeX> que se comunican mediante memoria compartida. El modelo
          fundamental es el de <strong>immediate snapshot</strong>, donde cada proceso ejecuta una
          escritura seguida inmediatamente de una lectura atómica de toda la memoria.
        </p>

        <div className="space-y-4">
          <Definition title="Definición 4.1.1 — Protocolo de immediate snapshot">
            <p className="text-sm text-slate-700">
              En el modelo de <strong>immediate snapshot</strong>, los <TeX>{'n+1'}</TeX> procesos comparten
              un arreglo <TeX>{'\\text{mem}[0..n]'}</TeX>. En cada ronda, cada proceso <TeX>{'p_i'}</TeX>:
            </p>
            <ol className="list-decimal pl-5 text-sm text-slate-700 mt-1 space-y-1">
              <li>Escribe su valor actual en <TeX>{'\\text{mem}[i]'}</TeX>.</li>
              <li>Inmediatamente después, lee atómicamente todo el arreglo (snapshot).</li>
            </ol>
            <p className="text-sm text-slate-700 mt-2">
              La atomicidad del snapshot significa que la lectura captura un estado consistente de la
              memoria. Un proceso que falla (crash) simplemente deja de ejecutar pasos. El protocolo es{' '}
              <strong>wait-free</strong>: todo proceso que no falla termina en un número fijo de rondas,
              independientemente de las fallas de otros.
            </p>
          </Definition>

          <Definition title="Definición 4.1.2 — Ejecución y vista">
            <p className="text-sm text-slate-700">
              Una <strong>ejecución</strong> de un protocolo de immediate snapshot de 1 ronda para{' '}
              <TeX>{'n+1'}</TeX> procesos está determinada por una <strong>partición ordenada</strong>{' '}
              <TeX>{'(S_1, S_2, \\ldots, S_k)'}</TeX> de un subconjunto de <TeX>{'[n+1]'}</TeX> (los
              procesos que participan). Los procesos en <TeX>{'S_1'}</TeX> escriben primero, luego los
              de <TeX>{'S_2'}</TeX>, etc. La <strong>vista</strong> de <TeX>{'p_i \\in S_j'}</TeX> es el
              conjunto de valores escritos por procesos en <TeX>{'S_1 \\cup \\cdots \\cup S_j'}</TeX>.
            </p>
          </Definition>

          <Algorithm id="4.1.3" title="Protocolo de información completa (r rondas)">
            <div className="space-y-1">
              <p><span className="text-blue-400">Código para proceso</span> <span className="text-green-400"><TeX>{'p_i'}</TeX></span>:</p>
              <p className="mt-2">1. <span className="text-yellow-300">vista</span> <TeX>{'\\leftarrow \\{(i, x_i)\\}'}</TeX> {'//'} valor de entrada</p>
              <p>2. <span className="text-yellow-300">para</span> ronda = 1 hasta <TeX>r</TeX>:</p>
              <p className="pl-4">a. <TeX>{'\\text{mem}[i] \\leftarrow'}</TeX> vista</p>
              <p className="pl-4">b. snap <TeX>{'\\leftarrow \\text{snapshot}(\\text{mem})'}</TeX></p>
              <p className="pl-4">c. vista <TeX>{'\\leftarrow'}</TeX> snap</p>
              <p>3. <span className="text-yellow-300">decidir</span> <TeX>{'\\delta_i'}</TeX>(vista)</p>
            </div>
          </Algorithm>

          <Definition title="Definición 4.1.3 — Configuración sin color">
            <p className="text-sm text-slate-700">
              Una configuración es <strong>sin color</strong> (colorless) si la especificación no depende
              de <em>cuál</em> proceso tiene cada valor, sino solo del <em>conjunto</em> de valores presentes.
              Formalmente, un símplice de entrada es un conjunto de pares <TeX>{'\\{(i, x_i)\\}'}</TeX>; en
              el caso sin color, nos importa solo el conjunto <TeX>{'\\{x_i\\}'}</TeX>. Un proceso puede
              adoptar el valor de entrada de otro proceso sin violar la especificación.
            </p>
          </Definition>

          <Remark title="Concurrencia e indeterminismo">
            <p>
              La clave del modelo wait-free es que no sabemos cuántos procesos participan ni en qué
              orden escriben. Un proceso que ejecuta su snapshot puede ver valores de todos los demás
              (si fue el último en escribir) o solo el suyo (si fue el primero). Esta incertidumbre
              es lo que hace el problema difícil y lo que genera la estructura topológica rica del
              complejo de protocolo.
            </p>
          </Remark>
        </div>
      </Section>

      {/* ===== 4.2 MODELO COMBINATORIO ===== */}
      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">4.2 Modelo Combinatorio: Complejo de Protocolo</h3>

        <div className="space-y-4">
          <Definition title="Definición 4.2.1 — Complejo de protocolo">
            <p className="text-sm text-slate-700">
              El <strong>complejo de protocolo</strong> <TeX>{'\\mathcal{P}'}</TeX> de un protocolo de{' '}
              <TeX>r</TeX> rondas de immediate snapshot para <TeX>{'n+1'}</TeX> procesos con complejo
              de entrada <TeX>{'\\mathcal{I}'}</TeX> es el complejo simplicial cromático cuyos vértices
              son las posibles vistas finales de los procesos y cuyos símplices son conjuntos de vistas
              que ocurren en una misma ejecución. Hay un carrier map canónico{' '}
              <TeX>{'\\Xi: \\mathcal{I} \\to 2^{\\mathcal{P}}'}</TeX> que asigna a cada entrada las
              ejecuciones posibles desde esa entrada.
            </p>
          </Definition>

          <Theorem id="4.2.2" title="Estructura del complejo de protocolo">
            <p>
              El complejo de protocolo de <TeX>r</TeX> rondas de immediate snapshot para{' '}
              <TeX>{'n+1'}</TeX> procesos es isomorfo a la <TeX>r</TeX>-ésima subdivisión cromática
              estándar iterada del complejo de entrada:
            </p>
            <FormulaBox>
              <p className="text-center">
                <TeX>{'\\mathcal{P}^r \\cong \\text{Ch}^r(\\mathcal{I})'}</TeX>
              </p>
            </FormulaBox>
          </Theorem>

          <Proof title="Demostración (idea)." variant="proposition">
            <p>
              Para <TeX>{'r = 1'}</TeX>: una ejecución de 1 ronda está determinada por una partición
              ordenada de los procesos participantes. Para un símplice de entrada{' '}
              <TeX>{'\\sigma = \\{(i_0, x_0), \\ldots, (i_k, x_k)\\}'}</TeX>, las vistas posibles son
              exactamente los vértices de <TeX>{'\\text{Ch}(\\sigma)'}</TeX>: cada vértice{' '}
              <TeX>{'(i, T)'}</TeX> corresponde a que el proceso <TeX>i</TeX> ve los valores del
              subconjunto <TeX>T</TeX> de procesos (los que escribieron antes o concurrentemente). Los
              símplices de <TeX>{'\\text{Ch}(\\sigma)'}</TeX> son exactamente las ejecuciones válidas.
            </p>
            <p className="mt-2">
              Para <TeX>{'r > 1'}</TeX>: por inducción. El complejo de protocolo después de <TeX>r</TeX>{' '}
              rondas es la subdivisión cromática del complejo después de <TeX>{'r-1'}</TeX> rondas, ya
              que cada ronda adicional aplica una nueva subdivisión cromática. Así,{' '}
              <TeX>{'\\mathcal{P}^r = \\text{Ch}(\\mathcal{P}^{r-1}) = \\text{Ch}^r(\\mathcal{I})'}</TeX>.
            </p>
          </Proof>

          <Example title="Ejemplo 4.2.3 — Complejo de protocolo para 3 procesos, 1 ronda">
            <p>
              Con 3 procesos y entradas fijas <TeX>{'\\sigma = \\{(0, x_0), (1, x_1), (2, x_2)\\}'}</TeX>,
              el complejo de protocolo de 1 ronda es <TeX>{'\\text{Ch}(\\sigma)'}</TeX>: una subdivisión
              del triángulo original en <TeX>{'3! = 6'}</TeX> triángulos más pequeños.
            </p>
            <ul className="list-disc pl-5 text-sm text-slate-700 mt-2 space-y-1">
              <li>Los 3 vértices esquina corresponden a procesos que ejecutan solos (ven solo su valor).</li>
              <li>Los vértices en los lados corresponden a procesos que ven exactamente 2 valores.</li>
              <li>El vértice central (si existe) corresponde a un proceso que ve los 3 valores.</li>
              <li>Cada uno de los 6 triángulos corresponde a un orden total de ejecución de los 3 procesos.</li>
            </ul>
          </Example>
        </div>
      </Section>

      {/* ===== 4.3 TAREAS SIN COLOR ===== */}
      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">4.3 Tareas Sin Color (Colorless Tasks)</h3>

        <div className="space-y-4">
          <Definition title="Definición 4.3.1 — Tarea sin color">
            <p className="text-sm text-slate-700">
              Una tarea <TeX>{'(\\mathcal{I}, \\mathcal{O}, \\Delta)'}</TeX> es <strong>sin color</strong>{' '}
              (colorless) si:
            </p>
            <ol className="list-decimal pl-5 text-sm text-slate-700 mt-1 space-y-1">
              <li>Para todo símplice de entrada <TeX>{'\\sigma \\in \\mathcal{I}'}</TeX> y toda permutación{' '}
                <TeX>{'\\pi'}</TeX> de los nombres de procesos, <TeX>{'\\pi(\\sigma) \\in \\mathcal{I}'}</TeX>.</li>
              <li>Análogamente para <TeX>{'\\mathcal{O}'}</TeX>.</li>
              <li>El carrier map <TeX>{'\\Delta'}</TeX> respeta esta simetría: la especificación depende
                solo de los <em>valores</em>, no de qué proceso tiene qué valor.</li>
            </ol>
            <p className="text-sm text-slate-700 mt-2">
              Equivalentemente, podemos pensar que los complejos <TeX>{'\\mathcal{I}'}</TeX> y{' '}
              <TeX>{'\\mathcal{O}'}</TeX> son complejos simpliciales <em>sin coloración</em>, y el carrier
              map opera sobre conjuntos de valores puros.
            </p>
          </Definition>

          <Example title="Ejemplo 4.3.2 — Consenso es una tarea sin color">
            <p>
              En consenso para <TeX>{'n+1'}</TeX> procesos con entradas en <TeX>{'\\{0, 1\\}'}</TeX>:
            </p>
            <ul className="list-disc pl-5 text-sm text-slate-700 mt-1 space-y-1">
              <li>La entrada es un conjunto de valores en <TeX>{'\\{0, 1\\}'}</TeX>; no importa qué proceso
                tiene qué valor.</li>
              <li>La especificación "todos deciden el mismo valor, que debe ser uno de los valores de entrada"
                no depende de identidades.</li>
              <li>Cualquier proceso puede decidir cualquier valor válido sin importar su nombre.</li>
            </ul>
          </Example>

          <Definition title="Definición 4.3.3 — Set agreement">
            <p className="text-sm text-slate-700">
              El problema de <strong><TeX>k</TeX>-set agreement</strong> para <TeX>{'n+1'}</TeX> procesos
              con entradas <TeX>{'x_i \\in \\{0, 1, \\ldots, m\\}'}</TeX> requiere que cada proceso decida
              un valor de salida <TeX>{'y_i'}</TeX> tal que:
            </p>
            <ul className="list-disc pl-5 text-sm text-slate-700 mt-1 space-y-1">
              <li><strong>Validez:</strong> <TeX>{'y_i \\in \\{x_0, \\ldots, x_n\\}'}</TeX> (cada salida es
                alguna entrada).</li>
              <li><strong>Acuerdo:</strong> <TeX>{'|\\{y_0, \\ldots, y_n\\}| \\leq k'}</TeX> (a lo más{' '}
                <TeX>k</TeX> valores distintos de salida).</li>
            </ul>
            <p className="text-sm text-slate-700 mt-2">
              El caso <TeX>{'k = 1'}</TeX> es consenso. El caso <TeX>{'k = n'}</TeX> es trivial (cada proceso
              decide su entrada). Es una tarea sin color porque la especificación solo habla de conjuntos
              de valores.
            </p>
          </Definition>

          <Remark title="¿Por qué importan las tareas sin color?">
            <p>
              Las tareas sin color admiten una caracterización topológica particularmente elegante: la
              resolubilidad se reduce a la existencia de un mapa continuo entre realizaciones geométricas.
              Esto es posible porque la simetría de la tarea permite "olvidar" los nombres de los procesos
              y trabajar directamente con la topología de los espacios de valores.
            </p>
          </Remark>
        </div>
      </Section>

      {/* ===== 4.4 TEOREMA DE COMPUTABILIDAD SIN COLOR ===== */}
      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">4.4 El Teorema de Computabilidad Sin Color</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          Este es el resultado central del capítulo y uno de los teoremas más importantes de la
          teoría topológica del cómputo distribuido. Reduce la pregunta computacional ("¿es resoluble
          la tarea?") a una pregunta puramente topológica ("¿existe un mapa continuo?").
        </p>

        <div className="space-y-4">
          <Theorem id="4.4.1" title="Teorema de computabilidad sin color (ACT — Asynchronous Computability Theorem, versión colorless)">
            <FormulaBox>
              <p className="text-center">
                Una tarea sin color <TeX>{'(\\mathcal{I}, \\mathcal{O}, \\Delta)'}</TeX> es{' '}
                <strong>wait-free resoluble</strong> por <TeX>{'n+1'}</TeX> procesos si y solo si
                existe un mapa continuo
              </p>
              <p className="text-center mt-2">
                <TeX>{'f: |\\mathcal{I}| \\to |\\mathcal{O}|'}</TeX>
              </p>
              <p className="text-center mt-2">
                portado por <TeX>{'\\Delta'}</TeX>, es decir, para todo símplice <TeX>{'\\sigma \\in \\mathcal{I}'}</TeX>,{' '}
                <TeX>{'f(|\\sigma|) \\subseteq |\\Delta(\\sigma)|'}</TeX>.
              </p>
            </FormulaBox>
          </Theorem>

          <Proof title="Demostración (esquema)." variant="proposition">
            <p>
              <strong>(⇒) Si la tarea es resoluble, existe mapa continuo.</strong>
            </p>
            <p className="mt-1">
              Supongamos que un protocolo de <TeX>r</TeX> rondas resuelve la tarea con mapa de decisión{' '}
              <TeX>{'\\delta: \\text{Ch}^r(\\mathcal{I}) \\to \\mathcal{O}'}</TeX>. Como <TeX>{'\\delta'}</TeX>{' '}
              es simplicial, induce un mapa continuo <TeX>{'|\\delta|: |\\text{Ch}^r(\\mathcal{I})| \\to |\\mathcal{O}|'}</TeX>.
              Pero <TeX>{'|\\text{Ch}^r(\\mathcal{I})| \\cong |\\mathcal{I}|'}</TeX> (la subdivisión no cambia
              la topología). Componiendo con el homeomorfismo, obtenemos el mapa continuo{' '}
              <TeX>{'f: |\\mathcal{I}| \\to |\\mathcal{O}|'}</TeX> buscado.
            </p>
            <p className="mt-3">
              <strong>(⇐) Si existe mapa continuo, la tarea es resoluble.</strong>
            </p>
            <p className="mt-1">
              Dado un mapa continuo <TeX>{'f: |\\mathcal{I}| \\to |\\mathcal{O}|'}</TeX> portado
              por <TeX>{'\\Delta'}</TeX>, usamos el <strong>lema de aproximación simplicial</strong>:
              para <TeX>r</TeX> suficientemente grande, existe un mapa simplicial{' '}
              <TeX>{'\\delta: \\text{Ch}^r(\\mathcal{I}) \\to \\mathcal{O}'}</TeX> que aproxima a{' '}
              <TeX>f</TeX> y está portado por <TeX>{'\\Delta'}</TeX>. Este mapa simplicial define
              el mapa de decisión del protocolo. El protocolo ejecuta <TeX>r</TeX> rondas de immediate
              snapshot, cada proceso identifica su vértice en <TeX>{'\\text{Ch}^r(\\mathcal{I})'}</TeX>,
              y aplica <TeX>{'\\delta'}</TeX>.
            </p>
            <p className="mt-3">
              La clave técnica es que como la tarea es sin color, el mapa de decisión de la subdivisión
              cromática se puede "decolorar": no necesitamos que preserven colores, simplificando la
              aproximación simplicial.
            </p>
          </Proof>

          <Example title="Ejemplo 4.4.2 — Imposibilidad del consenso wait-free" steps={[
            <div key="s1">
              <p><strong>Setup:</strong> Consenso binario para <TeX>{'n+1 \\geq 2'}</TeX> procesos. El complejo de
                entrada <TeX>{'\\mathcal{I}'}</TeX> es el símplice <TeX>n</TeX>-dimensional completo con
                vértices <TeX>{'\\{0, 1\\}'}</TeX> (los procesos pueden tener entrada 0 o 1). Su realización{' '}
                <TeX>{'|\\mathcal{I}|'}</TeX> es un disco <TeX>n</TeX>-dimensional (convexo, contractible).</p>
            </div>,
            <div key="s2">
              <p><strong>Salida:</strong> El complejo <TeX>{'\\mathcal{O}'}</TeX> tiene dos vértices
                (decisión 0 y decisión 1) sin arista entre ellos. Su realización <TeX>{'|\\mathcal{O}|'}</TeX>{' '}
                es un espacio discreto de dos puntos.</p>
            </div>,
            <div key="s3">
              <p><strong>¿Por qué no existe mapa continuo?</strong> El carrier map <TeX>{'\\Delta'}</TeX> exige
                que si todas las entradas son 0, la salida sea 0, y si todas son 1, la salida sea 1. Un
                mapa continuo <TeX>{'f: |\\mathcal{I}| \\to |\\mathcal{O}|'}</TeX> de un espacio conexo
                (el disco) a un espacio discreto de dos puntos debe ser constante. Pero <TeX>f</TeX> debe
                enviar el vértice "todos con 0" a 0 y el vértice "todos con 1" a 1.{' '}
                <strong>Contradicción.</strong></p>
            </div>,
            <div key="s4">
              <p><strong>Conclusión:</strong> El consenso es imposible de resolver wait-free para{' '}
                <TeX>{'n+1 \\geq 2'}</TeX> procesos. Este es el resultado de Fischer-Lynch-Paterson (FLP)
                visto a través del lente topológico.</p>
            </div>,
          ]} />

          <Theorem id="4.4.3" title="Imposibilidad del k-set agreement">
            <p>
              El <TeX>k</TeX>-set agreement para <TeX>{'n+1'}</TeX> procesos con <TeX>{'n+1'}</TeX> valores
              de entrada distintos no es wait-free resoluble cuando <TeX>{'k \\leq n'}</TeX>.
            </p>
          </Theorem>

          <Proof title="Demostración (idea topológica)." variant="proposition">
            <p>
              El complejo de entrada <TeX>{'\\mathcal{I}'}</TeX> es el símplice <TeX>n</TeX>-dimensional
              completo <TeX>{'\\sigma^n'}</TeX>; su realización es un disco <TeX>n</TeX>-dimensional.
              El complejo de salida <TeX>{'\\mathcal{O}'}</TeX> es el <TeX>{'(n-1)'}</TeX>-esqueleto
              de <TeX>{'\\sigma^n'}</TeX> (se excluye el símplice completo porque no se permiten{' '}
              <TeX>{'n+1'}</TeX> valores distintos de salida). La realización <TeX>{'|\\mathcal{O}|'}</TeX>{' '}
              es la frontera del <TeX>n</TeX>-símplice, homeomorfa a <TeX>{'S^{n-1}'}</TeX>.
            </p>
            <p className="mt-2">
              El carrier map <TeX>{'\\Delta'}</TeX> exige que la restricción del mapa a cada cara del
              borde fije esa cara (por validez). Por lo tanto, un mapa continuo{' '}
              <TeX>{'f: |\\sigma^n| \\to |\\partial \\sigma^n| \\cong S^{n-1}'}</TeX> que fija el borde
              sería una <strong>retracción</strong> del disco a su frontera. Pero el{' '}
              <strong>teorema de no retracción de Borsuk</strong> dice que tal retracción no existe.
              Por el teorema de computabilidad sin color, el <TeX>n</TeX>-set agreement es imposible.
            </p>
          </Proof>

          <Remark title="La potencia del enfoque topológico">
            <p>
              El teorema de computabilidad sin color unifica resultados de imposibilidad que originalmente
              se probaron con técnicas ad hoc muy diferentes:
            </p>
            <ul className="list-disc pl-5 text-sm mt-1 space-y-1">
              <li><strong>Consenso (FLP, 1985):</strong> Un espacio conexo no se mapea continuamente a un espacio
                disconexo preservando las restricciones del borde.</li>
              <li><strong>Set agreement (BG, HS, SZ, 1993):</strong> No existe retracción del disco a su frontera
                (Borsuk, 1933).</li>
            </ul>
            <p className="mt-2">
              Ambos son casos particulares del mismo principio: la obstrucción topológica a la existencia
              de un mapa continuo portado por el carrier map.
            </p>
          </Remark>
        </div>
      </Section>

      <ImmediateSnapshot />

      <ConsensusImpossibility />

      <StudyQuestions title="Preguntas de Estudio — Capítulo 4" questions={[
        {
          type: 'conceptual',
          question: <span>¿Qué significa que una tarea sea "sin color" (colorless)? Da un ejemplo y un contraejemplo.</span>,
          answer: <span>Una tarea es sin color si su especificación no depende de qué proceso tiene qué valor, solo de los conjuntos de valores. <strong>Ejemplo:</strong> consenso (solo importa que todos decidan lo mismo). <strong>Contraejemplo:</strong> renaming, donde cada proceso debe obtener un nombre único; la especificación depende explícitamente de las identidades de los procesos.</span>,
        },
        {
          type: 'proof',
          question: <span>Explica por qué el complejo de protocolo de 1 ronda de immediate snapshot para <TeX>{'n+1'}</TeX> procesos es la subdivisión cromática estándar del complejo de entrada.</span>,
          answer: <span>En 1 ronda de immediate snapshot, los procesos se ejecutan en algún orden (partición ordenada). Un vértice <TeX>{'(i, T)'}</TeX> en <TeX>{'\\text{Ch}(\\sigma)'}</TeX> representa que el proceso <TeX>i</TeX> vio exactamente los valores de los procesos en <TeX>T</TeX>. Esto corresponde exactamente a que <TeX>i</TeX> escribió concurrentemente con los procesos en <TeX>T</TeX> y antes que los de <TeX>{'\\sigma \\setminus T'}</TeX>. Un símplice de <TeX>{'\\text{Ch}(\\sigma)'}</TeX> (cadena de conjuntos por inclusión) corresponde a una ejecución válida donde las vistas son consistentes: si <TeX>{'T_i \\subseteq T_j'}</TeX>, entonces <TeX>{'p_i'}</TeX> escribió antes que <TeX>{'p_j'}</TeX>.</span>,
        },
        {
          type: 'proof',
          question: <span>¿Por qué la imposibilidad del consenso se sigue directamente del teorema de computabilidad sin color?</span>,
          answer: <span>El complejo de entrada del consenso es conexo (es un símplice, contractible). El complejo de salida tiene dos componentes conexas (decisión 0 y decisión 1, sin arista entre ellas). Un mapa continuo de un espacio conexo a un espacio disconexo debe ser constante (la imagen está contenida en una sola componente). Pero la validez exige que si todos tienen entrada 0, se decida 0, y si todos tienen entrada 1, se decida 1. Esto requiere que la imagen toque ambas componentes. Contradicción. Por el teorema, como no existe mapa continuo portado por <TeX>{'\\Delta'}</TeX>, el consenso no es wait-free resoluble.</span>,
        },
        {
          type: 'conceptual',
          question: <span>¿Cuál es la relación entre el teorema de no retracción de Borsuk y la imposibilidad del set agreement?</span>,
          answer: <span>Para <TeX>{'(n+1)'}</TeX> procesos con <TeX>{'n+1'}</TeX> entradas distintas, el complejo de entrada es un <TeX>n</TeX>-símplice (disco <TeX>n</TeX>-dimensional). El complejo de salida del <TeX>n</TeX>-set agreement es el <TeX>{'(n-1)'}</TeX>-esqueleto: la frontera del símplice, homeomorfa a <TeX>{'S^{n-1}'}</TeX>. La validez exige que el mapa fije el borde. Tal mapa sería una retracción del disco a su frontera, lo cual contradice el teorema de Borsuk. Este es un ejemplo perfecto de cómo la topología algebraica proporciona obstrucciones computacionales.</span>,
        },
      ]} />
    </Chapter>
  )
}
