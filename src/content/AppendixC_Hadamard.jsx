import Chapter from '../components/Chapter'
import Section from '../components/Section'
import Definition from '../components/Definition'
import Theorem from '../components/Theorem'
import Proof from '../components/Proof'
import Remark from '../components/Remark'
import FormulaBox from '../components/FormulaBox'
import TeX from '../components/TeX'
import StudyQuestions from '../components/StudyQuestions'
import HadamardVisualizer from '../simulators/HadamardVisualizer'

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
