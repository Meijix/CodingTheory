import Chapter from '@/platform/components/Chapter'
import Section from '@/platform/components/Section'
import Definition from '@/platform/components/Definition'
import Theorem from '@/platform/components/Theorem'
import Proof from '@/platform/components/Proof'
import Remark from '@/platform/components/Remark'
import FormulaBox from '@/platform/components/FormulaBox'
import TeX from '@/platform/components/TeX'
import ShannonCapacity from '@/courses/coding-theory/simulators/ShannonCapacity'
import BoundsComparison from '@/courses/coding-theory/simulators/BoundsComparison'
import SingletonBound from '@/courses/coding-theory/simulators/SingletonBound'
import HammingSphere from '@/courses/coding-theory/simulators/HammingSphere'
import EntropyVisualizer from '@/courses/coding-theory/simulators/EntropyVisualizer'
import Example from '@/platform/components/Example'
import StudyQuestions from '@/platform/components/StudyQuestions'

export default function Ch3Bounds() {
  return (
    <Chapter title="Capítulo 3: Probabilidad y la Función de Entropía q-aria">

      {/* ===== 3.1 PROBABILIDAD ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">3.1 Herramientas Probabilísticas</h3>
        <p className="mb-3 text-slate-700">
          Este capítulo desarrolla las herramientas probabilísticas que fundamentan las cotas del
          Capítulo 4. La probabilidad aparece como <em>conteo sofisticado</em>.
        </p>

        <div className="space-y-4">
          <Definition title="Definición 3.1.1 — Distribución uniforme">
            <p className="text-sm text-slate-700">
              Sobre un dominio finito <TeX>D</TeX>, la distribución uniforme <TeX>{'U_D'}</TeX> asigna{' '}
              <TeX>{'\\Pr_{U_D}(x) = 1/|D|'}</TeX> a cada <TeX>{'x \\in D'}</TeX>.
            </p>
          </Definition>

          <Definition title="Definición 3.1.2 — Variable aleatoria">
            <p className="text-sm text-slate-700">
              Una <strong>variable aleatoria</strong> es una función <TeX>{'V: D \\to I'}</TeX>.
              La <strong>esperanza</strong>:
            </p>
            <FormulaBox className="mt-2">
              <TeX block>{'\\mathbb{E}[V] = \\sum_{x \\in D} \\Pr(x) \\cdot V(x)'}</TeX>
            </FormulaBox>
          </Definition>

          <Theorem id="3.1.3" title="Esperanza de indicadoras" variant="lemma">
            <p>Para un evento <TeX>E</TeX> con indicadora <TeX>{'\\mathbf{1}_E'}</TeX>:{' '}
              <TeX>{'\\mathbb{E}[\\mathbf{1}_E] = \\Pr[E]'}</TeX>.</p>
          </Theorem>

          <Theorem id="3.1.4" title="Linealidad de la esperanza" variant="proposition">
            <p><TeX>{'\\mathbb{E}\\left[\\sum_{i=1}^m V_i\\right] = \\sum_{i=1}^m \\mathbb{E}[V_i]'}</TeX></p>
            <p className="text-xs text-slate-600 mt-1">Válido <strong>sin importar</strong> si las variables son independientes o no.</p>
          </Theorem>

          <Proof title="Demostración." variant="proposition">
            <p>
              <TeX>{'\\mathbb{E}[\\sum_i V_i] = \\sum_x \\Pr(x) \\sum_i V_i(x) = \\sum_i \\sum_x \\Pr(x) V_i(x) = \\sum_i \\mathbb{E}[V_i]'}</TeX>,
              intercambiando sumas finitas.
            </p>
          </Proof>

          <Theorem id="3.1.5" title="Cota de la unión (Union Bound)" variant="proposition">
            <p><TeX>{'\\Pr[A_1 \\cup \\cdots \\cup A_m] \\le \\sum_{i=1}^m \\Pr[A_i]'}</TeX></p>
          </Theorem>

          <Proof title="Demostración." variant="proposition">
            <p>Sea <TeX>{'V = \\mathbf{1}_{A_1} + \\cdots + \\mathbf{1}_{A_m}'}</TeX>. Si al menos un evento
              ocurre, <TeX>{'V \\ge 1'}</TeX>. Entonces{' '}
              <TeX>{'\\Pr[\\cup A_i] = \\Pr[V \\ge 1] \\le \\mathbb{E}[V] = \\sum \\Pr[A_i]'}</TeX> (por Markov).</p>
          </Proof>

          <Example title="Cota de la unión con 3 eventos">
            <p>
              Sean <TeX>{'A_1, A_2, A_3'}</TeX> eventos con <TeX>{'\\Pr[A_1] = 0.3'}</TeX>,{' '}
              <TeX>{'\\Pr[A_2] = 0.2'}</TeX>, <TeX>{'\\Pr[A_3] = 0.1'}</TeX>. Entonces:
            </p>
            <FormulaBox className="mt-2">
              <TeX block>{'\\Pr[A_1 \\cup A_2 \\cup A_3] \\le 0.3 + 0.2 + 0.1 = 0.6'}</TeX>
            </FormulaBox>
            <p className="mt-2">
              La probabilidad real podria ser menor (si los eventos se solapan), pero la cota de la union
              garantiza que no excede 0.6. Esto es util cuando los eventos son "malas propiedades" de un
              codigo aleatorio: si la suma de probabilidades es <TeX>{'< 1'}</TeX>, existe un codigo sin ninguna.
            </p>
          </Example>

          <Theorem id="3.1.6" title="Desigualdad de Markov" variant="lemma">
            <p>Para variable no negativa <TeX>V</TeX> y <TeX>{'t > 0'}</TeX>:</p>
            <FormulaBox className="mt-2">
              <TeX block>{'\\Pr[V \\ge t] \\le \\frac{\\mathbb{E}[V]}{t}'}</TeX>
            </FormulaBox>
          </Theorem>

          <Proof title="Demostración." variant="lemma">
            <p>
              <TeX>{'\\mathbb{E}[V] = \\sum_x \\Pr(x) V(x) \\ge \\sum_{x: V(x) \\ge t} \\Pr(x) \\cdot t = t \\cdot \\Pr[V \\ge t]'}</TeX>.
            </p>
          </Proof>

          <Example title="Markov: E[X]=5, acotar Pr[X >= 50]">
            <p>
              Sea <TeX>X</TeX> una variable aleatoria no negativa con <TeX>{'\\mathbb{E}[X] = 5'}</TeX>.
              Aplicando la desigualdad de Markov con <TeX>{'t = 50'}</TeX>:
            </p>
            <FormulaBox className="mt-2">
              <TeX block>{'\\Pr[X \\ge 50] \\le \\frac{\\mathbb{E}[X]}{50} = \\frac{5}{50} = 0.1'}</TeX>
            </FormulaBox>
            <p className="mt-2">
              Sin saber nada mas sobre la distribucion de <TeX>X</TeX>, podemos garantizar que la
              probabilidad de que <TeX>X</TeX> sea al menos 10 veces su esperanza no supera el 10%.
            </p>
          </Example>

          <Definition title="Definición 3.1.7 — Varianza">
            <FormulaBox className="mt-2">
              <TeX block>{'\\text{Var}[V] = \\mathbb{E}[(V - \\mathbb{E}[V])^2] = \\mathbb{E}[V^2] - (\\mathbb{E}[V])^2'}</TeX>
            </FormulaBox>
          </Definition>

          <Theorem id="3.1.8" title="Desigualdad de Chebyshev" variant="lemma">
            <FormulaBox className="mt-2">
              <TeX block>{'\\Pr[|V - \\mathbb{E}[V]| \\ge t] \\le \\frac{\\text{Var}[V]}{t^2}'}</TeX>
            </FormulaBox>
          </Theorem>

          <Proof title="Demostración." variant="lemma">
            <p>Aplica Markov a la variable no negativa <TeX>{'(V - \\mathbb{E}[V])^2'}</TeX> con umbral <TeX>{'t^2'}</TeX>.</p>
          </Proof>

          <Definition title="Definiciones 3.1.9–3.1.10 — Independencia y probabilidad condicional">
            <p className="text-sm text-slate-700">
              <TeX>A</TeX> y <TeX>B</TeX> son <strong>independientes</strong> si{' '}
              <TeX>{'\\Pr[A{=}a \\wedge B{=}b] = \\Pr[A{=}a] \\cdot \\Pr[B{=}b]'}</TeX> para todos <TeX>{'a, b'}</TeX>.
              La <strong>probabilidad condicional</strong>: <TeX>{'\\Pr[A|B] = \\Pr[A \\wedge B] / \\Pr[B]'}</TeX>.
            </p>
          </Definition>

          <Theorem id="3.1.11" title="Ley de probabilidad total" variant="lemma">
            <FormulaBox className="mt-2">
              <TeX block>{'\\Pr[A] = \\Pr[A|B] \\cdot \\Pr[B] + \\Pr[A|\\bar{B}] \\cdot \\Pr[\\bar{B}]'}</TeX>
            </FormulaBox>
          </Theorem>

          <Theorem id="3.1.12" title="Cota de Chernoff">
            <p>Sean <TeX>{'X_1, \\ldots, X_m'}</TeX> variables binarias independientes, <TeX>{'X = \\sum X_i'}</TeX>.</p>
            <p className="mt-1"><strong>Forma multiplicativa:</strong></p>
            <FormulaBox className="my-1">
              <TeX block>{'\\Pr\\left[|X - \\mathbb{E}[X]| > \\varepsilon \\cdot \\mathbb{E}[X]\\right] < 2e^{-\\varepsilon^2 \\mathbb{E}[X]/3}'}</TeX>
            </FormulaBox>
            <p className="mt-1"><strong>Forma aditiva:</strong></p>
            <FormulaBox className="my-1">
              <TeX block>{'\\Pr\\left[|X - \\mathbb{E}[X]| > \\varepsilon \\cdot m\\right] < 2e^{-\\varepsilon^2 m / 2}'}</TeX>
            </FormulaBox>
          </Theorem>

          <Theorem id="3.1.14" title="Uniformidad de mG" variant="lemma">
            <p>Para <TeX>{'m \\neq 0 \\in \\mathbb{F}_q^k'}</TeX> y <TeX>G</TeX> una matriz aleatoria{' '}
              <TeX>{'k \\times n'}</TeX> uniforme, el vector <TeX>{'m \\cdot G'}</TeX> se distribuye
              uniformemente sobre <TeX>{'\\mathbb{F}_q^n'}</TeX>.</p>
          </Theorem>

          <Proof title="Demostración." variant="lemma">
            <p>
              Como <TeX>{'m \\neq 0'}</TeX>, existe <TeX>{'j'}</TeX> con <TeX>{'m_j \\neq 0'}</TeX>.
              La coordenada <TeX>i</TeX> de <TeX>{'mG'}</TeX> es <TeX>{'\\sum_{l=1}^k m_l G_{l,i}'}</TeX>.
              Fijando todas las entradas <TeX>{'G_{l,i}'}</TeX> para <TeX>{'l \\neq j'}</TeX>, el término{' '}
              <TeX>{'m_j G_{j,i}'}</TeX> varía uniformemente sobre <TeX>{'\\mathbb{F}_q'}</TeX> (pues{' '}
              <TeX>{'m_j \\neq 0'}</TeX> es invertible), así que la suma es uniforme.
              Repitiendo para cada coordenada <TeX>i</TeX> y usando independencia de las columnas de <TeX>G</TeX>,
              el vector completo es uniforme.
            </p>
          </Proof>
        </div>
      </Section>

      {/* ===== 3.2 MÉTODO PROBABILÍSTICO ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">3.2 El Método Probabilístico</h3>

        <div className="space-y-4">
          <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4">
            <p className="text-sm text-indigo-900">
              <strong>Idea central:</strong> Para demostrar que existe un objeto con propiedad <TeX>P</TeX>,
              definimos una distribución sobre objetos y mostramos que <TeX>{'\\Pr[P] > 0'}</TeX>.
              Si la probabilidad es positiva, el objeto <em>debe existir</em>.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 p-4 rounded-lg">
            <h4 className="font-bold text-slate-700 mb-2 text-sm">Dos técnicas principales:</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="bg-white p-3 rounded border">
                <h5 className="font-bold text-sm text-indigo-800 mb-1">Sub-propiedad + Union Bound</h5>
                <p className="text-xs text-slate-700">
                  Descomponer <TeX>{'P = P_1 \\wedge \\cdots \\wedge P_m'}</TeX>.
                  Si <TeX>{'\\Pr[\\neg P_i] < 1/m'}</TeX> para todo <TeX>i</TeX>, por union bound{' '}
                  <TeX>{'\\Pr[\\neg P] < 1'}</TeX>, luego <TeX>{'\\Pr[P] > 0'}</TeX>.
                </p>
              </div>
              <div className="bg-white p-3 rounded border">
                <h5 className="font-bold text-sm text-emerald-800 mb-1">Método de la esperanza</h5>
                <p className="text-xs text-slate-700">
                  Si <TeX>{'\\mathbb{E}[f(C)] \\le b'}</TeX>, existe <TeX>C</TeX> con <TeX>{'f(C) \\le b'}</TeX>.
                  Si la esperanza del número de "malas propiedades" es &lt; 1, existe un código sin ninguna.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ===== 3.3 FUNCIÓN DE ENTROPÍA q-ARIA ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">3.3 La Función de Entropía <TeX>q</TeX>-aria</h3>

        <div className="space-y-4">
          <Definition title="Definición 3.3.1 — Entropía q-aria">
            <p className="text-sm text-slate-700">Para <TeX>{'0 \\le x \\le 1 - 1/q'}</TeX>:</p>
            <FormulaBox className="mt-2">
              <TeX block>{'H_q(x) = x \\log_q(q-1) - x \\log_q x - (1-x)\\log_q(1-x)'}</TeX>
            </FormulaBox>
            <p className="text-xs text-slate-600 mt-1">
              Máximo: <TeX>{'H_q(1 - 1/q) = 1'}</TeX>. Para <TeX>{'q = 2'}</TeX>: <TeX>{'H_2(x) = -x\\log_2 x - (1-x)\\log_2(1-x)'}</TeX>.
            </p>
          </Definition>

          <Example title="Calculo de H_2(0.11)" steps={[
            <div key="s1">
              <p>Queremos calcular la entropia binaria <TeX>{'H_2(0.11)'}</TeX>. Recordemos la formula:</p>
              <FormulaBox className="mt-2">
                <TeX block>{'H_2(x) = -x\\log_2 x - (1-x)\\log_2(1-x)'}</TeX>
              </FormulaBox>
            </div>,
            <div key="s2">
              <p>Sustituimos <TeX>{'x = 0.11'}</TeX>:</p>
              <FormulaBox className="mt-2">
                <TeX block>{'H_2(0.11) = -0.11 \\cdot \\log_2(0.11) - 0.89 \\cdot \\log_2(0.89)'}</TeX>
              </FormulaBox>
            </div>,
            <div key="s3">
              <p>Calculamos cada logaritmo:</p>
              <div className="font-mono bg-white dark:bg-slate-900 p-2 rounded mt-2 text-xs space-y-1">
                <p><TeX>{'\\log_2(0.11) = \\ln(0.11)/\\ln(2) \\approx -3.184'}</TeX></p>
                <p><TeX>{'\\log_2(0.89) = \\ln(0.89)/\\ln(2) \\approx -0.168'}</TeX></p>
              </div>
            </div>,
            <div key="s4">
              <p>Sustituimos los valores:</p>
              <div className="font-mono bg-white dark:bg-slate-900 p-2 rounded mt-2 text-xs space-y-1">
                <p><TeX>{'- 0.11 \\times (-3.184) = 0.350'}</TeX></p>
                <p><TeX>{'- 0.89 \\times (-0.168) = 0.150'}</TeX></p>
              </div>
              <FormulaBox className="mt-2">
                <TeX block>{'H_2(0.11) \\approx 0.350 + 0.150 = 0.500'}</TeX>
              </FormulaBox>
            </div>,
            <div key="s5">
              <p>Resultado: <TeX>{'H_2(0.11) \\approx 0.5'}</TeX>.</p>
              <p className="mt-2">
                Esto significa que con proporcion de errores <TeX>{'p = 0.11'}</TeX>, el volumen de la bola
                de Hamming crece como <TeX>{'2^{0.5n}'}</TeX> — la raiz cuadrada de <TeX>{'2^n'}</TeX>.
                La entropia esta lejos del maximo 1 (que se alcanza en <TeX>{'p = 0.5'}</TeX>), indicando
                que la bola es una fraccion relativamente pequena del espacio total.
              </p>
            </div>,
          ]} />

          <Definition title="Definición 3.3.2 — Volumen de bola de Hamming">
            <FormulaBox className="mt-2">
              <TeX block>{'\\text{Vol}_q(r, n) = \\sum_{i=0}^{r} \\binom{n}{i}(q-1)^i'}</TeX>
            </FormulaBox>
          </Definition>

          <Theorem id="3.3.3" title="Cotas del volumen de la bola" variant="proposition">
            <p>Para <TeX>{'0 < p < 1 - 1/q'}</TeX> y <TeX>n</TeX> suficientemente grande:</p>
            <ol className="list-decimal pl-5 space-y-2 mt-2">
              <li><strong>Cota superior:</strong> <TeX>{'\\text{Vol}_q(pn, n) \\le q^{H_q(p) \\cdot n}'}</TeX></li>
              <li><strong>Cota inferior:</strong> <TeX>{'\\text{Vol}_q(pn, n) \\ge q^{H_q(p) \\cdot n - o(n)}'}</TeX></li>
            </ol>
          </Theorem>

          <Proof title="Demostración (cota superior)." variant="proposition">
            <p>
              El término más grande en <TeX>{'\\text{Vol}_q(pn, n) = \\sum_{i=0}^{pn} \\binom{n}{i}(q-1)^i'}</TeX> es{' '}
              <TeX>{'\\binom{n}{pn}(q-1)^{pn}'}</TeX>. La suma tiene a lo sumo <TeX>{'n+1'}</TeX> términos, así que:
            </p>
            <FormulaBox className="my-2">
              <TeX block>{'\\text{Vol}_q(pn, n) \\le (n+1) \\cdot \\binom{n}{pn}(q-1)^{pn}'}</TeX>
            </FormulaBox>
            <p>
              Usando la aproximación de Stirling <TeX>{'\\binom{n}{pn} \\approx \\frac{2^{nH_2(p)}}{\\sqrt{n}}'}</TeX> y
              la identidad <TeX>{'\\binom{n}{pn}(q-1)^{pn} \\le q^{H_q(p) \\cdot n}'}</TeX>, obtenemos:
            </p>
            <FormulaBox className="my-2">
              <TeX block>{'\\text{Vol}_q(pn, n) \\le (n+1) \\cdot q^{H_q(p) \\cdot n} \\le q^{H_q(p) \\cdot n + o(n)}'}</TeX>
            </FormulaBox>
            <p>Para la cota sin el factor <TeX>{'o(n)'}</TeX>, se usa que la suma es dominada por su término máximo multiplicado por un polinomio en <TeX>n</TeX>.</p>
          </Proof>

          <Example title="Vol_2(2, 10) exacto vs aproximacion entropica" steps={[
            <div key="s1">
              <p>Calculamos el volumen exacto de la bola de Hamming binaria con <TeX>{'r = 2'}</TeX> y <TeX>{'n = 10'}</TeX>:</p>
              <FormulaBox className="mt-2">
                <TeX block>{'\\text{Vol}_2(2, 10) = \\sum_{i=0}^{2} \\binom{10}{i} = \\binom{10}{0} + \\binom{10}{1} + \\binom{10}{2}'}</TeX>
              </FormulaBox>
            </div>,
            <div key="s2">
              <p>Evaluamos cada termino:</p>
              <div className="font-mono bg-white dark:bg-slate-900 p-2 rounded mt-2 text-xs space-y-1">
                <p><TeX>{'\\binom{10}{0} = 1'}</TeX></p>
                <p><TeX>{'\\binom{10}{1} = 10'}</TeX></p>
                <p><TeX>{'\\binom{10}{2} = 45'}</TeX></p>
              </div>
              <FormulaBox className="mt-2">
                <TeX block>{'\\text{Vol}_2(2, 10) = 1 + 10 + 45 = 56'}</TeX>
              </FormulaBox>
            </div>,
            <div key="s3">
              <p>Ahora la aproximacion entropica. Aqui <TeX>{'p = r/n = 2/10 = 0.2'}</TeX>:</p>
              <div className="font-mono bg-white dark:bg-slate-900 p-2 rounded mt-2 text-xs space-y-1">
                <p><TeX>{'H_2(0.2) = -0.2\\log_2(0.2) - 0.8\\log_2(0.8)'}</TeX></p>
                <p><TeX>{'= -0.2 \\times (-2.322) - 0.8 \\times (-0.322)'}</TeX></p>
                <p><TeX>{'= 0.464 + 0.258 = 0.722'}</TeX></p>
              </div>
            </div>,
            <div key="s4">
              <p>La cota superior de la Proposicion 3.3.3 da:</p>
              <FormulaBox className="mt-2">
                <TeX block>{'\\text{Vol}_2(2, 10) \\le 2^{H_2(0.2) \\cdot 10} = 2^{7.22} \\approx 149'}</TeX>
              </FormulaBox>
              <p className="mt-2">
                Comparacion: el valor exacto es <strong>56</strong> y la cota entropica da <strong>149</strong>.
                La cota sobreestima por un factor de ~2.7, lo cual es razonable para <TeX>{'n = 10'}</TeX>.
                Para <TeX>n</TeX> grande, el factor polinomial <TeX>{'(n+1)'}</TeX> se vuelve negligible
                frente al exponencial, y la aproximacion se ajusta asintoticamente.
              </p>
            </div>,
          ]} />

          <Remark title="Importancia de la Proposición 3.3.3">
            <p>Esta es la herramienta clave que conecta las cotas combinatorias (que involucran volúmenes
              de bolas) con las cotas asintóticas (que involucran la entropía). Permite reescribir
              <TeX>{'\\text{Vol}_q(\\delta n, n) \\approx q^{H_q(\\delta) \\cdot n}'}</TeX>,
              lo que simplifica dramáticamente las expresiones del Capítulo 4.</p>
          </Remark>
        </div>
      </Section>

      <ShannonCapacity />

      <EntropyVisualizer />

      {/* ===== VISTA PREVIA: COTAS (ahora en Cap. 4) ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">3.4 Vista Previa: Las Cotas Fundamentales</h3>
        <p className="mb-3 text-slate-700">
          Las herramientas de este capítulo permiten demostrar las cotas del Capítulo 4. Aquí presentamos
          el panorama completo que emerge:
        </p>
      </Section>

      <BoundsComparison />

      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">3.5 Resumen de Herramientas</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-slate-100">
                <th className="border p-2 text-left">Herramienta</th>
                <th className="border p-2 text-left">Resultado</th>
                <th className="border p-2 text-left">Uso en Cap. 4</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border p-2 font-bold">Linealidad de <TeX>{'\\mathbb{E}'}</TeX></td>
                <td className="border p-2"><TeX>{'\\mathbb{E}[\\sum V_i] = \\sum \\mathbb{E}[V_i]'}</TeX></td>
                <td className="border p-2">Contar distancias en Plotkin</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="border p-2 font-bold">Union Bound</td>
                <td className="border p-2"><TeX>{'\\Pr[\\cup A_i] \\le \\sum \\Pr[A_i]'}</TeX></td>
                <td className="border p-2">Prueba probabilística de GV</td>
              </tr>
              <tr>
                <td className="border p-2 font-bold">Chernoff</td>
                <td className="border p-2">Concentración exponencial</td>
                <td className="border p-2">Probabilidad de error → 0</td>
              </tr>
              <tr className="bg-slate-50">
                <td className="border p-2 font-bold">Lema 3.1.14</td>
                <td className="border p-2"><TeX>{'mG'}</TeX> uniforme para <TeX>G</TeX> aleatorio</td>
                <td className="border p-2">GV para códigos lineales</td>
              </tr>
              <tr>
                <td className="border p-2 font-bold">Prop. 3.3.3</td>
                <td className="border p-2"><TeX>{'\\text{Vol} \\approx q^{H_q(\\delta)n}'}</TeX></td>
                <td className="border p-2">Todas las cotas asintóticas</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      <StudyQuestions title="Preguntas de Estudio — Capítulo 3" questions={[
        {
          type: 'computational',
          question: <span>Calcula <TeX>{'H_2(0.11)'}</TeX> y <TeX>{'H_2(0.25)'}</TeX>. ¿Cuál es mayor?</span>,
          answer: <span><TeX>{'H_2(0.11) = -0.11\\log_2 0.11 - 0.89\\log_2 0.89 \\approx 0.5'}</TeX>. <TeX>{'H_2(0.25) = -0.25\\log_2 0.25 - 0.75\\log_2 0.75 \\approx 0.811'}</TeX>. <TeX>{'H_2(0.25)'}</TeX> es mayor — la entropía crece hacia <TeX>{'p = 0.5'}</TeX>.</span>,
        },
        {
          type: 'conceptual',
          question: <span>La linealidad de la esperanza no requiere independencia. ¿Por qué esto es crucial para la cota de Plotkin?</span>,
          answer: <span>En Plotkin, contamos la suma total de distancias <TeX>{'\\sum_{i<j} \\Delta(c_i, c_j)'}</TeX>. Las distancias entre pares <em>no</em> son independientes (dependen de las mismas codewords), pero la linealidad de la esperanza permite separar la contribución de cada coordenada sin importar dependencias. Sin esta propiedad, el argumento no funcionaría.</span>,
        },
        {
          type: 'proof',
          question: <span>Usa la desigualdad de Markov para demostrar que si <TeX>{'\\mathbb{E}[X] = 5'}</TeX>, entonces <TeX>{'\\Pr[X \\ge 50] \\le 0.1'}</TeX>.</span>,
          answer: <span>Markov: <TeX>{'\\Pr[X \\ge t] \\le \\mathbb{E}[X]/t'}</TeX>. Con <TeX>{'t=50'}</TeX>: <TeX>{'\\Pr[X \\ge 50] \\le 5/50 = 0.1'}</TeX>.</span>,
        },
        {
          type: 'computational',
          question: <span>Si <TeX>{'n=100'}</TeX> y <TeX>{'p=0.1'}</TeX>, ¿cuál es la aproximación entrópica del volumen de la bola de Hamming <TeX>{'\\text{Vol}_2(10, 100)'}</TeX>?</span>,
          answer: <span><TeX>{'H_2(0.1) \\approx 0.469'}</TeX>. La aproximación: <TeX>{'2^{0.469 \\times 100} = 2^{46.9} \\approx 1.4 \\times 10^{14}'}</TeX>. El valor exacto es <TeX>{'\\sum_{i=0}^{10}\\binom{100}{i} \\approx 1.73 \\times 10^{13}'}</TeX>. La aproximación sobreestima por un factor ~8 — razonable para una cota asintótica.</span>,
        },
        {
          type: 'conceptual',
          question: <span>¿Por qué el método probabilístico demuestra <em>existencia</em> pero no da una <em>construcción</em> eficiente?</span>,
          answer: <span>El argumento muestra que <TeX>{'\\Pr[\\text{código bueno}] > 0'}</TeX> en el espacio de todos los códigos posibles. Pero "elegir uniformemente al azar" requiere muestrear matrices <TeX>{'k \\times n'}</TeX> y verificar la distancia — una operación exponencial. Construir explícitamente un código que alcance la cota GV para alfabetos binarios sigue siendo un problema abierto.</span>,
        },
      ]} />
    </Chapter>
  )
}
