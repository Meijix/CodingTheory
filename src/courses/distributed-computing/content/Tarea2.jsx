import Chapter from '@/platform/components/Chapter'
import Section from '@/platform/components/Section'
import Definition from '@/platform/components/Definition'
import Theorem from '@/platform/components/Theorem'
import Proof from '@/platform/components/Proof'
import OmissionConsensus from '@/courses/distributed-computing/simulators/OmissionConsensus'
import KApproxAgreement from '@/courses/distributed-computing/simulators/KApproxAgreement'
import Remark from '@/platform/components/Remark'
import Example from '@/platform/components/Example'
import Algorithm from '@/platform/components/Algorithm'
import FormulaBox from '@/platform/components/FormulaBox'
import TeX from '@/platform/components/TeX'

export default function Tarea2() {
  return (
    <Chapter title="Tarea 2: Consenso, Ataque Coordinado y k-Acuerdo">

      {/* === EJERCICIO 1 === */}
      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">Ejercicio 1: Consenso en Gráficas Dinámicas de Fallas de Omisión</h3>

        <h4 className="font-bold text-slate-800 dark:text-slate-200 mt-4 mb-2">1.1 Algoritmo "Dominio del Más Fuerte"</h4>

        <Definition title="Modelo de fallas de omisión">
          <p className="text-sm text-slate-700">
            En un modelo de omisión, los procesos no se detienen (no hay crash), pero pueden
            <strong> perder mensajes</strong>. El canal de A a B puede fallar independientemente
            del canal de B a A. Un proceso aislado (que pierde todos sus mensajes) se comporta
            como un proceso que crasheó.
          </p>
        </Definition>

        <Algorithm id="1.1" title="Dominio del Más Fuerte">
          <div className="space-y-1">
            <p><span className="text-blue-400">Sea:</span> A el líder (canal A→B más confiable, <span className="text-green-400">p_AB {'>'} p_BA</span>)</p>
            <p className="mt-2"><span className="text-yellow-300">Regla de A (Líder):</span></p>
            <p className="pl-4">Ignora mensajes de B. Siempre decide su propio valor: <span className="text-green-400">d_A = v_A</span></p>
            <p className="mt-1"><span className="text-yellow-300">Regla de B (Seguidor):</span></p>
            <p className="pl-4">Si recibe al menos un mensaje de A → adopta el valor de A: <span className="text-green-400">d_B = v_A</span></p>
            <p className="pl-4">Si no recibe ningún mensaje de A → decide su propio valor: <span className="text-green-400">d_B = v_B</span></p>
          </div>
        </Algorithm>

        <Proof title="Correctez y optimalidad." variant="theorem">
          <p><strong>Caso 1:</strong> <TeX>{'v_A = 0, v_B = 0'}</TeX>. A decide 0. B: si recibe de A, decide 0; si no, decide 0. <strong>Acuerdo siempre.</strong> Error = 0.</p>
          <p className="mt-2"><strong>Caso 2:</strong> <TeX>{'v_A = 1, v_B = 1'}</TeX>. Simétrico. Error = 0.</p>
          <p className="mt-2"><strong>Caso 3:</strong> <TeX>{'v_A = 1, v_B = 0'}</TeX>. A decide 1.
            B recibe de A → decide 1 (acuerdo). B no recibe → decide 0 (desacuerdo).
            <strong> Prob. error = <TeX>{'1 - p_{AB}'}</TeX></strong>.</p>
          <p className="mt-2"><strong>Caso 4:</strong> <TeX>{'v_A = 0, v_B = 1'}</TeX>. Simétrico al caso 3. Prob. error = <TeX>{'1 - p_{AB}'}</TeX>.</p>
          <p className="mt-2"><strong>Optimalidad:</strong> Por el principio de indistinguibilidad bajo omisiones,
            un proceso completamente aislado no puede distinguir escenarios — debe decidir su propio valor.
            La única forma de minimizar el error global es que el "seguidor" siga al canal más confiable.</p>
        </Proof>

        <h4 className="font-bold text-slate-800 dark:text-slate-200 mt-6 mb-2">1.2 Gráfica de Protocolo (2 Rondas)</h4>

        <Example title="Los 6 estados de conocimiento de A" steps={[
          <div key="s1">
            <p>Usamos notación <TeX>{"(x, y)(x', y')"}</TeX> donde <TeX>{'(x,y)'}</TeX> es el conocimiento
              tras ronda 1 y <TeX>{"(x',y')"}</TeX> tras ronda 2. El símbolo <TeX>{'\\bot'}</TeX> indica
              que no se recibió mensaje.</p>
          </div>,
          <div key="s2">
            <p><strong>Estado 1:</strong> <TeX>{'(0, \\bot)(\\bot, \\bot)'}</TeX> — A no recibe nada en R1 ni R2. Solo sabe su valor.</p>
            <p><strong>Estado 2:</strong> <TeX>{'(0, 1)(\\bot, \\bot)'}</TeX> — A recibe de B en R1, nada en R2. Sabe ambos valores desde R1.</p>
            <p><strong>Estado 3:</strong> <TeX>{'(0, \\bot)(0, \\bot)'}</TeX> — A no recibe en R1 pero sí en R2. Sabe que en R1 B estaba aislado.</p>
          </div>,
          <div key="s3">
            <p><strong>Estado 4:</strong> <TeX>{'(0, 1)(0, 1)'}</TeX> — A recibe en ambas rondas. Sabe ambos valores y que la comunicación fue bidireccional.</p>
            <p><strong>Estado 5:</strong> <TeX>{'(0, \\bot)(0, 1)'}</TeX> — No recibe R1, sí R2. Sabe que B conoció su valor en R1.</p>
            <p><strong>Estado 6:</strong> <TeX>{'(0, 1)(0, \\bot)'}</TeX> — Recibe R1, no R2. Comunicación parcial.</p>
            <p className="mt-2">La gráfica de protocolo para A tiene estos 6 vértices por cada valor inicial, conectados
              en cadena reflejando la indistinguibilidad entre escenarios adyacentes.</p>
          </div>,
        ]} />
      </Section>

      <OmissionConsensus />

      {/* === EJERCICIO 2 === */}
      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">Ejercicio 2: Ataque Coordinado Probabilista</h3>

        <h4 className="font-bold text-slate-800 dark:text-slate-200 mt-4 mb-2">2.1 Validez 1: Entradas 0 → Deciden 0</h4>

        <p className="mb-3 text-slate-700 dark:text-slate-300">
          La regla de conocimiento dicta que <TeX>{'1 \\in H_A(i, k)'}</TeX> si y solo si el proceso ve
          evidencia de una entrada 1. Si todos inician con 0, el valor 1 no existe en la ejecución.
        </p>

        <Proof title="Demostración." variant="proposition">
          <p>Si todos inician con 0, en la ronda 1 todos envían 0. <TeX>{'L_A(i, 1) = 1'}</TeX>.
            Por inducción: si no se pierden mensajes, <TeX>{'L_A(i, r) = r'}</TeX>. Pero el algoritmo
            decide 1 si <TeX>{'key \\le r'}</TeX>.</p>
          <p className="mt-2">Como <TeX>{'key'}</TeX> es una variable aleatoria uniforme en <TeX>{'[0, 1/\\epsilon]'}</TeX>:</p>
          <ul className="list-disc pl-5 mt-1">
            <li>Si <TeX>{'r \\le 1/r'}</TeX>: <TeX>{'P_A = \\Pr[key \\le r] = \\epsilon r'}</TeX></li>
            <li>Si <TeX>{'r > 1/\\epsilon'}</TeX>: <TeX>{'P_A = 1'}</TeX></li>
          </ul>
          <p className="mt-2">Combinando: <TeX>{'P_A[\\text{todos deciden } 1] = \\min(1, \\epsilon r)'}</TeX>.</p>
        </Proof>

        <h4 className="font-bold text-slate-800 dark:text-slate-200 mt-6 mb-2">2.2 Validez 2: Entradas 1 → Deciden 1</h4>

        <p className="text-slate-700 dark:text-slate-300 mb-3">
          Si todos tienen entrada 1, <TeX>{'L_A(i, 1) = 1'}</TeX>. Sin pérdida de mensajes, <TeX>{'L_A(i, r) = r'}</TeX>.
          El algoritmo decide 1 si <TeX>{'key \\le r'}</TeX>, lo cual se cumple eventualmente.
        </p>

        <h4 className="font-bold text-slate-800 dark:text-slate-200 mt-6 mb-2">2.3 Ejecuciones con 3 Procesos</h4>

        <Example title="Tres escenarios de ejecución" steps={[
          <div key="s1">
            <p><strong>c) Todos deciden 0:</strong> El adversario corta la propagación de niveles.</p>
            <p className="mt-1">Resultado: <TeX>{'L_A(i, 4) = 1 < key(2)'}</TeX>, todos deciden 0.</p>
          </div>,
          <div key="s2">
            <p><strong>d) Desacuerdo:</strong> P₁ queda aislado. En R2 el mensaje de P₂ llega tarde.</p>
            <p className="mt-1">P₁ decide 1 (<TeX>{'L_A = 2 \\ge 2'}</TeX>). P₂ y P₃ deciden 0 (<TeX>{'L_A = 1 < 2'}</TeX>).
              <strong> Desacuerdo.</strong></p>
          </div>,
          <div key="s3">
            <p><strong>e) Todos deciden 1:</strong> El conocimiento fluye sin obstáculo.</p>
            <p className="mt-1">Tras 4 rondas: <TeX>{'L_A(i, 4) = 2 \\ge key'}</TeX>. <strong>Todos deciden 1.</strong></p>
          </div>,
        ]} />
      </Section>

      {/* === EJERCICIO 3 === */}
      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">Ejercicio 3: El k-Acuerdo Aproximado</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          Los procesos deben terminar con valores cuya diferencia máxima (diámetro) se haya reducido
          significativamente respecto a las entradas iniciales.
        </p>

        <h4 className="font-bold text-slate-800 dark:text-slate-200 mt-4 mb-2">3.1 Gráficas y Mapeos</h4>

        <Definition title="Gráfica de Entrada I">
          <p className="text-sm text-slate-700">
            Dos columnas de nodos (una para A, otra para B). Cada nodo representa un valor de entrada
            de 0 a <TeX>k</TeX>. Como cualquier combinación es válida, trazamos una línea de cada nodo
            de A a cada nodo de B → <strong>gráfica bipartita completa</strong> <TeX>{'K_{k+1, k+1}'}</TeX>.
          </p>
        </Definition>

        <Definition title="Gráfica de Salida O">
          <p className="text-sm text-slate-700">
            Similar a la de entrada, pero <strong>solo mantenemos aristas</strong> que cumplen la condición
            de cercanía: <TeX>{'|v_A - v_B| \\le \\epsilon'}</TeX>. Visualmente, es un "tubo" o banda de
            aristas cruzadas en el centro del bipartito.
          </p>
        </Definition>

        <h4 className="font-bold text-slate-800 dark:text-slate-200 mt-6 mb-2">3.2 Algoritmo WF y Mapeo Simplicial</h4>

        <Algorithm id="3.2" title="k-Acuerdo Aproximado (Mapeo Simplicial)">
          <div className="space-y-1">
            <p><span className="text-blue-400">Idea:</span> El "mapeo simplicial" mueve al centro del intervalo de vistas</p>
            <p className="mt-2">1. <span className="text-yellow-300">Difusión:</span> Publico mi valor en la memoria compartida</p>
            <p>2. <span className="text-yellow-300">Snapshot:</span> Leo los valores de TODOS los agentes</p>
            <p>3. <span className="text-yellow-300">Mapeo simplicial:</span> Me muevo al baricentro de lo que veo</p>
            <p className="pl-4">mi_valor = (min(vista) + max(vista)) / 2</p>
            <p className="mt-2 text-slate-400">{'// Cada ronda reduce el diámetro por factor 3'}</p>
          </div>
        </Algorithm>

        <h4 className="font-bold text-slate-800 dark:text-slate-200 mt-6 mb-2">3.3 Reducción y Número de Rondas</h4>

        <Theorem id="3.3.1" title="Convergencia del k-acuerdo aproximado">
          <p>Cada ronda de write-snapshot con mapeo simplicial reduce la distancia máxima entre
            valores de los agentes por un <strong>factor de 3</strong>.</p>
          <FormulaBox className="my-2">
            <TeX block>{'D_r \\le \\frac{D_0}{3^r}'}</TeX>
          </FormulaBox>
          <p>Para lograr <TeX>{'D_r \\le 1'}</TeX> partiendo de distancia inicial <TeX>k</TeX>:</p>
          <FormulaBox className="my-2">
            <TeX block>{'3^r \\ge k \\implies r \\ge \\log_3(k) \\implies r = \\lceil \\log_3(k) \\rceil'}</TeX>
          </FormulaBox>
        </Theorem>

        <Proof title="Por qué factor 3." variant="theorem">
          <p>En cada ronda, cada proceso ve un subconjunto de los valores actuales (por el snapshot).
            El baricentro divide la distancia entre min y max por la mitad. Pero como hay hasta 3
            "bloques" de procesos (los que ejecutan primero, segundo, tercero en el IS), la distancia
            máxima entre baricentros de bloques adyacentes es <TeX>{'D/3'}</TeX>.</p>
          <p className="mt-2">Formalmente: si los valores están en <TeX>{'[a, b]'}</TeX> con <TeX>{'D = b - a'}</TeX>,
            después de una ronda los nuevos valores están en <TeX>{'[a + D/3, b - D/3]'}</TeX>,
            con nuevo diámetro <TeX>{'D/3'}</TeX>.</p>
        </Proof>
      </Section>

      <KApproxAgreement />

      {/* === EJERCICIO 4 === */}
      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">Ejercicio 4: "La Carta Robada" de Poe — Cómputo Distribuido</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          Interpretamos el cuento de Poe como un problema de conocimiento distribuido.
          Los personajes son agentes: <TeX>{'\\mathcal{A} = \\{R, D, M, P, Du\\}'}</TeX> (Reina, Rey, Ministro, Policía, Dupin).
          La "carta" es un token de información.
        </p>

        <Example title="Las 4 fases del cuento como evolución del conocimiento" steps={[
          <div key="s1">
            <p><strong>Fase 1: El Robo (Asimetría Inicial)</strong></p>
            <p className="mt-1">La Reina <TeX>R</TeX> tiene el token. El Rey <TeX>D</TeX> está presente pero ignora el contenido.
              El Ministro <TeX>M</TeX> entra, ve la situación, y roba el token sustituyéndolo a plena vista frente a <TeX>R</TeX>.</p>
            <p className="mt-2"><strong>Topología:</strong> Se crea un canal privado asimétrico.</p>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li><TeX>M</TeX> sabe que tiene la carta</li>
              <li><TeX>R</TeX> sabe que <TeX>M</TeX> la tiene</li>
              <li><TeX>R</TeX> sabe que <TeX>R</TeX> sabe (conocimiento mutuo)</li>
              <li><TeX>D</TeX> tiene conocimiento nulo de toda la operación</li>
            </ul>
          </div>,
          <div key="s2">
            <p><strong>Fase 2: La Búsqueda de la Policía (Fallo de Protocolo)</strong></p>
            <p className="mt-1">La Policía <TeX>P</TeX> ejecuta un algoritmo de búsqueda exhaustiva:
              registros de cajones, detrás de espejos, etc. <TeX>M</TeX>, anticipándose, deja la carta
              expuesta en un nodo <strong>totalmente público</strong>, pero disfrazada como información irrelevante.</p>
            <p className="mt-2"><strong>Topología:</strong> <TeX>P</TeX> asume que la topología es de ocultamiento físico.
              <TeX>M</TeX> saca la carta del espacio de búsqueda predefinido de <TeX>P</TeX>.
              El filtro receptor de <TeX>P</TeX> falla al descartar el canal público.</p>
          </div>,
          <div key="s3">
            <p><strong>Fase 3: El Análisis de Dupin (Metaconocimiento)</strong></p>
            <p className="mt-1">Dupin <TeX>Du</TeX> entra a la red. Razona: "<TeX>M</TeX> es inteligente;
              si sabe que <TeX>P</TeX> buscará en lo oculto, <TeX>M</TeX> debió usar el canal más obvio."</p>
            <p className="mt-2"><TeX>Du</TeX> localiza visualmente el token. Ahora <TeX>Du</TeX> tiene el dato,
              pero <TeX>M</TeX> <strong>no sabe</strong> que <TeX>Du</TeX> lo tiene.</p>
          </div>,
          <div key="s4">
            <p><strong>Fase 4: La Recuperación (Sobreescritura Asíncrona)</strong></p>
            <p className="mt-1"><TeX>Du</TeX> vuelve al día siguiente, genera una interrupción en el sistema
              (un disparo en la calle) que distrae a <TeX>M</TeX>. En ese instante asíncrono, <TeX>Du</TeX> extrae
              el token real y escribe un dato basura (una carta falsa) en el nodo público.</p>
            <p className="mt-2"><strong>Estado final:</strong></p>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li><TeX>Du</TeX> (y consecuentemente <TeX>R</TeX>) recupera la información</li>
              <li>La topología de conocimiento colapsa para el adversario: <TeX>M</TeX> termina con un
                conocimiento corrupto — cree falsamente que aún posee el token</li>
            </ul>
          </div>,
        ]} />

        <Remark title="Lecciones de cómputo distribuido">
          <p>El cuento ilustra conceptos fundamentales del campo:</p>
          <ul className="list-disc pl-5 mt-1 space-y-1 text-sm">
            <li><strong>Ocultamiento por publicidad:</strong> La seguridad por oscuridad falla; la seguridad
              por transparencia (steganografía) puede funcionar contra adversarios con modelo incorrecto.</li>
            <li><strong>Metaconocimiento:</strong> Dupin razona sobre el razonamiento de M, que a su vez
              razona sobre P. Es un juego de niveles de conocimiento <TeX>{'K_M K_P \\phi'}</TeX>.</li>
            <li><strong>Escritura asíncrona:</strong> La sustitución de la carta explota una ventana de
              tiempo donde M está distraído — un ejemplo de acceso concurrente no sincronizado.</li>
          </ul>
        </Remark>
      </Section>
    </Chapter>
  )
}
