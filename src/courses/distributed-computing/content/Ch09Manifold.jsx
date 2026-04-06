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

export default function Ch09Manifold() {
  return (
    <Chapter title="Capitulo 9: Protocolos sobre Variedades (Manifolds)">

      {/* ===== 9.1 TAREAS SOBRE VARIEDADES ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">9.1 Tareas sobre Variedades</h3>
        <p className="mb-3 text-slate-700">
          Algunas tareas distribuidas poseen una estructura geometrica especialmente rica: sus complejos
          de entrada y salida son <strong>variedades</strong> (manifolds). Esto permite aplicar herramientas
          topologicas mas poderosas que las disponibles para complejos simpliciales generales.
        </p>

        <Definition title="Definicion 9.1.1 --- Variedad combinatoria">
          <p className="text-sm text-slate-700">
            Un complejo simplicial <TeX>{'\\mathcal{K}'}</TeX> de dimension <TeX>n</TeX> es
            una <strong>variedad combinatoria</strong> (sin frontera) si el <em>link</em> de cada vertice
            es homeomorfo a la esfera <TeX>{'S^{n-1}'}</TeX>. Informalmente, cada punto
            de <TeX>{'\\mathcal{K}'}</TeX> tiene una vecindad que se ve como <TeX>{'\\mathbb{R}^n'}</TeX>.
          </p>
        </Definition>

        <Example title="Variedades en dimension baja">
          <p>
            La frontera de un triangulo (3 aristas, 3 vertices) es una variedad de dimension 1: el
            link de cada vertice son dos puntos, que es <TeX>{'S^0'}</TeX>. La frontera de un tetraedro
            (4 triangulos) es una variedad de dimension 2 homeomorfa a <TeX>{'S^2'}</TeX>.
          </p>
        </Example>

        <Definition title="Definicion 9.1.2 --- Tarea de variedad">
          <p className="text-sm text-slate-700">
            Una <strong>tarea de variedad</strong> (manifold task) es una
            tarea <TeX>{'(\\mathcal{I}, \\mathcal{O}, \\Delta)'}</TeX> donde tanto el complejo de
            entrada <TeX>{'\\mathcal{I}'}</TeX> como el complejo de
            salida <TeX>{'\\mathcal{O}'}</TeX> son variedades combinatorias (posiblemente con frontera).
          </p>
        </Definition>

        <Remark title="Observacion 9.1.3">
          <p>Muchas tareas clasicas son tareas de variedad. Por ejemplo, en consenso
            binario con <TeX>{'n+1'}</TeX> procesos, el complejo de entrada es la frontera
            de un simplejo (una esfera), que es una variedad. El renaming tambien tiene esta propiedad
            bajo ciertas condiciones sobre el espacio de nombres.</p>
        </Remark>
      </Section>

      {/* ===== 9.2 LEMA DE SPERNER PARA VARIEDADES ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">9.2 Lema de Sperner para Variedades</h3>

        <div className="space-y-4">
          <p className="text-slate-700">
            El Lema de Sperner clasico se aplica a triangulaciones del simplejo. Su generalizacion
            a variedades es una herramienta central para demostrar imposibilidades en computacion distribuida.
          </p>

          <Definition title="Definicion 9.2.1 --- Coloracion de Sperner">
            <p className="text-sm text-slate-700">
              Sea <TeX>{'\\mathcal{T}'}</TeX> una triangulacion de una variedad <TeX>M</TeX> de
              dimension <TeX>n</TeX>. Una <strong>coloracion de Sperner</strong> es una
              funcion <TeX>{'\\lambda: V(\\mathcal{T}) \\to \\{0, 1, \\ldots, n\\}'}</TeX> que asigna a
              cada vertice uno de <TeX>{'n+1'}</TeX> colores. Un simplejo de dimension <TeX>n</TeX> es
              <strong> completamente coloreado</strong> si sus <TeX>{'n+1'}</TeX> vertices tienen todos los
              colores distintos.
            </p>
          </Definition>

          <Theorem id="9.2.2" title="Lema de Sperner para variedades">
            <p>
              Sea <TeX>M</TeX> una variedad combinatoria cerrada (compacta, sin frontera) de
              dimension <TeX>n</TeX>, y sea <TeX>{'\\lambda'}</TeX> una coloracion de Sperner de una
              triangulacion de <TeX>M</TeX> con <TeX>{'n+1'}</TeX> colores. Entonces el numero de
              simplejos completamente coloreados es <strong>impar</strong>.
            </p>
            <FormulaBox className="mt-2">
              <TeX block>{'\\#\\{\\sigma \\in \\mathcal{T} : \\dim(\\sigma) = n,\\; |\\lambda(\\sigma)| = n+1\\} \\equiv 1 \\pmod{2}'}</TeX>
            </FormulaBox>
          </Theorem>

          <Proof title="Idea de la demostracion.">
            <p>
              Se construye un grafo dual donde cada simplejo de dimension <TeX>n</TeX> es un vertice,
              y dos simplejos son adyacentes si comparten una cara de dimension <TeX>{'n-1'}</TeX> que
              usa exactamente los colores <TeX>{'\\{0, \\ldots, n-1\\}'}</TeX> (le falta el
              color <TeX>n</TeX>). En este grafo, los vertices de grado impar son exactamente los
              simplejos completamente coloreados. Como la variedad es cerrada, cada cara
              de codimension 1 pertenece a exactamente 2 simplejos maximales, por lo que el grafo tiene
              un numero par de vertices de grado impar... excepto en los extremos. Un argumento
              de paridad (tipo <em>handshaking lemma</em>) concluye que hay un numero impar de
              simplejos completamente coloreados.
            </p>
          </Proof>

          <Remark title="Observacion 9.2.3">
            <p>El caso clasico de Sperner corresponde a <TeX>{'M = \\partial \\Delta^{n+1}'}</TeX> (la
              frontera de un simplejo), que es una esfera y por tanto una variedad cerrada. Asi,
              el Lema de Sperner clasico es un caso particular de este resultado.</p>
          </Remark>
        </div>
      </Section>

      {/* ===== 9.3 RESULTADOS DE SEPARACION ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">9.3 Resultados de Separacion</h3>

        <div className="space-y-4">
          <p className="text-slate-700">
            Las propiedades topologicas de las variedades permiten demostrar <strong>separaciones</strong>:
            algunas tareas requieren estrictamente mas rondas de comunicacion que otras. Esto va mas
            alla de la simple imposibilidad y establece una jerarquia de dificultad.
          </p>

          <Theorem id="9.3.1" title="Separacion por rondas">
            <p>
              Existen tareas <TeX>{'T_1'}</TeX> y <TeX>{'T_2'}</TeX> sobre variedades tales
              que <TeX>{'T_1'}</TeX> es resoluble en <TeX>r</TeX> rondas
              pero <TeX>{'T_2'}</TeX> requiere estrictamente mas de <TeX>r</TeX> rondas, para
              todo <TeX>{'r \\ge 1'}</TeX>.
            </p>
          </Theorem>

          <Example title="Jerarquia de renaming">
            <p>
              Consideremos <TeX>{'n+1 = 3'}</TeX> procesos. El renaming
              en <TeX>{'M = 2n+1 = 5'}</TeX> nombres es resoluble en 1 ronda, pero el renaming
              con restricciones adicionales de orden puede requerir 2 o mas rondas. La estructura
              de variedad del complejo de salida determina el numero minimo de subdivisiones cromaticas
              necesarias.
            </p>
          </Example>

          <Theorem id="9.3.2" title="Cota inferior via Sperner" variant="proposition">
            <p>
              Si la tarea <TeX>{'(\\mathcal{I}, \\mathcal{O}, \\Delta)'}</TeX> es una tarea de variedad y
              toda coloracion de Sperner de <TeX>{'\\text{Ch}^r(\\mathcal{I})'}</TeX> inducida por un mapa
              valido a <TeX>{'\\mathcal{O}'}</TeX> viola la condicion de paridad de Sperner, entonces la
              tarea no es resoluble en <TeX>r</TeX> rondas.
            </p>
          </Theorem>
        </div>
      </Section>

      {/* ===== 9.4 ARGUMENTO DE GRADO ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">9.4 Argumento de Grado para Imposibilidad</h3>

        <div className="space-y-4">
          <Definition title="Definicion 9.4.1 --- Grado de un mapa simplicial">
            <p className="text-sm text-slate-700">
              Sea <TeX>{'f: M \\to N'}</TeX> un mapa simplicial entre variedades orientadas cerradas de la
              misma dimension. El <strong>grado</strong> de <TeX>f</TeX> es:
            </p>
            <FormulaBox className="mt-2">
              <TeX block>{'\\deg(f) = \\sum_{\\sigma : f(\\sigma) = \\tau} \\text{sgn}(f|_\\sigma)'}</TeX>
            </FormulaBox>
            <p className="text-sm text-slate-700 mt-2">
              donde la suma recorre todos los simplejos maximales <TeX>{'\\sigma'}</TeX> que
              mapean a un simplejo maximal fijo <TeX>{'\\tau'}</TeX>, y el signo indica si <TeX>f</TeX> preserva
              o invierte la orientacion en <TeX>{'\\sigma'}</TeX>.
            </p>
          </Definition>

          <Theorem id="9.4.2" title="Invariancia del grado" variant="lemma">
            <p>
              El grado de un mapa simplicial entre variedades orientadas cerradas es independiente de
              la eleccion del simplejo <TeX>{'\\tau'}</TeX> en la imagen.
            </p>
          </Theorem>

          <Theorem id="9.4.3" title="Imposibilidad via grado">
            <p>
              Sea <TeX>{'(\\mathcal{I}, \\mathcal{O}, \\Delta)'}</TeX> una tarea de variedad donde
              las variedades son orientadas y cerradas. Si para toda subdivision
              cromatica <TeX>{'\\text{Ch}^r(\\mathcal{I})'}</TeX>, cualquier mapa simplicial cromatico
              valido tendria grado 0, pero la especificacion requiere grado no nulo, entonces la tarea
              es irresoluble en <TeX>r</TeX> rondas.
            </p>
          </Theorem>

          <Proof title="Idea de la demostracion.">
            <p>
              La subdivision cromatica preserva la orientacion y el grado de la identidad
              es 1. Un mapa que resuelve la tarea debe ser compatible con <TeX>{'\\Delta'}</TeX> y ser
              cromatico, lo que fuerza ciertas restricciones sobre las preimagenes de cada simplejo.
              Si estas restricciones implican que el grado debe ser 0 pero la tarea exige grado no nulo,
              tenemos una contradiccion.
            </p>
          </Proof>

          <Remark title="Observacion 9.4.4">
            <p>El argumento de grado es una generalizacion poderosa del argumento de paridad de Sperner.
              Mientras que Sperner trabaja modulo 2 (paridad), el grado trabaja con enteros con signo,
              proporcionando informacion mas fina. Esto permite distinguir situaciones que el Lema de
              Sperner por si solo no puede separar.</p>
          </Remark>
        </div>
      </Section>

      {/* ===== 9.5 APLICACIONES ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">9.5 Aplicaciones y Perspectiva</h3>

        <div className="space-y-4">
          <p className="text-slate-700">
            Las tecnicas de variedades permiten obtener resultados que no son accesibles con metodos
            puramente combinatorios. La siguiente tabla resume las principales aplicaciones.
          </p>

          <div className="bg-slate-50 border border-slate-200 p-4 rounded-lg">
            <h4 className="font-bold text-slate-700 mb-3 text-sm">Resumen de tecnicas y resultados:</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white p-3 rounded border">
                <h5 className="font-bold text-emerald-800 text-sm mb-1">Lema de Sperner generalizado</h5>
                <p className="text-xs text-slate-700">
                  Se aplica a tareas cuyo complejo de salida es una variedad cerrada. Garantiza la
                  existencia de simplejos completamente coloreados, lo que permite derivar cotas inferiores.
                </p>
              </div>
              <div className="bg-white p-3 rounded border">
                <h5 className="font-bold text-amber-800 text-sm mb-1">Argumento de grado</h5>
                <p className="text-xs text-slate-700">
                  Proporciona una obstruccion mas refinada que Sperner. El grado captura informacion
                  sobre la orientacion del mapa, no solo sobre su existencia.
                </p>
              </div>
            </div>
          </div>

          <Remark title="Observacion 9.5.1">
            <p>La conexion entre variedades y computacion distribuida revela que la geometria del
              espacio de configuraciones importa: tareas con la misma cardinalidad de entradas y salidas
              pueden tener complejidades de rondas muy diferentes, dependiendo de la topologia de sus
              complejos.</p>
          </Remark>
        </div>
      </Section>

      {/* ===== PREGUNTAS DE ESTUDIO ===== */}
      <StudyQuestions title="Preguntas de Estudio --- Capitulo 9" questions={[
        {
          type: 'conceptual',
          question: <span>¿Que significa que un complejo simplicial sea una variedad? ¿Que propiedad debe satisfacer el link de cada vertice?</span>,
          answer: <span>Un complejo simplicial de dimension <TeX>n</TeX> es una variedad si el link de cada vertice es homeomorfo a <TeX>{'S^{n-1}'}</TeX>. Esto significa que localmente, cada punto tiene una vecindad que se ve como <TeX>{'\\mathbb{R}^n'}</TeX>, igual que en una variedad topologica clasica.</span>,
        },
        {
          type: 'conceptual',
          question: <span>¿Por que el Lema de Sperner para variedades cerradas da un numero <em>impar</em> de simplejos completamente coloreados, en lugar de simplemente un numero no nulo?</span>,
          answer: <span>El argumento se basa en paridad: se construye un grafo donde los simplejos completamente coloreados son exactamente los vertices de grado impar. El lema del apreton de manos dice que el numero de vertices de grado impar en cualquier grafo es par. Como la variedad es cerrada, las condiciones de frontera se eliminan, y un analisis cuidadoso muestra que la cantidad debe ser impar (no solo no nula), lo que da una condicion mas fuerte.</span>,
        },
        {
          type: 'proof',
          question: <span>Explica por que la frontera de un tetraedro (4 triangulos) es una variedad de dimension 2.</span>,
          answer: <span>La frontera del tetraedro tiene 4 vertices, 6 aristas y 4 triangulos. El link de cada vertice consiste en los 3 vertices opuestos y las 3 aristas que los conectan, formando un triangulo, que es homeomorfo a <TeX>{'S^1'}</TeX>. Como cada link es <TeX>{'S^1'}</TeX> y la dimension es 2, se cumple la definicion de variedad combinatoria de dimension 2.</span>,
        },
        {
          type: 'conceptual',
          question: <span>¿Cual es la ventaja del argumento de grado sobre el Lema de Sperner para demostrar imposibilidades?</span>,
          answer: <span>El Lema de Sperner trabaja modulo 2: solo detecta si el numero de simplejos completamente coloreados es par o impar. El grado trabaja con enteros con signo, incorporando informacion sobre la orientacion del mapa. Esto permite distinguir situaciones donde Sperner no ve obstruccion (el numero de simplejos es impar) pero el grado revela que el mapa no puede ser compatible con la especificacion.</span>,
        },
        {
          type: 'computational',
          question: <span>¿Cuantos simplejos maximales tiene la frontera de un simplejo de dimension 3 (un tetraedro)?</span>,
          answer: <span>El simplejo <TeX>{'\\Delta^3'}</TeX> tiene 4 vertices. Su frontera consiste en todas las caras propias, y los simplejos maximales son los triangulos (caras de dimension 2). Hay <TeX>{'\\binom{4}{3} = 4'}</TeX> triangulos. Cada uno se obtiene omitiendo uno de los 4 vertices.</span>,
        },
      ]} />
    </Chapter>
  )
}
