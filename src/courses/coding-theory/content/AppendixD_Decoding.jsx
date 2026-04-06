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
import LocalDecoder from '@/courses/coding-theory/simulators/LocalDecoder'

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

        <Example title="Decodificador local de Hadamard en accion" steps={[
          <p>
            <strong>Datos:</strong> Mensaje <TeX>{'x = 110'}</TeX> (en <TeX>{'\\mathbb{F}_2^3'}</TeX>).
            La codeword de Hadamard es <TeX>{'y = (\\langle x, r \\rangle)_{r \\in \\mathbb{F}_2^3}'}</TeX>, indexada por los 8 vectores de 3 bits.
            Queremos recuperar <TeX>{'x_0'}</TeX> (el primer bit, que vale <strong>1</strong>).
          </p>,
          <p>
            <strong>Paso 1:</strong> Elegir <TeX>{'r'}</TeX> al azar. Supongamos <TeX>{'r = 011'}</TeX>.{' '}
            Construimos <TeX>{"r' = r \\oplus e_0 = 011 \\oplus 100 = 111"}</TeX> (invertimos la coordenada 0).
          </p>,
          <p>
            <strong>Paso 2:</strong> Consultamos <TeX>{'y[011]'}</TeX> y <TeX>{'y[111]'}</TeX>.{' '}
            Calculamos: <TeX>{'y[011] = \\langle 110, 011 \\rangle = 1 \\cdot 0 + 1 \\cdot 1 + 0 \\cdot 1 = 1'}</TeX>.{' '}
            Y <TeX>{'y[111] = \\langle 110, 111 \\rangle = 1 \\cdot 1 + 1 \\cdot 1 + 0 \\cdot 1 = 0'}</TeX>.
          </p>,
          <p>
            <strong>Paso 3:</strong> Retornamos <TeX>{'y[011] \\oplus y[111] = 1 \\oplus 0 = 1'}</TeX>.{' '}
            Esto coincide con <TeX>{'x_0 = 1'}</TeX>. El decodificador recupero correctamente el bit usando solo <strong>2 consultas</strong>.
          </p>,
          <p>
            <strong>Por que funciona:</strong>{' '}
            <TeX>{'y[r] \\oplus y[r\'] = \\langle x, r \\rangle \\oplus \\langle x, r \\oplus e_0 \\rangle = \\langle x, r \\rangle \\oplus \\langle x, r \\rangle \\oplus \\langle x, e_0 \\rangle = x_0'}</TeX>.{' '}
            Los terminos <TeX>{'\\langle x, r \\rangle'}</TeX> se cancelan, dejando solo <TeX>{'x_0'}</TeX>.
          </p>,
        ]} />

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

        <Example title="Radio de Johnson para Hadamard">
          <p>
            Para el codigo de Hadamard con distancia relativa <TeX>{'\\delta = 1/2'}</TeX>, calculamos el radio de Johnson:
          </p>
          <p className="mt-2">
            <TeX block>{'\\rho_J = \\frac{1}{2}\\left(1 - \\sqrt{1 - 2\\delta}\\right) = \\frac{1}{2}\\left(1 - \\sqrt{1 - 2 \\cdot \\frac{1}{2}}\\right) = \\frac{1}{2}(1 - \\sqrt{0}) = \\frac{1}{2}'}</TeX>
          </p>
          <p className="mt-2">
            Comparando: el radio de decodificacion unica es <TeX>{'\\rho_u \\approx \\delta/2 = 1/4'}</TeX>, pero list decoding
            permite decodificar hasta radio <TeX>{'\\rho_J = 1/2'}</TeX> — el doble de errores, a cambio de obtener
            una lista (de tamano polinomial) de posibles mensajes en vez de uno solo.
          </p>
        </Example>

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

        <Example title="Test BLR de linealidad" steps={[
          <p>
            <strong>Setup:</strong> Sea <TeX>{'x = 11'}</TeX> (en <TeX>{'\\mathbb{F}_2^2'}</TeX>).
            La codeword de Hadamard es <TeX>{'y = (y[00], y[01], y[10], y[11]) = (0, 1, 1, 0)'}</TeX>,
            donde <TeX>{'y[r] = \\langle 11, r \\rangle'}</TeX>.
            El test BLR verifica linealidad: elige <TeX>{'r, s'}</TeX> al azar y chequea <TeX>{'y[r] \\oplus y[s] = y[r \\oplus s]'}</TeX>.
          </p>,
          <p>
            <strong>Paso 1:</strong> Elegimos <TeX>{'r = 01'}</TeX> y <TeX>{'s = 10'}</TeX>.{' '}
            Calculamos <TeX>{'r \\oplus s = 01 \\oplus 10 = 11'}</TeX>.
          </p>,
          <p>
            <strong>Paso 2:</strong> Consultamos 3 posiciones:{' '}
            <TeX>{'y[01] = 1'}</TeX>, <TeX>{'y[10] = 1'}</TeX>, <TeX>{'y[11] = 0'}</TeX>.
          </p>,
          <p>
            <strong>Paso 3:</strong> Verificamos: <TeX>{'y[01] \\oplus y[10] = 1 \\oplus 1 = 0 = y[11]'}</TeX>.{' '}
            El test <strong>acepta</strong>, lo cual es correcto porque <TeX>y</TeX> es una codeword valida de Hadamard.
            Para una codeword valida, el test siempre acepta (probabilidad 1).
          </p>,
          <p>
            <strong>Caso con error:</strong> Supongamos que <TeX>{'y[11]'}</TeX> se corrompe a 1, quedando <TeX>{"y' = (0, 1, 1, 1)"}</TeX>.
            Con <TeX>{'r = 01, s = 10'}</TeX>: <TeX>{"y'[01] \\oplus y'[10] = 1 \\oplus 1 = 0 \\ne 1 = y'[11]"}</TeX>.
            El test <strong>rechaza</strong>, detectando que <TeX>{"y'"}</TeX> no es lineal.
          </p>,
        ]} />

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
