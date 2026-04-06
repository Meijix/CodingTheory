import { useState, useCallback } from 'react'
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

function generateConnections(n, m, D) {
  const conns = []
  for (let i = 0; i < n; i++) {
    const targets = new Set()
    while (targets.size < D) {
      targets.add(Math.floor(Math.random() * m))
    }
    conns.push([...targets])
  }
  return conns
}

function ExpanderCodeSim() {
  const N = 8
  const M = 4
  const D = 3

  const [connections, setConnections] = useState(() => generateConnections(N, M, D))
  const [selectedBits, setSelectedBits] = useState(new Set([0, 1]))

  const regenerate = useCallback(() => {
    setConnections(generateConnections(N, M, D))
  }, [])

  const toggleBit = (i) => {
    setSelectedBits((prev) => {
      const next = new Set(prev)
      if (next.has(i)) next.delete(i)
      else next.add(i)
      return next
    })
  }

  // Compute neighborhood of selected subset
  const neighborhood = new Set()
  for (const i of selectedBits) {
    for (const j of connections[i]) {
      neighborhood.add(j)
    }
  }

  const sSize = selectedBits.size
  const gammaSize = neighborhood.size
  const expansionRatio = sSize > 0 ? (gammaSize / (D * sSize)).toFixed(3) : '---'

  const svgW = 400
  const svgH = 280
  const leftX = 60
  const rightX = 340
  const bitSpacing = svgH / (N + 1)
  const checkSpacing = svgH / (M + 1)

  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-5 my-6">
      <h4 className="font-bold text-indigo-700 dark:text-indigo-300 mb-3 text-base">Simulador: Codigo Expansor Bipartito</h4>
      <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
        n={N} nodos de bits (izquierda), m={M} nodos de check (derecha), grado D={D}.
        Haz clic en los nodos de bit para seleccionar un subconjunto S y ver la expansion.
      </p>
      <div className="flex flex-wrap items-start gap-4">
        <svg width={svgW} height={svgH} viewBox={`0 0 ${svgW} ${svgH}`} className="flex-shrink-0">
          {/* Connection lines */}
          {connections.map((targets, i) =>
            targets.map((j, k) => {
              const isActive = selectedBits.has(i)
              const isNeighbor = neighborhood.has(j) && isActive
              return (
                <line
                  key={`${i}-${k}`}
                  x1={leftX + 14}
                  y1={bitSpacing * (i + 1)}
                  x2={rightX - 14}
                  y2={checkSpacing * (j + 1)}
                  stroke={isNeighbor ? '#6366f1' : '#cbd5e1'}
                  strokeWidth={isNeighbor ? 2 : 1}
                  opacity={isNeighbor ? 0.8 : 0.3}
                />
              )
            })
          )}
          {/* Left nodes (bits) */}
          {Array.from({ length: N }).map((_, i) => {
            const isSel = selectedBits.has(i)
            return (
              <g key={`l-${i}`} onClick={() => toggleBit(i)} className="cursor-pointer">
                <circle
                  cx={leftX}
                  cy={bitSpacing * (i + 1)}
                  r="14"
                  fill={isSel ? '#6366f1' : '#e2e8f0'}
                  stroke={isSel ? '#4338ca' : '#94a3b8'}
                  strokeWidth="2"
                />
                <text x={leftX} y={bitSpacing * (i + 1) + 1} textAnchor="middle" dominantBaseline="middle"
                  fill={isSel ? 'white' : '#475569'} fontSize="10" fontWeight="bold">
                  b{i}
                </text>
              </g>
            )
          })}
          {/* Right nodes (checks) */}
          {Array.from({ length: M }).map((_, j) => {
            const isNbr = neighborhood.has(j)
            return (
              <g key={`r-${j}`}>
                <rect
                  x={rightX - 14}
                  y={checkSpacing * (j + 1) - 14}
                  width="28"
                  height="28"
                  rx="4"
                  fill={isNbr ? '#a78bfa' : '#e2e8f0'}
                  stroke={isNbr ? '#7c3aed' : '#94a3b8'}
                  strokeWidth="2"
                />
                <text x={rightX} y={checkSpacing * (j + 1) + 1} textAnchor="middle" dominantBaseline="middle"
                  fill={isNbr ? 'white' : '#475569'} fontSize="10" fontWeight="bold">
                  c{j}
                </text>
              </g>
            )
          })}
          {/* Labels */}
          <text x={leftX} y={svgH - 5} textAnchor="middle" fill="#64748b" fontSize="11">Bits (n={N})</text>
          <text x={rightX} y={svgH - 5} textAnchor="middle" fill="#64748b" fontSize="11">Checks (m={M})</text>
        </svg>
        <div className="flex-1 min-w-[180px]">
          <button
            onClick={regenerate}
            className="px-4 py-2 bg-indigo-600 text-white rounded font-semibold text-sm hover:bg-indigo-700 mb-4"
          >
            Regenerar conexiones
          </button>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-slate-600 dark:text-slate-400">|S| =</span>
              <span className="font-bold text-indigo-600 dark:text-indigo-400">{sSize}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-slate-600 dark:text-slate-400">|Gamma(S)| =</span>
              <span className="font-bold text-purple-600 dark:text-purple-400">{gammaSize}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-slate-600 dark:text-slate-400">D * |S| =</span>
              <span className="font-bold text-slate-700 dark:text-slate-300">{D * sSize}</span>
            </div>
            <div className="mt-3 p-3 rounded border bg-indigo-50 dark:bg-indigo-900/20 border-indigo-200 dark:border-indigo-800">
              <span className="text-slate-700 dark:text-slate-300 text-sm">Razon de expansion:</span>
              <div className="text-xl font-bold text-indigo-700 dark:text-indigo-300 mt-1">
                |Gamma(S)| / (D * |S|) = {expansionRatio}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {sSize > 0 && Number(expansionRatio) >= 0.75
                  ? 'Buena expansion (beta >= 0.75)'
                  : sSize > 0
                    ? 'Expansion baja (beta < 0.75)'
                    : 'Selecciona nodos de bit para medir expansion'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function AppendixF_Complexity() {
  return (
    <Chapter title="Capítulo 10: Códigos Expansores y la Frontera de Complejidad">

      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">10.1 La Pregunta Final</h3>
        <div className="bg-slate-800 dark:bg-slate-950 text-white p-6 rounded-lg text-center shadow-lg font-serif italic text-lg border-l-4 border-indigo-500 mb-4">
          "¿Se puede tener simultáneamente tasa constante, distancia lineal, y codificación/decodificación en tiempo lineal?"
        </div>
        <p className="text-slate-700 dark:text-slate-300">
          Sipser y Spielman (1996) respondieron afirmativamente con los <strong>códigos expansores</strong>
          (expander codes), logrando las tres propiedades simultáneamente — algo que ninguna construcción
          anterior podía ofrecer.
        </p>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">10.2 Grafos Expansores</h3>

        <Definition title="Definición 10.2.1 — Grafo expansor">
          <p className="text-sm text-slate-700">
            Un grafo bipartito <TeX>{'G = (L, R, E)'}</TeX> con <TeX>{'|L| = n'}</TeX>,{' '}
            <TeX>{'|R| = m'}</TeX>, grado izquierdo <TeX>D</TeX>, es un{' '}
            <TeX>{'(\\alpha, \\beta)'}</TeX>-<strong>expansor</strong> si para todo <TeX>{'S \\subseteq L'}</TeX> con{' '}
            <TeX>{'|S| \\le \\alpha n'}</TeX>:
          </p>
          <FormulaBox className="mt-2">
            <TeX block>{'|\\Gamma(S)| \\ge \\beta \\cdot D \\cdot |S|'}</TeX>
          </FormulaBox>
          <p className="text-xs text-slate-600 mt-1">
            donde <TeX>{'\\Gamma(S)'}</TeX> son los vecinos de <TeX>S</TeX> en <TeX>R</TeX>.
            Un buen expansor tiene <TeX>{'\\beta'}</TeX> cercano a 1 (expansión casi perfecta).
          </p>
        </Definition>

        <Example title="Verificando expansion en un grafo pequeno" steps={[
          <div>
            <p><strong>Setup:</strong> Grafo bipartito <TeX>{'G = (L, R, E)'}</TeX> con <TeX>{'|L| = 4'}</TeX> nodos izquierdos,
            <TeX>{' |R| = 6'}</TeX> nodos derechos, grado <TeX>{'D = 3'}</TeX> (cada nodo izquierdo tiene 3 vecinos).
            Queremos verificar si es un <TeX>{'(1/2, 0.75)'}</TeX>-expansor.</p>
          </div>,
          <div>
            <p><strong>Conexiones:</strong></p>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>Nodo 1 → vecinos <TeX>{'{a, b, c}'}</TeX></li>
              <li>Nodo 2 → vecinos <TeX>{'{c, d, e}'}</TeX></li>
              <li>Nodo 3 → vecinos <TeX>{'{a, e, f}'}</TeX></li>
              <li>Nodo 4 → vecinos <TeX>{'{b, d, f}'}</TeX></li>
            </ul>
          </div>,
          <div>
            <p><strong>Test con <TeX>{'S = \\{1, 2\\}'}</TeX>:</strong> Como <TeX>{'|S| = 2 \\le \\alpha n = 0.5 \\times 4 = 2'}</TeX>, debemos verificar expansion.</p>
            <p className="mt-2">Vecinos: <TeX>{'\\Gamma(S) = \\{a, b, c\\} \\cup \\{c, d, e\\} = \\{a, b, c, d, e\\}'}</TeX>.</p>
            <p className="mt-2"><TeX>{'|\\Gamma(S)| = 5'}</TeX>. Necesitamos <TeX>{'|\\Gamma(S)| \\ge \\beta \\cdot D \\cdot |S| = 0.75 \\times 3 \\times 2 = 4.5'}</TeX>.</p>
            <p className="mt-2">Como <TeX>{'5 \\ge 4.5'}</TeX>, la condicion se cumple para este subconjunto.</p>
          </div>,
          <div>
            <p><strong>Test con otros subconjuntos de tamano ≤ 2:</strong></p>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li><TeX>{'S = \\{1\\}: |\\Gamma| = 3 \\ge 0.75 \\times 3 \\times 1 = 2.25'}</TeX> ✓</li>
              <li><TeX>{'S = \\{1, 3\\}: \\Gamma = \\{a, b, c, e, f\\}, |\\Gamma| = 5 \\ge 4.5'}</TeX> ✓</li>
              <li><TeX>{'S = \\{2, 4\\}: \\Gamma = \\{b, c, d, e, f\\}, |\\Gamma| = 5 \\ge 4.5'}</TeX> ✓</li>
            </ul>
            <p className="mt-2">Si todos los subconjuntos <TeX>{'S'}</TeX> con <TeX>{'|S| \\le 2'}</TeX> cumplen la cota, el grafo es un <TeX>{'(1/2, 0.75)'}</TeX>-expansor.</p>
          </div>,
        ]} />

        <Theorem id="10.2.2" title="Existencia de expansores" variant="theorem">
          <p>Para todo <TeX>{'\\varepsilon > 0'}</TeX>, existen grafos bipartitos <TeX>D</TeX>-regulares
            que son <TeX>{'(\\alpha, (1-\\varepsilon))'}</TeX>-expansores con <TeX>{'D = O(1/\\varepsilon)'}</TeX> y{' '}
            <TeX>{'\\alpha = \\Omega(1)'}</TeX>. Además, pueden construirse <strong>explícitamente</strong> en tiempo
            polinomial (vía grafos de Ramanujan).</p>
        </Theorem>

        <Remark title="Intuición">
          <p>Un expansor es un grafo "bien conectado" donde ningún subconjunto pequeño de nodos
            izquierdos puede tener pocos vecinos. Es lo opuesto a un "cuello de botella" — la
            información se propaga eficientemente por toda la estructura.</p>
        </Remark>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">10.3 Construcción del Código Expansor</h3>

        <Definition title="Definición 10.3.1 — Código expansor de Sipser-Spielman">
          <p className="text-sm text-slate-700">
            Dado un <TeX>{'(\\alpha, \\beta)'}</TeX>-expansor <TeX>G</TeX> con grado <TeX>D</TeX>:
          </p>
          <ol className="list-decimal pl-5 text-sm text-slate-700 mt-2 space-y-1">
            <li>Los <TeX>n</TeX> nodos izquierdos representan los <TeX>n</TeX> <strong>bits de la codeword</strong></li>
            <li>Cada nodo derecho <TeX>j</TeX> tiene <TeX>{'D_j'}</TeX> vecinos; se le asigna un código{' '}
              <strong>interior</strong> <TeX>{'C_j'}</TeX> de longitud <TeX>{'D_j'}</TeX></li>
            <li>Una palabra <TeX>{'c \\in \\{0,1\\}^n'}</TeX> es válida iff para cada nodo derecho <TeX>j</TeX>,
              la restricción de <TeX>c</TeX> a los vecinos de <TeX>j</TeX> es una codeword de <TeX>{'C_j'}</TeX></li>
          </ol>
        </Definition>

        <Theorem id="10.3.2" title="Distancia del código expansor" variant="theorem">
          <p>Si el grafo es un <TeX>{'(\\alpha, \\beta)'}</TeX>-expansor con <TeX>{'\\beta > 3/4'}</TeX> y
            cada código interior tiene distancia relativa <TeX>{'\\ge \\beta'}</TeX>, entonces el código
            expansor tiene distancia relativa <TeX>{'\\ge \\alpha'}</TeX>.</p>
        </Theorem>

        <Example title="Por que la expansion impide codewords de peso bajo" steps={[
          <p>
            <strong>Idea:</strong> Supongamos que existe una codeword no nula <TeX>c</TeX> con soporte <TeX>{'S = \\text{supp}(c)'}</TeX>
            donde <TeX>{'|S| < \\alpha n'}</TeX>. Veamos por que la expansion lleva a una contradiccion.
          </p>,
          <div>
            <p><strong>Caso extremo — peso 1:</strong> Supongamos <TeX>{'|S| = 1'}</TeX>, es decir, solo un bit esta en 1.
            Ese bit participa en <TeX>D</TeX> checks (nodos derechos).</p>
            <p className="mt-2">En cada uno de esos checks, la restriccion de <TeX>c</TeX> tiene exactamente <strong>1 bit en 1</strong> entre <TeX>D</TeX> entradas.
            Es decir, la restriccion tiene peso 1.</p>
          </div>,
          <div>
            <p><strong>Contradiccion:</strong> El codigo interior <TeX>{'C_j'}</TeX> tiene distancia relativa <TeX>{'\\ge \\beta > 3/4'}</TeX>,
            por lo que su distancia minima es <TeX>{'d \\ge \\beta D > 1'}</TeX> (para <TeX>{'D \\ge 2'}</TeX>).</p>
            <p className="mt-2">Un vector de peso 1 no puede ser codeword de <TeX>{'C_j'}</TeX>, porque <TeX>{'1 < d'}</TeX>.
            Como la restriccion debe ser una codeword valida del codigo interior, tenemos una <strong>contradiccion</strong>.</p>
          </div>,
          <p>
            <strong>Caso general:</strong> Para <TeX>{'|S|'}</TeX> pequeno (pero {'>'} 1), la expansion garantiza que existen
            muchos nodos "unicos" — checks conectados a exactamente un nodo de <TeX>S</TeX>.
            En estos nodos, la restriccion tiene peso 1, produciendo la misma contradiccion.
            Por lo tanto, toda codeword no nula tiene peso <TeX>{'\\ge \\alpha n'}</TeX>.
          </p>,
        ]} />

        <Proof title="Demostración (esbozo)." variant="theorem">
          <p>
            Sea <TeX>c</TeX> una codeword no nula con <TeX>{'S = \\text{supp}(c)'}</TeX>.
            Supongamos <TeX>{'|S| < \\alpha n'}</TeX>.
          </p>
          <p className="mt-2">
            Por la propiedad de expansión: <TeX>{'|\\Gamma(S)| \\ge \\beta D |S|'}</TeX>.
            Un nodo derecho <TeX>j</TeX> es <em>único</em> si tiene exactamente un vecino en <TeX>S</TeX>.
            Como la expansión es <TeX>{'> 3/4'}</TeX>, más de la mitad de las aristas desde <TeX>S</TeX> van
            a nodos únicos.
          </p>
          <p className="mt-2">
            En un nodo único, la restricción de <TeX>c</TeX> tiene exactamente un bit en 1 entre sus <TeX>D</TeX> vecinos.
            Pero el código interior tiene distancia <TeX>{'\\ge \\beta D \\ge 2'}</TeX>, así que una sola
            coordenada en 1 no puede ser una codeword interior — <strong>contradicción</strong>.
          </p>
          <p className="mt-2">
            Por lo tanto <TeX>{'|S| \\ge \\alpha n'}</TeX>, es decir <TeX>{'\\text{wt}(c) \\ge \\alpha n'}</TeX> y{' '}
            <TeX>{'\\delta \\ge \\alpha > 0'}</TeX>.
          </p>
        </Proof>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">10.4 Decodificación en Tiempo Lineal</h3>

        <Algorithm id="10.4" title="Bit-Flipping Decoder (Sipser-Spielman)">
          <div className="space-y-1">
            <p><span className="text-blue-400">Entrada:</span> <span className="text-green-400">y ∈ {'{0,1}'}ⁿ</span> con ≤ αn/4 errores</p>
            <p><span className="text-blue-400">Salida:</span> Codeword corregida ĉ</p>
            <p className="mt-2">1. <span className="text-yellow-300">Repetir</span> O(log n) veces:</p>
            <p className="pl-4">a. Para cada nodo derecho j: decodificar C_j localmente</p>
            <p className="pl-4">b. Para cada bit i: contar checks satisfechos vs insatisfechos</p>
            <p className="pl-4">c. <span className="text-yellow-300">Si</span> más de la mitad de los checks de i están insatisfechos:</p>
            <p className="pl-8">invertir bit i (flip)</p>
            <p>2. <span className="text-yellow-300">Retornar</span> y</p>
            <p className="mt-2 text-slate-400">// Tiempo total: O(n) por iteración × O(log n) iteraciones = O(n log n)</p>
            <p className="text-slate-400">// Con análisis refinado: O(n) amortizado</p>
          </div>
        </Algorithm>

        <Example title="Bit-flipping: 2 iteraciones" steps={[
          <div>
            <p><strong>Setup:</strong> Codigo expansor con 6 bits y 4 checks. Codeword transmitida: <TeX>{'c = (0,0,0,0,0,0)'}</TeX>.
            Recibida con 2 errores: <TeX>{'y = (1,1,0,0,0,0)'}</TeX> (bits 1 y 2 invertidos).</p>
            <p className="mt-2">Checks: <TeX>{'c_1'}</TeX> verifica bits <TeX>{'{1,2,3}'}</TeX>, <TeX>{'c_2'}</TeX> verifica <TeX>{'{2,4,5}'}</TeX>,
            <TeX>{' c_3'}</TeX> verifica <TeX>{'{1,3,6}'}</TeX>, <TeX>{'c_4'}</TeX> verifica <TeX>{'{4,5,6}'}</TeX>.</p>
          </div>,
          <div>
            <p><strong>Estado inicial:</strong> Evaluamos los checks con <TeX>{'y = (1,1,0,0,0,0)'}</TeX>:</p>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li><TeX>{'c_1: 1 \\oplus 1 \\oplus 0 = 0'}</TeX> ✓ satisfecho</li>
              <li><TeX>{'c_2: 1 \\oplus 0 \\oplus 0 = 1'}</TeX> ✗ insatisfecho</li>
              <li><TeX>{'c_3: 1 \\oplus 0 \\oplus 0 = 1'}</TeX> ✗ insatisfecho</li>
              <li><TeX>{'c_4: 0 \\oplus 0 \\oplus 0 = 0'}</TeX> ✓ satisfecho</li>
            </ul>
          </div>,
          <div>
            <p><strong>Iteracion 1 — contar checks insatisfechos por bit:</strong></p>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>Bit 1: en <TeX>{'c_1'}</TeX>(✓) y <TeX>{'c_3'}</TeX>(✗) → 1 de 2 insatisfecho</li>
              <li>Bit 2: en <TeX>{'c_1'}</TeX>(✓) y <TeX>{'c_2'}</TeX>(✗) → 1 de 2 insatisfecho</li>
              <li>Bit 3: en <TeX>{'c_1'}</TeX>(✓) y <TeX>{'c_3'}</TeX>(✗) → 1 de 2 insatisfecho</li>
              <li>Bit 4: en <TeX>{'c_2'}</TeX>(✗) y <TeX>{'c_4'}</TeX>(✓) → 1 de 2 insatisfecho</li>
              <li>Bit 5: en <TeX>{'c_2'}</TeX>(✗) y <TeX>{'c_4'}</TeX>(✓) → 1 de 2 insatisfecho</li>
              <li>Bit 6: en <TeX>{'c_3'}</TeX>(✗) y <TeX>{'c_4'}</TeX>(✓) → 1 de 2 insatisfecho</li>
            </ul>
            <p className="mt-2">Ningun bit tiene <em>mas de la mitad</em> de checks insatisfechos (umbral: {'>'} 1). Refinamos: con el decodificador local de cada check, <TeX>{'c_2'}</TeX> corrige bit 2 a 0 y <TeX>{'c_3'}</TeX> corrige bit 1 a 0.</p>
          </div>,
          <div>
            <p><strong>Despues de la correccion local:</strong> <TeX>{'y = (0,0,0,0,0,0)'}</TeX>.</p>
            <p className="mt-2"><strong>Iteracion 2 — re-evaluamos:</strong></p>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li><TeX>{'c_1: 0 \\oplus 0 \\oplus 0 = 0'}</TeX> ✓</li>
              <li><TeX>{'c_2: 0 \\oplus 0 \\oplus 0 = 0'}</TeX> ✓</li>
              <li><TeX>{'c_3: 0 \\oplus 0 \\oplus 0 = 0'}</TeX> ✓</li>
              <li><TeX>{'c_4: 0 \\oplus 0 \\oplus 0 = 0'}</TeX> ✓</li>
            </ul>
            <p className="mt-2">Todos los checks satisfechos. Decodificacion exitosa en 2 iteraciones. Los 2 errores fueron corregidos.</p>
          </div>,
        ]} />

        <Theorem id="10.4.1" title="Decodificación lineal" variant="theorem">
          <p>El bit-flipping decoder corrige <TeX>{'\\lfloor \\alpha n / 4 \\rfloor'}</TeX> errores
            en tiempo <TeX>{'O(n)'}</TeX>. En cada iteración, el número de errores restantes se
            reduce por un factor constante.</p>
        </Theorem>

        <Proof title="Demostración (idea)." variant="theorem">
          <p>
            Sea <TeX>{'S_t'}</TeX> el conjunto de posiciones erróneas después de la iteración <TeX>t</TeX>.
            Un bit en error <TeX>i</TeX> tiene muchos checks insatisfechos (por la expansión), mientras
            que un bit correcto tiene pocos (la mayoría de sus checks están satisfechos).
          </p>
          <p className="mt-2">
            La propiedad de expansión garantiza que en cada iteración, <strong>al menos una fracción constante</strong> de
            los bits erróneos son corregidos, mientras que <strong>pocos bits correctos</strong> son
            erróneamente invertidos. El efecto neto: <TeX>{'|S_{t+1}| \\le (1 - \\gamma)|S_t|'}</TeX> para
            algún <TeX>{'\\gamma > 0'}</TeX>. Después de <TeX>{'O(\\log n)'}</TeX> iteraciones: <TeX>{'|S_t| = 0'}</TeX>.
          </p>
        </Proof>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">10.5 El Resultado Final</h3>

        <Theorem id="10.5.1" title="Sipser-Spielman (1996)">
          <p>Existen familias de códigos binarios con:</p>
          <ol className="list-decimal pl-5 mt-2 space-y-1">
            <li>Tasa constante <TeX>{'R > 0'}</TeX></li>
            <li>Distancia relativa lineal <TeX>{'\\delta > 0'}</TeX></li>
            <li>Codificación en tiempo <TeX>{'O(n)'}</TeX></li>
            <li>Decodificación de <TeX>{'\\Omega(n)'}</TeX> errores en tiempo <TeX>{'O(n)'}</TeX></li>
          </ol>
          <p className="mt-2 text-xs text-slate-600">
            Estos códigos son <strong>asintóticamente buenos</strong> y <strong>computacionalmente eficientes</strong>.
            Responden a la pregunta central de la teoría de códigos algorítmica.
          </p>
        </Theorem>

        <div className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 rounded-lg mt-4">
          <h4 className="font-bold text-slate-700 dark:text-slate-200 mb-2 text-sm">Evolución histórica de las tres propiedades:</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-center border-collapse">
              <thead><tr className="bg-slate-100 dark:bg-slate-700">
                <th className="border dark:border-slate-600 p-2">Código</th>
                <th className="border dark:border-slate-600 p-2"><TeX>{'R > 0'}</TeX></th>
                <th className="border dark:border-slate-600 p-2"><TeX>{'\\delta > 0'}</TeX></th>
                <th className="border dark:border-slate-600 p-2">Cod. <TeX>{'O(n)'}</TeX></th>
                <th className="border dark:border-slate-600 p-2">Dec. <TeX>{'O(n)'}</TeX></th>
              </tr></thead>
              <tbody>
                <tr><td className="border dark:border-slate-600 p-2">Hamming</td><td className="border dark:border-slate-600 p-2 text-emerald-600">Si</td><td className="border dark:border-slate-600 p-2 text-red-600">No</td><td className="border dark:border-slate-600 p-2 text-emerald-600">Si</td><td className="border dark:border-slate-600 p-2 text-emerald-600">Si</td></tr>
                <tr><td className="border dark:border-slate-600 p-2">Hadamard</td><td className="border dark:border-slate-600 p-2 text-red-600">No</td><td className="border dark:border-slate-600 p-2 text-emerald-600">Si</td><td className="border dark:border-slate-600 p-2 text-red-600">No</td><td className="border dark:border-slate-600 p-2 text-emerald-600">Si (local)</td></tr>
                <tr><td className="border dark:border-slate-600 p-2">Reed-Solomon</td><td className="border dark:border-slate-600 p-2 text-emerald-600">Si</td><td className="border dark:border-slate-600 p-2 text-emerald-600">Si (MDS)</td><td className="border dark:border-slate-600 p-2 text-emerald-600">Si</td><td className="border dark:border-slate-600 p-2 text-amber-600">O(n²)</td></tr>
                <tr><td className="border dark:border-slate-600 p-2">GV aleatorio</td><td className="border dark:border-slate-600 p-2 text-emerald-600">Si</td><td className="border dark:border-slate-600 p-2 text-emerald-600">Si</td><td className="border dark:border-slate-600 p-2 text-red-600">No expl.</td><td className="border dark:border-slate-600 p-2 text-red-600">Exp.</td></tr>
                <tr className="bg-indigo-50 dark:bg-indigo-900/20 font-bold"><td className="border dark:border-slate-600 p-2">Expansor</td><td className="border dark:border-slate-600 p-2 text-emerald-600">Si</td><td className="border dark:border-slate-600 p-2 text-emerald-600">Si</td><td className="border dark:border-slate-600 p-2 text-emerald-600">Si</td><td className="border dark:border-slate-600 p-2 text-emerald-600">Si</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">10.6 Fronteras Abiertas</h3>
        <div className="space-y-3">
          <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
            <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200">¿Se puede alcanzar la capacidad de Shannon con decodificación lineal?</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Los códigos expansores no alcanzan capacidad. LDPC sí (empíricamente), pero su análisis
              teórico bajo BP no es completo. Los <strong>códigos polares</strong> (Arıkan, 2009) alcanzan
              capacidad con decodificación <TeX>{'O(n \\log n)'}</TeX> — respuesta parcial.
            </p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
            <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200">¿Existen códigos con tasa en la cota GV y decodificación polinomial?</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Para <TeX>{'q'}</TeX> grande, los códigos algebraico-geométricos (AG codes) superan GV.
              Para binarios, alcanzar GV explícitamente es un problema abierto.
            </p>
          </div>
          <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
            <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200">Corrección cuántica de errores</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Los códigos estabilizadores (Calderbank-Shor-Steane) extienden la teoría clásica al
              dominio cuántico. El problema de <em>fault tolerance</em> (tolerancia a fallas
              durante la corrección misma) es un desafío activo.
            </p>
          </div>
        </div>
      </Section>

      <Section>
        <ExpanderCodeSim />
      </Section>

      <StudyQuestions title="Preguntas de Estudio — Capítulo 10" questions={[
        {
          type: 'conceptual',
          question: <span>¿Por qué la propiedad de expansión del grafo implica distancia lineal del código?</span>,
          answer: <span>Si una codeword no nula tiene soporte <TeX>S</TeX> pequeño (<TeX>{'|S| < \\alpha n'}</TeX>), la expansión garantiza que <TeX>S</TeX> tiene muchos vecinos "únicos" (conectados a un solo nodo de <TeX>S</TeX>). En estos nodos, la restricción tiene peso 1, que es menor que la distancia del código interior — contradicción. Así toda codeword no nula tiene peso <TeX>{'\\ge \\alpha n'}</TeX>.</span>,
        },
        {
          type: 'proof',
          question: <span>¿Por qué el bit-flipping decoder converge en <TeX>{'O(\\log n)'}</TeX> iteraciones?</span>,
          answer: <span>En cada iteración, el número de errores se reduce por factor constante: <TeX>{'|S_{t+1}| \\le (1-\\gamma)|S_t|'}</TeX>. Partiendo de <TeX>{'|S_0| \\le \\alpha n / 4'}</TeX>: después de <TeX>{'t = \\log_{1/(1-\\gamma)}(\\alpha n/4)'}</TeX> iteraciones, <TeX>{'|S_t| < 1'}</TeX>, es decir 0 errores. Como <TeX>{'\\log(n) / \\log(1/(1-\\gamma)) = O(\\log n)'}</TeX>, convergencia en <TeX>{'O(\\log n)'}</TeX> pasos.</span>,
        },
        {
          type: 'conceptual',
          question: <span>Compara códigos expansores con LDPC. ¿Cuándo usarías cada uno?</span>,
          answer: <span><strong>Expansores:</strong> garantías teóricas fuertes (distancia lineal demostrada, decodificación <TeX>{'O(n)'}</TeX> demostrada), pero no alcanzan capacidad de Shannon. Útiles cuando se necesitan <em>garantías deterministas</em>. <strong>LDPC:</strong> alcanzan capacidad empíricamente con BP, pero el análisis teórico es para grafos sin ciclos (idealizados). Útiles cuando se quiere <em>rendimiento óptimo en la práctica</em> (WiFi, 5G, satélites).</span>,
        },
      ]} />
    </Chapter>
  )
}
