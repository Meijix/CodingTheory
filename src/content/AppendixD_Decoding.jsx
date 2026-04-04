import Chapter from '../components/Chapter'
import Section from '../components/Section'
import Definition from '../components/Definition'
import Theorem from '../components/Theorem'
import Proof from '../components/Proof'
import Remark from '../components/Remark'
import Algorithm from '../components/Algorithm'
import FormulaBox from '../components/FormulaBox'
import TeX from '../components/TeX'
import StudyQuestions from '../components/StudyQuestions'
import LocalDecoder from '../simulators/LocalDecoder'

export default function AppendixD_Decoding() {
  return (
    <Chapter title="Capítulo 8: Decodificación Local y List Decoding">

      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">8.1 Decodificación Local del Código de Hadamard</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          La propiedad más sorprendente de Hadamard: podemos recuperar <em>un solo bit</em> del mensaje
          leyendo solo <strong>2 bits</strong> de la codeword (posiblemente corrompida), con alta probabilidad.
        </p>

        <Definition title="Definición 8.1.1 — Código localmente decodificable (LDC)">
          <p className="text-sm text-slate-700">
            Un código <TeX>C</TeX> es <strong>localmente decodificable con <TeX>q</TeX> consultas</strong> si existe
            un decodificador aleatorizado que, para recuperar el bit <TeX>{'x_i'}</TeX> del mensaje:
          </p>
          <ol className="list-decimal pl-5 text-sm text-slate-700 mt-1 space-y-1">
            <li>Lee solo <TeX>q</TeX> posiciones de la codeword recibida <TeX>y</TeX></li>
            <li>Funciona correctamente con probabilidad <TeX>{'\\ge 2/3'}</TeX>, incluso si <TeX>y</TeX> tiene
              hasta <TeX>{'\\delta n'}</TeX> errores</li>
          </ol>
        </Definition>

        <Theorem id="8.1.2" title="Hadamard es 2-LDC">
          <p>El código de Hadamard con <TeX>{'\\delta < 1/4'}</TeX> es localmente decodificable con <strong>2 consultas</strong>.</p>
        </Theorem>

        <Algorithm id="8.1" title="Decodificador local de Hadamard">
          <div className="space-y-1">
            <p><span className="text-blue-400">Entrada:</span> <span className="text-green-400">y ∈ {'{0,1}'}ⁿ</span> (codeword corrompida), índice <span className="text-green-400">i ∈ [k]</span></p>
            <p><span className="text-blue-400">Salida:</span> <span className="text-green-400">bit xᵢ</span></p>
            <p className="mt-2">1. Elegir <span className="text-yellow-300">r ∈ 𝔽₂ᵏ</span> uniformemente al azar</p>
            <p>2. Sea <span className="text-yellow-300">r' = r ⊕ eᵢ</span> (invertir la coordenada i de r)</p>
            <p>3. <span className="text-yellow-300">Retornar</span> y[r] ⊕ y[r']</p>
          </div>
        </Algorithm>

        <Proof title="Demostración del Teorema 8.1.2." variant="theorem">
          <p>
            Si <TeX>y</TeX> fuera la codeword correcta (sin errores):{' '}
            <TeX>{'y[r] = \\langle x, r \\rangle'}</TeX> y{' '}
            <TeX>{'y[r\\prime] = \\langle x, r \\oplus e_i \\rangle = \\langle x, r \\rangle \\oplus x_i'}</TeX>.
            Entonces <TeX>{'y[r] \\oplus y[r\\prime] = x_i'}</TeX>.
          </p>
          <p className="mt-2">
            Con errores: sea <TeX>{'y = C(x) \\oplus e'}</TeX> donde <TeX>{'\\text{wt}(e) \\le \\delta n'}</TeX>.
            El decodificador falla solo si <TeX>{'e[r] = 1'}</TeX> o <TeX>{'e[r\\prime] = 1'}</TeX> (o ambos).
          </p>
          <FormulaBox className="my-2">
            <TeX block>{'\\Pr[\\text{falla}] \\le \\Pr[e_r = 1] + \\Pr[e_{r\'} = 1] \\le \\delta + \\delta = 2\\delta'}</TeX>
          </FormulaBox>
          <p>
            Para éxito con probabilidad <TeX>{'\\ge 2/3'}</TeX>: necesitamos{' '}
            <TeX>{'2\\delta \\le 1/3'}</TeX>, es decir <TeX>{'\\delta \\le 1/6'}</TeX>.
            Con un análisis más cuidado (las posiciones <TeX>r</TeX> y <TeX>{"r'"}</TeX> son independientes):
            <TeX>{'\\delta < 1/4'}</TeX> es suficiente.
          </p>
        </Proof>
      </Section>

      <LocalDecoder />

      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">8.2 List Decoding: Más Allá del Radio Único</h3>

        <Definition title="Definición 8.2.1 — List decoding">
          <p className="text-sm text-slate-700">
            Un código <TeX>C</TeX> es <strong>list-decodable</strong> con radio <TeX>{'\\rho'}</TeX> y tamaño de lista{' '}
            <TeX>L</TeX> si para toda <TeX>{'y \\in \\Sigma^n'}</TeX>, la bola <TeX>{'B(y, \\rho n)'}</TeX> contiene
            a lo sumo <TeX>L</TeX> codewords:
          </p>
          <FormulaBox className="mt-2">
            <TeX block>{'|\\{c \\in C : \\Delta(c, y) \\le \\rho n\\}| \\le L'}</TeX>
          </FormulaBox>
        </Definition>

        <Theorem id="8.2.2" title="Radio de Johnson" variant="theorem">
          <p>Un código binario con distancia relativa <TeX>{'\\delta'}</TeX> es list-decodable hasta radio:</p>
          <FormulaBox className="mt-2">
            <TeX block>{'\\rho_J = \\frac{1}{2}\\left(1 - \\sqrt{1 - 2\\delta}\\right)'}</TeX>
          </FormulaBox>
          <p className="text-xs text-slate-600 mt-1">
            con listas de tamaño polinomial. Esto es estrictamente mejor que el radio de decodificación
            única <TeX>{'\\rho_u = (\\delta - 1/n)/2'}</TeX>.
          </p>
        </Theorem>

        <Remark title="Significado">
          <p>Para Hadamard con <TeX>{'\\delta = 1/2'}</TeX>: el radio de decodificación única es{' '}
            <TeX>{'\\rho_u \\approx 1/4'}</TeX>, pero list decoding funciona hasta{' '}
            <TeX>{'\\rho_J = 1/2(1 - 0) = 1/2'}</TeX> — ¡el doble! El precio: la respuesta es una
            <em>lista</em> de posibles mensajes, no uno solo.</p>
        </Remark>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">8.3 Códigos Localmente Testables (LTC)</h3>

        <Definition title="Definición 8.3.1 — LTC">
          <p className="text-sm text-slate-700">
            Un código <TeX>C</TeX> es <strong>localmente testable con <TeX>q</TeX> consultas</strong> si existe
            un verificador que lee <TeX>q</TeX> posiciones de <TeX>y</TeX> y:
          </p>
          <ol className="list-decimal pl-5 text-sm text-slate-700 mt-1 space-y-1">
            <li>Si <TeX>{'y \\in C'}</TeX>: acepta con probabilidad 1</li>
            <li>Si <TeX>y</TeX> está lejos de <TeX>C</TeX>: rechaza con probabilidad <TeX>{'\\ge \\Omega(\\delta(y, C))'}</TeX></li>
          </ol>
        </Definition>

        <Theorem id="8.3.2" variant="proposition">
          <p>El código de Hadamard es 3-LTC. El verificador elige <TeX>{'r, s'}</TeX> al azar y verifica{' '}
            <TeX>{'y[r] \\oplus y[s] = y[r \\oplus s]'}</TeX> (linealidad).</p>
        </Theorem>

        <Proof title="Demostración." variant="proposition">
          <p>
            Si <TeX>{'y \\in C'}</TeX>: <TeX>{'y[r] \\oplus y[s] = \\langle x, r \\rangle \\oplus \\langle x, s \\rangle = \\langle x, r \\oplus s \\rangle = y[r \\oplus s]'}</TeX> siempre.
          </p>
          <p className="mt-2">
            Si <TeX>{'\\delta(y, C) = \\varepsilon'}</TeX>: con probabilidad <TeX>{'\\ge \\varepsilon'}</TeX> al menos
            una de las tres posiciones consultadas está en error, y la ecuación de linealidad falla.
            El análisis de Blum-Luby-Rubinfeld (BLR) muestra que el test rechaza con probabilidad{' '}
            <TeX>{'\\ge \\varepsilon - O(\\varepsilon^2)'}</TeX>.
          </p>
        </Proof>
      </Section>

      <StudyQuestions title="Preguntas de Estudio — Capítulo 8" questions={[
        {
          type: 'computational',
          question: <span>Si el decodificador local hace 100 intentos independientes y promedia (voto mayoritario), ¿cuál es la probabilidad de error si <TeX>{'\\delta = 0.1'}</TeX>?</span>,
          answer: <span>Cada intento falla con probabilidad <TeX>{'\\le 2\\delta = 0.2'}</TeX>. Con 100 intentos y voto mayoritario (umbral 50), por Chernoff: <TeX>{'\\Pr[\\text{mayoría falla}] \\le \\exp(-\\Omega(100)) \\approx 10^{-9}'}</TeX>. Error exponencialmente pequeño.</span>,
        },
        {
          type: 'conceptual',
          question: <span>¿Por qué la decodificación local necesita <TeX>{'\\delta < 1/4'}</TeX> y no <TeX>{'\\delta < 1/2'}</TeX>?</span>,
          answer: <span>El decodificador lee 2 posiciones. Cada posición tiene probabilidad <TeX>{'\\delta'}</TeX> de error (independientemente). Falla si <em>al menos una</em> está corrupta. Por union bound: <TeX>{'\\Pr[\\text{falla}] \\le 2\\delta'}</TeX>. Para éxito con mayoría: <TeX>{'2\\delta < 1/2'}</TeX>, es decir <TeX>{'\\delta < 1/4'}</TeX>.</span>,
        },
        {
          type: 'proof',
          question: <span>Explica por qué el radio de Johnson es estrictamente mayor que el radio de decodificación única para todo <TeX>{'\\delta > 0'}</TeX>.</span>,
          answer: <span>Decodificación única: <TeX>{'\\rho_u = (d-1)/(2n) \\approx \\delta/2'}</TeX>. Johnson: <TeX>{'\\rho_J = (1 - \\sqrt{1-2\\delta})/2'}</TeX>. Para <TeX>{'\\delta > 0'}</TeX> pequeño: <TeX>{'\\rho_J \\approx \\delta/2 + \\delta^2/4 + \\ldots > \\delta/2 = \\rho_u'}</TeX>. La diferencia crece con <TeX>{'\\delta'}</TeX> — en <TeX>{'\\delta = 1/2'}</TeX>, <TeX>{'\\rho_u = 1/4'}</TeX> vs <TeX>{'\\rho_J = 1/2'}</TeX>.</span>,
        },
      ]} />
    </Chapter>
  )
}
