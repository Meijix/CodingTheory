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

export default function Ch11Computability() {
  return (
    <Chapter title="Capítulo 11: Computabilidad Wait-Free para Tareas Generales">

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">11.1 El Problema Central</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          Los capítulos anteriores trataron tareas colorless y modelos específicos. Ahora abordamos
          la pregunta más general: dada una tarea arbitraria{' '}
          <TeX>{'(\\mathcal{I}, \\mathcal{O}, \\Delta)'}</TeX> para <TeX>{'n+1'}</TeX> procesos,
          ¿es resoluble wait-free? El <strong>Asynchronous Computability Theorem</strong> (ACT) da
          la respuesta completa.
        </p>

        <Remark title="Importancia histórica">
          <p>El ACT, demostrado independientemente por Herlihy y Shavit (1999) y por Saks y Zaharoglou (2000),
            es el resultado fundamental que conecta la computabilidad distribuida con la topología algebraica.
            Es para el cómputo distribuido lo que el teorema de Rice es para la computabilidad secuencial.</p>
        </Remark>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">11.2 Complejos Cromáticos y Mapas de Decisión</h3>

        <div className="space-y-4">
          <Definition title="Complejo de protocolo (repaso)">
            <p className="text-sm text-slate-700">
              Después de <TeX>r</TeX> rondas del protocolo de immediate snapshot, el complejo de entrada{' '}
              <TeX>{'\\mathcal{I}'}</TeX> se transforma en su <TeX>r</TeX>-ésima subdivisión cromática
              estándar <TeX>{'\\text{Ch}^r(\\mathcal{I})'}</TeX>. Cada vértice representa la vista
              local de un proceso al final de <TeX>r</TeX> rondas.
            </p>
          </Definition>

          <Definition title="Mapa de decisión">
            <p className="text-sm text-slate-700">
              Un <strong>mapa de decisión</strong> es un mapa simplicial que preserva colores{' '}
              <TeX>{'\\delta: \\text{Ch}^r(\\mathcal{I}) \\to \\mathcal{O}'}</TeX> tal que para todo
              simplex <TeX>{'\\sigma \\in \\mathcal{I}'}</TeX> y todo simplex{' '}
              <TeX>{'\\tau \\in \\text{Ch}^r(\\sigma)'}</TeX>:{' '}
              <TeX>{'\\delta(\\tau) \\in \\Delta(\\sigma)'}</TeX>.
            </p>
          </Definition>
        </div>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">11.3 El Teorema de Computabilidad Asíncrona</h3>

        <Theorem id="11.3.1" title="ACT — Herlihy y Shavit">
          <p>Una tarea <TeX>{'(\\mathcal{I}, \\mathcal{O}, \\Delta)'}</TeX> es resoluble wait-free
            por <TeX>{'n+1'}</TeX> procesos si y solo si existe un entero <TeX>{'r \\ge 0'}</TeX> y un
            mapa simplicial que preserva colores</p>
          <FormulaBox className="my-2">
            <TeX block>{'\\delta: \\text{Ch}^r(\\mathcal{I}) \\to \\mathcal{O}'}</TeX>
          </FormulaBox>
          <p>tal que <TeX>{'\\delta'}</TeX> es portado por <TeX>{'\\Delta'}</TeX>: para todo{' '}
            <TeX>{'\\sigma \\in \\mathcal{I}'}</TeX> y todo{' '}
            <TeX>{'\\tau \\in \\text{Ch}^r(\\sigma)'}</TeX>,{' '}
            <TeX>{'\\delta(\\tau) \\in \\Delta(\\sigma)'}</TeX>.</p>
        </Theorem>

        <Proof title="Idea de la demostración (suficiencia)." variant="theorem">
          <p>
            <strong>Si existe el mapa:</strong> los procesos ejecutan immediate snapshot durante{' '}
            <TeX>r</TeX> rondas. Cada proceso termina con una vista que corresponde a un vértice{' '}
            <TeX>v</TeX> de <TeX>{'\\text{Ch}^r(\\mathcal{I})'}</TeX>. Decide <TeX>{'\\delta(v)'}</TeX>.
            Como <TeX>{'\\delta'}</TeX> es simplicial y preserva colores, cualquier simplex de vistas
            compatibles se mapea a un simplex válido de <TeX>{'\\mathcal{O}'}</TeX>.
          </p>
        </Proof>

        <Proof title="Idea de la demostración (necesidad)." variant="theorem">
          <p>
            <strong>Si la tarea es resoluble:</strong> sea <TeX>{'\\Pi'}</TeX> un protocolo que la
            resuelve. Toda ejecución termina en un número finito de rondas. Como hay finitas
            configuraciones de entrada, existe <TeX>R</TeX> máximo. El protocolo induce un mapa
            simplicial de <TeX>{'\\text{Ch}^R(\\mathcal{I})'}</TeX> a <TeX>{'\\mathcal{O}'}</TeX> con
            las propiedades requeridas.
          </p>
        </Proof>

        <Example title="Imposibilidad del consenso via ACT" steps={[
          <div key="s1">
            <p><strong>Tarea de consenso:</strong> <TeX>{'n+1'}</TeX> procesos con entrada en{' '}
              <TeX>{'\\{0, 1\\}'}</TeX>. Todos deben decidir el mismo valor (la entrada de algún proceso).</p>
            <p className="mt-2">
              Complejo de entrada <TeX>{'\\mathcal{I}'}</TeX>: simplex de dimensión <TeX>n</TeX>.
              Para <TeX>{'n = 2'}</TeX>: un triángulo.
            </p>
          </div>,
          <div key="s2">
            <p><strong>Complejo de salida:</strong> <TeX>{'\\mathcal{O}'}</TeX> tiene dos componentes
              disjuntas — una donde todos deciden 0, otra donde todos deciden 1. Es <strong>desconexo</strong>.</p>
          </div>,
          <div key="s3">
            <p><strong>La obstrucción:</strong> <TeX>{'\\text{Ch}^r(\\mathcal{I})'}</TeX> es siempre
              <strong> conexo</strong> (disco topológico para <TeX>{'n = 2'}</TeX>). No puede existir
              un mapa simplicial continuo de un espacio conexo a uno desconexo que respete carrier.</p>
            <p className="mt-2">
              Los vértices con entrada "todos 0" deben ir a la componente 0, y los de "todos 1" a
              la componente 1. Pero el protocolo conecta estos bordes — no hay corte posible.
            </p>
          </div>,
          <div key="s4">
            <p><strong>Conclusión:</strong> Consenso no es resoluble wait-free. Mismo resultado que
              FLP (1985), pero demostrado topológicamente — y el ACT aplica a <em>toda</em> tarea.</p>
          </div>,
        ]} />
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">11.4 Consecuencias</h3>

        <Theorem id="11.4.1" title="Set agreement" variant="corollary">
          <p>El <TeX>k</TeX>-set agreement no es wait-free resoluble para <TeX>{'n + 1 > k'}</TeX> procesos.</p>
        </Theorem>

        <Proof title="Demostración (esbozo)." variant="corollary">
          <p>
            El complejo de salida es el <TeX>{'(k-1)'}</TeX>-esqueleto del simplex — tiene hoyos en
            dimensión <TeX>{'k-1'}</TeX>. Pero <TeX>{'\\text{Ch}^r(\\mathcal{I})'}</TeX> es{' '}
            <TeX>{'(n-1)'}</TeX>-conexo. No puede existir el mapa requerido.
          </p>
        </Proof>

        <div className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 rounded-lg mt-4">
          <h4 className="font-bold text-slate-700 dark:text-slate-200 mb-2 text-sm">Panorama de solubilidad wait-free:</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-center border-collapse">
              <thead><tr className="bg-slate-100 dark:bg-slate-700">
                <th className="border dark:border-slate-600 p-2">Tarea</th>
                <th className="border dark:border-slate-600 p-2">Resoluble?</th>
                <th className="border dark:border-slate-600 p-2">Obstrucción</th>
              </tr></thead>
              <tbody>
                <tr><td className="border dark:border-slate-600 p-2">Consenso</td><td className="border dark:border-slate-600 p-2 text-red-600">No</td><td className="border dark:border-slate-600 p-2">Salida desconexa</td></tr>
                <tr><td className="border dark:border-slate-600 p-2"><TeX>k</TeX>-set agreement</td><td className="border dark:border-slate-600 p-2 text-red-600">No (<TeX>{'k < n{+}1'}</TeX>)</td><td className="border dark:border-slate-600 p-2">Hoyo dim <TeX>{'k{-}1'}</TeX></td></tr>
                <tr><td className="border dark:border-slate-600 p-2">Approx. agreement</td><td className="border dark:border-slate-600 p-2 text-emerald-600">Sí</td><td className="border dark:border-slate-600 p-2">—</td></tr>
                <tr><td className="border dark:border-slate-600 p-2">Renaming <TeX>{'M \\ge 2n{+}1'}</TeX></td><td className="border dark:border-slate-600 p-2 text-emerald-600">Sí</td><td className="border dark:border-slate-600 p-2">—</td></tr>
                <tr><td className="border dark:border-slate-600 p-2">Renaming <TeX>{'M < 2n{+}1'}</TeX></td><td className="border dark:border-slate-600 p-2 text-red-600">No</td><td className="border dark:border-slate-600 p-2">Index Lemma</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">11.5 Significado del ACT</h3>

        <Remark title="La reducción fundamental">
          <p>El ACT reduce preguntas sobre ejecuciones dinámicas (entrelazaciones infinitas, fallas
            impredecibles) a una pregunta estática y combinatoria: ¿existe un mapa simplicial? Toda
            la complejidad del sistema distribuido queda capturada por la topología de la subdivisión
            cromática.</p>
        </Remark>

        <div className="space-y-3 mt-4">
          {[
            { n: '1', text: 'Modelo → Topología: El immediate snapshot transforma I en Ch^r(I). Puramente mecánico.' },
            { n: '2', text: 'Tarea → Topología: La especificación define qué salidas son legales, expresado como existencia de un mapa δ.' },
            { n: '3', text: 'Solubilidad = Existencia del mapa: La tarea es resoluble iff los objetos topológicos son compatibles.' },
          ].map(({ n, text }) => (
            <div key={n} className="flex gap-3 items-start">
              <span className="bg-emerald-600 text-white w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold shrink-0">{n}</span>
              <p className="text-sm text-slate-700 dark:text-slate-300">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <StudyQuestions title="Preguntas de Estudio — Capítulo 11" questions={[
        {
          type: 'conceptual',
          question: <span>¿Por qué el ACT requiere que el mapa <TeX>{'\\delta'}</TeX> preserve colores?</span>,
          answer: <span>Porque la especificación depende de <em>qué proceso</em> decide qué valor. Preservar colores asegura que cada proceso decide según su identidad. Sin esto, dos procesos podrían "intercambiar" decisiones, violando la tarea.</span>,
        },
        {
          type: 'proof',
          question: <span>Explica por qué la subdivisión cromática de un simplex es siempre conexa.</span>,
          answer: <span>La subdivisión refina el simplex sin cortarlo. Geométricamente, la subdivisión de un triángulo produce un triángulo más fino — sigue siendo un disco. Formalmente, la realización geométrica es homeomorfa al simplex original, que es contractible (y por tanto conexo).</span>,
        },
        {
          type: 'conceptual',
          question: <span>¿Cuál es la diferencia entre FLP y el ACT para probar imposibilidad del consenso?</span>,
          answer: <span>FLP construye una ejecución infinita (argumento operacional). El ACT muestra que no existe mapa simplicial válido (argumento topológico). El ACT es más general: da condición necesaria y suficiente para <em>toda</em> tarea, no solo consenso. FLP solo prueba imposibilidad; el ACT también prueba posibilidad cuando el mapa existe.</span>,
        },
        {
          type: 'computational',
          question: <span>Para 3 procesos y 2-set agreement, ¿por qué falla el ACT?</span>,
          answer: <span>El complejo de salida (1-esqueleto del triángulo) tiene un hoyo en dimensión 1. Pero la subdivisión cromática del triángulo es un disco (simplemente conexo). No puede existir mapa continuo de un disco a un espacio con hoyo que preserve carrier en las esquinas — cualquier intento crea una contradicción topológica.</span>,
        },
      ]} />
    </Chapter>
  )
}
