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
