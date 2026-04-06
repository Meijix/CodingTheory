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

export default function Ch16Subdivisions() {
  return (
    <Chapter title="Capítulo 16: Subdivisiones de Snapshot Inmediato">

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">16.1 Visualización con Diagramas de Schlegel</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          Los complejos de protocolo de immediate snapshot viven en dimensiones altas, lo que dificulta
          la intuición geométrica. Los <strong>diagramas de Schlegel</strong> son una herramienta clásica
          de geometría combinatoria que permite proyectar politopos de dimensión alta al plano,
          preservando la estructura combinatoria.
        </p>

        <Definition title="Definición 16.1.1 — Diagrama de Schlegel">
          <p className="text-sm text-slate-700">
            Sea <TeX>P</TeX> un politopo convexo de dimensión <TeX>d</TeX> en{' '}
            <TeX>{'\\mathbb{R}^d'}</TeX>. Un <strong>diagrama de Schlegel</strong> de <TeX>P</TeX> es
            una proyección central de <TeX>P</TeX> a una de sus facetas{' '}
            <TeX>{'F \\subset \\mathbb{R}^{d-1}'}</TeX>, obtenida eligiendo un punto de vista exterior
            cercano a <TeX>F</TeX>. El resultado es una subdivisión de <TeX>F</TeX> que reproduce
            combinatoriamente toda la estructura de caras de <TeX>P</TeX>.
          </p>
        </Definition>

        <Example title="Schlegel del simplex 3-dimensional">
          <p>El tetraedro (3-simplex) tiene 4 caras triangulares. Su diagrama de Schlegel se obtiene
            proyectando desde un punto cercano a una cara: el resultado es un triángulo grande (la cara
            de proyección) subdividido internamente en 3 triángulos más pequeños, correspondientes a las
            otras 3 caras. Cada vértice, arista y cara del tetraedro aparece en el diagrama.</p>
        </Example>

        <Remark title="Utilidad para cómputo distribuido">
          <p>Para <TeX>{'n+1'}</TeX> procesos, el complejo de protocolo de immediate snapshot es de
            dimensión <TeX>n</TeX>. Con <TeX>{'n = 2'}</TeX> (3 procesos), la subdivisión cromática
            estándar del triángulo se puede dibujar directamente. Con <TeX>{'n = 3'}</TeX>, el diagrama
            de Schlegel permite visualizar la subdivisión de un tetraedro como una subdivisión 2D.
            Para <TeX>{'n \\geq 4'}</TeX>, los diagramas aún ayudan a entender la estructura local.</p>
        </Remark>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">16.2 El Complejo de Immediate Snapshot</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          El protocolo de <strong>immediate snapshot</strong> (IS) produce un complejo de protocolo con
          estructura geométrica particularmente limpia. En una ronda de IS, cada proceso escribe su valor
          y toma un snapshot de forma atómica: los procesos se particionan en "capas" donde todos los
          procesos de una capa se ven entre sí y a las capas anteriores.
        </p>

        <Definition title="Definición 16.2.1 — Subdivisión cromática estándar">
          <p className="text-sm text-slate-700">
            La <strong>subdivisión cromática estándar</strong> <TeX>{'\\chi(\\sigma^n)'}</TeX> del{' '}
            <TeX>n</TeX>-simplex <TeX>{'\\sigma^n'}</TeX> con vértices coloreados{' '}
            <TeX>{'\\{0, 1, \\ldots, n\\}'}</TeX> es el complejo simplicial cuyas facetas corresponden a
            las ejecuciones de una ronda de immediate snapshot. Cada faceta tiene exactamente{' '}
            <TeX>{'n+1'}</TeX> vértices, uno por color, donde el vértice de color <TeX>i</TeX> está
            etiquetado con la vista del proceso <TeX>{'p_i'}</TeX> en esa ejecución.
          </p>
        </Definition>

        <FormulaBox>
          <TeX displayMode>{'|\\text{facetas de } \\chi(\\sigma^n)| = (n+1)! \\quad \\text{(una por cada orden de llegada de los } n+1 \\text{ procesos)}'}</TeX>
        </FormulaBox>

        <Example title="Subdivisión cromática para 3 procesos">
          <p>Con procesos <TeX>{'\\{0, 1, 2\\}'}</TeX>, hay <TeX>{'3! = 6'}</TeX> ejecuciones de IS
            (una por cada permutación del orden de llegada). El triángulo original se subdivide en 6
            triángulos más pequeños. Cada vértice interior corresponde a un proceso que ve solo un
            subconjunto de los demás. Los vértices del triángulo original corresponden a procesos que
            ejecutan solos (no ven a nadie más). El centro corresponde a un proceso que ve a todos.</p>
        </Example>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">16.3 Propiedades Topológicas de la Subdivisión</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          La subdivisión cromática estándar tiene propiedades topológicas cruciales que la hacen
          fundamental para el análisis de la computabilidad distribuida.
        </p>

        <Theorem id="16.3.1" title="Propiedades de la subdivisión cromática">
          <p>La subdivisión cromática estándar <TeX>{'\\chi(\\sigma^n)'}</TeX> satisface:</p>
          <ul className="list-disc pl-5 mt-2">
            <li><TeX>{'|\\chi(\\sigma^n)|'}</TeX> es homeomorfo a <TeX>{'|\\sigma^n|'}</TeX> (la bola
              cerrada <TeX>{'B^n'}</TeX>).</li>
            <li>La subdivisión preserva colores: cada vértice de <TeX>{'\\chi(\\sigma^n)'}</TeX> tiene
              un color en <TeX>{'\\{0, \\ldots, n\\}'}</TeX> y cada faceta tiene todos los colores.</li>
            <li>Es una subdivisión propia: cada simplex de <TeX>{'\\chi(\\sigma^n)'}</TeX> está
              contenido en el carrier del simplex correspondiente de <TeX>{'\\sigma^n'}</TeX>.</li>
          </ul>
        </Theorem>

        <Proof title="Idea de la demostración (homeomorfismo)." variant="lemma">
          <p>Se construye explícitamente una realización geométrica de <TeX>{'\\chi(\\sigma^n)'}</TeX>{' '}
            dentro de <TeX>{'|\\sigma^n|'}</TeX>. Las coordenadas baricéntricas de cada vértice de la
            subdivisión se calculan a partir de la vista del proceso correspondiente. Los vértices que
            ven menos procesos se colocan más cerca de los vértices originales; los que ven más se
            colocan más cerca del baricentro. La continuidad y biyectividad del mapa resultante se
            verifica usando compacidad.</p>
        </Proof>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">16.4 Pseudovariedad y Estructura del Borde</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          Más allá de ser una subdivisión, el complejo cromático tiene estructura de{' '}
          <strong>pseudovariedad</strong>, lo que permite aplicar herramientas de topología de variedades.
        </p>

        <Definition title="Definición 16.4.1 — Pseudovariedad">
          <p className="text-sm text-slate-700">
            Un complejo simplicial puro <TeX>K</TeX> de dimensión <TeX>d</TeX> es una{' '}
            <strong>pseudovariedad</strong> si: (1) todo simplex es cara de alguna faceta, (2) cada{' '}
            <TeX>{'(d-1)'}</TeX>-simplex es cara de a lo sumo dos facetas, y (3) para cualesquiera dos
            facetas <TeX>{'F, F\\prime'}</TeX>, existe una secuencia de facetas{' '}
            <TeX>{'F = F_0, F_1, \\ldots, F_k = F\\prime'}</TeX> donde facetas consecutivas comparten
            una <TeX>{'(d-1)'}</TeX>-cara (fuertemente conexo).
          </p>
        </Definition>

        <Theorem id="16.4.1" title="La subdivisión cromática es una pseudovariedad">
          <p>Para todo <TeX>{'n \\geq 1'}</TeX>, la subdivisión cromática estándar{' '}
            <TeX>{'\\chi(\\sigma^n)'}</TeX> es una pseudovariedad de dimensión <TeX>n</TeX> con borde.
            Su borde <TeX>{'\\partial\\chi(\\sigma^n)'}</TeX> coincide con la subdivisión cromática
            del borde <TeX>{'\\chi(\\partial\\sigma^n)'}</TeX>.</p>
        </Theorem>

        <Proof title="Demostración." variant="theorem">
          <p><strong>Pureza:</strong> Toda faceta de <TeX>{'\\chi(\\sigma^n)'}</TeX> tiene{' '}
            <TeX>{'n+1'}</TeX> vértices (uno por color), así que el complejo es puro de dimensión{' '}
            <TeX>n</TeX>.</p>
          <p><strong>Condición de codimensión 1:</strong> Sea <TeX>{'\\tau'}</TeX> un{' '}
            <TeX>{'(n-1)'}</TeX>-simplex de <TeX>{'\\chi(\\sigma^n)'}</TeX> (falta un color, digamos
            el color <TeX>c</TeX>). El vértice faltante de color <TeX>c</TeX> puede "insertarse" en la
            ejecución de exactamente dos maneras (correspondientes a dos posiciones de llegada del
            proceso <TeX>c</TeX>), a menos que <TeX>{'\\tau'}</TeX> esté en el borde, donde solo hay
            una extensión posible.</p>
          <p><strong>Conexidad fuerte:</strong> Dos ejecuciones (facetas) se conectan por transposiciones
            adyacentes del orden de llegada. Dado que el grupo simétrico{' '}
            <TeX>{'S_{n+1}'}</TeX> es generado por transposiciones adyacentes, el grafo dual es conexo.</p>
        </Proof>

        <Remark title="Importancia de la estructura de pseudovariedad">
          <p>La estructura de pseudovariedad permite definir orientaciones y grados para mapas entre
            subdivisiones. Esto es esencial para los argumentos de cota inferior del Capítulo 12
            (renaming) y para demostrar que ciertos mapas de decisión no pueden existir. La propiedad
            de que el borde de la subdivisión coincide con la subdivisión del borde garantiza la
            coherencia inductiva al iterar el protocolo.</p>
        </Remark>

        <div className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 rounded-lg mt-4">
          <h4 className="font-bold text-slate-700 dark:text-slate-200 mb-2 text-sm">Resumen de propiedades de <TeX>{'\\chi(\\sigma^n)'}</TeX>:</h4>
          <ul className="list-disc pl-5 text-sm text-slate-700 dark:text-slate-300 space-y-1">
            <li>Puro de dimensión <TeX>n</TeX> con <TeX>{'(n+1)!'}</TeX> facetas</li>
            <li>Cromático: cada faceta usa todos los <TeX>{'n+1'}</TeX> colores</li>
            <li>Homeomorfo a la bola <TeX>{'B^n'}</TeX></li>
            <li>Pseudovariedad con borde</li>
            <li><TeX>{'\\partial\\chi(\\sigma^n) = \\chi(\\partial\\sigma^n)'}</TeX></li>
            <li>Iteración: <TeX>{'\\chi^r(\\sigma^n)'}</TeX> tiene <TeX>{'((n+1)!)^r'}</TeX> facetas</li>
          </ul>
        </div>
      </Section>

      <StudyQuestions title="Preguntas de Estudio — Capítulo 16" questions={[
        {
          type: 'conceptual',
          question: <span>¿Qué es un diagrama de Schlegel y por qué es útil para visualizar complejos de protocolo?</span>,
          answer: <span>Un diagrama de Schlegel es una proyección central de un politopo de dimensión <TeX>d</TeX> a una de sus facetas de dimensión <TeX>{'d-1'}</TeX>. Preserva toda la estructura combinatoria (vértices, aristas, caras) en una dimensión menor. Para complejos de protocolo de dimensión alta, permite visualizar la subdivisión cromática y entender su estructura local sin necesitar intuición en dimensiones superiores a 3.</span>,
        },
        {
          type: 'proof',
          question: <span>¿Por qué la subdivisión cromática tiene exactamente <TeX>{'(n+1)!'}</TeX> facetas?</span>,
          answer: <span>Cada faceta corresponde a una ejecución de immediate snapshot, que está determinada por el orden total en que los procesos ejecutan su write-snapshot. Con <TeX>{'n+1'}</TeX> procesos, hay <TeX>{'(n+1)!'}</TeX> posibles órdenes de llegada. Cada uno produce una configuración de vistas distinta, y cada configuración distinta es una faceta del complejo.</span>,
        },
        {
          type: 'conceptual',
          question: <span>¿Qué significa que la subdivisión cromática sea una pseudovariedad con borde, y cómo se usa esto?</span>,
          answer: <span>Ser pseudovariedad significa que cada cara de codimensión 1 es compartida por a lo sumo 2 facetas (exactamente 2 en el interior, 1 en el borde), y el grafo dual es conexo. Esto permite definir orientaciones y grados topológicos para mapas de decisión, herramientas clave en las pruebas de imposibilidad. La propiedad de borde (<TeX>{'\\partial\\chi = \\chi\\partial'}</TeX>) garantiza coherencia al iterar rondas del protocolo.</span>,
        },
      ]} />
    </Chapter>
  )
}
