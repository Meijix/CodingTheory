import Chapter from '@/platform/components/Chapter'
import Section from '@/platform/components/Section'
import Definition from '@/platform/components/Definition'
import Theorem from '@/platform/components/Theorem'
import Proof from '@/platform/components/Proof'
import Remark from '@/platform/components/Remark'
import FormulaBox from '@/platform/components/FormulaBox'
import TeX from '@/platform/components/TeX'
import StudyQuestions from '@/platform/components/StudyQuestions'
import Example from '@/platform/components/Example'
import HadamardVisualizer from '@/courses/coding-theory/simulators/HadamardVisualizer'

export default function AppendixC_Hadamard() {
  return (
    <Chapter title="Capítulo 7: El Código de Hadamard y Análisis de Fourier">

      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">7.1 Construcción del Código de Hadamard</h3>

        <Definition title="Definición 7.1.1 — Código de Hadamard">
          <p className="text-sm text-slate-700">
            El código de Hadamard <TeX>{'C_{Had}'}</TeX> con parámetro <TeX>k</TeX> mapea un mensaje{' '}
            <TeX>{'x \\in \\mathbb{F}_2^k'}</TeX> a la tabla completa de productos internos:
          </p>
          <FormulaBox className="mt-2">
            <TeX block>{'C(x) = \\left(\\langle x, r \\rangle\\right)_{r \\in \\mathbb{F}_2^k} \\in \\mathbb{F}_2^{2^k}'}</TeX>
          </FormulaBox>
          <p className="text-xs text-slate-600 mt-1">
            Parámetros: <TeX>{'[n = 2^k, \\; k, \\; d = 2^{k-1}]_2'}</TeX>. Tasa: <TeX>{'R = k/2^k'}</TeX>.
          </p>
        </Definition>

        <Remark title="Interpretación como funciones lineales">
          <p>Cada codeword es la <em>tabla de verdad</em> de una función lineal{' '}
            <TeX>{'f_x(r) = \\langle x, r \\rangle'}</TeX> sobre <TeX>{'\\mathbb{F}_2^k'}</TeX>.
            El código de Hadamard es el conjunto de todas las <TeX>{'2^k'}</TeX> funciones lineales.</p>
        </Remark>
        <Example title="Codificacion Hadamard de x = 101 (k = 3)" steps={[
          <div key="s1">
            <p><strong>Paso 1:</strong> Para <TeX>{'k = 3'}</TeX>, la codeword de <TeX>{'x = 101'}</TeX> se forma evaluando <TeX>{'\\langle x, r \\rangle \\mod 2'}</TeX> para los <TeX>{'2^3 = 8'}</TeX> vectores <TeX>{'r \\in \\mathbb{F}_2^3'}</TeX>.</p>
            <p className="mt-2">El mensaje <TeX>{'x = (1, 0, 1)'}</TeX> define la funcion lineal <TeX>{'f_x(r) = r_1 \\oplus r_3'}</TeX>.</p>
          </div>,
          <div key="s2">
            <p><strong>Paso 2:</strong> Calculamos <TeX>{'\\langle 101, r \\rangle'}</TeX> para cada <TeX>r</TeX>:</p>
            <div className="overflow-x-auto mt-2">
              <table className="w-full text-xs text-center border-collapse font-mono">
                <thead><tr className="bg-indigo-100 dark:bg-indigo-900/40">
                  <th className="border dark:border-indigo-700 p-1"><TeX>r</TeX></th>
                  <th className="border dark:border-indigo-700 p-1">000</th>
                  <th className="border dark:border-indigo-700 p-1">001</th>
                  <th className="border dark:border-indigo-700 p-1">010</th>
                  <th className="border dark:border-indigo-700 p-1">011</th>
                  <th className="border dark:border-indigo-700 p-1">100</th>
                  <th className="border dark:border-indigo-700 p-1">101</th>
                  <th className="border dark:border-indigo-700 p-1">110</th>
                  <th className="border dark:border-indigo-700 p-1">111</th>
                </tr></thead>
                <tbody><tr>
                  <td className="border dark:border-indigo-700 p-1 font-bold"><TeX>{'\\langle 101, r \\rangle'}</TeX></td>
                  <td className="border dark:border-indigo-700 p-1">0</td>
                  <td className="border dark:border-indigo-700 p-1">1</td>
                  <td className="border dark:border-indigo-700 p-1">0</td>
                  <td className="border dark:border-indigo-700 p-1">1</td>
                  <td className="border dark:border-indigo-700 p-1">1</td>
                  <td className="border dark:border-indigo-700 p-1">0</td>
                  <td className="border dark:border-indigo-700 p-1">1</td>
                  <td className="border dark:border-indigo-700 p-1">0</td>
                </tr></tbody>
              </table>
            </div>
            <p className="mt-2">Por ejemplo: <TeX>{'\\langle 101, 011 \\rangle = 1{\\cdot}0 + 0{\\cdot}1 + 1{\\cdot}1 = 1'}</TeX>.</p>
          </div>,
          <div key="s3">
            <p><strong>Paso 3:</strong> La codeword es <TeX>{'C(101) = 01011010'}</TeX>.</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Peso: <TeX>{'\\text{wt}(C(101)) = 4 = 2^{3-1} = n/2'}</TeX>, como predice el Teorema 7.2.1.</li>
              <li>Longitud: <TeX>{'n = 2^3 = 8'}</TeX> bits para codificar <TeX>{'k = 3'}</TeX> bits de mensaje.</li>
              <li>Tasa: <TeX>{'R = 3/8 = 0.375'}</TeX>.</li>
            </ul>
          </div>
        ]} />
      </Section>

      <HadamardVisualizer />

      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">7.2 Distancia del Código de Hadamard</h3>

        <Theorem id="7.2.1" title="Hadamard tiene distancia n/2">
          <p>Para todo <TeX>{'x \\neq 0 \\in \\mathbb{F}_2^k'}</TeX>, la codeword <TeX>{'C(x)'}</TeX> tiene peso
            exactamente <TeX>{'2^{k-1} = n/2'}</TeX>. La distancia mínima es <TeX>{'d = n/2'}</TeX>.</p>
        </Theorem>

        <Proof title="Demostración." variant="theorem">
          <p>
            Fijemos <TeX>{'x \\neq 0'}</TeX>. Debemos contar cuántos <TeX>{'r \\in \\mathbb{F}_2^k'}</TeX> satisfacen{' '}
            <TeX>{'\\langle x, r \\rangle = 1'}</TeX>.
          </p>
          <p className="mt-2">
            El conjunto <TeX>{'H = \\{r : \\langle x, r \\rangle = 0\\}'}</TeX> es el <strong>hiperplano</strong> ortogonal
            a <TeX>x</TeX>. Un hiperplano en <TeX>{'\\mathbb{F}_2^k'}</TeX> tiene dimensión <TeX>{'k-1'}</TeX>,
            por lo que <TeX>{'|H| = 2^{k-1}'}</TeX>.
          </p>
          <p className="mt-2">
            El complemento <TeX>{'\\bar{H} = \\{r : \\langle x, r \\rangle = 1\\}'}</TeX> tiene{' '}
            <TeX>{'|\\bar{H}| = 2^k - 2^{k-1} = 2^{k-1}'}</TeX>.
            Así <TeX>{'\\text{wt}(C(x)) = 2^{k-1} = n/2'}</TeX>.
          </p>
          <p className="mt-2">
            Como <em>toda</em> codeword no nula tiene el mismo peso, <TeX>{'d = n/2'}</TeX>.
            El código es <strong>equidistante</strong>.
          </p>
        </Proof>

        <Theorem id="7.2.2" title="Equidistancia" variant="corollary">
          <p>Para todo <TeX>{'x \\neq y \\in \\mathbb{F}_2^k'}</TeX>: <TeX>{'\\Delta(C(x), C(y)) = 2^{k-1}'}</TeX>.
            Todos los pares de codewords están a la misma distancia.</p>
        </Theorem>

        <Proof title="Demostración." variant="corollary">
          <p>
            <TeX>{'\\Delta(C(x), C(y)) = \\text{wt}(C(x) - C(y)) = \\text{wt}(C(x-y))'}</TeX> por linealidad.
            Como <TeX>{'x \\neq y'}</TeX>, <TeX>{'x - y \\neq 0'}</TeX>, y por el Teorema 7.2.1:{' '}
            <TeX>{'\\text{wt}(C(x-y)) = 2^{k-1}'}</TeX>.
          </p>
        </Proof>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">7.3 Análisis de Fourier sobre <TeX>{'\\mathbb{F}_2^k'}</TeX></h3>

        <Definition title="Definición 7.3.1 — Transformada de Walsh-Hadamard">
          <p className="text-sm text-slate-700">
            Para <TeX>{'f: \\mathbb{F}_2^k \\to \\mathbb{R}'}</TeX>, la <strong>transformada de Walsh-Hadamard</strong> es:
          </p>
          <FormulaBox className="mt-2">
            <TeX block>{'\\hat{f}(s) = \\frac{1}{2^k} \\sum_{x \\in \\mathbb{F}_2^k} f(x) \\cdot (-1)^{\\langle s, x \\rangle}'}</TeX>
          </FormulaBox>
          <p className="text-xs text-slate-600 mt-1">
            Los caracteres <TeX>{'\\chi_s(x) = (-1)^{\\langle s, x \\rangle}'}</TeX> forman una base ortogonal.
          </p>
        </Definition>

        <Theorem id="7.3.2" title="Parseval" variant="theorem">
          <FormulaBox className="mt-2">
            <TeX block>{'\\sum_{s \\in \\mathbb{F}_2^k} \\hat{f}(s)^2 = \\frac{1}{2^k} \\sum_{x \\in \\mathbb{F}_2^k} f(x)^2'}</TeX>
          </FormulaBox>
          <p className="text-xs text-slate-600 mt-1">La "energía" se conserva entre el dominio original y el de Fourier.</p>
        </Theorem>

        <Example title="WHT de f(x) = (-1)^{x_1} para k = 2" steps={[
          <div key="s1">
            <p><strong>Paso 1:</strong> Definimos <TeX>{'f: \\mathbb{F}_2^2 \\to \\mathbb{R}'}</TeX> como <TeX>{'f(x) = (-1)^{x_1}'}</TeX>.</p>
            <p className="mt-2">Evaluamos sobre todos los vectores:</p>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li><TeX>{'f(00) = (-1)^0 = +1'}</TeX></li>
              <li><TeX>{'f(01) = (-1)^0 = +1'}</TeX></li>
              <li><TeX>{'f(10) = (-1)^1 = -1'}</TeX></li>
              <li><TeX>{'f(11) = (-1)^1 = -1'}</TeX></li>
            </ul>
          </div>,
          <div key="s2">
            <p><strong>Paso 2:</strong> Calculamos <TeX>{'\\hat{f}(s) = \\frac{1}{4}\\sum_{x} f(x)(-1)^{\\langle s, x \\rangle}'}</TeX> para cada <TeX>{'s \\in \\mathbb{F}_2^2'}</TeX>:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li><TeX>{'\\hat{f}(00) = \\tfrac{1}{4}[(+1)(+1) + (+1)(+1) + (-1)(+1) + (-1)(+1)] = \\tfrac{1}{4}(0) = 0'}</TeX></li>
              <li><TeX>{'\\hat{f}(01) = \\tfrac{1}{4}[(+1)(+1) + (+1)(-1) + (-1)(+1) + (-1)(-1)] = \\tfrac{1}{4}(0) = 0'}</TeX></li>
              <li><TeX>{'\\hat{f}(10) = \\tfrac{1}{4}[(+1)(+1) + (+1)(+1) + (-1)(-1) + (-1)(-1)] = \\tfrac{1}{4}(4) = 1'}</TeX></li>
              <li><TeX>{'\\hat{f}(11) = \\tfrac{1}{4}[(+1)(+1) + (+1)(-1) + (-1)(-1) + (-1)(+1)] = \\tfrac{1}{4}(0) = 0'}</TeX></li>
            </ul>
            <p className="mt-2">Solo <TeX>{'\\hat{f}(10) = 1'}</TeX> es no nulo. Esto tiene sentido: <TeX>{'f(x) = (-1)^{\\langle 10, x \\rangle}'}</TeX> es exactamente el caracter <TeX>{'\\chi_{10}'}</TeX>.</p>
          </div>,
          <div key="s3">
            <p><strong>Paso 3:</strong> Verificamos Parseval:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Lado izquierdo: <TeX>{'\\sum_s \\hat{f}(s)^2 = 0^2 + 0^2 + 1^2 + 0^2 = 1'}</TeX></li>
              <li>Lado derecho: <TeX>{'\\frac{1}{2^2}\\sum_x f(x)^2 = \\frac{1}{4}(1 + 1 + 1 + 1) = 1'}</TeX></li>
            </ul>
            <p className="mt-2">Ambos lados son iguales a 1. La energia se conserva entre el dominio original y el de Fourier.</p>
          </div>
        ]} />

        <Remark title="Conexión con Hadamard">
          <p>Las codewords de Hadamard son precisamente las <em>funciones de caracteres</em> evaluadas en{' '}
            <TeX>{'\\{0, 1\\}'}</TeX> (via <TeX>{'0 \\mapsto +1, 1 \\mapsto -1'}</TeX>). La distancia <TeX>{'n/2'}</TeX> refleja
            que dos caracteres distintos son ortogonales: coinciden en exactamente la mitad de los puntos.</p>
        </Remark>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">7.4 Limitaciones y Tradeoff</h3>

        <div className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 rounded-lg">
          <h4 className="font-bold text-slate-700 dark:text-slate-200 mb-2 text-sm">Hadamard en el mapa de cotas:</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-center border-collapse">
              <thead><tr className="bg-slate-100 dark:bg-slate-700">
                <th className="border dark:border-slate-600 p-2"><TeX>k</TeX></th>
                <th className="border dark:border-slate-600 p-2"><TeX>{'n = 2^k'}</TeX></th>
                <th className="border dark:border-slate-600 p-2"><TeX>{'d = 2^{k-1}'}</TeX></th>
                <th className="border dark:border-slate-600 p-2"><TeX>{'R = k/2^k'}</TeX></th>
                <th className="border dark:border-slate-600 p-2"><TeX>{'\\delta = 1/2'}</TeX></th>
              </tr></thead>
              <tbody>
                {[3,4,5,6,8,10].map((k) => (
                  <tr key={k}>
                    <td className="border dark:border-slate-600 p-2">{k}</td>
                    <td className="border dark:border-slate-600 p-2">{Math.pow(2,k)}</td>
                    <td className="border dark:border-slate-600 p-2">{Math.pow(2,k-1)}</td>
                    <td className="border dark:border-slate-600 p-2 font-mono">{(k/Math.pow(2,k)).toFixed(4)}</td>
                    <td className="border dark:border-slate-600 p-2">0.5</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <Remark title="Análisis asintótico">
          <p><TeX>{'R = k/2^k \\to 0'}</TeX> exponencialmente rápido. Hadamard logra distancia relativa
            óptima <TeX>{'\\delta = 1/2'}</TeX> (máximo para códigos binarios por Plotkin), pero a costa
            de una tasa que se desvanece. No es asintóticamente bueno (<TeX>{'R > 0'}</TeX> y{' '}
            <TeX>{'\\delta > 0'}</TeX> simultáneamente). La codificación toma tiempo <TeX>{'O(2^k)'}</TeX> —
            exponencial en la longitud del mensaje.</p>
        </Remark>
      </Section>

      <StudyQuestions title="Preguntas de Estudio — Capítulo 7" questions={[
        {
          type: 'computational',
          question: <span>Para <TeX>{'k=4'}</TeX>, ¿cuántos bits tiene cada codeword de Hadamard? ¿Cuántas codewords hay? ¿Cuál es la tasa?</span>,
          answer: <span><TeX>{'n = 2^4 = 16'}</TeX> bits, <TeX>{'2^k = 16'}</TeX> codewords, <TeX>{'R = 4/16 = 0.25'}</TeX>.</span>,
        },
        {
          type: 'proof',
          question: <span>Demuestra que si <TeX>{'x \\neq 0'}</TeX>, el hiperplano <TeX>{'H = \\{r : \\langle x, r \\rangle = 0\\}'}</TeX> tiene exactamente <TeX>{'2^{k-1}'}</TeX> elementos.</span>,
          answer: <span><TeX>H</TeX> es el kernel de la forma lineal <TeX>{'\\phi(r) = \\langle x, r \\rangle'}</TeX>. Como <TeX>{'x \\neq 0'}</TeX>, <TeX>{'\\phi'}</TeX> es sobreyectiva (existe <TeX>r</TeX> con <TeX>{'\\phi(r) = 1'}</TeX>). Por rank-nullity: <TeX>{'\\dim(\\ker \\phi) = k - 1'}</TeX>, así <TeX>{'|H| = 2^{k-1}'}</TeX>.</span>,
        },
        {
          type: 'conceptual',
          question: <span>¿Por qué Hadamard no es práctico para mensajes de 20 bits?</span>,
          answer: <span>Con <TeX>{'k=20'}</TeX>: <TeX>{'n = 2^{20} = 1{,}048{,}576'}</TeX>. Cada codeword tiene más de un millón de bits para proteger solo 20 bits de información. La tasa <TeX>{'R = 20/2^{20} \\approx 0.00002'}</TeX> es absurdamente baja. Codificar y decodificar toman tiempo exponencial.</span>,
        },
      ]} />
    </Chapter>
  )
}
