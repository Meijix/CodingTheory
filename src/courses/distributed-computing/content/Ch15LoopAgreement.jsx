import Chapter from '@/platform/components/Chapter'
import Section from '@/platform/components/Section'
import Definition from '@/platform/components/Definition'
import Theorem from '@/platform/components/Theorem'
import Proof from '@/platform/components/Proof'
import Remark from '@/platform/components/Remark'
import Example from '@/platform/components/Example'
import FormulaBox from '@/platform/components/FormulaBox'
import TeX from '@/platform/components/TeX'
import StudyQuestions from '@/platform/components/StudyQuestions'

export default function Ch15LoopAgreement() {
  return (
    <Chapter title="Capítulo 15: Clasificación de Tareas Loop Agreement">

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">15.1 Tareas de Loop Agreement</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          Las tareas de <strong>loop agreement</strong> forman una familia rica que revela la complejidad
          del universo de tareas distribuidas. La idea es que los procesos deben acordar valores que formen
          un <em>lazo</em> (loop) en algún espacio topológico. Estas tareas conectan la computabilidad
          distribuida con conceptos profundos de topología algebraica y teoría de grupos.
        </p>

        <Definition title="Definición 15.1.1 — Tarea de Loop Agreement">
          <p className="text-sm text-slate-700">
            Sea <TeX>X</TeX> un espacio topológico y <TeX>{'x_0 \\in X'}</TeX> un punto base. La{' '}
            <strong>tarea de loop agreement sobre <TeX>X</TeX></strong> para <TeX>{'n+1'}</TeX> procesos
            se define así: cada proceso <TeX>{'p_i'}</TeX> recibe como entrada un punto{' '}
            <TeX>{'a_i \\in X'}</TeX> (los puntos de entrada forman un lazo{' '}
            <TeX>{'\\gamma: S^1 \\to X'}</TeX>). Cada proceso debe decidir un punto{' '}
            <TeX>{'b_i \\in X'}</TeX> tal que los puntos de salida forman un lazo{' '}
            <TeX>{'\\gamma\\prime'}</TeX> que es <strong>homotópicamente trivial</strong> (contractible
            a un punto) en <TeX>X</TeX>. Además, si todos los procesos participan, la homotopía entre
            el lazo de entrada y el trivial debe ser consistente.
          </p>
        </Definition>

        <Example title="Loop agreement en el círculo">
          <p>Sea <TeX>{'X = S^1'}</TeX> (el círculo). Los procesos reciben puntos en el círculo que
            forman un lazo con <em>winding number</em> <TeX>k</TeX>. Deben producir un lazo con winding
            number <TeX>0</TeX> (contractible). Si <TeX>{'k \\neq 0'}</TeX>, esto es posible wait-free
            porque <TeX>{'\\pi_1(S^1) \\cong \\mathbb{Z}'}</TeX> y el protocolo puede "desenrollar"
            el lazo. Sin embargo, la dificultad depende de la topología del espacio.</p>
        </Example>

        <Remark title="Intuición geométrica">
          <p>Visualicemos los procesos como puntos en un collar de cuentas sobre un espacio <TeX>X</TeX>.
            La entrada los coloca formando un lazo; la tarea es mover cada cuenta (localmente, sin
            coordinación global) para que el collar resultante sea contractible. La dificultad de
            "deshacer" el lazo depende del grupo fundamental de <TeX>X</TeX>.</p>
        </Remark>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">15.2 Conexión con el Grupo Fundamental</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          La solubilidad de loop agreement está íntimamente ligada al grupo fundamental{' '}
          <TeX>{'\\pi_1(X)'}</TeX> del espacio sobre el que se define la tarea.
        </p>

        <Theorem id="15.2.1" title="Loop agreement y grupo fundamental">
          <p>La tarea de loop agreement sobre <TeX>X</TeX> es resoluble wait-free si y solo si{' '}
            <TeX>{'\\pi_1(X) = 0'}</TeX> (es decir, <TeX>X</TeX> es simplemente conexo).</p>
        </Theorem>

        <Proof title="Idea de la demostración." variant="theorem">
          <p><strong>(<TeX>{'\\Leftarrow'}</TeX>)</strong> Si <TeX>{'\\pi_1(X) = 0'}</TeX>, todo lazo
            es contractible. Cada proceso puede decidir <TeX>{'b_i = x_0'}</TeX> (el punto base),
            produciendo un lazo degenerado que es trivialmente contractible.</p>
          <p><strong>(<TeX>{'\\Rightarrow'}</TeX>)</strong> Si <TeX>{'\\pi_1(X) \\neq 0'}</TeX>, existe
            un lazo <TeX>{'\\gamma'}</TeX> no contractible. La imposibilidad se demuestra mostrando que
            el complejo de protocolo, al ser altamente conexo, no puede distinguir consistentemente entre
            lazos homotópicos y no homotópicos al trivial. Un argumento de indistinguibilidad muestra
            que el mapa de decisión violaría la propiedad topológica requerida.</p>
        </Proof>

        <FormulaBox>
          <TeX displayMode>{'\\text{Loop agreement sobre } X \\text{ resoluble wait-free} \\iff \\pi_1(X) = 0'}</TeX>
        </FormulaBox>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">15.3 Conexión con el Problema de la Palabra</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          La conexión más sorprendente de loop agreement es con el <strong>problema de la palabra</strong>{' '}
          para grupos finitamente presentados, un problema clásico de la teoría de computabilidad
          (Turing) que resulta ser indecidible en general.
        </p>

        <Definition title="Definición 15.3.1 — Problema de la Palabra">
          <p className="text-sm text-slate-700">
            Dado un grupo <TeX>G</TeX> finitamente presentado por generadores y relaciones{' '}
            <TeX>{'G = \\langle g_1, \\ldots, g_k \\mid r_1, \\ldots, r_m \\rangle'}</TeX>, el{' '}
            <strong>problema de la palabra</strong> pregunta: dada una palabra{' '}
            <TeX>{'w = g_{i_1}^{\\epsilon_1} \\cdots g_{i_\\ell}^{\\epsilon_\\ell}'}</TeX>,
            ¿es <TeX>w</TeX> igual a la identidad en <TeX>G</TeX>?
          </p>
        </Definition>

        <Theorem id="15.3.1" title="Loop agreement y el problema de la palabra">
          <p>Para cada grupo finitamente presentado <TeX>G</TeX>, existe un espacio <TeX>{'X_G'}</TeX> con{' '}
            <TeX>{'\\pi_1(X_G) \\cong G'}</TeX> tal que la tarea de loop agreement sobre{' '}
            <TeX>{'X_G'}</TeX> es resoluble wait-free si y solo si <TeX>{'G = 0'}</TeX> (el grupo
            trivial). Determinar si una tarea de loop agreement dada es resoluble es tan difícil como
            resolver el problema de la palabra para <TeX>G</TeX>.</p>
        </Theorem>

        <Remark title="Consecuencia para la computabilidad distribuida">
          <p>Este resultado implica que no existe un algoritmo general que, dada una tarea de loop
            agreement (especificada por un complejo simplicial finito), determine si es resoluble
            wait-free. La computabilidad distribuida contiene problemas <strong>indecidibles</strong>{' '}
            — el paisaje de tareas es tan rico como la teoría de grupos finitamente presentados.</p>
        </Remark>

        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 p-4 rounded-lg mt-4">
          <h4 className="font-bold text-amber-800 dark:text-amber-300 mb-2 text-sm">Cadena de reducciones:</h4>
          <div className="text-sm text-slate-700 dark:text-slate-300 space-y-1">
            <p>1. Grupo finitamente presentado <TeX>G</TeX>{' '}
              <TeX>{'\\longrightarrow'}</TeX> espacio <TeX>{'X_G'}</TeX> con{' '}
              <TeX>{'\\pi_1(X_G) \\cong G'}</TeX></p>
            <p>2. Loop agreement sobre <TeX>{'X_G'}</TeX>{' '}
              <TeX>{'\\longrightarrow'}</TeX> resoluble iff <TeX>{'G = 0'}</TeX></p>
            <p>3. Decidir si <TeX>{'G = 0'}</TeX>{' '}
              <TeX>{'\\longrightarrow'}</TeX> requiere resolver el problema de la palabra</p>
            <p>4. El problema de la palabra es <strong>indecidible</strong> en general (Novikov, Boone)</p>
          </div>
        </div>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">15.4 Riqueza del Universo de Tareas</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          Las tareas de loop agreement demuestran que el universo de tareas distribuidas es enormemente
          rico. No se trata solo de unas pocas tareas como consenso, set agreement o renaming: hay una
          jerarquía infinita e incomparable de niveles de dificultad.
        </p>

        <Theorem id="15.4.1" title="Incomparabilidad de tareas loop agreement">
          <p>Existen familias infinitas de tareas de loop agreement{' '}
            <TeX>{'\\{T_G\\}_{G \\in \\mathcal{G}}'}</TeX> indexadas por grupos finitamente presentados
            tales que <TeX>{'T_{G_1}'}</TeX> no reduce a <TeX>{'T_{G_2}'}</TeX> ni viceversa cuando{' '}
            <TeX>{'G_1 \\ncong G_2'}</TeX>. La estructura de reducibilidad entre estas tareas refleja
            las relaciones algebraicas entre los grupos correspondientes.</p>
        </Theorem>

        <Remark title="Más allá de la jerarquía lineal">
          <p>A diferencia de la jerarquía de set agreement (que es esencialmente lineal: <TeX>1</TeX>-SA{' '}
            es más difícil que <TeX>2</TeX>-SA, que es más difícil que <TeX>3</TeX>-SA, etc.), las tareas
            de loop agreement forman una estructura parcialmente ordenada rica con ramas incomparables.
            Esto refleja la complejidad de la teoría de grupos: hay grupos que no se "comparan" entre
            sí de manera natural.</p>
        </Remark>

        <FormulaBox>
          <TeX displayMode>{'\\text{Universo de tareas} \\supseteq \\{\\text{Loop}_{X_G} : G \\text{ finitamente presentado}\\} \\cong \\text{Grupos f.p.} / {\\cong}'}</TeX>
        </FormulaBox>
      </Section>

      <StudyQuestions title="Preguntas de Estudio — Capítulo 15" questions={[
        {
          type: 'conceptual',
          question: <span>¿Qué es una tarea de loop agreement y por qué depende del grupo fundamental del espacio?</span>,
          answer: <span>En loop agreement, los procesos reciben puntos que forman un lazo en un espacio <TeX>X</TeX> y deben producir un lazo contractible. Si <TeX>{'\\pi_1(X) = 0'}</TeX>, todo lazo es contractible y la tarea es trivial. Si <TeX>{'\\pi_1(X) \\neq 0'}</TeX>, existen lazos no contractibles que los procesos no pueden "deshacer" de forma wait-free por indistinguibilidad local.</span>,
        },
        {
          type: 'proof',
          question: <span>¿Por qué la indecidibilidad del problema de la palabra implica que la solubilidad distribuida es indecidible?</span>,
          answer: <span>Para cada grupo <TeX>G</TeX>, loop agreement sobre <TeX>{'X_G'}</TeX> es resoluble iff <TeX>{'G = 0'}</TeX>. Si pudiéramos decidir algorítmicamente la solubilidad de toda tarea de loop agreement, podríamos decidir si cualquier grupo finitamente presentado es trivial. Pero esto es equivalente al problema de la palabra (decidir si toda palabra es la identidad), que Novikov y Boone demostraron indecidible. Contradicción.</span>,
        },
        {
          type: 'conceptual',
          question: <span>¿Cómo difiere la estructura del universo de tareas loop agreement de la jerarquía de set agreement?</span>,
          answer: <span>La jerarquía de <TeX>k</TeX>-set agreement es lineal: cada nivel es estrictamente más fuerte que el siguiente. Las tareas de loop agreement forman un orden parcial con ramas incomparables, ya que están parametrizadas por grupos finitamente presentados cuyas relaciones algebraicas no son lineales. Existen pares de tareas donde ninguna reduce a la otra.</span>,
        },
      ]} />
    </Chapter>
  )
}
