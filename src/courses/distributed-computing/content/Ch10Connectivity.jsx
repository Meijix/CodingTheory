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

export default function Ch10Connectivity() {
  return (
    <Chapter title="Capitulo 10: Conectividad">

      {/* ===== 10.1 CONECTIVIDAD Y COMPUTACION ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">10.1 Como la Computacion Afecta la Conectividad</h3>
        <p className="mb-3 text-slate-700">
          La <strong>conectividad</strong> de un complejo simplicial es una propiedad topologica
          fundamental que captura cuantos "huecos" tiene el espacio. En computacion distribuida, la
          conectividad del complejo del protocolo determina que tareas son resolubles: si el complejo
          del protocolo es "demasiado conexo" y el complejo de salida no lo es, no puede existir un
          mapa valido entre ellos.
        </p>

        <Definition title="Definicion 10.1.1 --- Conexidad (0-conectividad)">
          <p className="text-sm text-slate-700">
            Un complejo simplicial <TeX>{'\\mathcal{K}'}</TeX> es <strong>conexo</strong> si para
            cualesquiera dos vertices <TeX>{'v, w \\in \\mathcal{K}'}</TeX>, existe una sucesion de
            aristas <TeX>{'v = v_0, v_1, \\ldots, v_m = w'}</TeX> donde cada <TeX>{'\\{v_i, v_{i+1}\\}'}</TeX> es
            una arista de <TeX>{'\\mathcal{K}'}</TeX>.
          </p>
        </Definition>

        <Definition title="Definicion 10.1.2 --- k-conectividad">
          <p className="text-sm text-slate-700">
            Un complejo simplicial <TeX>{'\\mathcal{K}'}</TeX> es <TeX>k</TeX>-<strong>conexo</strong> si
            para todo <TeX>{'0 \\le j \\le k'}</TeX>, toda funcion continua <TeX>{'f: S^j \\to |\\mathcal{K}|'}</TeX> se
            puede extender a una funcion continua <TeX>{'F: D^{j+1} \\to |\\mathcal{K}|'}</TeX>.
            Informalmente: no solo las curvas cerradas se pueden "rellenar" (conexo), sino tambien las
            esferas de dimension hasta <TeX>k</TeX>.
          </p>
        </Definition>

        <Theorem id="10.1.3" title="Conectividad del complejo del protocolo">
          <p>
            Sea <TeX>{'\\mathcal{I}'}</TeX> un complejo de entrada <TeX>k</TeX>-conexo. Despues
            de <TeX>r</TeX> rondas del protocolo read-write con <TeX>{'n+1'}</TeX> procesos, el complejo
            del protocolo <TeX>{'\\text{Ch}^r(\\mathcal{I})'}</TeX> es tambien <TeX>k</TeX>-conexo.
          </p>
        </Theorem>

        <Proof title="Idea de la demostracion.">
          <p>
            La subdivision cromatica refina la estructura simplicial pero no introduce huecos nuevos ni
            elimina los existentes. Formalmente, <TeX>{'|\\text{Ch}(\\mathcal{K})|'}</TeX> es homeomorfo
            a <TeX>{'|\\mathcal{K}|'}</TeX> como espacio topologico, por lo que sus propiedades de
            conectividad son identicas. Por induccion
            sobre <TeX>r</TeX>, <TeX>{'\\text{Ch}^r(\\mathcal{I})'}</TeX> hereda la <TeX>k</TeX>-conectividad.
          </p>
        </Proof>
      </Section>

      {/* ===== 10.2 HUECOS EN COMPLEJOS ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">10.2 Huecos en Complejos Simpliciales</h3>

        <div className="space-y-4">
          <p className="text-slate-700">
            Un <em>hueco</em> en un complejo simplicial es, informalmente, un simplejo que "deberia estar"
            pero no esta. La presencia o ausencia de huecos determina la conectividad del complejo.
          </p>

          <Definition title="Definicion 10.2.1 --- Ciclo y frontera (informal)">
            <p className="text-sm text-slate-700">
              Un <strong>ciclo</strong> de dimension <TeX>k</TeX> en un complejo <TeX>{'\\mathcal{K}'}</TeX> es
              una "cadena cerrada" de simplejos de dimension <TeX>k</TeX> sin frontera. Una
              <strong> frontera</strong> es un ciclo que encierra una region de simplejos de
              dimension <TeX>{'k+1'}</TeX>. Un <strong>hueco</strong> de dimension <TeX>k</TeX> es un
              ciclo que no es frontera: una cadena cerrada que no se puede rellenar.
            </p>
          </Definition>

          <Example title="Huecos en dimension 0 y 1">
            <p>
              Un hueco de dimension 0 significa que el complejo tiene mas de una componente conexa: hay
              vertices que no se pueden unir por un camino. Un hueco de dimension 1 es un ciclo de
              aristas que no encierra ningun triangulo, como el borde de un triangulo sin su interior
              (el complejo <TeX>{'\\{\\{0,1\\}, \\{1,2\\}, \\{0,2\\}\\}'}</TeX> sin el
              triangulo <TeX>{'\\{0,1,2\\}'}</TeX>).
            </p>
          </Example>

          <Remark title="Observacion 10.2.2">
            <p>En la terminologia de la topologia algebraica, los huecos se formalizan mediante
              los <em>grupos de homologia</em>. Un complejo es <TeX>k</TeX>-conexo si y solo si sus
              grupos de homologia <TeX>{'H_0, H_1, \\ldots, H_k'}</TeX> son triviales (sobre cualquier
              cuerpo). Sin embargo, como veremos, podemos evitar la maquinaria explicita de la
              homologia usando un enfoque axiomatico.</p>
          </Remark>
        </div>
      </Section>

      {/* ===== 10.3 EL ARGUMENTO CLAVE ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">10.3 El Argumento Clave de Imposibilidad</h3>

        <div className="space-y-4">
          <p className="text-slate-700">
            La idea central conecta la conectividad del complejo del protocolo con la del complejo de
            salida: si el protocolo produce un complejo sin huecos, pero la tarea exige mapear a un
            complejo con huecos, entonces no puede existir un mapa valido.
          </p>

          <Theorem id="10.3.1" title="Obstruccion por conectividad">
            <p>
              Sea <TeX>{'(\\mathcal{I}, \\mathcal{O}, \\Delta)'}</TeX> una tarea. Si el complejo del
              protocolo <TeX>{'\\text{Ch}^r(\\mathcal{I})'}</TeX> es <TeX>k</TeX>-conexo
              pero <TeX>{'\\mathcal{O}'}</TeX> no es <TeX>k</TeX>-conexo, y
              el carrier map <TeX>{'\\Delta'}</TeX> fuerza que la imagen del mapa cubra la region donde
              esta el hueco, entonces <strong>no existe</strong> mapa simplicial
              valido <TeX>{'\\delta: \\text{Ch}^r(\\mathcal{I}) \\to \\mathcal{O}'}</TeX> llevado
              por <TeX>{'\\Delta'}</TeX>.
            </p>
          </Theorem>

          <Proof title="Demostracion (esquema).">
            <p>
              Supongamos que existe tal mapa <TeX>{'\\delta'}</TeX>. Como <TeX>{'\\mathcal{O}'}</TeX> no
              es <TeX>k</TeX>-conexo, existe una esfera <TeX>{'S^k'}</TeX> en <TeX>{'|\\mathcal{O}|'}</TeX> que
              no se puede rellenar. La condicion sobre <TeX>{'\\Delta'}</TeX> garantiza que la imagen
              de <TeX>{'\\delta'}</TeX> contiene esta esfera. Pero <TeX>{'\\delta'}</TeX> es continua
              (como mapa simplicial), y la preimagen de la esfera en <TeX>{'\\text{Ch}^r(\\mathcal{I})'}</TeX> se
              puede rellenar (porque este complejo es <TeX>k</TeX>-conexo). Entonces <TeX>{'\\delta'}</TeX> mapea
              el relleno a un relleno de la esfera en <TeX>{'\\mathcal{O}'}</TeX>, contradiccion.
            </p>
          </Proof>

          <Remark title="Observacion 10.3.2">
            <p>Este argumento es la esencia topologica de casi todas las imposibilidades en computacion
              distribuida. La forma especifica del "hueco" y de la "esfera" varia segun la tarea, pero
              la estructura logica del argumento es siempre la misma: mapas continuos preservan la
              conectividad, y si la fuente y el destino tienen conectividades incompatibles, el mapa
              no puede existir.</p>
          </Remark>
        </div>
      </Section>

      {/* ===== 10.4 CONSENSO VIA CONECTIVIDAD ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">10.4 Imposibilidad del Consenso via Conectividad</h3>

        <div className="space-y-4">
          <p className="text-slate-700">
            La imposibilidad del consenso wait-free es quizas la aplicacion mas elegante del argumento
            de conectividad. La demostracion se reduce a una observacion casi trivial sobre
            componentes conexas.
          </p>

          <Definition title="Definicion 10.4.1 --- Tarea de consenso binario">
            <p className="text-sm text-slate-700">
              En el <strong>consenso binario</strong> con <TeX>{'n+1 \\ge 2'}</TeX> procesos, cada proceso
              tiene una entrada en <TeX>{'\\{0, 1\\}'}</TeX> y debe decidir un valor
              en <TeX>{'\\{0, 1\\}'}</TeX> tal que:
            </p>
            <ul className="list-disc list-inside text-sm text-slate-700 mt-2 space-y-1">
              <li><strong>Acuerdo:</strong> Todos los procesos deciden el mismo valor</li>
              <li><strong>Validez:</strong> Si todos tienen entrada <TeX>v</TeX>, deben decidir <TeX>v</TeX></li>
            </ul>
          </Definition>

          <Theorem id="10.4.2" title="Imposibilidad del consenso wait-free">
            <p>
              El consenso binario no es resoluble wait-free por <TeX>{'n+1 \\ge 2'}</TeX> procesos
              usando registros read-write.
            </p>
          </Theorem>

          <Proof title="Demostracion via conectividad.">
            <p>
              <strong>Complejo de entrada:</strong> <TeX>{'\\mathcal{I}'}</TeX> es el simplejo
              estandar <TeX>{'\\Delta^n'}</TeX> con dos copias (una para entrada 0 y otra para entrada 1)
              unidas por las ejecuciones mixtas. El complejo de entrada es <strong>conexo</strong>.
            </p>
            <p className="mt-2">
              <strong>Complejo del protocolo:</strong> <TeX>{'\\text{Ch}^r(\\mathcal{I})'}</TeX> es una
              subdivision de <TeX>{'\\mathcal{I}'}</TeX> y por tanto tambien es <strong>conexo</strong>.
            </p>
            <p className="mt-2">
              <strong>Complejo de salida:</strong> La condicion de acuerdo implica
              que <TeX>{'\\mathcal{O}'}</TeX> consiste en exactamente dos simplejos maximales
              disjuntos: uno donde todos deciden 0 y otro donde todos deciden 1.
              Entonces <TeX>{'\\mathcal{O}'}</TeX> es <strong>disconexo</strong> (tiene dos componentes conexas).
            </p>
            <p className="mt-2">
              <strong>Contradiccion:</strong> Un mapa simplicial <TeX>{'\\delta: \\text{Ch}^r(\\mathcal{I}) \\to \\mathcal{O}'}</TeX> es
              continuo, y las funciones continuas preservan la conexidad. Pero <TeX>{'\\text{Ch}^r(\\mathcal{I})'}</TeX> es
              conexo y <TeX>{'\\mathcal{O}'}</TeX> es disconexo, por lo que la imagen de <TeX>{'\\delta'}</TeX> estaria
              contenida en una sola componente conexa. Sin embargo, la validez exige que las ejecuciones
              con toda entrada 0 se mapeen al simplejo de salida 0, y las ejecuciones con toda entrada 1
              al simplejo de salida 1. Esto contradice que la imagen esta en una sola componente.
            </p>
          </Proof>

          <Example title="Caso concreto: 2 procesos">
            <p>
              Con 2 procesos, <TeX>{'\\mathcal{I}'}</TeX> es una arista con vertices etiquetados por las
              4 combinaciones de entradas: <TeX>{'(0,0), (0,1), (1,0), (1,1)'}</TeX>. El complejo es conexo
              (un camino). El complejo de salida tiene dos puntos aislados. La subdivision cromatica
              produce un camino mas fino, pero sigue siendo conexo. No hay forma de mapear un camino
              conexo a dos puntos aislados respetando las restricciones de frontera.
            </p>
          </Example>
        </div>
      </Section>

      {/* ===== 10.5 TRATAMIENTO AXIOMATICO ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">10.5 Tratamiento Axiomatico</h3>

        <div className="space-y-4">
          <p className="text-slate-700">
            El argumento de conectividad se puede formular sin recurrir a la maquinaria completa de la
            homologia o la homotopia. Basta con aceptar unas pocas propiedades axiomaticas de la
            conectividad.
          </p>

          <Definition title="Definicion 10.5.1 --- Axiomas de conectividad">
            <p className="text-sm text-slate-700">
              Una nocion de <TeX>k</TeX>-conectividad para complejos simpliciales satisface los siguientes axiomas:
            </p>
            <ul className="list-disc list-inside text-sm text-slate-700 mt-2 space-y-1">
              <li><strong>A1 (Punto):</strong> Un simplejo es <TeX>k</TeX>-conexo para todo <TeX>k</TeX></li>
              <li><strong>A2 (Monotonia):</strong> Si <TeX>{'\\mathcal{K}'}</TeX> es <TeX>k</TeX>-conexo, entonces es <TeX>{'(k-1)'}</TeX>-conexo</li>
              <li><strong>A3 (Mapas):</strong> Si <TeX>{'f: \\mathcal{K} \\to \\mathcal{L}'}</TeX> es simplicial y <TeX>{'\\mathcal{K}'}</TeX> es <TeX>k</TeX>-conexo, entonces <TeX>{'f(\\mathcal{K})'}</TeX> es <TeX>k</TeX>-conexo</li>
              <li><strong>A4 (Union):</strong> Si <TeX>{'\\mathcal{K} = \\mathcal{A} \\cup \\mathcal{B}'}</TeX> donde <TeX>{'\\mathcal{A}'}</TeX>, <TeX>{'\\mathcal{B}'}</TeX> y <TeX>{'\\mathcal{A} \\cap \\mathcal{B}'}</TeX> son <TeX>k</TeX>-conexos, entonces <TeX>{'\\mathcal{K}'}</TeX> es <TeX>k</TeX>-conexo</li>
            </ul>
          </Definition>

          <Theorem id="10.5.2" title="Suficiencia de los axiomas" variant="proposition">
            <p>
              Los axiomas A1-A4 son suficientes para demostrar la imposibilidad del consenso wait-free
              y otras imposibilidades basadas en conectividad, sin necesidad de definir grupos de
              homologia o de homotopia.
            </p>
          </Theorem>

          <Remark title="Observacion 10.5.3">
            <p>El enfoque axiomatico tiene una ventaja pedagogica importante: separa la intuicion
              topologica (los mapas continuos preservan la conectividad) de la maquinaria algebraica
              (cadenas, ciclos, fronteras, funtores). Para muchas aplicaciones en computacion
              distribuida, la intuicion es suficiente.</p>
          </Remark>
        </div>
      </Section>

      {/* ===== PREGUNTAS DE ESTUDIO ===== */}
      <StudyQuestions title="Preguntas de Estudio --- Capitulo 10" questions={[
        {
          type: 'conceptual',
          question: <span>¿Por que la subdivision cromatica preserva la conectividad del complejo de entrada?</span>,
          answer: <span>Porque la realizacion geometrica de <TeX>{'\\text{Ch}(\\mathcal{K})'}</TeX> es homeomorfa a la de <TeX>{'\\mathcal{K}'}</TeX>. La subdivision refina los simplejos sin cambiar la topologia del espacio subyacente. Por lo tanto, todas las propiedades topologicas, incluyendo la <TeX>k</TeX>-conectividad, se preservan.</span>,
        },
        {
          type: 'proof',
          question: <span>Demuestra, usando solo el argumento de conectividad, que el consenso binario es imposible con 2 procesos.</span>,
          answer: <span>El complejo de entrada para 2 procesos con entradas binarias es un camino: (0,0) --- (0,1) --- (1,0) --- (1,1), que es conexo. Cualquier numero de subdivisiones cromaticas produce un camino mas fino, tambien conexo. El complejo de salida tiene dos vertices aislados (todos deciden 0, todos deciden 1), que es disconexo. Un mapa simplicial continuo preserva conexidad, por lo que la imagen de un complejo conexo seria conexa. Pero la validez exige que (0,0) se mapee al vertice 0 y (1,1) al vertice 1, requiriendo que la imagen toque ambas componentes. Contradiccion.</span>,
        },
        {
          type: 'conceptual',
          question: <span>¿Que es un "hueco" de dimension 1 en un complejo simplicial? Da un ejemplo concreto.</span>,
          answer: <span>Un hueco de dimension 1 es un ciclo de aristas que no encierra ningun triangulo. Por ejemplo, el complejo con vertices <TeX>{'\\{0, 1, 2\\}'}</TeX> y aristas <TeX>{'\\{0,1\\}, \\{1,2\\}, \\{0,2\\}'}</TeX> pero sin el triangulo <TeX>{'\\{0,1,2\\}'}</TeX>. El borde forma un ciclo cerrado, pero no hay un 2-simplejo que lo rellene, creando un hueco de dimension 1.</span>,
        },
        {
          type: 'conceptual',
          question: <span>Explica el axioma A3 (Mapas) y por que es esencial para la imposibilidad del consenso.</span>,
          answer: <span>El axioma A3 dice que la imagen de un complejo <TeX>k</TeX>-conexo bajo un mapa simplicial es <TeX>k</TeX>-conexo. Esto es esencial porque un protocolo que resuelve una tarea define un mapa simplicial del complejo del protocolo (conexo) al complejo de salida. Si la imagen debe ser conexa pero el complejo de salida es disconexo y las condiciones de validez fuerzan la imagen a tocar multiples componentes, tenemos una contradiccion.</span>,
        },
        {
          type: 'proof',
          question: <span>¿Por que el tratamiento axiomatico es preferible al uso explicito de homologia para las demostraciones de imposibilidad en este contexto?</span>,
          answer: <span>El enfoque axiomatico captura exactamente las propiedades que se necesitan (preservacion bajo mapas, monotonia, union) sin requerir la construccion de grupos de homologia, cadenas, ciclos, ni funtores. Esto hace las demostraciones mas accesibles a audiencias de ciencias de la computacion, mas modulares (cambiar la nocion concreta de conectividad no afecta la estructura de la prueba), y conceptualmente mas claras sobre que propiedades topologicas se usan realmente.</span>,
        },
      ]} />
    </Chapter>
  )
}
