import Chapter from '@/platform/components/Chapter'
import Section from '@/platform/components/Section'
import Definition from '@/platform/components/Definition'
import Theorem from '@/platform/components/Theorem'
import Proof from '@/platform/components/Proof'
import Remark from '@/platform/components/Remark'
import Algorithm from '@/platform/components/Algorithm'
import FormulaBox from '@/platform/components/FormulaBox'
import TeX from '@/platform/components/TeX'
import SingletonBound from '@/courses/coding-theory/simulators/SingletonBound'
import HammingSphere from '@/courses/coding-theory/simulators/HammingSphere'
import BoundsComparison from '@/courses/coding-theory/simulators/BoundsComparison'
import ReedSolomonEval from '@/courses/coding-theory/simulators/ReedSolomonEval'
import RSDecoder from '@/courses/coding-theory/simulators/RSDecoder'
import GVGreedyDemo from '@/courses/coding-theory/simulators/GVGreedyDemo'
import Example from '@/platform/components/Example'
import StudyQuestions from '@/platform/components/StudyQuestions'

export default function Ch4AlgebraicCodes() {
  return (
    <Chapter title="Capítulo 4: Qué Se Puede y No Se Puede Lograr">

      {/* ===== 4.1 HAMMING ASINTÓTICO ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">4.1 Cota de Hamming Asintótica</h3>
        <p className="mb-3 text-slate-700">
          Combinamos el Teorema 1.7.2 con la Proposición 3.3.3 para obtener la versión asintótica.
        </p>

        <Theorem id="4.1.1" title="Cota de Hamming asintótica" variant="proposition">
          <p>Para toda familia infinita de códigos <TeX>q</TeX>-arios con tasa <TeX>R</TeX> y distancia
            relativa <TeX>{'\\delta'}</TeX>:</p>
          <FormulaBox className="mt-2">
            <TeX block>{'R \\le 1 - H_q(\\delta / 2) + o(1)'}</TeX>
          </FormulaBox>
        </Theorem>

        <Proof title="Demostración." variant="proposition">
          <p>Del Teorema 1.7.2 con <TeX>{'t = \\lfloor(d{-}1)/2\\rfloor'}</TeX>:</p>
          <FormulaBox className="my-2">
            <TeX block>{'q^k \\le \\frac{q^n}{\\text{Vol}_q(t, n)}'}</TeX>
          </FormulaBox>
          <p>Tomando <TeX>{'\\log_q'}</TeX> y dividiendo por <TeX>n</TeX>:</p>
          <FormulaBox className="my-2">
            <TeX block>{'R = k/n \\le 1 - \\frac{\\log_q \\text{Vol}_q(t, n)}{n}'}</TeX>
          </FormulaBox>
          <p>Con <TeX>{'t \\approx \\delta n / 2'}</TeX> y la Proposición 3.3.3:{' '}
            <TeX>{'\\text{Vol}_q(\\delta n/2, n) \\ge q^{H_q(\\delta/2) \\cdot n - o(n)}'}</TeX>.
            Sustituyendo: <TeX>{'R \\le 1 - H_q(\\delta/2) + o(1)'}</TeX>.
          </p>
        </Proof>
      </Section>

      <HammingSphere />

      {/* ===== 4.2 GILBERT-VARSHAMOV ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">4.2 Cota de Gilbert-Varshamov</h3>
        <p className="mb-3 text-slate-700">
          La primera cota <strong>inferior</strong>: demuestra que existen códigos buenos. Dos pruebas:
          una constructiva (greedy) y una probabilística.
        </p>

        <Theorem id="4.2.1" title="Cota de Gilbert-Varshamov">
          <p>Para todo <TeX>{'q \\ge 2'}</TeX> y <TeX>{'0 \\le \\delta < 1 - 1/q'}</TeX>, existe una
            familia de códigos <TeX>q</TeX>-arios con:</p>
          <FormulaBox className="mt-2">
            <TeX block>{'R \\ge 1 - H_q(\\delta)'}</TeX>
          </FormulaBox>
          <p className="mt-1">Más aún, para <TeX>q</TeX> potencia de primo, existen códigos <strong>lineales</strong> que lo logran.</p>
        </Theorem>

        <h4 className="font-bold text-slate-800 mt-6 mb-2">4.2.1 Construcción Greedy (códigos generales)</h4>

        <Algorithm id="4.2.1" title="Código Greedy de Gilbert">
          <div className="space-y-1">
            <p><span className="text-blue-400">Entrada:</span> n, d, q</p>
            <p><span className="text-blue-400">Salida:</span> Código C con distancia ≥ d</p>
            <p className="mt-2">1. C ← ∅</p>
            <p>2. <span className="text-yellow-300">para cada</span> v ∈ [q]ⁿ:</p>
            <p className="pl-6"><span className="text-yellow-300">si</span> Δ(v, c) ≥ d para todo c ∈ C:</p>
            <p className="pl-12">C ← C ∪ {'\\{v\\}'}</p>
            <p>3. <span className="text-yellow-300">retornar</span> C</p>
            <p className="mt-2 text-slate-400">// Tiempo: O(qⁿ) — exponencial, pero demuestra existencia</p>
          </div>
        </Algorithm>

        <Theorem id="4.2.2" variant="lemma">
          <p>El algoritmo greedy produce un código con <TeX>{'|C| \\ge q^n / \\text{Vol}_q(d{-}1, n)'}</TeX>.</p>
        </Theorem>

        <Proof title="Demostración." variant="lemma">
          <p>
            Cuando el algoritmo termina, todo vector <TeX>{'v \\in [q]^n'}</TeX> está a distancia{' '}
            <TeX>{'< d'}</TeX> de algún <TeX>{'c \\in C'}</TeX> (si no, habría sido añadido). Es decir:
          </p>
          <FormulaBox className="my-2">
            <TeX block>{'[q]^n = \\bigcup_{c \\in C} B(c, d-1)'}</TeX>
          </FormulaBox>
          <p>
            Tomando cardinalidades: <TeX>{'q^n \\le |C| \\cdot \\text{Vol}_q(d{-}1, n)'}</TeX>,
            de donde <TeX>{'|C| \\ge q^n / \\text{Vol}_q(d{-}1, n)'}</TeX>.
            Usando la Proposición 3.3.3: <TeX>{'\\log_q |C| \\ge n(1 - H_q(\\delta)) - o(n)'}</TeX>.
          </p>
        </Proof>

        <h4 className="font-bold text-slate-800 mt-6 mb-2">4.2.2 Construcción Probabilística (códigos lineales)</h4>

        <Proof title="Demostración del Teorema 4.2.1 para códigos lineales." variant="theorem">
          <p>
            Elegimos <TeX>G</TeX> uniformemente al azar en <TeX>{'\\mathbb{F}_q^{k \\times n}'}</TeX> con{' '}
            <TeX>{'k = n(1 - H_q(\\delta)) - o(n)'}</TeX>. Sea <TeX>{'C = \\{mG : m \\in \\mathbb{F}_q^k\\}'}</TeX>.
          </p>
          <p className="mt-2">
            Por la Proposición 2.3.6, <TeX>C</TeX> tiene distancia <TeX>{'< d'}</TeX> iff existe{' '}
            <TeX>{'m \\neq 0'}</TeX> con <TeX>{'\\text{wt}(mG) < d'}</TeX>.
            Para cada <TeX>{'m \\neq 0'}</TeX>, por el Lema 3.1.14, <TeX>{'mG'}</TeX> es uniforme sobre{' '}
            <TeX>{'\\mathbb{F}_q^n'}</TeX>:
          </p>
          <FormulaBox className="my-2">
            <TeX block>{'\\Pr[\\text{wt}(mG) < d] = \\frac{\\text{Vol}_q(d{-}1, n)}{q^n} \\le q^{-(1 - H_q(\\delta))n + o(n)} = q^{-k - \\varepsilon n}'}</TeX>
          </FormulaBox>
          <p>
            Por union bound sobre los <TeX>{'q^k - 1'}</TeX> mensajes no nulos:
          </p>
          <FormulaBox className="my-2">
            <TeX block>{'\\Pr[\\Delta(C) < d] \\le (q^k - 1) \\cdot q^{-k - \\varepsilon n} < q^{-\\varepsilon n} \\to 0'}</TeX>
          </FormulaBox>
          <p>
            La probabilidad de fracaso tiende a 0, así que <strong>casi toda</strong> matriz <TeX>G</TeX> aleatoria
            genera un código que cumple la cota GV.
          </p>
        </Proof>
      </Section>

      <GVGreedyDemo />

      {/* ===== 4.3 SINGLETON ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">4.3 Cota de Singleton</h3>

        <Theorem id="4.3.1" title="Cota de Singleton">
          <p>Para todo código <TeX>{'(n, k, d)_q'}</TeX>:</p>
          <FormulaBox className="mt-2">
            <TeX block>{'k \\le n - d + 1 \\qquad \\text{equivalentemente:} \\qquad R \\le 1 - \\delta + \\frac{1}{n}'}</TeX>
          </FormulaBox>
          <p className="text-xs text-slate-600 mt-1">
            Los códigos que alcanzan igualdad se llaman <strong>MDS</strong> (Maximum Distance Separable).
          </p>
        </Theorem>

        <Proof title="Demostración (argumento de prefijo)." variant="theorem">
          <p>
            Proyectamos cada palabra código sobre sus primeras <TeX>{'n - d + 1'}</TeX> coordenadas.
            Si dos palabras código <TeX>{'c_1, c_2'}</TeX> tuvieran el mismo prefijo de longitud{' '}
            <TeX>{'n - d + 1'}</TeX>, solo podrían diferir en las <TeX>{'d - 1'}</TeX> coordenadas
            restantes, dando <TeX>{'\\Delta(c_1, c_2) \\le d - 1 < d'}</TeX> — contradicción.
          </p>
          <p className="mt-2">
            Así los <TeX>{'q^k'}</TeX> prefijos son distintos. Como hay a lo sumo{' '}
            <TeX>{'q^{n-d+1}'}</TeX> prefijos posibles: <TeX>{'q^k \\le q^{n-d+1}'}</TeX>,
            es decir <TeX>{'k \\le n - d + 1'}</TeX>.
          </p>
        </Proof>

        <Remark title="Observaciones importantes">
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li>La cota de Singleton es <strong>independiente del alfabeto</strong> <TeX>q</TeX>.</li>
            <li>Para códigos binarios, es más débil que Hamming y Plotkin.</li>
            <li>Para alfabetos grandes (<TeX>{'q \\ge n'}</TeX>), es alcanzable por los códigos <strong>Reed-Solomon</strong>.</li>
          </ul>
        </Remark>

        <Example title="Verificando Singleton y Plotkin para [7,4,3] y [10,4,6]" steps={[
          <div key="s1">
            <p><strong>Codigo [7,4,3]:</strong> Verificamos la cota de Singleton <TeX>{'k \\le n - d + 1'}</TeX>:</p>
            <div className="font-mono bg-white dark:bg-slate-900 p-2 rounded mt-2 text-xs">
              <p><TeX>{'k = 4 \\le 7 - 3 + 1 = 5 \\quad \\checkmark'}</TeX></p>
            </div>
            <p className="mt-2">El codigo de Hamming [7,4,3] satisface Singleton holgadamente.</p>
          </div>,
          <div key="s2">
            <p><strong>Codigo [10,4,6] binario:</strong> Verificamos Singleton:</p>
            <div className="font-mono bg-white dark:bg-slate-900 p-2 rounded mt-2 text-xs">
              <p><TeX>{'k = 4 \\le 10 - 6 + 1 = 5 \\quad \\checkmark'}</TeX></p>
            </div>
            <p className="mt-2">Singleton se satisface. Pero veamos que dice Plotkin...</p>
          </div>,
          <div key="s3">
            <p><strong>[10,4,6] binario vs Plotkin:</strong> Como <TeX>{'d = 6 > n/2 = 5'}</TeX>, aplicamos caso (2):</p>
            <FormulaBox className="mt-2">
              <TeX block>{'|C| \\le \\frac{2d}{2d - n} = \\frac{2 \\times 6}{2 \\times 6 - 10} = \\frac{12}{2} = 6'}</TeX>
            </FormulaBox>
          </div>,
          <div key="s4">
            <p>Pero un codigo con <TeX>{'k = 4'}</TeX> tiene <TeX>{'|C| = 2^4 = 16'}</TeX> palabras codigo.</p>
            <div className="font-mono bg-white dark:bg-slate-900 p-2 rounded mt-2 text-xs">
              <p><TeX>{'16 > 6'}</TeX> — <strong>viola Plotkin</strong></p>
            </div>
            <p className="mt-2">
              Conclusion: un codigo <TeX>{'(10, 4, 6)_2'}</TeX> <strong>no puede existir</strong>.
              Singleton es necesaria pero no suficiente: Plotkin da restricciones mas fuertes cuando
              la distancia relativa <TeX>{'\\delta > 1/2'}</TeX>.
            </p>
          </div>,
        ]} />

        <SingletonBound />
      </Section>

      {/* ===== 4.4 PLOTKIN ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">4.4 Cota de Plotkin</h3>

        <Theorem id="4.4.1" title="Cota de Plotkin">
          <p>Sea <TeX>C</TeX> un código en <TeX>{'[q]^n'}</TeX> con distancia <TeX>{'\\ge d'}</TeX>:</p>
          <ol className="list-decimal pl-5 mt-2 space-y-1">
            <li>Si <TeX>{'d = (1 - 1/q)n'}</TeX>: <TeX>{'|C| \\le 2qn'}</TeX></li>
            <li>Si <TeX>{'d > (1 - 1/q)n'}</TeX>: <TeX>{'|C| \\le \\frac{qd}{qd - (q-1)n}'}</TeX></li>
          </ol>
        </Theorem>

        <Example title="Plotkin: n=10, d=6, q=2" steps={[
          <div key="s1">
            <p>Dado un codigo binario con <TeX>{'n = 10'}</TeX> y <TeX>{'d = 6'}</TeX>. Primero verificamos que caso aplica:</p>
            <div className="font-mono bg-white dark:bg-slate-900 p-2 rounded mt-2 text-xs">
              <p><TeX>{'(1 - 1/q) \\cdot n = (1 - 1/2) \\cdot 10 = 5'}</TeX></p>
              <p><TeX>{'d = 6 > 5'}</TeX> — aplica el caso (2)</p>
            </div>
          </div>,
          <div key="s2">
            <p>Aplicamos la formula del caso (2) con <TeX>{'q = 2'}</TeX>:</p>
            <FormulaBox className="mt-2">
              <TeX block>{'|C| \\le \\frac{qd}{qd - (q-1)n} = \\frac{2 \\cdot 6}{2 \\cdot 6 - 1 \\cdot 10} = \\frac{12}{12 - 10} = \\frac{12}{2} = 6'}</TeX>
            </FormulaBox>
          </div>,
          <div key="s3">
            <p>Interpretacion: cualquier codigo binario de longitud 10 con distancia minima 6 tiene <strong>a lo sumo 6 palabras codigo</strong>.</p>
            <p className="mt-2">En terminos de tasa: <TeX>{'R = \\log_2(6)/10 \\approx 0.258'}</TeX>.</p>
            <p className="mt-2">La cota asintótica de Plotkin para <TeX>{'\\delta = 0.6'}</TeX> da <TeX>{'R \\le 1 - 2(0.6) = -0.2'}</TeX>, es decir <TeX>{'R = 0'}</TeX>. Para <TeX>n</TeX> finito aun es posible tener un codigo pequeno, pero asintoticamente la tasa colapsa a cero.</p>
          </div>,
        ]} />

        <Theorem id="4.4.2" title="Plotkin asintótico" variant="corollary">
          <p>Para <TeX>{'0 \\le \\delta \\le 1 - 1/q'}</TeX>:</p>
          <FormulaBox className="mt-2">
            <TeX block>{'R \\le 1 - \\frac{q}{q-1} \\cdot \\delta'}</TeX>
          </FormulaBox>
          <p className="text-xs text-slate-600 mt-1">
            Para códigos binarios (<TeX>{'q=2'}</TeX>): <TeX>{'R \\le 1 - 2\\delta'}</TeX>.
            Implica que <TeX>{'\\delta > 1/2'}</TeX> fuerza <TeX>{'R = 0'}</TeX> para códigos binarios.
          </p>
        </Theorem>

        <p className="text-sm text-slate-700 my-3">
          La demostración usa dos lemas que trasladan el problema combinatorio a geometría euclidiana.
        </p>

        <Theorem id="4.4.3" title="Lema geométrico" variant="lemma">
          <ol className="list-decimal pl-5 space-y-1 mt-1">
            <li>Si <TeX>{'v_1, \\ldots, v_m \\in \\mathbb{R}^N'}</TeX> no nulos con{' '}
              <TeX>{'\\langle v_i, v_j \\rangle \\le 0'}</TeX> para <TeX>{'i \\neq j'}</TeX>,
              entonces <TeX>{'m \\le 2N'}</TeX>.</li>
            <li>Si además son unitarios con <TeX>{'\\langle v_i, v_j \\rangle \\le -\\varepsilon < 0'}</TeX>,
              entonces <TeX>{'m \\le 1 + 1/\\varepsilon'}</TeX>.</li>
          </ol>
        </Theorem>

        <Proof title="Demostración del Lema 4.4.3." variant="lemma">
          <p>
            <strong>Parte (2):</strong> Sea <TeX>{'s = \\sum_{i=1}^m v_i'}</TeX>. Entonces:
          </p>
          <FormulaBox className="my-2">
            <TeX block>{'0 \\le \\|s\\|^2 = \\sum_i \\|v_i\\|^2 + \\sum_{i \\neq j} \\langle v_i, v_j \\rangle \\le m - m(m-1)\\varepsilon'}</TeX>
          </FormulaBox>
          <p>
            (pues <TeX>{'\\|v_i\\| = 1'}</TeX> y hay <TeX>{'m(m-1)'}</TeX> pares con producto{' '}
            <TeX>{'\\le -\\varepsilon'}</TeX>). De <TeX>{'m - m(m-1)\\varepsilon \\ge 0'}</TeX>:{' '}
            <TeX>{'m-1 \\le 1/\\varepsilon'}</TeX>, es decir <TeX>{'m \\le 1 + 1/\\varepsilon'}</TeX>.
          </p>
          <p className="mt-2">
            <strong>Parte (1):</strong> Se demuestra que <TeX>m</TeX> vectores en <TeX>{'\\mathbb{R}^N'}</TeX> con
            productos internos no positivos generan un subespacio de dimensión <TeX>{'\\le N'}</TeX>,
            y cada subespacio de dimensión <TeX>d</TeX> contiene a lo sumo <TeX>{'2d'}</TeX> tales vectores.
          </p>
        </Proof>

        <Theorem id="4.4.4" title="Lema de mapeo" variant="lemma">
          <p>Existe <TeX>{'f: [q]^n \\to \\mathbb{R}^{nq}'}</TeX> tal que:</p>
          <ol className="list-decimal pl-5 space-y-1 mt-1">
            <li><TeX>{'f(c)'}</TeX> es un vector unitario para todo <TeX>c</TeX></li>
            <li><TeX>{'\\langle f(c_1), f(c_2) \\rangle = 1 - \\frac{q}{q-1} \\cdot \\frac{\\Delta(c_1, c_2)}{n}'}</TeX></li>
          </ol>
        </Theorem>

        <Proof title="Demostración del Lema de Mapeo." variant="lemma">
          <p>
            Para <TeX>{'\\sigma \\in [q]'}</TeX>, definimos <TeX>{'e_\\sigma \\in \\mathbb{R}^q'}</TeX> como el vector
            con <TeX>{'1 - 1/q'}</TeX> en la coordenada <TeX>{'\\sigma'}</TeX> y <TeX>{'- 1/q'}</TeX> en las demás.
          </p>
          <p className="mt-2">
            Verificación: <TeX>{'\\|e_\\sigma\\|^2 = (1-1/q)^2 + (q-1)(1/q)^2 = (q-1)/q'}</TeX>.
            Para <TeX>{'\\sigma \\neq \\tau'}</TeX>:{' '}
            <TeX>{'\\langle e_\\sigma, e_\\tau \\rangle = -1/q'}</TeX>.
          </p>
          <p className="mt-2">
            Definimos <TeX>{'f(c) = \\frac{1}{\\sqrt{n}} (e_{c_1}, \\ldots, e_{c_n}) \\in \\mathbb{R}^{nq}'}</TeX>.
            Entonces <TeX>{'\\|f(c)\\|^2 = 1'}</TeX> y:
          </p>
          <FormulaBox className="my-2">
            <TeX block>{'\\langle f(c_1), f(c_2) \\rangle = \\frac{1}{n}\\sum_{i=1}^n \\langle e_{c_{1,i}}, e_{c_{2,i}} \\rangle = \\frac{(n - \\Delta) \\cdot \\frac{q-1}{q} + \\Delta \\cdot (-\\frac{1}{q})}{n}'}</TeX>
          </FormulaBox>
          <p>Simplificando: <TeX>{'= 1 - \\frac{q}{q-1} \\cdot \\frac{\\Delta}{n}'}</TeX>.</p>
        </Proof>

        <Proof title="Demostración del Teorema 4.4.1." variant="theorem">
          <p>
            Aplicamos <TeX>f</TeX> del Lema 4.4.4 a todas las palabras código. Si <TeX>{'\\Delta(c_1, c_2) \\ge d'}</TeX>:
          </p>
          <FormulaBox className="my-2">
            <TeX block>{'\\langle f(c_1), f(c_2) \\rangle = 1 - \\frac{q}{q-1} \\cdot \\frac{\\Delta}{n} \\le 1 - \\frac{qd}{(q-1)n}'}</TeX>
          </FormulaBox>
          <p>
            <strong>Caso (2):</strong> Si <TeX>{'d > (1 - 1/q)n'}</TeX>, el producto interno es{' '}
            <TeX>{'\\le -\\varepsilon'}</TeX> con <TeX>{'\\varepsilon = qd/((q-1)n) - 1 > 0'}</TeX>.
            Por el Lema 4.4.3(2): <TeX>{'|C| \\le 1 + 1/\\varepsilon = qd/(qd - (q-1)n)'}</TeX>.
          </p>
          <p className="mt-2">
            <strong>Caso (1):</strong> Si <TeX>{'d = (1-1/q)n'}</TeX>, los productos internos son{' '}
            <TeX>{'\\le 0'}</TeX>. Por el Lema 4.4.3(1): <TeX>{'|C| \\le 2nq'}</TeX>.
          </p>
        </Proof>
      </Section>

      {/* ===== PANORAMA COMPLETO ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">4.5 El Panorama Completo: <TeX>R</TeX> vs <TeX>{'\\delta'}</TeX></h3>

        <div className="overflow-x-auto mb-4">
          <table className="w-full text-sm text-center border-collapse">
            <thead>
              <tr className="bg-slate-100">
                <th className="border p-2">Cota</th>
                <th className="border p-2">Tipo</th>
                <th className="border p-2">Forma asintótica (<TeX>{'q=2'}</TeX>)</th>
                <th className="border p-2">Técnica de prueba</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border p-2 font-bold">Singleton</td>
                <td className="border p-2 text-red-700">Superior</td>
                <td className="border p-2"><TeX>{'R \\le 1 - \\delta'}</TeX></td>
                <td className="border p-2">Argumento de prefijo</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="border p-2 font-bold">Plotkin</td>
                <td className="border p-2 text-red-700">Superior</td>
                <td className="border p-2"><TeX>{'R \\le 1 - 2\\delta'}</TeX></td>
                <td className="border p-2">Mapeo geométrico a <TeX>{'\\mathbb{R}^{nq}'}</TeX></td>
              </tr>
              <tr>
                <td className="border p-2 font-bold">Hamming</td>
                <td className="border p-2 text-red-700">Superior</td>
                <td className="border p-2"><TeX>{'R \\le 1 - H_2(\\delta/2)'}</TeX></td>
                <td className="border p-2">Empaquetamiento de esferas</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="border p-2 font-bold">Elias-Bassalygo</td>
                <td className="border p-2 text-red-700">Superior</td>
                <td className="border p-2"><TeX>{'R \\le 1 - H_2(J(\\delta))'}</TeX></td>
                <td className="border p-2">Radio de Johnson + conteo</td>
              </tr>
              <tr>
                <td className="border p-2 font-bold">Gilbert-Varshamov</td>
                <td className="border p-2 text-emerald-700">Inferior</td>
                <td className="border p-2"><TeX>{'R \\ge 1 - H_2(\\delta)'}</TeX></td>
                <td className="border p-2">Greedy / probabilístico</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      <BoundsComparison />

      {/* ===== CÓDIGOS MDS / REED-SOLOMON ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">4.6 Códigos Reed-Solomon: Alcanzando Singleton</h3>
        <p className="mb-3 text-slate-700">
          La cota de Singleton plantea: ¿existe un código con <TeX>{'d = n - k + 1'}</TeX>?
          Sí — los códigos <strong>Reed-Solomon</strong> lo logran para <TeX>{'q \\ge n'}</TeX>.
        </p>

        <Definition title="Código Reed-Solomon">
          <p className="text-sm text-slate-700">
            Fijados <TeX>n</TeX> puntos distintos <TeX>{'\\alpha_1, \\ldots, \\alpha_n \\in \\mathbb{F}_q'}</TeX>:
          </p>
          <FormulaBox className="mt-2">
            <TeX block>{'\\text{RS}[n,k] = \\{(P(\\alpha_1), \\ldots, P(\\alpha_n)) : P \\in \\mathbb{F}_q[x],\\; \\deg P < k\\}'}</TeX>
          </FormulaBox>
          <p className="text-xs text-slate-600 mt-1">
            Parámetros: <TeX>{'[n, k, n-k+1]_q'}</TeX>. Código <strong>MDS</strong>.
          </p>
        </Definition>

        <Example title="Codificacion RS: P(x) = 3 + 2x sobre F_7" steps={[
          <div key="s1">
            <p>Usamos <TeX>{'\\text{RS}[6, 2]'}</TeX> sobre <TeX>{'\\mathbb{F}_7'}</TeX> con puntos de evaluacion <TeX>{'\\alpha_1 = 1, \\alpha_2 = 2, \\ldots, \\alpha_6 = 6'}</TeX>.</p>
            <p className="mt-2">El mensaje determina el polinomio <TeX>{'P(x) = 3 + 2x'}</TeX> (grado <TeX>{'< k = 2'}</TeX>).</p>
            <p className="mt-1 text-xs text-slate-500">Parametros: <TeX>{'[n, k, d] = [6, 2, 5]'}</TeX> — codigo MDS.</p>
          </div>,
          <div key="s2">
            <p>Evaluamos <TeX>{'P(x) = 3 + 2x'}</TeX> en cada punto (aritmetica mod 7):</p>
            <div className="font-mono bg-white dark:bg-slate-900 p-2 rounded mt-2 text-xs space-y-1">
              <p><TeX>{'P(1) = 3 + 2(1) = 5 \\pmod{7}'}</TeX></p>
              <p><TeX>{'P(2) = 3 + 2(2) = 7 \\equiv 0 \\pmod{7}'}</TeX></p>
              <p><TeX>{'P(3) = 3 + 2(3) = 9 \\equiv 2 \\pmod{7}'}</TeX></p>
            </div>
          </div>,
          <div key="s3">
            <p>Continuamos las evaluaciones:</p>
            <div className="font-mono bg-white dark:bg-slate-900 p-2 rounded mt-2 text-xs space-y-1">
              <p><TeX>{'P(4) = 3 + 2(4) = 11 \\equiv 4 \\pmod{7}'}</TeX></p>
              <p><TeX>{'P(5) = 3 + 2(5) = 13 \\equiv 6 \\pmod{7}'}</TeX></p>
              <p><TeX>{'P(6) = 3 + 2(6) = 15 \\equiv 1 \\pmod{7}'}</TeX></p>
            </div>
          </div>,
          <div key="s4">
            <p>La palabra codigo resultante es:</p>
            <FormulaBox className="mt-2">
              <TeX block>{'c = (P(1), P(2), P(3), P(4), P(5), P(6)) = (5, 0, 2, 4, 6, 1)'}</TeX>
            </FormulaBox>
            <p className="mt-2">
              Cualquier otro mensaje produce un polinomio diferente <TeX>{'Q(x)'}</TeX>. Como <TeX>{'P - Q'}</TeX> tiene
              grado <TeX>{'\\le 1'}</TeX>, coinciden en a lo sumo 1 punto, asi que difieren en al menos{' '}
              <TeX>{'n - (k-1) = 6 - 1 = 5 = d'}</TeX> posiciones. Esto confirma que RS es MDS.
            </p>
          </div>,
        ]} />

        <Theorem id="" title="RS es MDS">
          <p>El código Reed-Solomon tiene distancia exactamente <TeX>{'d = n - k + 1'}</TeX>.</p>
        </Theorem>

        <Proof title="Demostración." variant="theorem">
          <p>
            Sean <TeX>{'m_1 \\neq m_2'}</TeX> con polinomios <TeX>{'P_1, P_2'}</TeX> de grado <TeX>{'< k'}</TeX>.
            El polinomio <TeX>{'Q = P_1 - P_2'}</TeX> es no nulo de grado <TeX>{'\\le k-1'}</TeX>,
            así que tiene a lo sumo <TeX>{'k-1'}</TeX> raíces en <TeX>{'\\mathbb{F}_q'}</TeX>.
          </p>
          <p className="mt-2">
            <TeX>{'P_1'}</TeX> y <TeX>{'P_2'}</TeX> coinciden en a lo sumo <TeX>{'k-1'}</TeX> de
            los <TeX>n</TeX> puntos de evaluación, así que difieren en al menos <TeX>{'n - k + 1'}</TeX>.
            Entonces <TeX>{'d \\ge n - k + 1'}</TeX>. Como Singleton da <TeX>{'d \\le n - k + 1'}</TeX>:
            <TeX>{'d = n - k + 1'}</TeX>.
          </p>
        </Proof>
      </Section>

      <ReedSolomonEval />

      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">4.7 Decodificación de Reed-Solomon</h3>
        <p className="mb-3 text-slate-700">
          El radio de corrección es <TeX>{'t = \\lfloor(d-1)/2\\rfloor = \\lfloor(n-k)/2\\rfloor'}</TeX>.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <Definition title="Decodificación ML" variant="emerald">
            <p className="text-xs text-emerald-700">
              Enumerar todos los <TeX>{'q^k'}</TeX> mensajes, codificar cada uno, elegir el más cercano.
              Correcto si <TeX>{'\\le t'}</TeX> errores. Complejidad: <TeX>{'O(q^k \\cdot n)'}</TeX>.
            </p>
          </Definition>
          <Definition title="Berlekamp-Welch" variant="amber">
            <p className="text-xs text-amber-700">
              Busca polinomios <TeX>{'E(x)'}</TeX> (localizador, grado <TeX>{'\\le t'}</TeX>) y{' '}
              <TeX>{'N(x)'}</TeX> tales que <TeX>{'y_i E(\\alpha_i) = N(\\alpha_i)'}</TeX>.
              Luego <TeX>{'P(x) = N(x)/E(x)'}</TeX>. Complejidad: <TeX>{'O(n^3)'}</TeX>.
            </p>
          </Definition>
        </div>
      </Section>

      <RSDecoder />

      {/* ===== PERSPECTIVA ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">4.8 Perspectiva: El Arco Narrativo</h3>
        <div className="space-y-3">
          {[
            { ch: '1', badge: 'bg-indigo-600', text: 'Formuló la pregunta fundamental y demostró la primera cota (Hamming). Definió todos los objetos: códigos, distancia, tasa.' },
            { ch: '2', badge: 'bg-indigo-600', text: 'Introdujo estructura algebraica (linealidad) que permite codificación O(nk) y decodificación O(n log n). Demostró que distancia = peso mínimo.' },
            { ch: '3', badge: 'bg-indigo-600', text: 'Desarrolló las herramientas probabilísticas (union bound, Chernoff, entropía q-aria) necesarias para las pruebas de existencia.' },
            { ch: '4', badge: 'bg-emerald-600', text: 'Estableció los límites fundamentales (Hamming, Plotkin, Singleton superiores; GV inferior). Construyó Reed-Solomon: un código MDS con decodificación eficiente.' },
          ].map(({ ch, badge, text }) => (
            <div key={ch} className="flex gap-3 items-start">
              <span className={`${badge} text-white w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold shrink-0`}>{ch}</span>
              <p className="text-sm text-slate-700 dark:text-slate-300"><strong>Cap. {ch}:</strong> {text}</p>
            </div>
          ))}
        </div>

        <Remark title="Preguntas abiertas que quedan">
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li>¿Se puede mejorar la cota GV? (Problema abierto fundamental)</li>
            <li>¿Existen códigos binarios MDS? (No, por la conjetura MDS para alfabetos pequeños)</li>
            <li>¿Se pueden construir <em>explícitamente</em> códigos que alcancen GV? (Solo para alphabetos grandes, vía códigos algebraico-geométricos)</li>
            <li>¿Se puede decodificar más allá del radio <TeX>t</TeX>? (Sí: <em>list decoding</em>, Capítulos futuros)</li>
          </ul>
        </Remark>
      </Section>

      <StudyQuestions title="Preguntas de Estudio — Capítulo 4" questions={[
        {
          type: 'computational',
          question: <span>Para un código <TeX>{'(10, 4, 6)_2'}</TeX>: ¿satisface la cota de Singleton? ¿Y la de Plotkin?</span>,
          answer: <span>Singleton: <TeX>{'k \\le n - d + 1 = 10 - 6 + 1 = 5'}</TeX>. Como <TeX>{'k = 4 \\le 5'}</TeX>: sí satisface. Plotkin (binario): <TeX>{'d > n/2'}</TeX> ⟹ <TeX>{'6 > 5'}</TeX> ⟹ <TeX>{'|C| \\le 2d/(2d-n) = 12/2 = 6'}</TeX>. Como <TeX>{'|C| = 2^4 = 16 > 6'}</TeX>: <strong>viola</strong> Plotkin. Este código no puede existir.</span>,
        },
        {
          type: 'proof',
          question: <span>Demuestra que la cota de Singleton es independiente del tamaño del alfabeto <TeX>q</TeX>.</span>,
          answer: <span>El argumento de prefijo solo usa que los prefijos de longitud <TeX>{'n-d+1'}</TeX> de codewords distintas son distintos. El número de prefijos posibles es <TeX>{'q^{n-d+1}'}</TeX>, así que <TeX>{'q^k \\le q^{n-d+1}'}</TeX> ⟹ <TeX>{'k \\le n-d+1'}</TeX>. La <TeX>q</TeX> se cancela al tomar <TeX>{'\\log_q'}</TeX>.</span>,
        },
        {
          type: 'conceptual',
          question: <span>¿Por qué los códigos Reed-Solomon necesitan <TeX>{'q \\ge n'}</TeX>? ¿Qué pasa si <TeX>{'q < n'}</TeX>?</span>,
          answer: <span>RS evalúa un polinomio en <TeX>n</TeX> puntos distintos de <TeX>{'\\mathbb{F}_q'}</TeX>. Como <TeX>{'|\\mathbb{F}_q| = q'}</TeX>, solo hay <TeX>q</TeX> puntos disponibles, así que necesitamos <TeX>{'n \\le q'}</TeX>. Con <TeX>{'q < n'}</TeX> no habría suficientes puntos de evaluación distintos y el código no sería MDS. Por eso RS no existe para códigos binarios largos.</span>,
        },
        {
          type: 'computational',
          question: <span>Para RS[6,2] sobre <TeX>{'\\mathbb{F}_7'}</TeX>: ¿cuál es la distancia <TeX>d</TeX>, el radio de corrección <TeX>t</TeX>, y cuántos candidatos evalúa el decodificador ML?</span>,
          answer: <span><TeX>{'d = n - k + 1 = 6 - 2 + 1 = 5'}</TeX>. <TeX>{'t = \\lfloor(5-1)/2\\rfloor = 2'}</TeX>. Candidatos ML: <TeX>{'q^k = 7^2 = 49'}</TeX> polinomios posibles.</span>,
        },
        {
          type: 'conceptual',
          question: <span>La cota GV dice que existen códigos buenos. El algoritmo greedy los construye en tiempo <TeX>{'O(q^n)'}</TeX>. ¿Por qué esto no es práctico?</span>,
          answer: <span>Para <TeX>{'q = 2, n = 100'}</TeX>: <TeX>{'2^{100} \\approx 10^{30}'}</TeX> vectores a evaluar. A un billón de operaciones por segundo, tomaría <TeX>{'\\sim 10^{12}'}</TeX> años. El algoritmo es útil para demostrar existencia, no para construir códigos reales. En la práctica se usan construcciones algebraicas (RS, LDPC, Turbo) que operan en tiempo polinomial.</span>,
        },
        {
          type: 'proof',
          question: <span>En el Lema 4.4.3 (geométrico), ¿por qué la condición <TeX>{'\\langle v_i, v_j \\rangle \\le -\\varepsilon'}</TeX> limita <TeX>m</TeX> a <TeX>{'1 + 1/\\varepsilon'}</TeX>?</span>,
          answer: <span>Sea <TeX>{'s = \\sum v_i'}</TeX>. Expandiendo <TeX>{'\\|s\\|^2 \\ge 0'}</TeX>: <TeX>{'0 \\le \\sum\\|v_i\\|^2 + \\sum_{i\\neq j}\\langle v_i,v_j\\rangle \\le m + m(m-1)(-\\varepsilon) = m(1 - (m-1)\\varepsilon)'}</TeX>. Para que <TeX>{'\\ge 0'}</TeX>: <TeX>{'(m-1)\\varepsilon \\le 1'}</TeX>, es decir <TeX>{'m \\le 1 + 1/\\varepsilon'}</TeX>.</span>,
        },
      ]} />
    </Chapter>
  )
}
