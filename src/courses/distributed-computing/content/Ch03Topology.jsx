import SimplexBuilder from '@/courses/distributed-computing/simulators/SimplexBuilder'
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

export default function Ch03Topology() {
  return (
    <Chapter title="Capítulo 3: Elementos de Topología Combinatoria">

      {/* ===== 3.1 CONCEPTOS BÁSICOS ===== */}
      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">3.1 Conceptos Básicos</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          Antes de introducir los complejos simpliciales, fijamos notación sobre conjuntos y funciones
          que usaremos a lo largo de todo el desarrollo.
        </p>

        <div className="space-y-4">
          <Definition title="Definición 3.1.1 — Conjuntos y tuplas">
            <p className="text-sm text-slate-700">
              Denotamos <TeX>{'[n] = \\{0, 1, \\ldots, n-1\\}'}</TeX> el conjunto de los primeros{' '}
              <TeX>n</TeX> enteros no negativos. Una <strong>tupla</strong> de tamaño <TeX>n</TeX> sobre
              un conjunto <TeX>S</TeX> es un elemento de <TeX>{'S^n'}</TeX>. El conjunto potencia de{' '}
              <TeX>S</TeX> se denota <TeX>{'2^S'}</TeX>. Escribimos <TeX>{'\\binom{S}{k}'}</TeX> para
              el conjunto de subconjuntos de <TeX>S</TeX> de cardinalidad <TeX>k</TeX>.
            </p>
          </Definition>

          <Definition title="Definición 3.1.2 — Funciones">
            <p className="text-sm text-slate-700">
              Una función <TeX>{'f: A \\to B'}</TeX> es <strong>inyectiva</strong> si{' '}
              <TeX>{'f(a_1) = f(a_2) \\Rightarrow a_1 = a_2'}</TeX>, <strong>sobreyectiva</strong> si{' '}
              <TeX>{'\\forall b \\in B, \\exists a: f(a) = b'}</TeX>, y <strong>biyectiva</strong> si es
              ambas. La <strong>restricción</strong> de <TeX>f</TeX> a <TeX>{'A\' \\subseteq A'}</TeX> se
              denota <TeX>{'f|_{A\'}'}</TeX>.
            </p>
          </Definition>
        </div>
      </Section>

      {/* ===== 3.2 COMPLEJOS SIMPLICIALES ===== */}
      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">3.2 Complejos Simpliciales</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          Los complejos simpliciales son la estructura combinatoria central de este curso. Generalizan
          grafos a dimensiones superiores y proporcionan el lenguaje para modelar el cómputo distribuido.
        </p>

        <div className="space-y-4">
          <Definition title="Definición 3.2.1 — Complejo simplicial abstracto">
            <p className="text-sm text-slate-700">
              Un <strong>complejo simplicial abstracto</strong> <TeX>{'\\mathcal{K}'}</TeX> es una
              colección finita de conjuntos finitos no vacíos (llamados <strong>símplices</strong>) que
              es <strong>cerrada hacia abajo</strong>: si <TeX>{'\\sigma \\in \\mathcal{K}'}</TeX> y{' '}
              <TeX>{'\\tau \\subseteq \\sigma'}</TeX> con <TeX>{'\\tau \\neq \\emptyset'}</TeX>, entonces{' '}
              <TeX>{'\\tau \\in \\mathcal{K}'}</TeX>.
            </p>
            <p className="text-sm text-slate-700 mt-2">
              Los elementos de <TeX>{'\\bigcup_{\\sigma \\in \\mathcal{K}} \\sigma'}</TeX> se llaman{' '}
              <strong>vértices</strong> de <TeX>{'\\mathcal{K}'}</TeX> y el conjunto de vértices se denota{' '}
              <TeX>{'V(\\mathcal{K})'}</TeX>.
            </p>
          </Definition>

          <Definition title="Definición 3.2.2 — Dimensión y caras">
            <p className="text-sm text-slate-700">
              La <strong>dimensión</strong> de un símplice <TeX>{'\\sigma'}</TeX> es{' '}
              <TeX>{'\\dim(\\sigma) = |\\sigma| - 1'}</TeX>. Un vértice tiene dimensión 0, una arista
              tiene dimensión 1, un triángulo tiene dimensión 2. Una <strong>cara</strong> de{' '}
              <TeX>{'\\sigma'}</TeX> es cualquier <TeX>{'\\tau \\subseteq \\sigma'}</TeX> con <TeX>{'\\tau \\neq \\emptyset'}</TeX>.
              Una cara <strong>propia</strong> satisface <TeX>{'\\tau \\subsetneq \\sigma'}</TeX>. Un
              símplice <strong>maximal</strong> (o <strong>faceta</strong>) es uno que no es cara propia
              de ningún otro. La dimensión del complejo es{' '}
              <TeX>{'\\dim(\\mathcal{K}) = \\max_{\\sigma \\in \\mathcal{K}} \\dim(\\sigma)'}</TeX>.
            </p>
          </Definition>

          <Example title="Ejemplo 3.2.3 — Complejos simpliciales concretos" steps={[
            <div key="s1">
              <p><strong>Grafo:</strong> El complejo <TeX>{'\\mathcal{K} = \\{\\{a\\}, \\{b\\}, \\{c\\}, \\{a,b\\}, \\{b,c\\}\\}'}</TeX> es
                un grafo (dimensión 1) con 3 vértices y 2 aristas: un camino <TeX>{'a - b - c'}</TeX>.</p>
            </div>,
            <div key="s2">
              <p><strong>Triángulo lleno:</strong> <TeX>{'\\mathcal{K} = 2^{\\{a,b,c\\}} \\setminus \\{\\emptyset\\}'}</TeX> contiene
                los 3 vértices, las 3 aristas y el triángulo <TeX>{'\\{a,b,c\\}'}</TeX>. Es un 2-símplice.
                Tiene dimensión 2.</p>
            </div>,
            <div key="s3">
              <p><strong>Borde del triángulo:</strong> <TeX>{'\\mathcal{K} = \\{\\{a\\}, \\{b\\}, \\{c\\}, \\{a,b\\}, \\{b,c\\}, \\{a,c\\}\\}'}</TeX>.
                Es de dimensión 1 (no incluye el 2-símplice <TeX>{'\\{a,b,c\\}'}</TeX>). Es homeomorfo
                al círculo <TeX>{'S^1'}</TeX>.</p>
            </div>,
          ]} />

          <Definition title="Definición 3.2.4 — Realización geométrica">
            <p className="text-sm text-slate-700">
              La <strong>realización geométrica</strong> <TeX>{'|\\mathcal{K}|'}</TeX> de un complejo
              simplicial abstracto <TeX>{'\\mathcal{K}'}</TeX> con <TeX>n</TeX> vértices se construye
              asignando a cada vértice <TeX>{'v_i'}</TeX> un punto <TeX>{'e_i \\in \\mathbb{R}^n'}</TeX>{' '}
              (el <TeX>i</TeX>-ésimo vector canónico). Cada símplice <TeX>{'\\sigma = \\{v_{i_0}, \\ldots, v_{i_k}\\}'}</TeX>{' '}
              se realiza como la envolvente convexa{' '}
              <TeX>{'|\\sigma| = \\{\\sum_{j=0}^{k} \\lambda_j e_{i_j} : \\lambda_j \\geq 0, \\sum \\lambda_j = 1\\}'}</TeX>.
              El espacio <TeX>{'|\\mathcal{K}| = \\bigcup_{\\sigma \\in \\mathcal{K}} |\\sigma|'}</TeX> con
              la topología inducida de <TeX>{'\\mathbb{R}^n'}</TeX>.
            </p>
          </Definition>

          <Definition title="Definición 3.2.5 — Mapa simplicial">
            <p className="text-sm text-slate-700">
              Un <strong>mapa simplicial</strong> <TeX>{'\\mu: \\mathcal{K} \\to \\mathcal{L}'}</TeX> es una
              función <TeX>{'\\mu: V(\\mathcal{K}) \\to V(\\mathcal{L})'}</TeX> sobre vértices tal que para
              todo símplice <TeX>{'\\sigma = \\{v_0, \\ldots, v_k\\} \\in \\mathcal{K}'}</TeX>, la imagen{' '}
              <TeX>{'\\mu(\\sigma) = \\{\\mu(v_0), \\ldots, \\mu(v_k)\\} \\in \\mathcal{L}'}</TeX>.
              Nótese que <TeX>{'\\mu(\\sigma)'}</TeX> puede tener dimensión menor que <TeX>{'\\sigma'}</TeX>{' '}
              (si <TeX>{'\\mu'}</TeX> colapsa vértices).
            </p>
          </Definition>

          <Theorem id="3.2.6" title="Mapas simpliciales inducen mapas continuos">
            <p>
              Todo mapa simplicial <TeX>{'\\mu: \\mathcal{K} \\to \\mathcal{L}'}</TeX> induce un mapa
              continuo <TeX>{'|\\mu|: |\\mathcal{K}| \\to |\\mathcal{L}|'}</TeX> en las realizaciones
              geométricas, definido por extensión lineal sobre cada símplice.
            </p>
          </Theorem>

          <Proof title="Demostración." variant="lemma">
            <p>
              Para cada punto <TeX>{'x = \\sum \\lambda_i v_i \\in |\\sigma|'}</TeX>, definimos{' '}
              <TeX>{'|\\mu|(x) = \\sum \\lambda_i \\mu(v_i)'}</TeX>. Esto está bien definido porque{' '}
              <TeX>{'\\mu(\\sigma) \\in \\mathcal{L}'}</TeX> y los coeficientes baricéntricos suman 1.
              La continuidad se sigue porque <TeX>{'|\\mu|'}</TeX> es lineal (y por tanto continua) en cada
              símplice, y las restricciones coinciden en las caras comunes.
            </p>
          </Proof>
        </div>
      </Section>

      {/* ===== 3.3 CONSTRUCCIONES ESTÁNDAR ===== */}
      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">3.3 Construcciones Estándar</h3>

        <div className="space-y-4">
          <Definition title="Definición 3.3.1 — Estrella (Star)">
            <p className="text-sm text-slate-700">
              Sea <TeX>{'\\sigma \\in \\mathcal{K}'}</TeX> un símplice. La <strong>estrella</strong> de{' '}
              <TeX>{'\\sigma'}</TeX> es el conjunto de todos los símplices que contienen a <TeX>{'\\sigma'}</TeX>:
            </p>
            <p className="text-sm text-slate-700 mt-1 text-center">
              <TeX>{'\\text{St}(\\sigma, \\mathcal{K}) = \\{\\tau \\in \\mathcal{K} : \\sigma \\subseteq \\tau\\}'}</TeX>
            </p>
            <p className="text-sm text-slate-700 mt-1">
              Notar que <TeX>{'\\text{St}(\\sigma, \\mathcal{K})'}</TeX> no es en general un subcomplejo
              (no es cerrado hacia abajo).
            </p>
          </Definition>

          <Definition title="Definición 3.3.2 — Enlace (Link)">
            <p className="text-sm text-slate-700">
              El <strong>enlace</strong> de <TeX>{'\\sigma'}</TeX> en <TeX>{'\\mathcal{K}'}</TeX> es:
            </p>
            <p className="text-sm text-slate-700 mt-1 text-center">
              <TeX>{'\\text{Lk}(\\sigma, \\mathcal{K}) = \\{\\tau \\in \\mathcal{K} : \\tau \\cap \\sigma = \\emptyset \\text{ y } \\tau \\cup \\sigma \\in \\mathcal{K}\\}'}</TeX>
            </p>
            <p className="text-sm text-slate-700 mt-1">
              El enlace sí es un subcomplejo de <TeX>{'\\mathcal{K}'}</TeX>. Intuitivamente, describe la
              "geometría local" alrededor de <TeX>{'\\sigma'}</TeX>.
            </p>
          </Definition>

          <Definition title="Definición 3.3.3 — Join">
            <p className="text-sm text-slate-700">
              Dados dos complejos <TeX>{'\\mathcal{K}'}</TeX> y <TeX>{'\\mathcal{L}'}</TeX> con vértices
              disjuntos, su <strong>join</strong> es:
            </p>
            <p className="text-sm text-slate-700 mt-1 text-center">
              <TeX>{'\\mathcal{K} * \\mathcal{L} = \\{\\sigma \\cup \\tau : \\sigma \\in \\mathcal{K} \\cup \\{\\emptyset\\}, \\tau \\in \\mathcal{L} \\cup \\{\\emptyset\\}\\} \\setminus \\{\\emptyset\\}'}</TeX>
            </p>
            <p className="text-sm text-slate-700 mt-1">
              Geométricamente, <TeX>{'|\\mathcal{K} * \\mathcal{L}|'}</TeX> se obtiene uniendo cada punto
              de <TeX>{'|\\mathcal{K}|'}</TeX> con cada punto de <TeX>{'|\\mathcal{L}|'}</TeX> mediante
              un segmento.
            </p>
          </Definition>

          <Example title="Ejemplo 3.3.4 — Ilustraciones de star, link y join" steps={[
            <div key="s1">
              <p><strong>Star:</strong> En el triángulo lleno <TeX>{'\\{a,b,c\\}'}</TeX>, la estrella del vértice <TeX>a</TeX>{' '}
                es <TeX>{'\\{\\{a\\}, \\{a,b\\}, \\{a,c\\}, \\{a,b,c\\}\\}'}</TeX>: todos los símplices que contienen a <TeX>a</TeX>.</p>
            </div>,
            <div key="s2">
              <p><strong>Link:</strong> El enlace de <TeX>a</TeX> en el triángulo lleno es{' '}
                <TeX>{'\\{\\{b\\}, \\{c\\}, \\{b,c\\}\\}'}</TeX>: una arista. Es la "frontera visible desde <TeX>a</TeX>".</p>
            </div>,
            <div key="s3">
              <p><strong>Join:</strong> El join de dos vértices <TeX>{'\\{\\{a\\}\\}'}</TeX> y{' '}
                <TeX>{'\\{\\{b\\}\\}'}</TeX> es <TeX>{'\\{\\{a\\}, \\{b\\}, \\{a,b\\}\\}'}</TeX>: una arista.
                El join de una arista con un vértice da un triángulo. En general,{' '}
                <TeX>{'\\dim(\\sigma * \\tau) = \\dim(\\sigma) + \\dim(\\tau) + 1'}</TeX>.</p>
            </div>,
          ]} />
        </div>
      </Section>

      {/* ===== 3.4 CARRIER MAPS Y COMPLEJOS CROMÁTICOS ===== */}
      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">3.4 Carrier Maps y Complejos Cromáticos</h3>

        <div className="space-y-4">
          <Definition title="Definición 3.4.1 — Carrier map">
            <p className="text-sm text-slate-700">
              Un <strong>carrier map</strong> <TeX>{'\\Phi: \\mathcal{K} \\to 2^{\\mathcal{L}}'}</TeX> asigna
              a cada símplice <TeX>{'\\sigma \\in \\mathcal{K}'}</TeX> un subcomplejo{' '}
              <TeX>{'\\Phi(\\sigma) \\subseteq \\mathcal{L}'}</TeX> tal que:
            </p>
            <ul className="list-disc pl-5 text-sm text-slate-700 mt-1 space-y-1">
              <li><strong>Monotonía:</strong> Si <TeX>{'\\tau \\subseteq \\sigma'}</TeX>, entonces{' '}
                <TeX>{'\\Phi(\\tau) \\subseteq \\Phi(\\sigma)'}</TeX>.</li>
            </ul>
            <p className="text-sm text-slate-700 mt-2">
              Un carrier map es <strong>rígido</strong> si <TeX>{'\\Phi(\\sigma) = \\bigcup_{v \\in \\sigma} \\Phi(\\{v\\})'}</TeX>{' '}
              para todo <TeX>{'\\sigma'}</TeX>.
            </p>
          </Definition>

          <Definition title="Definición 3.4.2 — Mapa simplicial portado por un carrier map">
            <p className="text-sm text-slate-700">
              Un mapa simplicial <TeX>{'\\mu: \\mathcal{K} \\to \\mathcal{L}'}</TeX> es{' '}
              <strong>portado</strong> (carried) por <TeX>{'\\Phi'}</TeX> si para todo{' '}
              <TeX>{'\\sigma \\in \\mathcal{K}'}</TeX>,{' '}
              <TeX>{'\\mu(\\sigma) \\in \\Phi(\\sigma)'}</TeX>. Es decir, la imagen de cada símplice
              cae en el subcomplejo asignado por el carrier map.
            </p>
          </Definition>

          <Definition title="Definición 3.4.3 — Complejo cromático">
            <p className="text-sm text-slate-700">
              Un <strong>complejo cromático</strong> sobre un conjunto de colores (nombres de procesos){' '}
              <TeX>{'\\Pi = \\{p_0, \\ldots, p_{n-1}\\}'}</TeX> es un complejo simplicial{' '}
              <TeX>{'\\mathcal{K}'}</TeX> junto con una coloración{' '}
              <TeX>{'\\chi: V(\\mathcal{K}) \\to \\Pi'}</TeX> tal que para todo símplice{' '}
              <TeX>{'\\sigma \\in \\mathcal{K}'}</TeX>, los vértices de <TeX>{'\\sigma'}</TeX> tienen
              colores distintos: <TeX>{'|\\chi(\\sigma)| = |\\sigma|'}</TeX>.
            </p>
            <p className="text-sm text-slate-700 mt-2">
              Un mapa simplicial <TeX>{'\\mu'}</TeX> entre complejos cromáticos{' '}
              <strong>preserva colores</strong> si <TeX>{'\\chi(\\mu(v)) = \\chi(v)'}</TeX> para todo
              vértice <TeX>v</TeX>.
            </p>
          </Definition>

          <Remark title="Conexión con cómputo distribuido">
            <p>
              En el modelo distribuido, cada vértice representa la vista local de un proceso particular.
              La coloración indica a <em>qué proceso</em> pertenece esa vista. Que un mapa de decisión
              preserve colores significa que cada proceso decide basándose en su propia vista, no en la
              vista de otro proceso. Esta restricción es la esencia de la localidad en cómputo distribuido.
            </p>
          </Remark>
        </div>
      </Section>

      {/* ===== 3.5 CONECTIVIDAD ===== */}
      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">3.5 Conectividad</h3>

        <div className="space-y-4">
          <Definition title="Definición 3.5.1 — Camino y conectividad por caminos">
            <p className="text-sm text-slate-700">
              Un <strong>camino</strong> en <TeX>{'\\mathcal{K}'}</TeX> de <TeX>u</TeX> a <TeX>v</TeX> es
              una secuencia de vértices <TeX>{'u = w_0, w_1, \\ldots, w_m = v'}</TeX> tal que{' '}
              <TeX>{'\\{w_i, w_{i+1}\\} \\in \\mathcal{K}'}</TeX> para todo <TeX>i</TeX>. El complejo{' '}
              <TeX>{'\\mathcal{K}'}</TeX> es <strong>conexo por caminos</strong> (o 0-conexo) si para
              cualesquiera dos vértices existe un camino entre ellos.
            </p>
          </Definition>

          <Definition title="Definición 3.5.2 — k-conectividad">
            <p className="text-sm text-slate-700">
              Un complejo simplicial <TeX>{'\\mathcal{K}'}</TeX> es <strong><TeX>k</TeX>-conexo</strong>{' '}
              si para todo <TeX>{'0 \\leq j \\leq k'}</TeX>, todo mapa continuo{' '}
              <TeX>{'f: S^j \\to |\\mathcal{K}|'}</TeX> de la esfera <TeX>j</TeX>-dimensional se puede
              extender a un mapa continuo <TeX>{'\\bar{f}: D^{j+1} \\to |\\mathcal{K}|'}</TeX> del
              disco <TeX>{'(j+1)'}</TeX>-dimensional.
            </p>
            <ul className="list-disc pl-5 text-sm text-slate-700 mt-2 space-y-1">
              <li><strong>0-conexo</strong> = conexo por caminos (todo par de puntos se une por un camino).</li>
              <li><strong>1-conexo</strong> = simplemente conexo (0-conexo y todo lazo se contrae a un punto).</li>
              <li><strong><TeX>k</TeX>-conexo</strong> = no hay "huecos" de dimensión <TeX>{'\\leq k'}</TeX>.</li>
            </ul>
          </Definition>

          <Theorem id="3.5.3" title="Conectividad y carrier maps">
            <p>
              Si <TeX>{'\\Phi: \\mathcal{K} \\to 2^{\\mathcal{L}}'}</TeX> es un carrier map tal que{' '}
              <TeX>{'\\Phi(\\sigma)'}</TeX> es <TeX>{'(\\dim(\\sigma) - 1)'}</TeX>-conexo para todo{' '}
              <TeX>{'\\sigma \\in \\mathcal{K}'}</TeX>, entonces <TeX>{'\\Phi'}</TeX> porta un mapa
              simplicial (después de posiblemente subdividir <TeX>{'\\mathcal{K}'}</TeX>).
            </p>
          </Theorem>

          <Remark title="Intuición sobre k-conectividad">
            <p>
              La <TeX>k</TeX>-conectividad captura cuánta "libertad" tiene un espacio. Un espacio
              0-conexo no tiene piezas separadas. Un espacio 1-conexo no tiene "agujeros" rodeados por lazos.
              Para cómputo distribuido con <TeX>{'n+1'}</TeX> procesos, necesitamos que ciertos complejos
              sean <TeX>{'(n-1)'}</TeX>-conexos para poder construir mapas de decisión.
            </p>
          </Remark>
        </div>
      </Section>

      {/* ===== 3.6 SUBDIVISIONES ===== */}
      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">3.6 Subdivisiones</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          Las subdivisiones son la herramienta combinatoria que conecta protocolos con topología.
          Un protocolo de <TeX>r</TeX> rondas transforma el complejo de entrada en una subdivisión
          más fina, sin cambiar su topología.
        </p>

        <div className="space-y-4">
          <Definition title="Definición 3.6.1 — Subdivisión">
            <p className="text-sm text-slate-700">
              Una <strong>subdivisión</strong> de un complejo <TeX>{'\\mathcal{K}'}</TeX> es un complejo{' '}
              <TeX>{'\\mathcal{K}\''}</TeX> junto con un homeomorfismo{' '}
              <TeX>{'h: |\\mathcal{K}\'| \\to |\\mathcal{K}|'}</TeX> tal que para cada símplice{' '}
              <TeX>{'\\sigma\' \\in \\mathcal{K}\''}</TeX>, existe <TeX>{'\\sigma \\in \\mathcal{K}'}</TeX>{' '}
              con <TeX>{'h(|\\sigma\'|) \\subseteq |\\sigma|'}</TeX>. Intuitivamente, se "rompen" los
              símplices en piezas más pequeñas sin cambiar la forma global.
            </p>
          </Definition>

          <Definition title="Definición 3.6.2 — Subdivisión baricéntrica">
            <p className="text-sm text-slate-700">
              La <strong>subdivisión baricéntrica</strong> <TeX>{'\\text{Bd}(\\mathcal{K})'}</TeX> se define
              así: por cada símplice <TeX>{'\\sigma \\in \\mathcal{K}'}</TeX>, creamos un nuevo vértice{' '}
              <TeX>{'\\hat{\\sigma}'}</TeX> (el "baricentro" de <TeX>{'\\sigma'}</TeX>). Los símplices de{' '}
              <TeX>{'\\text{Bd}(\\mathcal{K})'}</TeX> son las cadenas{' '}
              <TeX>{'\\{\\hat{\\sigma}_0, \\hat{\\sigma}_1, \\ldots, \\hat{\\sigma}_k\\}'}</TeX> donde{' '}
              <TeX>{'\\sigma_0 \\subsetneq \\sigma_1 \\subsetneq \\cdots \\subsetneq \\sigma_k'}</TeX>.
            </p>
          </Definition>

          <Example title="Ejemplo 3.6.3 — Subdivisión baricéntrica de un triángulo" steps={[
            <div key="s1">
              <p><strong>Complejo original:</strong> El triángulo lleno <TeX>{'\\sigma = \\{a, b, c\\}'}</TeX> con
                sus 3 aristas y 3 vértices (7 símplices en total, contando las caras).</p>
            </div>,
            <div key="s2">
              <p><strong>Nuevos vértices:</strong> Uno por cada símplice original: <TeX>{'\\hat{a}, \\hat{b}, \\hat{c}'}</TeX> (vértices),{' '}
                <TeX>{'\\widehat{ab}, \\widehat{bc}, \\widehat{ac}'}</TeX> (puntos medios de aristas),{' '}
                <TeX>{'\\widehat{abc}'}</TeX> (centro del triángulo). Total: 7 vértices nuevos.</p>
            </div>,
            <div key="s3">
              <p><strong>Nuevos triángulos:</strong> Cada cadena maximal <TeX>{'\\sigma_0 \\subsetneq \\sigma_1 \\subsetneq \\sigma_2'}</TeX>{' '}
                da un triángulo. Por ejemplo: <TeX>{'\\{\\hat{a}, \\widehat{ab}, \\widehat{abc}\\}'}</TeX> (cadena{' '}
                <TeX>{'\\{a\\} \\subsetneq \\{a,b\\} \\subsetneq \\{a,b,c\\}'}</TeX>). Hay <TeX>{'3! = 6'}</TeX>{' '}
                triángulos en total (uno por cada permutación de los vértices originales).</p>
            </div>,
          ]} />

          <Definition title="Definición 3.6.4 — Subdivisión cromática estándar">
            <p className="text-sm text-slate-700">
              La <strong>subdivisión cromática estándar</strong> <TeX>{'\\text{Ch}(\\mathcal{K})'}</TeX> de un
              complejo cromático <TeX>{'\\mathcal{K}'}</TeX> con colores en <TeX>{'[n]'}</TeX> se define como
              sigue. Para cada símplice <TeX>{'\\sigma \\in \\mathcal{K}'}</TeX> con{' '}
              <TeX>{'\\chi(\\sigma) = S \\subseteq [n]'}</TeX>, los vértices de <TeX>{'\\text{Ch}(\\sigma)'}</TeX>{' '}
              son los pares <TeX>{'(i, T)'}</TeX> con <TeX>{'i \\in S'}</TeX> y{' '}
              <TeX>{'\\{i\\} \\subseteq T \\subseteq S'}</TeX>. Los símplices de <TeX>{'\\text{Ch}(\\sigma)'}</TeX>{' '}
              son conjuntos <TeX>{'\\{(i_0, T_0), \\ldots, (i_k, T_k)\\}'}</TeX> tales que los <TeX>{'T_j'}</TeX>{' '}
              están totalmente ordenados por inclusión y <TeX>{'i_j \\in T_j'}</TeX> para todo <TeX>j</TeX>.
            </p>
          </Definition>

          <FormulaBox>
            <p className="text-center text-sm">
              La subdivisión cromática estándar es <strong>la</strong> construcción clave que conecta el modelo
              operacional (immediate snapshot) con el modelo combinatorio:
            </p>
            <p className="text-center mt-2">
              <TeX>{'\\text{Ch}^r(\\mathcal{I}) \\cong \\text{complejo de protocolo después de } r \\text{ rondas de immediate snapshot}'}</TeX>
            </p>
          </FormulaBox>

          <Theorem id="3.6.5" title="Propiedades de la subdivisión cromática">
            <p>
              Sea <TeX>{'\\mathcal{K}'}</TeX> un complejo cromático de dimensión <TeX>n</TeX>.
            </p>
            <ol className="list-decimal pl-5 text-sm mt-1 space-y-1">
              <li><TeX>{'|\\text{Ch}(\\mathcal{K})| \\cong |\\mathcal{K}|'}</TeX> (homeomorfos).</li>
              <li>La subdivisión de un <TeX>n</TeX>-símplice contiene <TeX>{'(n+1)!'}</TeX> símplices de dimensión <TeX>n</TeX>.</li>
              <li>Si <TeX>{'\\mathcal{K}'}</TeX> es <TeX>k</TeX>-conexo, entonces <TeX>{'\\text{Ch}(\\mathcal{K})'}</TeX> es <TeX>k</TeX>-conexo.</li>
              <li>El diámetro de los símplices en <TeX>{'\\text{Ch}^r(\\mathcal{K})'}</TeX> tiende a 0 cuando <TeX>{'r \\to \\infty'}</TeX>.</li>
            </ol>
          </Theorem>

          <Proof title="Demostración (propiedad 1, idea)." variant="proposition">
            <p>
              Se construye un homeomorfismo explícito entre <TeX>{'|\\text{Ch}(\\mathcal{K})|'}</TeX> y{' '}
              <TeX>{'|\\mathcal{K}|'}</TeX>. Para cada vértice <TeX>{'(i, T)'}</TeX> de{' '}
              <TeX>{'\\text{Ch}(\\sigma)'}</TeX>, su imagen es el baricentro de la cara de{' '}
              <TeX>{'|\\sigma|'}</TeX> correspondiente al subconjunto <TeX>T</TeX>. Esto se extiende
              linealmente a cada símplice de la subdivisión y define un homeomorfismo porque la
              subdivisión cromática es un refinamiento de la baricéntrica (que es un homeomorfismo clásico).
            </p>
          </Proof>
        </div>
      </Section>

      <SimplexBuilder />

      <StudyQuestions title="Preguntas de Estudio — Capítulo 3" questions={[
        {
          type: 'conceptual',
          question: <span>¿Cuál es la diferencia entre un complejo simplicial abstracto y su realización geométrica?</span>,
          answer: <span>El complejo abstracto es puramente combinatorio: una familia de conjuntos finitos cerrada hacia abajo. La realización geométrica le asigna un espacio topológico concreto en <TeX>{'\\mathbb{R}^n'}</TeX>, donde cada símplice se convierte en una envolvente convexa de puntos en posición general. El complejo abstracto captura la combinatoria; la realización captura la topología. Dos complejos abstractos distintos pueden tener realizaciones homeomorfas.</span>,
        },
        {
          type: 'proof',
          question: <span>Demuestra que la subdivisión baricéntrica de un 1-símplice (arista) tiene exactamente 2 aristas y 3 vértices.</span>,
          answer: <span>Sea la arista <TeX>{'\\sigma = \\{a, b\\}'}</TeX>. Los símplices del original son: <TeX>{'\\{a\\}, \\{b\\}, \\{a,b\\}'}</TeX>. La subdivisión baricéntrica crea un vértice por cada uno: <TeX>{'\\hat{a}, \\hat{b}, \\widehat{ab}'}</TeX>. Las cadenas maximales (por inclusión estricta) son: <TeX>{'\\{a\\} \\subsetneq \\{a,b\\}'}</TeX> y <TeX>{'\\{b\\} \\subsetneq \\{a,b\\}'}</TeX>. Cada cadena da una arista: <TeX>{'\\{\\hat{a}, \\widehat{ab}\\}'}</TeX> y <TeX>{'\\{\\hat{b}, \\widehat{ab}\\}'}</TeX>. Total: 3 vértices, 2 aristas.</span>,
        },
        {
          type: 'conceptual',
          question: <span>¿Por qué es crucial que un carrier map sea monótono para el cómputo distribuido?</span>,
          answer: <span>La monotonía dice que si un proceso conoce menos (ve una cara <TeX>{'\\tau \\subseteq \\sigma'}</TeX>), sus salidas legales son un subconjunto de las salidas legales cuando se conoce más. Esto refleja la localidad: un proceso que ha visto menos información tiene restricciones de salida que son compatibles con las de uno que ha visto más. Sin monotonía, una especificación podría requerir que un proceso "adivine" información que no tiene.</span>,
        },
        {
          type: 'proof',
          question: <span>¿Cuántos triángulos tiene la subdivisión baricéntrica de un 2-símplice? Justifica.</span>,
          answer: <span>Tiene <TeX>{'3! = 6'}</TeX> triángulos. Cada triángulo corresponde a una cadena maximal <TeX>{'\\sigma_0 \\subsetneq \\sigma_1 \\subsetneq \\sigma_2'}</TeX> donde <TeX>{'\\dim(\\sigma_i) = i'}</TeX>. Elegir tal cadena es equivalente a elegir una permutación de los vértices originales: primero se elige un vértice (<TeX>{'\\sigma_0'}</TeX>), luego una arista que lo contiene (<TeX>{'\\sigma_1'}</TeX>, lo cual equivale a elegir un segundo vértice), y finalmente el triángulo completo (<TeX>{'\\sigma_2'}</TeX>). Hay <TeX>{'3 \\times 2 \\times 1 = 6'}</TeX> elecciones.</span>,
        },
      ]} />
    </Chapter>
  )
}
