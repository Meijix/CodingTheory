import Chapter from '@/platform/components/Chapter'
import Section from '@/platform/components/Section'
import Definition from '@/platform/components/Definition'
import Theorem from '@/platform/components/Theorem'
import Proof from '@/platform/components/Proof'
import Remark from '@/platform/components/Remark'
import Algorithm from '@/platform/components/Algorithm'
import FormulaBox from '@/platform/components/FormulaBox'
import TeX from '@/platform/components/TeX'
import StudyQuestions from '@/platform/components/StudyQuestions'
import Example from '@/platform/components/Example'
import RepeatAccumulate from '@/courses/coding-theory/simulators/RepeatAccumulate'

export default function AppendixE_RA() {
  return (
    <Chapter title="Capítulo 9: Códigos sobre Grafos — RA, LDPC y Turbo">

      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">9.1 La Motivación: Eficiencia Práctica</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          Hadamard logra <TeX>{'\\delta = 1/2'}</TeX> pero con tasa exponencialmente decreciente. Reed-Solomon
          es MDS pero requiere <TeX>{'q \\ge n'}</TeX>. ¿Existen códigos binarios con tasa constante <TeX>{'R > 0'}</TeX>,
          distancia positiva <TeX>{'\\delta > 0'}</TeX>, <strong>y</strong> decodificación eficiente?
        </p>
        <p className="text-slate-700 dark:text-slate-300">
          La respuesta viene de los <strong>códigos sobre grafos</strong>: códigos definidos por
          estructuras combinatorias sparse (grafos bipartitos) que permiten decodificación iterativa.
        </p>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">9.2 Códigos Repeat-Accumulate (RA)</h3>

        <Definition title="Definición 9.2.1 — Código Repeat-Accumulate">
          <p className="text-sm text-slate-700">
            Un código RA con factor de repetición <TeX>q</TeX> codifica un mensaje{' '}
            <TeX>{'m \\in \\mathbb{F}_2^k'}</TeX> en tres etapas:
          </p>
          <ol className="list-decimal pl-5 text-sm text-slate-700 mt-2 space-y-1">
            <li><strong>Repeat:</strong> Cada bit se repite <TeX>q</TeX> veces → <TeX>{'qk'}</TeX> bits</li>
            <li><strong>Interleave:</strong> Permutación <TeX>{'\\pi'}</TeX> de los <TeX>{'qk'}</TeX> bits</li>
            <li><strong>Accumulate:</strong> Suma acumulativa mod 2: <TeX>{'c_i = b_1 \\oplus b_2 \\oplus \\cdots \\oplus b_i'}</TeX></li>
          </ol>
          <p className="text-xs text-slate-600 mt-2">
            Tasa: <TeX>{'R = k/(qk) = 1/q'}</TeX>. Para <TeX>{'q = 3'}</TeX>: <TeX>{'R = 1/3'}</TeX>.
          </p>
        </Definition>

        <Example title="Codificacion RA con q=3" steps={[
          <p>
            <strong>Datos:</strong> Mensaje <TeX>{'m = 101'}</TeX> (<TeX>{'k = 3'}</TeX> bits), factor de repeticion <TeX>{'q = 3'}</TeX>.
            La codeword tendra <TeX>{'n = qk = 9'}</TeX> bits. Tasa: <TeX>{'R = 3/9 = 1/3'}</TeX>.
          </p>,
          <p>
            <strong>Etapa 1 — Repeat:</strong> Cada bit se repite 3 veces.{' '}
            <TeX>{'m = 1\\,0\\,1 \\longrightarrow 1\\,1\\,1\\;|\\;0\\,0\\,0\\;|\\;1\\,1\\,1'}</TeX>.{' '}
            Resultado: <TeX>{'r = (1,1,1,0,0,0,1,1,1)'}</TeX>.
          </p>,
          <p>
            <strong>Etapa 2 — Interleave:</strong> Aplicamos una permutacion <TeX>{'\\pi'}</TeX>.
            Supongamos <TeX>{'\\pi = (0,3,6,1,4,7,2,5,8)'}</TeX> (rota las posiciones).{' '}
            Resultado: <TeX>{'b = (r_{\\pi(0)}, \\ldots, r_{\\pi(8)}) = (1, 0, 1, 1, 0, 1, 1, 0, 1)'}</TeX>.
          </p>,
          <p>
            <strong>Etapa 3 — Accumulate:</strong> Suma acumulativa mod 2: <TeX>{'c_i = b_0 \\oplus b_1 \\oplus \\cdots \\oplus b_i'}</TeX>.
          </p>,
          <div>
            <p><strong>Calculo del acumulador:</strong></p>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li><TeX>{'c_0 = 1'}</TeX></li>
              <li><TeX>{'c_1 = 1 \\oplus 0 = 1'}</TeX></li>
              <li><TeX>{'c_2 = 1 \\oplus 0 \\oplus 1 = 0'}</TeX></li>
              <li><TeX>{'c_3 = 0 \\oplus 1 = 1'}</TeX></li>
              <li><TeX>{'c_4 = 1 \\oplus 0 = 1'}</TeX></li>
              <li><TeX>{'c_5 = 1 \\oplus 1 = 0'}</TeX></li>
              <li><TeX>{'c_6 = 0 \\oplus 1 = 1'}</TeX></li>
              <li><TeX>{'c_7 = 1 \\oplus 0 = 1'}</TeX></li>
              <li><TeX>{'c_8 = 1 \\oplus 1 = 0'}</TeX></li>
            </ul>
            <p className="mt-2">Codeword final: <TeX>{'c = (1, 1, 0, 1, 1, 0, 1, 1, 0)'}</TeX>.</p>
          </div>,
        ]} />

        <Theorem id="9.2.2" variant="proposition">
          <p>RA es un código lineal. Su codificación toma tiempo <TeX>{'O(n)'}</TeX>.</p>
        </Theorem>

        <Proof title="Demostración." variant="proposition">
          <p>Las tres operaciones (repetición, permutación, acumulación) son lineales sobre <TeX>{'\\mathbb{F}_2'}</TeX>.
            La composición de mapas lineales es lineal. La repetición toma <TeX>{'O(qk)'}</TeX>,
            la permutación <TeX>{'O(qk)'}</TeX>, y la acumulación <TeX>{'O(qk)'}</TeX>.
            Total: <TeX>{'O(qk) = O(n)'}</TeX>.</p>
        </Proof>

        <Remark title="Rol de la permutación">
          <p>Sin la permutación, los bits repetidos quedarían adyacentes y el acumulador
            produciría patrones predecibles. La permutación "mezcla" la información de diferentes
            bits del mensaje, creando dependencias no locales que mejoran la distancia del código.</p>
        </Remark>
      </Section>

      <RepeatAccumulate />

      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">9.3 Códigos LDPC (Low-Density Parity-Check)</h3>

        <Definition title="Definición 9.3.1 — Código LDPC">
          <p className="text-sm text-slate-700">
            Un código LDPC es un código lineal cuya matriz de paridad <TeX>H</TeX> es <strong>sparse</strong>:
            cada fila tiene a lo sumo <TeX>{'w_r'}</TeX> unos y cada columna a lo sumo{' '}
            <TeX>{'w_c'}</TeX> unos, donde <TeX>{'w_r, w_c = O(1)'}</TeX> (constantes independientes de <TeX>n</TeX>).
          </p>
        </Definition>

        <Definition title="Definición 9.3.2 — Grafo de Tanner">
          <p className="text-sm text-slate-700">
            La matriz <TeX>H</TeX> define un <strong>grafo bipartito</strong> (Tanner graph):
          </p>
          <ul className="list-disc pl-5 text-sm text-slate-700 mt-1 space-y-1">
            <li><strong>Nodos variable</strong> (izquierda): uno por cada bit de la codeword (<TeX>n</TeX> nodos)</li>
            <li><strong>Nodos check</strong> (derecha): uno por cada restricción de paridad (<TeX>{'n-k'}</TeX> nodos)</li>
            <li><strong>Arista</strong> entre variable <TeX>j</TeX> y check <TeX>i</TeX> iff <TeX>{'H_{ij} = 1'}</TeX></li>
          </ul>
        </Definition>

        <Example title="Grafo de Tanner para un codigo [6,3]" steps={[
          <div>
            <p><strong>Datos:</strong> Consideremos un codigo <TeX>{'[6,3]'}</TeX> con matriz de paridad:</p>
            <p className="mt-2">
              <TeX block>{'H = \\begin{pmatrix} 1 & 1 & 0 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & 0 & 1 & 0 \\\\ 1 & 0 & 1 & 0 & 0 & 1 \\end{pmatrix}'}</TeX>
            </p>
            <p className="mt-2">Tiene 3 filas (3 checks) y 6 columnas (6 bits). Cada fila tiene peso 3, cada columna peso 1 o 2.</p>
          </div>,
          <div>
            <p><strong>Nodos del grafo de Tanner:</strong></p>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li><strong>Izquierda (variables):</strong> 6 nodos: <TeX>{'v_1, v_2, v_3, v_4, v_5, v_6'}</TeX> (uno por bit)</li>
              <li><strong>Derecha (checks):</strong> 3 nodos: <TeX>{'c_1, c_2, c_3'}</TeX> (uno por fila de <TeX>H</TeX>)</li>
            </ul>
          </div>,
          <div>
            <p><strong>Aristas</strong> (conectamos <TeX>{'v_j'}</TeX> a <TeX>{'c_i'}</TeX> cuando <TeX>{'H_{ij} = 1'}</TeX>):</p>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li><TeX>{'c_1'}</TeX> se conecta a <TeX>{'v_1, v_2, v_4'}</TeX> (fila 1: posiciones con 1)</li>
              <li><TeX>{'c_2'}</TeX> se conecta a <TeX>{'v_2, v_3, v_5'}</TeX> (fila 2)</li>
              <li><TeX>{'c_3'}</TeX> se conecta a <TeX>{'v_1, v_3, v_6'}</TeX> (fila 3)</li>
            </ul>
          </div>,
          <div>
            <p><strong>Verificacion:</strong> La codeword <TeX>{'c = (1,1,0,0,1,1)'}</TeX> es valida si satisface todos los checks:</p>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li><TeX>{'c_1: c_1 \\oplus c_2 \\oplus c_4 = 1 \\oplus 1 \\oplus 0 = 0'}</TeX> ✓</li>
              <li><TeX>{'c_2: c_2 \\oplus c_3 \\oplus c_5 = 1 \\oplus 0 \\oplus 1 = 0'}</TeX> ✓</li>
              <li><TeX>{'c_3: c_1 \\oplus c_3 \\oplus c_6 = 1 \\oplus 0 \\oplus 1 = 0'}</TeX> ✓</li>
            </ul>
            <p className="mt-2">Todos los checks valen 0, confirmando que <TeX>{'Hc^T = 0'}</TeX>.</p>
          </div>,
        ]} />

        <Theorem id="9.3.3" title="LDPC aleatorios alcanzan capacidad" variant="theorem">
          <p>Para el BSC con parámetro <TeX>p</TeX>, existen familias de códigos LDPC que logran
            tasa arbitrariamente cercana a la capacidad <TeX>{'C = 1 - H_2(p)'}</TeX> con
            decodificación de complejidad <TeX>{'O(n \\log n)'}</TeX> por iteración.</p>
        </Theorem>

        <Remark title="Importancia histórica">
          <p>LDPC fue inventado por Gallager en 1962, olvidado durante 30 años, y redescubierto en los
            1990s. Hoy es la base de WiFi (802.11n), 5G, DVB-S2, y almacenamiento SSD.</p>
        </Remark>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">9.4 Decodificación por Propagación de Creencias</h3>

        <Algorithm id="9.4" title="Belief Propagation (Sum-Product)">
          <div className="space-y-1">
            <p><span className="text-blue-400">Entrada:</span> <span className="text-green-400">y</span> (palabra recibida), <span className="text-green-400">H</span> (parity check), <span className="text-green-400">p</span> (prob. error canal)</p>
            <p><span className="text-blue-400">Salida:</span> Estimación de cada bit</p>
            <p className="mt-2">1. <span className="text-yellow-300">Inicializar</span> mensajes variable→check: L(j→i) = log((1-p)/p) · (2yⱼ - 1)</p>
            <p>2. <span className="text-yellow-300">Repetir</span> T iteraciones:</p>
            <p className="pl-4">a. Check→variable: R(i→j) = 2·arctanh(∏<sub>j'≠j</sub> tanh(L(j'→i)/2))</p>
            <p className="pl-4">b. Variable→check: L(j→i) = canal(j) + Σ<sub>i'≠i</sub> R(i'→j)</p>
            <p>3. Decisión: x̂ⱼ = 1 si canal(j) + Σᵢ R(i→j) {'<'} 0, else 0</p>
            <p className="mt-2 text-slate-400">// Complejidad por iteración: O(n · w_r)</p>
          </div>
        </Algorithm>

        <Example title="Una iteracion de Belief Propagation" steps={[
          <div>
            <p><strong>Setup:</strong> Codigo con <TeX>{'H = \\begin{pmatrix} 1 & 1 & 1 \\end{pmatrix}'}</TeX> (un solo check de paridad sobre 3 bits).
            Canal BSC con <TeX>{'p = 0.1'}</TeX>. Recibimos <TeX>{'y = (1, 0, 0)'}</TeX>.</p>
            <p className="mt-2">LLR del canal: <TeX>{'\\lambda = \\log\\frac{1-p}{p} = \\log(9) \\approx 2.20'}</TeX>.</p>
          </div>,
          <div>
            <p><strong>Inicializacion (variable → check):</strong> Cada variable envia su LLR del canal al check.</p>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li><TeX>{'L(v_1 \\to c_1) = +2.20'}</TeX> (recibimos 1, canal dice "probablemente 1")</li>
              <li><TeX>{'L(v_2 \\to c_1) = -2.20'}</TeX> (recibimos 0, canal dice "probablemente 0")</li>
              <li><TeX>{'L(v_3 \\to c_1) = -2.20'}</TeX> (recibimos 0, canal dice "probablemente 0")</li>
            </ul>
            <p className="mt-1 text-xs text-slate-500">Signo positivo = creencia de que el bit es 1, negativo = creencia de que es 0.</p>
          </div>,
          <div>
            <p><strong>Check → variable (1 iteracion):</strong> El check calcula la restriccion de paridad.
            Para cada variable <TeX>{'v_j'}</TeX>, el mensaje del check usa los <em>otros</em> LLRs:</p>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li><TeX>{'R(c_1 \\to v_1) = 2\\,\\text{arctanh}(\\tanh(-1.10) \\cdot \\tanh(-1.10)) \\approx +0.49'}</TeX></li>
              <li><TeX>{'R(c_1 \\to v_2) = 2\\,\\text{arctanh}(\\tanh(+1.10) \\cdot \\tanh(-1.10)) \\approx -0.49'}</TeX></li>
              <li><TeX>{'R(c_1 \\to v_3) = 2\\,\\text{arctanh}(\\tanh(+1.10) \\cdot \\tanh(-1.10)) \\approx -0.49'}</TeX></li>
            </ul>
          </div>,
          <div>
            <p><strong>Decision:</strong> Sumamos canal + mensajes de checks:</p>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li><TeX>{'v_1: 2.20 + 0.49 = 2.69 > 0'}</TeX> → decision: <strong>1</strong></li>
              <li><TeX>{'v_2: -2.20 - 0.49 = -2.69 < 0'}</TeX> → decision: <strong>0</strong></li>
              <li><TeX>{'v_3: -2.20 - 0.49 = -2.69 < 0'}</TeX> → decision: <strong>0</strong></li>
            </ul>
            <p className="mt-2">
              Estimacion: <TeX>{'\\hat{c} = (1, 0, 0)'}</TeX>. Paridad: <TeX>{'1 \\oplus 0 \\oplus 0 = 1 \\ne 0'}</TeX>.
              El check aun falla — mas iteraciones reduciran el error si la codeword transmitida fue <TeX>{'(0, 0, 0)'}</TeX>.
            </p>
          </div>,
        ]} />

        <Remark title="Convergencia">
          <p>En grafos sin ciclos (árboles), BP converge al decodificador óptimo en <TeX>{'O(\\text{diámetro})'}</TeX> iteraciones.
            En grafos con ciclos (LDPC reales), BP es una heurística que funciona extraordinariamente bien
            en la práctica, pero puede no converger. El análisis teórico usa <strong>density evolution</strong>
            para predecir el umbral de ruido.</p>
        </Remark>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">9.5 Códigos Turbo y Concatenación</h3>

        <Definition title="Definición 9.5.1 — Código Turbo">
          <p className="text-sm text-slate-700">
            Un código turbo usa dos codificadores convolucionales en paralelo, alimentados con el
            mismo mensaje pero con diferentes permutaciones (interleavers). La decodificación usa
            BP iterativo entre los dos decodificadores componentes.
          </p>
        </Definition>

        <Definition title="Definición 9.5.2 — Concatenación de códigos">
          <p className="text-sm text-slate-700">
            Dados un código <strong>exterior</strong> <TeX>{'C_{out}: [N, K, D]_Q'}</TeX> y un código{' '}
            <strong>interior</strong> <TeX>{'C_{in}: [n, k, d]_q'}</TeX> con <TeX>{'Q = q^k'}</TeX>,
            el código concatenado tiene parámetros <TeX>{'[nN, kK, \\ge dD]_{q}'}</TeX>.
          </p>
          <FormulaBox className="mt-2">
            <TeX block>{'R_{concat} = R_{out} \\cdot R_{in}, \\quad \\delta_{concat} \\ge \\delta_{out} \\cdot \\delta_{in}'}</TeX>
          </FormulaBox>
        </Definition>

        <Theorem id="9.5.3" title="Zyablov" variant="theorem">
          <p>Concatenando RS (exterior) con un código interior que alcanza GV, se obtienen códigos
            binarios explícitos con <TeX>{'R > 0'}</TeX> y <TeX>{'\\delta > 0'}</TeX> simultáneamente.
            La <strong>cota de Zyablov</strong> da la mejor combinación alcanzable.</p>
        </Theorem>

        <div className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 rounded-lg">
          <h4 className="font-bold text-slate-700 dark:text-slate-200 mb-2 text-sm">Comparación de familias de códigos:</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-center border-collapse">
              <thead><tr className="bg-slate-100 dark:bg-slate-700">
                <th className="border dark:border-slate-600 p-2">Familia</th>
                <th className="border dark:border-slate-600 p-2">Tasa</th>
                <th className="border dark:border-slate-600 p-2"><TeX>{'\\delta'}</TeX></th>
                <th className="border dark:border-slate-600 p-2">Codificación</th>
                <th className="border dark:border-slate-600 p-2">Decodificación</th>
                <th className="border dark:border-slate-600 p-2">Alcanza capacidad</th>
              </tr></thead>
              <tbody>
                <tr><td className="border dark:border-slate-600 p-2 font-bold">Hadamard</td><td className="border dark:border-slate-600 p-2"><TeX>{'k/2^k \\to 0'}</TeX></td><td className="border dark:border-slate-600 p-2">1/2</td><td className="border dark:border-slate-600 p-2"><TeX>{'O(2^k)'}</TeX></td><td className="border dark:border-slate-600 p-2"><TeX>{'O(1)'}</TeX> local</td><td className="border dark:border-slate-600 p-2">No</td></tr>
                <tr><td className="border dark:border-slate-600 p-2 font-bold">Reed-Solomon</td><td className="border dark:border-slate-600 p-2">Cualquiera</td><td className="border dark:border-slate-600 p-2">MDS</td><td className="border dark:border-slate-600 p-2"><TeX>{'O(n \\log n)'}</TeX></td><td className="border dark:border-slate-600 p-2"><TeX>{'O(n^2)'}</TeX></td><td className="border dark:border-slate-600 p-2">Solo <TeX>{'q \\ge n'}</TeX></td></tr>
                <tr><td className="border dark:border-slate-600 p-2 font-bold">RA</td><td className="border dark:border-slate-600 p-2"><TeX>{'1/q'}</TeX></td><td className="border dark:border-slate-600 p-2">{'>'}0</td><td className="border dark:border-slate-600 p-2"><TeX>{'O(n)'}</TeX></td><td className="border dark:border-slate-600 p-2"><TeX>{'O(n)'}</TeX> iter.</td><td className="border dark:border-slate-600 p-2">Aprox.</td></tr>
                <tr><td className="border dark:border-slate-600 p-2 font-bold">LDPC</td><td className="border dark:border-slate-600 p-2">Cualquiera</td><td className="border dark:border-slate-600 p-2">{'>'}0</td><td className="border dark:border-slate-600 p-2"><TeX>{'O(n)'}</TeX></td><td className="border dark:border-slate-600 p-2"><TeX>{'O(n)'}</TeX> iter.</td><td className="border dark:border-slate-600 p-2">Sí</td></tr>
                <tr><td className="border dark:border-slate-600 p-2 font-bold">Turbo</td><td className="border dark:border-slate-600 p-2">Cualquiera</td><td className="border dark:border-slate-600 p-2">{'>'}0</td><td className="border dark:border-slate-600 p-2"><TeX>{'O(n)'}</TeX></td><td className="border dark:border-slate-600 p-2"><TeX>{'O(n)'}</TeX> iter.</td><td className="border dark:border-slate-600 p-2">Aprox.</td></tr>
                <tr><td className="border dark:border-slate-600 p-2 font-bold">Expander</td><td className="border dark:border-slate-600 p-2">Constante</td><td className="border dark:border-slate-600 p-2">{'>'}0</td><td className="border dark:border-slate-600 p-2"><TeX>{'O(n)'}</TeX></td><td className="border dark:border-slate-600 p-2"><TeX>{'O(n)'}</TeX> det.</td><td className="border dark:border-slate-600 p-2">No</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      <StudyQuestions title="Preguntas de Estudio — Capítulo 9" questions={[
        {
          type: 'computational',
          question: <span>Un código RA con <TeX>{'q=3'}</TeX> y mensaje de <TeX>{'k=100'}</TeX> bits: ¿cuántos bits tiene la codeword? ¿Cuál es la tasa?</span>,
          answer: <span><TeX>{'n = qk = 300'}</TeX> bits. <TeX>{'R = 100/300 = 1/3'}</TeX>.</span>,
        },
        {
          type: 'conceptual',
          question: <span>¿Por qué LDPC necesita que <TeX>H</TeX> sea sparse? ¿Qué pasa si <TeX>H</TeX> es densa?</span>,
          answer: <span>Belief Propagation envía mensajes por las aristas del grafo de Tanner. Si <TeX>H</TeX> es densa, cada nodo está conectado a casi todos los demás, creando un grafo denso con muchos ciclos cortos. BP no converge bien con ciclos cortos. Además, cada iteración costaría <TeX>{'O(n^2)'}</TeX> en vez de <TeX>{'O(n)'}</TeX>.</span>,
        },
        {
          type: 'conceptual',
          question: <span>¿Cuál es la ventaja de la concatenación RS + código binario interior?</span>,
          answer: <span>RS opera sobre <TeX>{'\\mathbb{F}_q'}</TeX> grande (alcanza MDS), pero no es binario. El código interior traduce cada símbolo de <TeX>{'\\mathbb{F}_q'}</TeX> a bits binarios. El resultado es un código binario que hereda la distancia de RS (escalada por la distancia interior). Esto da códigos binarios explícitos con <TeX>{'R > 0'}</TeX> y <TeX>{'\\delta > 0'}</TeX>.</span>,
        },
      ]} />
    </Chapter>
  )
}
