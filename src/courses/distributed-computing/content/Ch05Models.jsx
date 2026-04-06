import SetAgreement from '@/courses/distributed-computing/simulators/SetAgreement'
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

export default function Ch05Models() {
  return (
    <Chapter title="Capitulo 5: Solubilidad en Distintos Modelos">

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">5.1 Modelos de Fallas y Resilencia</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          En los capitulos anteriores trabajamos principalmente con el modelo <strong>wait-free</strong>,
          donde cualquier numero de procesos puede fallar. Ahora estudiaremos modelos intermedios:
          el parametro <TeX>t</TeX> controla la adversidad del entorno y, con ella, el conjunto de
          tareas que se pueden resolver.
        </p>

        <Definition title="Definicion 5.1.1 — Modelo t-resiliente">
          <p className="text-sm text-slate-700">
            Dado un sistema de <TeX>n</TeX> procesos, un protocolo es{' '}
            <strong><TeX>t</TeX>-resiliente</strong> si funciona correctamente siempre que
            a lo mas <TeX>t</TeX> procesos sufran fallas de crash. Formalmente, el adversario
            puede detener hasta <TeX>t</TeX> procesos; los restantes <TeX>{'n - t'}</TeX> deben
            terminar y decidir valores correctos.
          </p>
          <FormulaBox className="mt-2">
            <TeX block>{'0 \\le t \\le n-1'}</TeX>
          </FormulaBox>
          <p className="text-sm text-slate-700 mt-2">
            Cuando <TeX>{'t = 0'}</TeX> no hay fallas (modelo sin fallas).
            Cuando <TeX>{'t = n-1'}</TeX> recuperamos el modelo wait-free.
          </p>
        </Definition>

        <Remark title="Intuicion clave">
          <p>A menor <TeX>t</TeX>, mas procesos sobreviven en toda ejecucion, lo que les permite
            intercambiar mas informacion y coordinarse mejor. Esto se traduce en complejos de
            protocolo con <strong>mayor conectividad</strong>, y por tanto mas tareas se vuelven
            resolubles.</p>
        </Remark>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">5.2 Modelo Sincrono vs Asincrono</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          La sincronia del sistema es otra dimension fundamental que afecta la solubilidad.
        </p>

        <Definition title="Definicion 5.2.1 — Modelo sincrono">
          <p className="text-sm text-slate-700">
            En el modelo <strong>sincrono</strong>, la computacion avanza en <strong>rondas</strong>.
            En cada ronda, todo proceso activo (i) envia mensajes a todos, (ii) recibe mensajes
            de todos los procesos activos, y (iii) realiza computo local. Un proceso que falla
            en la ronda <TeX>r</TeX> puede enviar un subconjunto de sus mensajes de esa ronda.
          </p>
        </Definition>

        <Definition title="Definicion 5.2.2 — Modelo asincrono">
          <p className="text-sm text-slate-700">
            En el modelo <strong>asincrono</strong>, no hay cota en el tiempo relativo entre
            pasos de distintos procesos. Un proceso no puede distinguir entre un proceso lento y
            uno que ha fallado. La comunicacion se realiza mediante memoria compartida
            (read/write o snapshot atomico).
          </p>
        </Definition>

        <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 p-4 rounded-lg mt-4">
          <h4 className="font-bold text-emerald-800 dark:text-emerald-300 mb-2 text-sm">Comparacion rapida:</h4>
          <ul className="list-disc pl-5 text-sm text-slate-700 dark:text-slate-300 space-y-1">
            <li><strong>Sincrono:</strong> rondas globales, deteccion de fallas, consenso resoluble con <TeX>{'t < n'}</TeX>.</li>
            <li><strong>Asincrono:</strong> sin rondas, fallas indetectables, consenso imposible (FLP).</li>
          </ul>
        </div>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">5.3 El Problema de k-Set Agreement</h3>

        <Definition title="Definicion 5.3.1 — k-set agreement">
          <p className="text-sm text-slate-700">
            En el problema de <strong><TeX>k</TeX>-set agreement</strong>, cada proceso
            comienza con un valor de entrada y debe decidir un valor de salida tal que:
          </p>
          <ul className="list-disc pl-5 text-sm text-slate-700 mt-1 space-y-1">
            <li><strong>Validez:</strong> Cada valor de decision debe ser el valor de entrada de algun proceso.</li>
            <li><strong>Acuerdo:</strong> El conjunto de valores decididos tiene a lo mas <TeX>k</TeX> elementos distintos.</li>
            <li><strong>Terminacion:</strong> Todo proceso correcto eventualmente decide.</li>
          </ul>
          <FormulaBox className="mt-2">
            <TeX block>{'|\\{\\text{valores decididos}\\}| \\le k'}</TeX>
          </FormulaBox>
        </Definition>

        <Remark title="Consenso como caso particular">
          <p>Consenso es exactamente <TeX>1</TeX>-set agreement: todos los procesos deben decidir
            el mismo valor. A medida que <TeX>k</TeX> crece, el problema se relaja y se vuelve
            mas facil de resolver.</p>
        </Remark>

        <Example title="k-set agreement con 4 procesos">
          <p>
            Consideremos <TeX>{'n = 4'}</TeX> procesos con entradas <TeX>{'\\{a, b, c, d\\}'}</TeX>.
            Para <TeX>{'k = 2'}</TeX>, una ejecucion valida podria tener decisiones{' '}
            <TeX>{'(a, a, b, b)'}</TeX> o <TeX>{'(c, c, c, c)'}</TeX>, pero no{' '}
            <TeX>{'(a, b, c, c)'}</TeX> (tres valores distintos).
          </p>
        </Example>

        <Theorem id="5.3.2" title="Solubilidad del k-set agreement">
          <p>
            El <TeX>k</TeX>-set agreement es resoluble de forma <TeX>t</TeX>-resiliente
            si y solo si <TeX>{'t < k'}</TeX>.
          </p>
          <FormulaBox className="mt-2">
            <TeX block>{'k\\text{-set agreement resoluble} \\iff t < k'}</TeX>
          </FormulaBox>
        </Theorem>

        <Proof title="Idea de la demostracion (direccion positiva)." variant="theorem">
          <p>
            Si <TeX>{'t < k'}</TeX>, construimos un protocolo: ejecutar una ronda de intercambio
            de informacion completa. Cada proceso que sobrevive la ronda observa al menos{' '}
            <TeX>{'n - t'}</TeX> valores de entrada. Como a lo mas <TeX>t</TeX> procesos
            fallan, hay al menos <TeX>{'n - t'}</TeX> sobrevivientes. Cada proceso decide
            el minimo valor que observo. Ya que al menos <TeX>{'n - t > n - k'}</TeX> procesos
            sobreviven, los valores minimos observados difieren en a lo mas <TeX>{'k - 1'}</TeX>{' '}
            posiciones, garantizando a lo mas <TeX>k</TeX> valores decididos.
          </p>
        </Proof>

        <Proof title="Idea de la demostracion (imposibilidad, direccion negativa)." variant="theorem">
          <p>
            Si <TeX>{'t \\ge k'}</TeX>, la imposibilidad se demuestra usando el{' '}
            <strong>Lema de Sperner</strong> generalizado y propiedades topologicas del complejo de
            protocolo. El complejo de protocolo <TeX>{'\\mathcal{P}'}</TeX> despues de cualquier
            numero finito de rondas tiene conectividad suficientemente alta, y un argumento basado
            en la homologia muestra que no existe mapa simplicial de <TeX>{'\\mathcal{P}'}</TeX>{' '}
            al complejo de salida que respete la especificacion.
          </p>
        </Proof>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">5.4 Conectividad del Complejo de Protocolo</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          La relacion entre el parametro de resilencia <TeX>t</TeX> y la conectividad del complejo
          de protocolo es central en la teoria topologica de la computabilidad distribuida.
        </p>

        <Theorem id="5.4.1" title="Conectividad y t-resilencia">
          <p>
            Despues de <TeX>r</TeX> rondas de comunicacion en un modelo <TeX>t</TeX>-resiliente
            con <TeX>n</TeX> procesos, el complejo de protocolo <TeX>{'\\mathcal{P}'}</TeX> es{' '}
            <TeX>{'(n - t - 2)'}</TeX>-conexo.
          </p>
          <FormulaBox className="mt-2">
            <TeX block>{'\\text{conn}(\\mathcal{P}) \\ge n - t - 2'}</TeX>
          </FormulaBox>
        </Theorem>

        <Remark title="Casos extremos">
          <p>
            Para el modelo wait-free (<TeX>{'t = n-1'}</TeX>), la conectividad es <TeX>{'n - (n-1) - 2 = -1'}</TeX>,
            es decir, el complejo puede estar <strong>desconectado</strong>. Para <TeX>{'t = 0'}</TeX>,
            la conectividad es <TeX>{'n - 2'}</TeX>, lo que permite resolver consenso
            (necesitamos <TeX>{'(n-2)'}</TeX>-conectividad para <TeX>n</TeX> procesos).
          </p>
        </Remark>

        <Example title="Tres procesos, t = 1" steps={[
          <div key="s1">
            <p><strong>Configuracion:</strong> <TeX>{'n = 3'}</TeX> procesos, <TeX>{'t = 1'}</TeX> (a lo mas un crash). Entradas binarias.</p>
          </div>,
          <div key="s2">
            <p><strong>Complejo de protocolo:</strong> Despues de una ronda, el complejo tiene
              conectividad <TeX>{'3 - 1 - 2 = 0'}</TeX>, es decir, es <strong>conexo</strong> (un solo componente).</p>
          </div>,
          <div key="s3">
            <p><strong>Consecuencia:</strong> La conexidad permite resolver 2-set agreement
              (<TeX>{'k = 2 > t = 1'}</TeX>), pero no consenso (<TeX>{'k = 1 \\le t = 1'}</TeX>).</p>
          </div>,
        ]} />
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">5.5 Comparacion de Solubilidad entre Modelos</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          La siguiente tabla resume que tareas clasicas son resolubles en cada combinacion de modelo:
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-600">
            <thead>
              <tr className="bg-emerald-100 dark:bg-emerald-900/30">
                <th className="text-left p-2 border border-slate-300 dark:border-slate-600">Tarea</th>
                <th className="text-left p-2 border border-slate-300 dark:border-slate-600">Sin fallas</th>
                <th className="text-left p-2 border border-slate-300 dark:border-slate-600">Sincrono, <TeX>{'t < n'}</TeX></th>
                <th className="text-left p-2 border border-slate-300 dark:border-slate-600"><TeX>t</TeX>-resiliente async</th>
                <th className="text-left p-2 border border-slate-300 dark:border-slate-600">Wait-free</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="p-2 border border-slate-300 dark:border-slate-600 font-medium">Consenso</td>
                <td className="p-2 border border-slate-300 dark:border-slate-600 text-green-600">Si</td>
                <td className="p-2 border border-slate-300 dark:border-slate-600 text-green-600">Si</td>
                <td className="p-2 border border-slate-300 dark:border-slate-600 text-red-600">Solo si <TeX>{'t = 0'}</TeX></td>
                <td className="p-2 border border-slate-300 dark:border-slate-600 text-red-600">No (FLP)</td>
              </tr>
              <tr>
                <td className="p-2 border border-slate-300 dark:border-slate-600 font-medium"><TeX>k</TeX>-set agreement</td>
                <td className="p-2 border border-slate-300 dark:border-slate-600 text-green-600">Si</td>
                <td className="p-2 border border-slate-300 dark:border-slate-600 text-green-600">Si (<TeX>{'t < k'}</TeX>)</td>
                <td className="p-2 border border-slate-300 dark:border-slate-600">Si ssi <TeX>{'t < k'}</TeX></td>
                <td className="p-2 border border-slate-300 dark:border-slate-600 text-red-600">Solo <TeX>{'k = n'}</TeX></td>
              </tr>
              <tr>
                <td className="p-2 border border-slate-300 dark:border-slate-600 font-medium">Renaming</td>
                <td className="p-2 border border-slate-300 dark:border-slate-600 text-green-600">Si</td>
                <td className="p-2 border border-slate-300 dark:border-slate-600 text-green-600">Si</td>
                <td className="p-2 border border-slate-300 dark:border-slate-600">Depende de parametros</td>
                <td className="p-2 border border-slate-300 dark:border-slate-600">Si (<TeX>{'2n - 1'}</TeX> nombres)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <Remark title="Jerarquia de poder computacional">
          <p>
            La jerarquia estricta de modelos es: sin fallas {'>'} sincrono {'>'}{' '}
            <TeX>t</TeX>-resiliente (con <TeX>{'t < n-1'}</TeX>) {'>'} wait-free. Cada paso
            reduce la conectividad del complejo de protocolo y, por tanto, el conjunto de tareas
            resolubles. La topologia captura esta jerarquia de forma precisa mediante la
            conectividad de los complejos.
          </p>
        </Remark>
      </Section>

      <StudyQuestions title="Preguntas de Estudio — Capitulo 5" questions={[
        {
          type: 'conceptual',
          question: <span>Explica por que el consenso es imposible en el modelo wait-free asincrono pero es resoluble en el modelo sincrono con <TeX>{'t < n'}</TeX>.</span>,
          answer: <span>En el modelo sincrono, las rondas permiten detectar fallas: si un proceso no envia mensaje en la ronda <TeX>r</TeX>, los demas saben que fallo. Esto proporciona informacion adicional que hace el complejo de protocolo suficientemente conexo. En el modelo asincrono wait-free, no se puede distinguir entre un proceso lento y uno fallido, resultando en un complejo de protocolo desconectado que impide el consenso (resultado FLP).</span>,
        },
        {
          type: 'conceptual',
          question: <span>Si tenemos <TeX>{'n = 5'}</TeX> procesos con <TeX>{'t = 2'}</TeX>, que valores de <TeX>k</TeX> hacen resoluble el <TeX>k</TeX>-set agreement?</span>,
          answer: <span>Por el Teorema 5.3.2, el <TeX>k</TeX>-set agreement es resoluble ssi <TeX>{'t < k'}</TeX>. Con <TeX>{'t = 2'}</TeX>, necesitamos <TeX>{'k > 2'}</TeX>, es decir <TeX>{'k \\ge 3'}</TeX>. Asi, 3-set agreement, 4-set agreement y 5-set agreement son resolubles, pero 2-set agreement y consenso (1-set agreement) no lo son.</span>,
        },
        {
          type: 'proof',
          question: <span>Describe informalmente como la conectividad del complejo de protocolo se relaciona con la solubilidad del <TeX>k</TeX>-set agreement.</span>,
          answer: <span>Un protocolo <TeX>t</TeX>-resiliente produce un complejo <TeX>{'(n-t-2)'}</TeX>-conexo. Para resolver <TeX>k</TeX>-set agreement, necesitamos mapear este complejo al complejo de salida (que tiene estructura de esqueleto <TeX>{'(k-1)'}</TeX>-dimensional de un simplejo). El Lema de Sperner generalizado muestra que tal mapa existe solo cuando la conectividad del complejo de protocolo es estrictamente menor que <TeX>k</TeX>, lo que equivale a <TeX>{'t < k'}</TeX>.</span>,
        },
      ]} />
    </Chapter>
  )
}
