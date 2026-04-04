import Chapter from '../components/Chapter'
import Section from '../components/Section'
import Definition from '../components/Definition'
import Theorem from '../components/Theorem'
import Proof from '../components/Proof'
import Remark from '../components/Remark'
import FormulaBox from '../components/FormulaBox'
import TeX from '../components/TeX'
import StudyQuestions from '../components/StudyQuestions'
import GaloisFieldCalc from '../simulators/GaloisFieldCalc'
import WeightEnumerator from '../simulators/WeightEnumerator'

export default function AppendixB_Fundamentals() {
  return (
    <Chapter title="Capítulo 6: Fundamentos Algebraicos">

      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">6.1 Campos Finitos: Estructura Completa</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          Este capítulo profundiza en la estructura algebraica que subyace a los códigos lineales.
          Los campos finitos <TeX>{'\\mathbb{F}_q'}</TeX> son el alfabeto natural para la teoría de códigos.
        </p>

        <Definition title="Definición 6.1.1 — Característica de un campo">
          <p className="text-sm text-slate-700">
            La <strong>característica</strong> de <TeX>{'\\mathbb{F}_q'}</TeX> es el menor primo <TeX>p</TeX> tal
            que <TeX>{'\\underbrace{1 + 1 + \\cdots + 1}_{p} = 0'}</TeX>. Todo campo finito tiene
            característica prima y <TeX>{'q = p^s'}</TeX> para algún <TeX>{'s \\ge 1'}</TeX>.
          </p>
        </Definition>

        <Theorem id="6.1.2" title="Existencia y unicidad" variant="theorem">
          <p>Para todo primo <TeX>p</TeX> y entero <TeX>{'s \\ge 1'}</TeX>:</p>
          <ol className="list-decimal pl-5 mt-1 space-y-1">
            <li>Existe un campo finito de tamaño <TeX>{'q = p^s'}</TeX></li>
            <li>Es único salvo isomorfismo</li>
            <li>El grupo multiplicativo <TeX>{'\\mathbb{F}_q^*'}</TeX> es <strong>cíclico</strong> de orden <TeX>{'q-1'}</TeX></li>
          </ol>
        </Theorem>

        <Remark title="Consecuencia para RS">
          <p>Que <TeX>{'\\mathbb{F}_q^*'}</TeX> sea cíclico significa que existe un <strong>generador</strong>{' '}
            <TeX>{'\\alpha'}</TeX> tal que <TeX>{'\\mathbb{F}_q^* = \\{1, \\alpha, \\alpha^2, \\ldots, \\alpha^{q-2}\\}'}</TeX>.
            Reed-Solomon usa estos <TeX>{'q-1'}</TeX> elementos como puntos de evaluación.</p>
        </Remark>

        <Definition title="Definición 6.1.3 — Campos de extensión">
          <p className="text-sm text-slate-700">
            Para <TeX>{'s > 1'}</TeX>, <TeX>{'\\mathbb{F}_{p^s}'}</TeX> se construye como{' '}
            <TeX>{'\\mathbb{F}_p[x] / (f(x))'}</TeX> donde <TeX>{'f(x)'}</TeX> es un polinomio
            irreducible de grado <TeX>s</TeX> sobre <TeX>{'\\mathbb{F}_p'}</TeX>.
            Los elementos se representan como polinomios de grado <TeX>{'< s'}</TeX> con aritmética módulo <TeX>f</TeX>.
          </p>
        </Definition>
      </Section>

      <GaloisFieldCalc />

      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">6.2 Subespacios y Códigos Lineales</h3>

        <Definition title="Definición 6.2.1 — Forma sistemática">
          <p className="text-sm text-slate-700">
            Un código <TeX>{'[n, k]_q'}</TeX> está en <strong>forma sistemática</strong> si su matriz generatriz
            tiene la forma <TeX>{'G = [I_k \\mid P]'}</TeX> donde <TeX>{'P \\in \\mathbb{F}_q^{k \\times (n-k)}'}</TeX>.
            La codeword correspondiente a mensaje <TeX>m</TeX> es <TeX>{'(m_1, \\ldots, m_k, p_1, \\ldots, p_{n-k})'}</TeX>.
          </p>
        </Definition>

        <Theorem id="6.2.2" title="Rank-Nullity para códigos" variant="theorem">
          <p>Sea <TeX>{'C = \\ker(H)'}</TeX> un código lineal <TeX>{'[n, k]_q'}</TeX>. Entonces:</p>
          <FormulaBox className="mt-2">
            <TeX block>{'\\dim(C) + \\dim(C^\\perp) = n \\quad \\text{es decir} \\quad k + (n-k) = n'}</TeX>
          </FormulaBox>
          <p className="text-xs text-slate-600 mt-1">
            Las filas de <TeX>G</TeX> generan <TeX>C</TeX>; las filas de <TeX>H</TeX> generan <TeX>{'C^\\perp'}</TeX>.
          </p>
        </Theorem>

        <Proof title="Demostración." variant="theorem">
          <p>
            <TeX>C</TeX> es el núcleo de la transformación lineal <TeX>{'T: \\mathbb{F}_q^n \\to \\mathbb{F}_q^{n-k}'}</TeX> definida
            por <TeX>{'T(v) = Hv^T'}</TeX>. Como <TeX>H</TeX> tiene rango <TeX>{'n-k'}</TeX>,
            la imagen tiene dimensión <TeX>{'n-k'}</TeX>. Por el teorema del rango-nulidad:{' '}
            <TeX>{'\\dim(\\ker T) + \\dim(\\text{im} \\, T) = n'}</TeX>, así que{' '}
            <TeX>{'\\dim(C) = n - (n-k) = k'}</TeX>.
          </p>
        </Proof>

        <Theorem id="6.2.3" title="Dual del dual" variant="proposition">
          <p><TeX>{'(C^\\perp)^\\perp = C'}</TeX>. El dual del dual recupera el código original.</p>
        </Theorem>

        <Definition title="Definición 6.2.4 — Código auto-dual">
          <p className="text-sm text-slate-700">
            <TeX>C</TeX> es <strong>auto-dual</strong> si <TeX>{'C = C^\\perp'}</TeX>. Esto requiere{' '}
            <TeX>{'k = n/2'}</TeX> (solo posible si <TeX>n</TeX> es par).
          </p>
        </Definition>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">6.3 Distribución de Pesos</h3>

        <Definition title="Definición 6.3.1 — Polinomio enumerador de pesos">
          <p className="text-sm text-slate-700">
            El <strong>polinomio enumerador de pesos</strong> de <TeX>C</TeX> es:
          </p>
          <FormulaBox className="mt-2">
            <TeX block>{'W_C(z) = \\sum_{c \\in C} z^{\\text{wt}(c)} = \\sum_{w=0}^{n} A_w z^w'}</TeX>
          </FormulaBox>
          <p className="text-xs text-slate-600 mt-1">
            donde <TeX>{'A_w = |\\{c \\in C : \\text{wt}(c) = w\\}|'}</TeX>.
          </p>
        </Definition>

        <Theorem id="6.3.2" title="Identidades de MacWilliams" variant="theorem">
          <p>El polinomio enumerador del dual se obtiene del original:</p>
          <FormulaBox className="mt-2">
            <TeX block>{'W_{C^\\perp}(z) = \\frac{1}{|C|} \\cdot (1 + (q-1)z)^n \\cdot W_C\\!\\left(\\frac{1-z}{1+(q-1)z}\\right)'}</TeX>
          </FormulaBox>
          <p className="text-xs text-slate-600 mt-1">
            Conocer los pesos de <TeX>C</TeX> determina completamente los pesos de <TeX>{'C^\\perp'}</TeX>.
          </p>
        </Theorem>

        <Remark title="Importancia práctica">
          <p>La distribución de pesos determina la probabilidad de error no detectado cuando se usa
            el código para detección sobre un BSC con parámetro <TeX>p</TeX>:{' '}
            <TeX>{'P_{\\text{und}} = \\sum_{w=d}^{n} A_w p^w (1-p)^{n-w}'}</TeX>.</p>
        </Remark>
      </Section>

      <WeightEnumerator />

      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">6.4 Equivalencia de Códigos</h3>

        <Definition title="Definición 6.4.1 — Equivalencia">
          <p className="text-sm text-slate-700">
            Dos códigos <TeX>{'C_1, C_2 \\subseteq \\mathbb{F}_q^n'}</TeX> son <strong>equivalentes</strong> si
            uno se obtiene del otro mediante una permutación de coordenadas y/o escalamiento
            (multiplicación de cada coordenada por un escalar no nulo).
          </p>
        </Definition>

        <Theorem id="6.4.2" variant="proposition">
          <p>Códigos equivalentes tienen los mismos parámetros <TeX>{'[n, k, d]'}</TeX> y la misma
            distribución de pesos. La equivalencia preserva la distancia y la capacidad de corrección.</p>
        </Theorem>

        <Remark title="Forma estándar">
          <p>Todo código lineal es equivalente a uno en forma sistemática <TeX>{'G = [I_k \\mid P]'}</TeX>.
            Esto se logra mediante eliminación gaussiana y permutación de columnas.</p>
        </Remark>
      </Section>

      <StudyQuestions title="Preguntas de Estudio — Capítulo 6" questions={[
        {
          type: 'computational',
          question: <span>En <TeX>{'\\mathbb{F}_7'}</TeX>, calcula <TeX>{'3^{-1}'}</TeX> y <TeX>{'5^{-1}'}</TeX>.</span>,
          answer: <span><TeX>{'3 \\cdot 5 = 15 \\equiv 1 \\pmod{7}'}</TeX>, así <TeX>{'3^{-1} = 5'}</TeX> y <TeX>{'5^{-1} = 3'}</TeX>.</span>,
        },
        {
          type: 'proof',
          question: <span>Demuestra que <TeX>{'(C^\\perp)^\\perp = C'}</TeX> para un código lineal <TeX>{'[n,k]'}</TeX>.</span>,
          answer: <span><TeX>{'C \\subseteq (C^\\perp)^\\perp'}</TeX> es claro (todo <TeX>{'c \\in C'}</TeX> es ortogonal a todo vector de <TeX>{'C^\\perp'}</TeX>). Para la otra dirección: <TeX>{'\\dim((C^\\perp)^\\perp) = n - \\dim(C^\\perp) = n - (n-k) = k = \\dim(C)'}</TeX>. Como <TeX>C</TeX> es subespacio de <TeX>{'(C^\\perp)^\\perp'}</TeX> con la misma dimensión, son iguales.</span>,
        },
        {
          type: 'conceptual',
          question: <span>¿Por qué la forma sistemática <TeX>{'G = [I_k | P]'}</TeX> es útil en la práctica?</span>,
          answer: <span>Porque los primeros <TeX>k</TeX> bits de la codeword son exactamente el mensaje original (sin transformar). Esto simplifica enormemente el decodificador: tras corregir errores, simplemente lee los primeros <TeX>k</TeX> bits. Sin forma sistemática, necesitaría invertir la codificación.</span>,
        },
      ]} />
    </Chapter>
  )
}
