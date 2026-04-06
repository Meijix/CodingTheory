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
import ParityCode from '@/courses/coding-theory/simulators/ParityCode'
import RepetitionCode from '@/courses/coding-theory/simulators/RepetitionCode'
import HammingSphere from '@/courses/coding-theory/simulators/HammingSphere'
import DistanceCalculator from '@/courses/coding-theory/simulators/DistanceCalculator'

export default function AppendixA_Distances() {
  return (
    <Chapter title="Capítulo 5: Métricas de Distancia y Códigos Clásicos">

      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">5.1 La Distancia de Hamming como Métrica</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          La distancia de Hamming no es solo una definición: es una <strong>métrica</strong> en sentido
          matemático completo, lo que habilita todo el aparato geométrico de esferas y empaquetamiento.
        </p>

        <Definition title="Definición 5.1.1 — Métrica">
          <p className="text-sm text-slate-700">
            Una función <TeX>{'d: X \\times X \\to \\mathbb{R}_{\\ge 0}'}</TeX> es una <strong>métrica</strong> si
            para todo <TeX>{'x, y, z \\in X'}</TeX>:
          </p>
          <ol className="list-decimal pl-5 text-sm text-slate-700 mt-1 space-y-1">
            <li><strong>No negatividad:</strong> <TeX>{'d(x,y) \\ge 0'}</TeX> con igualdad iff <TeX>{'x = y'}</TeX></li>
            <li><strong>Simetría:</strong> <TeX>{'d(x,y) = d(y,x)'}</TeX></li>
            <li><strong>Desigualdad triangular:</strong> <TeX>{'d(x,z) \\le d(x,y) + d(y,z)'}</TeX></li>
          </ol>
        </Definition>

        <Theorem id="5.1.2" title="Hamming es métrica" variant="proposition">
          <p>La distancia de Hamming <TeX>{'\\Delta(x,y) = |\\{i : x_i \\neq y_i\\}|'}</TeX> es una
            métrica sobre <TeX>{'\\Sigma^n'}</TeX>.</p>
        </Theorem>

        <Proof title="Demostración." variant="proposition">
          <p>(1) y (2) son inmediatas. Para (3): si <TeX>{'x_i \\neq z_i'}</TeX>, entonces necesariamente{' '}
            <TeX>{'x_i \\neq y_i'}</TeX> o <TeX>{'y_i \\neq z_i'}</TeX> (o ambas). Así cada posición que
            contribuye a <TeX>{'\\Delta(x,z)'}</TeX> contribuye al menos a uno de <TeX>{'\\Delta(x,y)'}</TeX> o{' '}
            <TeX>{'\\Delta(y,z)'}</TeX>.</p>
        </Proof>

        <Example title="Verificando la desigualdad triangular">
          <p>
            Sean <TeX>{'x = 101'}</TeX>, <TeX>{'y = 110'}</TeX>, <TeX>{'z = 010'}</TeX> en <TeX>{'\\mathbb{F}_2^3'}</TeX>.
          </p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li><TeX>{'\\Delta(x, y) = \\Delta(101, 110) = 2'}</TeX> (difieren en posiciones 2 y 3)</li>
            <li><TeX>{'\\Delta(y, z) = \\Delta(110, 010) = 1'}</TeX> (difieren en posicion 1)</li>
            <li><TeX>{'\\Delta(x, z) = \\Delta(101, 010) = 2'}</TeX> (difieren en posiciones 1 y 3)</li>
          </ul>
          <p className="mt-2">
            Desigualdad triangular: <TeX>{'\\Delta(x, z) \\le \\Delta(x, y) + \\Delta(y, z)'}</TeX>{' '}
            <TeX>{'\\Rightarrow 2 \\le 2 + 1 = 3'}</TeX>. Se cumple.
          </p>
        </Example>

        <Remark title="Consecuencia geométrica">
          <p>La desigualdad triangular es la razón por la cual el argumento de esferas disjuntas
            funciona. Si <TeX>y</TeX> está a distancia <TeX>{'\\le t'}</TeX> de <TeX>{'c_1'}</TeX> y
            <TeX>{'c_1, c_2'}</TeX> están a distancia <TeX>{'\\ge 2t+1'}</TeX>, entonces{' '}
            <TeX>{'\\Delta(y, c_2) \\ge \\Delta(c_1, c_2) - \\Delta(y, c_1) \\ge 2t+1 - t = t+1 > t'}</TeX>.</p>
        </Remark>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">5.2 Peso de Hamming y Relación con Distancia</h3>

        <Definition title="Definición 5.2.1 — Peso de Hamming">
          <FormulaBox className="mt-2">
            <TeX block>{'\\text{wt}(x) = |\\{i : x_i \\neq 0\\}| = \\Delta(x, \\mathbf{0})'}</TeX>
          </FormulaBox>
        </Definition>

        <Theorem id="5.2.2" title="Distancia = diferencia de pesos (caso general)" variant="proposition">
          <p>Para <TeX>{'x, y \\in \\mathbb{F}_q^n'}</TeX>: <TeX>{'\\Delta(x, y) = \\text{wt}(x - y)'}</TeX>.</p>
        </Theorem>

        <Proof title="Demostración." variant="proposition">
          <p><TeX>{'x_i \\neq y_i \\iff x_i - y_i \\neq 0'}</TeX>. Contando tales posiciones: <TeX>{'\\Delta(x,y) = \\text{wt}(x-y)'}</TeX>.</p>
        </Proof>

        <Theorem id="5.2.3" title="Cota sobre el peso de la suma" variant="proposition">
          <p>Para códigos binarios: <TeX>{'\\text{wt}(x + y) = \\text{wt}(x) + \\text{wt}(y) - 2 \\cdot |\\text{supp}(x) \\cap \\text{supp}(y)|'}</TeX></p>
          <p className="text-xs text-slate-600 mt-1">donde <TeX>{'\\text{supp}(x) = \\{i : x_i \\neq 0\\}'}</TeX>.</p>
        </Theorem>

        <Example title="Peso de una suma en F_2^4">
          <p>
            Sean <TeX>{'x = 1011'}</TeX> y <TeX>{'y = 0110'}</TeX> en <TeX>{'\\mathbb{F}_2^4'}</TeX>.
          </p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li><TeX>{'\\text{wt}(x) = 3'}</TeX> (posiciones 1, 3, 4)</li>
            <li><TeX>{'\\text{wt}(y) = 2'}</TeX> (posiciones 2, 3)</li>
            <li><TeX>{'\\text{supp}(x) \\cap \\text{supp}(y) = \\{3\\}'}</TeX>, asi <TeX>{'|\\text{supp}(x) \\cap \\text{supp}(y)| = 1'}</TeX></li>
            <li><TeX>{'x + y = 1011 \\oplus 0110 = 1101'}</TeX></li>
          </ul>
          <p className="mt-2">
            Verificamos: <TeX>{'\\text{wt}(x + y) = \\text{wt}(1101) = 3'}</TeX>.
          </p>
          <p className="mt-1">
            Por la formula: <TeX>{'\\text{wt}(x) + \\text{wt}(y) - 2|\\text{supp}(x) \\cap \\text{supp}(y)| = 3 + 2 - 2(1) = 3'}</TeX>. Coincide.
          </p>
        </Example>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">5.3 Código de Paridad — Análisis Formal</h3>

        <Definition title="Definición 5.3.1 — Código de paridad">
          <p className="text-sm text-slate-700">
            Para <TeX>{'k \\ge 1'}</TeX>, el código de paridad{' '}
            <TeX>{'C_{par} = \\{(x_1, \\ldots, x_k, x_1 \\oplus \\cdots \\oplus x_k)\\}'}</TeX>
            tiene parámetros <TeX>{'[k+1, k, 2]_2'}</TeX>.
          </p>
        </Definition>

        <Theorem id="5.3.2" variant="proposition">
          <p>El código de paridad tiene distancia <TeX>{'d = 2'}</TeX>. Detecta todo número impar de errores.</p>
        </Theorem>

        <Proof title="Demostración." variant="proposition">
          <p><strong>d ≥ 2:</strong> Toda codeword tiene peso par (el bit de paridad lo garantiza).
            Cualquier codeword no nula difiere de <TeX>{'\\mathbf{0}'}</TeX> en al menos 2 posiciones.{' '}
            <strong>d ≤ 2:</strong> Las codewords de <TeX>{'(1,1,0,\\ldots,0)'}</TeX> y <TeX>{'(0,0,\\ldots,0)'}</TeX> están a distancia 2.</p>
          <p className="mt-2"><strong>Detección impar:</strong> La suma de los bits de cualquier codeword es 0 mod 2.
            Un número impar de errores cambia la paridad a 1 mod 2, que es detectable.
            Un número par de errores preserva la paridad — no detectable.</p>
        </Proof>

        <Remark title="Matriz de paridad">
          <p>La matriz <TeX>H</TeX> del código de paridad es simplemente <TeX>{'H = (1, 1, \\ldots, 1)'}</TeX>,
            un vector de unos de longitud <TeX>{'k+1'}</TeX>. La condición <TeX>{'Hc^T = 0'}</TeX> dice que
            la suma de todos los bits es 0.</p>
        </Remark>
      </Section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ParityCode />
        <RepetitionCode />
      </div>

      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">5.4 Código de Repetición — Análisis Formal</h3>

        <Definition title="Definición 5.4.1 — Código de repetición">
          <p className="text-sm text-slate-700">
            Para <TeX>{'r \\ge 1'}</TeX> impar, el código de repetición <TeX>{'C_{rep}'}</TeX> mapea{' '}
            <TeX>{'x \\mapsto (x, x, \\ldots, x)'}</TeX> (<TeX>r</TeX> copias).
            Parámetros: <TeX>{'[r, 1, r]_2'}</TeX>.
          </p>
        </Definition>

        <Theorem id="5.4.2" variant="proposition">
          <p>El código de repetición <TeX>{'[r, 1, r]'}</TeX> con <TeX>r</TeX> impar corrige{' '}
            <TeX>{'t = (r-1)/2'}</TeX> errores mediante voto mayoritario.</p>
        </Theorem>

        <Proof title="Demostración." variant="proposition">
          <p><strong>Distancia:</strong> Las únicas codewords son <TeX>{'(0,\\ldots,0)'}</TeX> y{' '}
            <TeX>{'(1,\\ldots,1)'}</TeX>, a distancia <TeX>r</TeX>.</p>
          <p className="mt-2"><strong>Decodificación:</strong> Si <TeX>{'\\le (r-1)/2'}</TeX> bits se
            corrompen, la mayoría mantiene el valor original. El voto mayoritario recupera el bit correcto.</p>
        </Proof>

        <div className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 rounded-lg mt-4">
          <h4 className="font-bold text-slate-700 dark:text-slate-200 mb-2 text-sm">Comparación de códigos clásicos:</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-center border-collapse">
              <thead><tr className="bg-slate-100 dark:bg-slate-700">
                <th className="border dark:border-slate-600 p-2">Código</th>
                <th className="border dark:border-slate-600 p-2"><TeX>n</TeX></th>
                <th className="border dark:border-slate-600 p-2"><TeX>k</TeX></th>
                <th className="border dark:border-slate-600 p-2"><TeX>d</TeX></th>
                <th className="border dark:border-slate-600 p-2"><TeX>R</TeX></th>
                <th className="border dark:border-slate-600 p-2">Corrige</th>
              </tr></thead>
              <tbody>
                <tr><td className="border dark:border-slate-600 p-2">Paridad</td><td className="border dark:border-slate-600 p-2"><TeX>{'k+1'}</TeX></td><td className="border dark:border-slate-600 p-2"><TeX>k</TeX></td><td className="border dark:border-slate-600 p-2">2</td><td className="border dark:border-slate-600 p-2"><TeX>{'k/(k+1) \\to 1'}</TeX></td><td className="border dark:border-slate-600 p-2">0 (solo detecta)</td></tr>
                <tr><td className="border dark:border-slate-600 p-2">Repetición-3</td><td className="border dark:border-slate-600 p-2">3</td><td className="border dark:border-slate-600 p-2">1</td><td className="border dark:border-slate-600 p-2">3</td><td className="border dark:border-slate-600 p-2">1/3</td><td className="border dark:border-slate-600 p-2">1</td></tr>
                <tr><td className="border dark:border-slate-600 p-2">Hamming [7,4]</td><td className="border dark:border-slate-600 p-2">7</td><td className="border dark:border-slate-600 p-2">4</td><td className="border dark:border-slate-600 p-2">3</td><td className="border dark:border-slate-600 p-2">4/7 ≈ 0.57</td><td className="border dark:border-slate-600 p-2">1</td></tr>
                <tr><td className="border dark:border-slate-600 p-2">Hamming [15,11]</td><td className="border dark:border-slate-600 p-2">15</td><td className="border dark:border-slate-600 p-2">11</td><td className="border dark:border-slate-600 p-2">3</td><td className="border dark:border-slate-600 p-2">11/15 ≈ 0.73</td><td className="border dark:border-slate-600 p-2">1</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">5.5 Geometría de Esferas de Hamming</h3>

        <Definition title="Definición 5.5.1 — Volumen de la bola">
          <FormulaBox className="mt-2">
            <TeX block>{'\\text{Vol}_q(t, n) = \\sum_{i=0}^{t} \\binom{n}{i}(q-1)^i'}</TeX>
          </FormulaBox>
          <p className="text-xs text-slate-600 mt-1">
            Para <TeX>{'q = 2'}</TeX>: <TeX>{'\\text{Vol}_2(t, n) = \\sum_{i=0}^{t} \\binom{n}{i}'}</TeX>.
          </p>
        </Definition>

        <Theorem id="5.5.2" title="Relación entre volumen y corrección" variant="proposition">
          <p>Un código <TeX>{'(n, k, d)_q'}</TeX> que corrige <TeX>{'t'}</TeX> errores satisface:</p>
          <FormulaBox className="mt-2">
            <TeX block>{'q^k \\cdot \\text{Vol}_q(t, n) \\le q^n \\quad \\text{con} \\quad t = \\left\\lfloor \\frac{d-1}{2} \\right\\rfloor'}</TeX>
          </FormulaBox>
          <p className="text-xs text-slate-600 mt-1">Igualdad iff el código es <strong>perfecto</strong>.</p>
        </Theorem>

        <div className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 rounded-lg mt-4">
          <h4 className="font-bold text-slate-700 dark:text-slate-200 mb-2 text-sm">Volúmenes para <TeX>{'q=2'}</TeX>:</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-center border-collapse font-mono">
              <thead><tr className="bg-slate-100 dark:bg-slate-700">
                <th className="border dark:border-slate-600 p-1.5"><TeX>n</TeX></th>
                <th className="border dark:border-slate-600 p-1.5">Vol(1,n)</th>
                <th className="border dark:border-slate-600 p-1.5">Vol(2,n)</th>
                <th className="border dark:border-slate-600 p-1.5">Vol(3,n)</th>
                <th className="border dark:border-slate-600 p-1.5"><TeX>{'2^n'}</TeX></th>
              </tr></thead>
              <tbody>
                {[[7,8,29,64,128],[15,16,121,576,32768],[23,24,277,1772,8388608]].map(([n,v1,v2,v3,total]) => (
                  <tr key={n}>
                    <td className="border dark:border-slate-600 p-1.5 font-bold">{n}</td>
                    <td className="border dark:border-slate-600 p-1.5">{v1}</td>
                    <td className="border dark:border-slate-600 p-1.5">{v2}</td>
                    <td className="border dark:border-slate-600 p-1.5">{v3}</td>
                    <td className="border dark:border-slate-600 p-1.5">{total.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      <HammingSphere />
      <DistanceCalculator />

      <StudyQuestions title="Preguntas de Estudio — Capítulo 5" questions={[
        {
          type: 'computational',
          question: <span>Calcula <TeX>{'\\text{Vol}_2(2, 10)'}</TeX>.</span>,
          answer: <span><TeX>{'\\binom{10}{0} + \\binom{10}{1} + \\binom{10}{2} = 1 + 10 + 45 = 56'}</TeX>.</span>,
        },
        {
          type: 'proof',
          question: <span>Demuestra que el código de paridad no puede corregir ni un solo error.</span>,
          answer: <span>Con <TeX>{'d = 2'}</TeX>, el radio de corrección es <TeX>{'t = \\lfloor(2-1)/2\\rfloor = 0'}</TeX>. Intuitivamente: si se invierte un bit, la paridad cambia (detectamos el error), pero no sabemos <em>cuál</em> bit fue — hay <TeX>{'k+1'}</TeX> posibilidades igualmente consistentes.</span>,
        },
        {
          type: 'conceptual',
          question: <span>¿Por qué el código de repetición-3 tiene la misma capacidad de corrección (<TeX>{'t=1'}</TeX>) que Hamming [7,4], pero tasa mucho peor?</span>,
          answer: <span>Ambos tienen <TeX>{'d=3'}</TeX> por lo que <TeX>{'t=1'}</TeX>. Pero repetición codifica 1 bit en 3 (<TeX>{'R=1/3'}</TeX>), mientras Hamming codifica 4 bits en 7 (<TeX>{'R=4/7'}</TeX>). Hamming logra la misma protección con mucha menos redundancia gracias a su estructura algebraica. De hecho, Hamming [7,4] es <em>perfecto</em> — es óptimo para esos parámetros.</span>,
        },
      ]} />
    </Chapter>
  )
}
