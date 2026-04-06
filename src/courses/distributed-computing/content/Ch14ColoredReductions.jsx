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

export default function Ch14ColoredReductions() {
  return (
    <Chapter title="Capítulo 14: Simulaciones y Reducciones para Tareas con Color">

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">14.1 Motivación: Tareas Cromáticas</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          En una <strong>tarea cromática</strong>, la identidad del proceso importa: la especificación
          distingue qué proceso produce qué salida. Renaming, election, y muchas tareas de simetry
          breaking son cromáticas. Los resultados de simulación del Capítulo 7 (BG simulation) se
          formularon para tareas <em>colorless</em>. Este capítulo extiende esas técnicas al caso
          cromático, mostrando que los modelos de memoria compartida son equivalentes para tareas
          cromáticas bajo las condiciones adecuadas.
        </p>

        <Definition title="Definición 14.1.1 — Tarea cromática vs. colorless">
          <p className="text-sm text-slate-700">
            Una tarea <TeX>{'(\\mathcal{I}, \\mathcal{O}, \\Delta)'}</TeX> es <strong>colorless</strong>{' '}
            si cualquier proceso puede adoptar la entrada o salida de cualquier otro: los complejos{' '}
            <TeX>{'\\mathcal{I}'}</TeX> y <TeX>{'\\mathcal{O}'}</TeX> son cerrados bajo tomar subconfiguraciones
            con procesos renombrados. Es <strong>cromática</strong> en caso contrario: la asignación de
            valores a procesos específicos es parte de la especificación.
          </p>
        </Definition>

        <Example title="Ejemplos de tareas cromáticas">
          <p><strong>Renaming:</strong> Cada proceso debe elegir su propio nombre; no puede adoptar el
            de otro. La validez depende de qué proceso elige qué nombre.</p>
          <p className="mt-2"><strong>Consenso simétrico:</strong> Los procesos deben acordar un valor,
            pero con la restricción adicional de que la función de decisión respete simetrías de los
            identificadores. Esto añade estructura cromática.</p>
        </Example>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">14.2 Extensión de la Simulación BG</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          La simulación BG (Borowsky-Gafni) permite que <TeX>{'t+1'}</TeX> procesos simulen un sistema
          wait-free de <TeX>{'n+1'}</TeX> procesos para tareas colorless. Para tareas cromáticas, se
          necesita una extensión cuidadosa que preserve la estructura de colores.
        </p>

        <Definition title="Definición 14.2.1 — Simulación cromática">
          <p className="text-sm text-slate-700">
            Una <strong>simulación cromática</strong> de un modelo <TeX>{'\\mathcal{M}_1'}</TeX> en un
            modelo <TeX>{'\\mathcal{M}_2'}</TeX> es un protocolo en <TeX>{'\\mathcal{M}_2'}</TeX> tal que:
            (1) cada proceso simulado mantiene su identidad (color), (2) las vistas simuladas son
            consistentes con ejecuciones reales de <TeX>{'\\mathcal{M}_1'}</TeX>, y (3) si un proceso
            simulador <TeX>{'p_i'}</TeX> simula al proceso <TeX>{'q_j'}</TeX>, el color <TeX>j</TeX>{' '}
            se preserva en la salida.
          </p>
        </Definition>

        <Algorithm id="14.2.1" title="Simulación BG cromática">
          <p>1. Cada simulador <TeX>{'s_i'}</TeX> se asigna a un proceso simulado <TeX>{'q_{\\pi(i)}'}</TeX>.</p>
          <p>2. <TeX>{'s_i'}</TeX> ejecuta el protocolo de <TeX>{'q_{\\pi(i)}'}</TeX> en nombre suyo,</p>
          <p>{'   '}usando objetos de acuerdo (safe agreement) para coordinar.</p>
          <p>3. Cuando un simulador completa la simulación de su proceso asignado,</p>
          <p>{'   '}adopta la decisión con el color correcto <TeX>{'\\pi(i)'}</TeX>.</p>
          <p>4. Si un simulador falla, otros pueden completar la simulación</p>
          <p>{'   '}del mismo proceso usando los objetos de acuerdo compartidos.</p>
          <p className="text-yellow-300 mt-2">-- Clave: la asignación de colores es fija y determinista.</p>
        </Algorithm>

        <Remark title="Dificultad del caso cromático">
          <p>En la simulación colorless, no importa quién simula a quién: cualquier proceso puede
            adoptar cualquier resultado. En el caso cromático, la asignación <TeX>{'\\pi'}</TeX> debe ser
            consistente, y un simulador no puede "cambiar de color" durante la ejecución. Esto impone
            restricciones adicionales sobre qué modelos pueden simularse mutuamente.</p>
        </Remark>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">14.3 Equivalencia de Modelos de Memoria Compartida</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          Un resultado central de la teoría es que, para la solubilidad de tareas, los modelos de
          memoria compartida comunes son equivalentes. Específicamente, el modelo de{' '}
          <strong>snapshot atómico</strong> y el modelo de <strong>lectura/escritura</strong> resuelven
          exactamente las mismas tareas cromáticas.
        </p>

        <Theorem id="14.3.1" title="Equivalencia snapshot-lectura/escritura para tareas cromáticas">
          <p>Una tarea cromática <TeX>{'(\\mathcal{I}, \\mathcal{O}, \\Delta)'}</TeX> es resoluble
            wait-free en el modelo de snapshot atómico si y solo si es resoluble wait-free en el modelo
            de lectura/escritura (read-write).</p>
        </Theorem>

        <Proof title="Idea de la demostración." variant="theorem">
          <p>La dirección snapshot <TeX>{'\\Rightarrow'}</TeX> read-write es inmediata: un snapshot se
            puede implementar wait-free usando solo lecturas y escrituras (construcción de
            Afek et al.).</p>
          <p>La dirección read-write <TeX>{'\\Rightarrow'}</TeX> snapshot es más sutil. Se muestra que
            el complejo de protocolo de read-write (tras suficientes rondas) es una subdivisión del
            complejo de protocolo de snapshot. Ambos complejos tienen la misma topología — son
            variedades de la misma clase — y por tanto admiten los mismos mapas de decisión cromáticos.</p>
        </Proof>

        <FormulaBox>
          <TeX displayMode>{'\\text{Soluble}_{\\text{snapshot}}^{\\text{wf}}(T) \\iff \\text{Soluble}_{\\text{read-write}}^{\\text{wf}}(T) \\quad \\text{para toda tarea cromática } T'}</TeX>
        </FormulaBox>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">14.4 El Teorema de Simulación para Tareas Cromáticas</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          Generalizamos la equivalencia a una familia más amplia de modelos, obteniendo un teorema de
          simulación unificado.
        </p>

        <Theorem id="14.4.1" title="Teorema de simulación cromática">
          <p>Sean <TeX>{'\\mathcal{M}_1'}</TeX> y <TeX>{'\\mathcal{M}_2'}</TeX> dos modelos de memoria
            compartida cuyos complejos de protocolo son subdivisiones cromáticas del simplex de entrada.
            Si existe una simulación cromática de <TeX>{'\\mathcal{M}_1'}</TeX> en{' '}
            <TeX>{'\\mathcal{M}_2'}</TeX>, entonces toda tarea cromática resoluble en{' '}
            <TeX>{'\\mathcal{M}_1'}</TeX> es resoluble en <TeX>{'\\mathcal{M}_2'}</TeX>.</p>
        </Theorem>

        <Proof title="Esquema de la demostración." variant="lemma">
          <p>Sea <TeX>{'\\delta_1'}</TeX> un mapa de decisión para la tarea <TeX>T</TeX> en{' '}
            <TeX>{'\\mathcal{M}_1'}</TeX>, definido sobre el complejo de protocolo{' '}
            <TeX>{'\\mathcal{P}_1'}</TeX>. La simulación cromática produce un mapa{' '}
            <TeX>{'\\phi: \\mathcal{P}_2 \\to \\mathcal{P}_1'}</TeX> que preserva colores. Entonces
            la composición <TeX>{'\\delta_2 = \\delta_1 \\circ \\phi'}</TeX> es un mapa de decisión
            cromático válido para <TeX>T</TeX> en <TeX>{'\\mathcal{M}_2'}</TeX>. La preservación de
            colores garantiza que <TeX>{'\\delta_2'}</TeX> asigna salidas al proceso correcto.</p>
        </Proof>

        <Remark title="Consecuencias prácticas">
          <p>Este teorema justifica trabajar con snapshots atómicos como modelo "canónico": cualquier
            resultado de imposibilidad o algoritmo para snapshots se transfiere automáticamente a
            read-write y viceversa. Al diseñar algoritmos, podemos asumir snapshots (más simples de
            analizar) sin perder generalidad.</p>
        </Remark>

        <div className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 rounded-lg mt-4">
          <h4 className="font-bold text-slate-700 dark:text-slate-200 mb-2 text-sm">Modelos equivalentes para tareas cromáticas:</h4>
          <ul className="list-disc pl-5 text-sm text-slate-700 dark:text-slate-300 space-y-1">
            <li>Registros de lectura/escritura atómicos</li>
            <li>Snapshot atómico</li>
            <li>Immediate snapshot</li>
            <li>Iterated immediate snapshot</li>
          </ul>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
            Todos estos modelos resuelven exactamente el mismo conjunto de tareas cromáticas en modo wait-free.
          </p>
        </div>
      </Section>

      <StudyQuestions title="Preguntas de Estudio — Capítulo 14" questions={[
        {
          type: 'conceptual',
          question: <span>¿Cuál es la diferencia clave entre una simulación colorless y una cromática?</span>,
          answer: <span>En una simulación colorless, un simulador puede adoptar la salida de cualquier proceso simulado sin importar la identidad. En una simulación cromática, cada simulador está asignado a un color fijo y solo puede producir salidas para ese color. Esto preserva la estructura identitaria de la tarea, pero limita la flexibilidad de la simulación.</span>,
        },
        {
          type: 'proof',
          question: <span>¿Por qué la equivalencia snapshot/read-write es menos obvia para tareas cromáticas que para colorless?</span>,
          answer: <span>Para tareas colorless, basta mostrar que ambos complejos de protocolo tienen la misma conectividad. Para tareas cromáticas, necesitamos que el mapa entre complejos preserve colores, no solo topología. La implementación de snapshot con read-write preserva colores naturalmente, pero la dirección inversa requiere mostrar que la subdivisión read-write refina cromáticamente a la de snapshot.</span>,
        },
        {
          type: 'conceptual',
          question: <span>¿Qué implicación práctica tiene el Teorema 14.4.1 para el diseño de algoritmos?</span>,
          answer: <span>Permite diseñar y analizar algoritmos en el modelo más conveniente (típicamente snapshots atómicos por su limpieza teórica) con la garantía de que se pueden implementar en modelos más básicos (read-write) sin perder corrección. Esto separa el diseño algorítmico de los detalles de implementación de primitivas de comunicación.</span>,
        },
      ]} />
    </Chapter>
  )
}
