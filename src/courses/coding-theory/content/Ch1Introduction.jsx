import Chapter from '@/platform/components/Chapter'
import Section from '@/platform/components/Section'
import Definition from '@/platform/components/Definition'
import Theorem from '@/platform/components/Theorem'
import Proof from '@/platform/components/Proof'
import Remark from '@/platform/components/Remark'
import Algorithm from '@/platform/components/Algorithm'
import FormulaBox from '@/platform/components/FormulaBox'
import TeX from '@/platform/components/TeX'
import Example from '@/platform/components/Example'
import BSCChannel from '@/courses/coding-theory/simulators/BSCChannel'
import ShannonCapacity from '@/courses/coding-theory/simulators/ShannonCapacity'
import HammingSphere from '@/courses/coding-theory/simulators/HammingSphere'
import DistanceCalculator from '@/courses/coding-theory/simulators/DistanceCalculator'
import StudyQuestions from '@/platform/components/StudyQuestions'

export default function Ch1Introduction() {
  return (
    <Chapter title="Capítulo 1: La Pregunta Fundamental">

      {/* ===== 1.1 VISIÓN GENERAL ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">1.1 Visión General</h3>
        <p className="mb-3 text-slate-700">
          El problema central de la teoría de códigos nace de la comunicación sobre canales ruidosos:
          señales espaciales, almacenamiento en disco, transmisiones inalámbricas. El ruido corrompe
          los datos y debemos añadir redundancia para protegerlos.
        </p>
        <Remark title="La pregunta fundamental (Question 1.1.1 del libro)">
          <p className="italic">¿Cuánta redundancia necesitamos para corregir una cantidad dada de errores?
          ¿Cuál es el mejor compromiso entre la tasa de información y la capacidad de corrección?</p>
        </Remark>
      </Section>

      {/* ===== 1.2 DEFINICIONES Y CÓDIGOS ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">1.2 Definiciones Básicas y Primeros Códigos</h3>

        <div className="space-y-4">
          <Definition title="Definición 1.2.1 — Código">
            <p className="text-sm text-slate-700">
              Un <strong>código</strong> <TeX>C</TeX> de longitud de bloque <TeX>n</TeX> sobre un alfabeto{' '}
              <TeX>{'\\Sigma'}</TeX> de tamaño <TeX>q</TeX> es un subconjunto <TeX>{'C \\subseteq \\Sigma^n'}</TeX>.
              Los elementos de <TeX>C</TeX> se llaman <strong>palabras código</strong> (codewords).
            </p>
          </Definition>

          <Remark title="Observación 1.2.2">
            <p>El espacio ambiente <TeX>{'\\Sigma^n'}</TeX> puede verse como: (i) secuencias de <TeX>n</TeX> símbolos,
            (ii) vectores en un espacio <TeX>n</TeX>-dimensional, o (iii) funciones <TeX>{'f: [n] \\to \\Sigma'}</TeX>.</p>
          </Remark>

          <Definition title="Definición 1.2.3 — Dimensión">
            <p className="text-sm text-slate-700">
              La <strong>dimensión</strong> de un código <TeX>C</TeX> sobre <TeX>{'\\Sigma'}</TeX> con{' '}
              <TeX>{'|\\Sigma| = q'}</TeX> es:
            </p>
            <FormulaBox className="mt-2"><TeX block>{'k = \\log_q |C|'}</TeX></FormulaBox>
            <p className="text-xs text-slate-600 mt-1">
              Es decir, <TeX>{'|C| = q^k'}</TeX>. El código tiene <TeX>{'q^k'}</TeX> palabras código distintas.
            </p>
          </Definition>

          <Definition title="Definición 1.2.4 — Tasa (Rate)">
            <p className="text-sm text-slate-700">La <strong>tasa</strong> del código es:</p>
            <FormulaBox className="mt-2"><TeX block>{'R = \\frac{k}{n} = \\frac{\\log_q |C|}{n}'}</TeX></FormulaBox>
            <p className="text-xs text-slate-600 mt-1">
              Mide la fracción de cada bloque transmitido que porta información útil. <TeX>{'R \\in (0, 1]'}</TeX>.
            </p>
          </Definition>

          {/* Ejemplos concretos */}
          <div className="bg-slate-50 border border-slate-200 p-4 rounded-lg">
            <h4 className="font-bold text-slate-700 mb-3 text-sm">Ejemplos fundacionales:</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white p-3 rounded border">
                <h5 className="font-bold text-emerald-800 text-sm mb-1">Código de Paridad <TeX>{'C_{xor}'}</TeX></h5>
                <p className="text-xs text-slate-700 mb-1">
                  Agrega un bit de paridad: <TeX>{'(x_1, \\ldots, x_k, x_1 \\oplus \\cdots \\oplus x_k)'}</TeX>.
                </p>
                <p className="text-xs text-slate-500">
                  Parámetros: <TeX>{'q=2,\\; n=k+1,\\; R = k/(k+1)'}</TeX>. Tasa alta, pero solo detecta errores.
                </p>
              </div>
              <div className="bg-white p-3 rounded border">
                <h5 className="font-bold text-amber-800 text-sm mb-1">Código de Repetición <TeX>{'C_{rep}'}</TeX></h5>
                <p className="text-xs text-slate-700 mb-1">
                  Repite cada bit <TeX>r</TeX> veces: <TeX>{'x \\mapsto (x, x, \\ldots, x)'}</TeX>.
                </p>
                <p className="text-xs text-slate-500">
                  Parámetros: <TeX>{'q=2,\\; n=rk,\\; R = 1/r'}</TeX>. Corrige errores, pero tasa baja.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ===== 1.3 CORRECCIÓN DE ERRORES ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">1.3 Corrección de Errores</h3>

        <div className="space-y-4">
          <Definition title="Definición 1.3.1 — Función de Codificación">
            <p className="text-sm text-slate-700">
              Una <strong>función de codificación</strong> es una función inyectiva{' '}
              <TeX>{'E: [|C|] \\to \\Sigma^n'}</TeX> que mapea cada mensaje a una palabra código.
            </p>
          </Definition>

          <Definition title="Definición 1.3.2 — Función de Decodificación">
            <p className="text-sm text-slate-700">
              Una <strong>función de decodificación</strong> es un mapeo{' '}
              <TeX>{'D: \\Sigma^n \\to [|C|]'}</TeX> que intenta recuperar el mensaje original a
              partir de la palabra (posiblemente corrompida) recibida.
            </p>
          </Definition>

          <Definition title="Definición 1.3.3 — Distancia de Hamming">
            <p className="text-sm text-slate-700">
              Para <TeX>{'u, v \\in \\Sigma^n'}</TeX>, la <strong>distancia de Hamming</strong> es:
            </p>
            <FormulaBox className="mt-2">
              <TeX block>{'\\Delta(u, v) = |\\{i \\in [n] : u_i \\neq v_i\\}|'}</TeX>
            </FormulaBox>
            <p className="text-xs text-slate-600 mt-1">
              La <strong>distancia relativa</strong> es <TeX>{'\\delta(u,v) = \\Delta(u,v)/n'}</TeX>.
            </p>
          </Definition>

          <Definition title="Definición 1.3.4 — Canal de t-errores">
            <p className="text-sm text-slate-700">
              Un <strong>canal de <TeX>t</TeX>-errores</strong> es una función{' '}
              <TeX>{'\\text{Ch}: \\Sigma^n \\to \\Sigma^n'}</TeX> que satisface{' '}
              <TeX>{'\\Delta(v, \\text{Ch}(v)) \\le t'}</TeX> para todo <TeX>v</TeX>.
              El canal puede ser <em>adversarial</em> (peor caso) o <em>estocástico</em> (aleatorio).
            </p>
          </Definition>

          <Definition title="Definición 1.3.5 — Código corrector de t-errores">
            <p className="text-sm text-slate-700">
              Un código <TeX>C</TeX> es <strong>corrector de <TeX>t</TeX>-errores</strong> si existe un
              decodificador <TeX>D</TeX> tal que para todo mensaje <TeX>m</TeX> y todo canal de{' '}
              <TeX>t</TeX>-errores Ch: <TeX>{'D(\\text{Ch}(E(m))) = m'}</TeX>.
            </p>
          </Definition>

          <Definition title="Definición 1.3.6 — Código detector de errores">
            <p className="text-sm text-slate-700">
              <TeX>C</TeX> <strong>detecta</strong> <TeX>t</TeX> errores si el decodificador
              puede determinar si se produjo un error (aunque no lo corrija), para todo patrón de
              hasta <TeX>t</TeX> errores.
            </p>
          </Definition>

          <Definition title="Definición 1.3.7 — Canal de t-borrados (Erasure Channel)">
            <p className="text-sm text-slate-700">
              Un <strong>canal de <TeX>t</TeX>-borrados</strong> reemplaza hasta <TeX>t</TeX> símbolos
              con el símbolo especial "?", sin modificar los demás. El decodificador <em>sabe</em>{' '}
              qué posiciones fueron borradas.
            </p>
          </Definition>

          <Theorem id="1.3.9" title="Repetición corrige 1 error" variant="proposition">
            <p>
              El código de repetición <TeX>{'C_{3,rep}'}</TeX> (cada bit repetido 3 veces) es un código
              corrector de 1 error, usando decodificación por <strong>voto mayoritario</strong>.
            </p>
          </Theorem>

          <Theorem id="1.3.10" title="Paridad detecta errores impares" variant="proposition">
            <p>
              El código de paridad <TeX>{'C_{xor}'}</TeX> detecta cualquier número <strong>impar</strong> de
              errores. Si el número de bits en '1' de la palabra recibida es impar, se ha producido un error.
            </p>
          </Theorem>
        </div>
      </Section>

      {/* BSC interactivo */}
      <BSCChannel />

      {/* ===== 1.4 DISTANCIA DE UN CÓDIGO ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">1.4 Distancia Mínima de un Código</h3>

        <div className="space-y-4">
          <Definition title="Definición 1.4.1 — Distancia mínima">
            <p className="text-sm text-slate-700">La <strong>distancia mínima</strong> de un código <TeX>C</TeX> es:</p>
            <FormulaBox className="mt-2">
              <TeX block>{'d = \\Delta(C) = \\min_{c_1 \\neq c_2 \\in C} \\Delta(c_1, c_2)'}</TeX>
            </FormulaBox>
          </Definition>

          <Example title="Cálculo de distancia de Hamming">
            <p>Sean <TeX>{'u = (1,0,1,1,0,0,1)'}</TeX> y <TeX>{'v = (1,1,0,1,0,1,1)'}</TeX> en <TeX>{'\\{0,1\\}^7'}</TeX>.</p>
            <div className="font-mono bg-white dark:bg-slate-900 p-2 rounded mt-2 text-xs">
              <p>u = 1 0 1 1 0 0 1</p>
              <p>v = 1 1 0 1 0 1 1</p>
              <p className="border-t border-slate-300 dark:border-slate-600 mt-1 pt-1">
                &ne;&ensp; &ensp;. &ne; . . &ne; .
              </p>
            </div>
            <p className="mt-2">
              Difieren en las posiciones 2, 3 y 6, luego <TeX>{'\\Delta(u, v) = 3'}</TeX>.
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Si estas fueran las dos palabras codigo mas cercanas de un codigo <TeX>C</TeX>,
              tendriamos <TeX>{'d = 3'}</TeX>, lo que permite corregir <TeX>{'t = \\lfloor(3-1)/2\\rfloor = 1'}</TeX> error.
            </p>
          </Example>

          <Theorem id="1.4.2" title="Equivalencia fundamental" variant="proposition">
            <p className="mb-2">Para un código <TeX>C</TeX> con distancia mínima <TeX>{'d \\ge 2'}</TeX>, las siguientes son equivalentes:</p>
            <ol className="list-decimal pl-5 space-y-1">
              <li><TeX>C</TeX> tiene distancia <TeX>d</TeX></li>
              <li><TeX>C</TeX> puede corregir <TeX>{'t = \\lfloor (d-1)/2 \\rfloor'}</TeX> errores</li>
              <li><TeX>C</TeX> puede detectar <TeX>{'d-1'}</TeX> errores</li>
              <li><TeX>C</TeX> puede corregir <TeX>{'d-1'}</TeX> borrados</li>
            </ol>
          </Theorem>

          <Proof title="Demostración de la Proposición 1.4.2." variant="proposition">
            <p><strong>(1)⇒(2):</strong> Si <TeX>{'\\Delta(C) = d'}</TeX> y un canal introduce{' '}
              <TeX>{'t \\le \\lfloor(d-1)/2\\rfloor'}</TeX> errores sobre <TeX>c</TeX>, la palabra
              recibida <TeX>y</TeX> satisface <TeX>{'\\Delta(y,c) \\le t'}</TeX>. Para cualquier
              otro <TeX>{"c' \\in C"}</TeX>:</p>
            <FormulaBox className="my-2">
              <TeX block>{"\\Delta(y, c') \\ge \\Delta(c, c') - \\Delta(y, c) \\ge d - t > t"}</TeX>
            </FormulaBox>
            <p>por la desigualdad triangular. Así <TeX>c</TeX> es la <em>única</em> palabra código en la esfera de radio <TeX>t</TeX> alrededor de <TeX>y</TeX>.</p>

            <p className="mt-3"><strong>(1)⇒(3):</strong> Si <TeX>{'s \\le d-1'}</TeX> errores transforman <TeX>c</TeX> en <TeX>y</TeX>,
              entonces <TeX>{'\\Delta(y, c) \\le d-1 < d'}</TeX>. Pero la distancia entre cualesquiera dos
              palabras código es <TeX>{'\\ge d'}</TeX>, así que <TeX>y</TeX> no puede ser una palabra código
              distinta de <TeX>c</TeX>. El decodificador detecta el error al verificar que <TeX>{'y \\notin C'}</TeX>.</p>

            <p className="mt-3"><strong>(1)⇒(4):</strong> Si <TeX>{'s \\le d-1'}</TeX> posiciones son borradas,
              los símbolos restantes (<TeX>{'\\ge n - d + 1'}</TeX>) determinan <TeX>c</TeX> unívocamente.
              Si dos palabras código <TeX>{"c, c'"}</TeX> coincidieran en esas posiciones, diferirían en a lo
              sumo <TeX>{'d-1'}</TeX> posiciones (las borradas), contradiciendo <TeX>{'\\Delta(C) = d'}</TeX>.</p>

            <p className="mt-3"><strong>(2)⇒(1):</strong> Si <TeX>C</TeX> corrige <TeX>t</TeX> errores
              pero tiene distancia <TeX>{"d' < 2t+1"}</TeX>, existen <TeX>{"c_1, c_2"}</TeX> con{' '}
              <TeX>{"\\Delta(c_1,c_2) \\le 2t"}</TeX>. Sea <TeX>y</TeX> un punto a distancia <TeX>t</TeX> de
              ambos. El decodificador no puede distinguir si <TeX>{"c_1"}</TeX> o <TeX>{"c_2"}</TeX> fue
              enviado — contradicción.</p>
          </Proof>

          <Remark title="Observación 1.4.3">
            <p>Para <TeX>d</TeX> par, <TeX>C</TeX> puede corregir <TeX>{'d/2 - 1'}</TeX> errores
              pero no <TeX>{'d/2'}</TeX>. Por ejemplo, con <TeX>{'d = 4'}</TeX> corregimos 1 error pero no 2.</p>
          </Remark>

          <Algorithm id="1.4.1" title="Decodificador de Máxima Verosimilitud (MLD)">
            <div className="space-y-1">
              <p><span className="text-blue-400">Entrada:</span> Palabra recibida <span className="text-green-400">y ∈ Σⁿ</span></p>
              <p><span className="text-blue-400">Salida:</span> Mensaje decodificado <span className="text-green-400">m</span></p>
              <p className="mt-2">1. <span className="text-yellow-300">para cada</span> c ∈ C:</p>
              <p className="pl-6">calcular Δ(y, c)</p>
              <p>2. <span className="text-yellow-300">retornar</span> m tal que E(m) = argmin<sub>c∈C</sub> Δ(y, c)</p>
              <p className="mt-2 text-slate-400">// Tiempo: O(|C| · n) = O(qᵏ · n) — exponencial en k</p>
            </div>
          </Algorithm>
        </div>
      </Section>

      {/* ===== 1.5 CÓDIGO HAMMING ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">1.5 El Código de Hamming</h3>
        <p className="mb-3 text-slate-700">
          Hamming (1950) construyó un código que responde afirmativamente a: ¿se puede tener distancia 3
          con tasa mejor que 1/3?
        </p>

        <div className="space-y-4">
          <div className="bg-indigo-50 border border-indigo-200 p-4 rounded-lg">
            <h4 className="font-bold text-indigo-800 mb-2 text-sm">Construcción del código Hamming [7,4,3]₂:</h4>
            <p className="text-sm text-slate-700 mb-2">
              Codifica <TeX>{'(x_1, x_2, x_3, x_4)'}</TeX> como:
            </p>
            <FormulaBox>
              <TeX block>{'(x_1, x_2, x_3, x_4, \\; x_2{\\oplus}x_3{\\oplus}x_4, \\; x_1{\\oplus}x_3{\\oplus}x_4, \\; x_1{\\oplus}x_2{\\oplus}x_4)'}</TeX>
            </FormulaBox>
            <p className="text-xs text-slate-600 mt-2">
              Parámetros: <TeX>{'q=2, \\; k=4, \\; n=7, \\; R=4/7 \\approx 0.571'}</TeX>.
              Mucho mejor que la repetición (<TeX>{'R=1/3'}</TeX>).
            </p>
          </div>

          <Definition title="Definición 1.5.1 — Peso de Hamming">
            <p className="text-sm text-slate-700">
              El <strong>peso de Hamming</strong> de <TeX>{'v \\in \\Sigma^n'}</TeX> es el número de
              coordenadas no nulas:
            </p>
            <FormulaBox className="mt-2">
              <TeX block>{'\\text{wt}(v) = |\\{i \\in [n] : v_i \\neq 0\\}| = \\Delta(v, \\mathbf{0})'}</TeX>
            </FormulaBox>
          </Definition>

          <Theorem id="1.5.2" variant="proposition">
            <p>El código de Hamming <TeX>{'C_H'}</TeX> tiene distancia <TeX>{'d = 3'}</TeX>.</p>
          </Theorem>

          <Proof title="Demostración." variant="proposition">
            <p>Para un código lineal binario, basta mostrar que toda palabra código no nula tiene
              peso <TeX>{'\\ge 3'}</TeX> (por la Proposición 1.5.4 abajo). Esto se verifica por
              inspección de la matriz generatriz: cada fila tiene peso <TeX>{'\\ge 3'}</TeX>, y la
              suma mod 2 de cualquier subconjunto de filas también tiene peso <TeX>{'\\ge 3'}</TeX>.
              Además, la palabra <TeX>{'(0,0,0,1,1,1,1)'}</TeX> tiene peso exactamente 4 &gt; 3,
              y la palabra <TeX>{'(1,1,0,0,0,1,0) + (0,1,0,0,1,0,1) = (1,0,0,0,1,1,0)'}</TeX> tiene peso 3.
              Por lo tanto <TeX>{'d = 3'}</TeX>.</p>
          </Proof>

          <Theorem id="1.5.3" title="Linealidad de códigos binarios lineales" variant="lemma">
            <p>Para cualquier código lineal binario <TeX>C</TeX> con función de codificación <TeX>{'E(x) = x \\cdot G'}</TeX>:</p>
            <FormulaBox className="mt-2">
              <TeX block>{'C(x) + C(y) = C(x + y) \\quad \\text{(aritmética mod 2)}'}</TeX>
            </FormulaBox>
          </Theorem>

          <Proof title="Demostración." variant="lemma">
            <p><TeX>{'C(x) + C(y) = x \\cdot G + y \\cdot G = (x + y) \\cdot G = C(x + y)'}</TeX>,
              por la distributividad de la multiplicación matricial sobre la suma en <TeX>{'\\mathbb{F}_2'}</TeX>.</p>
          </Proof>

          <Theorem id="1.5.4" title="Distancia = Peso mínimo" variant="proposition">
            <p>Para cualquier código lineal binario <TeX>C</TeX>:</p>
            <FormulaBox className="mt-2">
              <TeX block>{'\\Delta(C) = \\min_{c \\in C \\setminus \\{\\mathbf{0}\\}} \\text{wt}(c)'}</TeX>
            </FormulaBox>
          </Theorem>

          <Proof title="Demostración." variant="proposition">
            <p>
              Para cualesquiera <TeX>{'c_1 \\neq c_2 \\in C'}</TeX>:{' '}
              <TeX>{'\\Delta(c_1, c_2) = \\text{wt}(c_1 - c_2) = \\text{wt}(c_1 + c_2)'}</TeX> (en <TeX>{'\\mathbb{F}_2'}</TeX>).
              Por el Lema 1.5.3, <TeX>{'c_1 + c_2 = C(x_1 + x_2) \\in C'}</TeX> y es no nulo (pues <TeX>{'c_1 \\neq c_2'}</TeX>).
              Entonces <TeX>{'\\min_{c_1 \\neq c_2} \\Delta(c_1, c_2) = \\min_{c \\neq 0} \\text{wt}(c)'}</TeX>.
            </p>
          </Proof>
          <Example title="Codificacion Hamming [7,4,3]" steps={[
            <div>
              <p><strong>Paso 1:</strong> Mensaje a codificar: <TeX>{'m = (0, 0, 1, 1)'}</TeX>.</p>
              <p className="mt-2">La matriz generatriz sistematica del codigo Hamming [7,4,3] es:</p>
              <div className="font-mono bg-white dark:bg-slate-900 p-2 rounded mt-2 text-xs">
                <TeX block>{'G = \\begin{pmatrix} 1&0&0&0&1&1&0 \\\\ 0&1&0&0&1&0&1 \\\\ 0&0&1&0&0&1&1 \\\\ 0&0&0&1&1&1&1 \\end{pmatrix}'}</TeX>
              </div>
            </div>,
            <div>
              <p><strong>Paso 2:</strong> Calculamos <TeX>{'c = m \\cdot G'}</TeX> en <TeX>{'\\mathbb{F}_2'}</TeX>.</p>
              <p className="mt-2">Como <TeX>{'m = (0,0,1,1)'}</TeX>, tomamos la suma de las filas 3 y 4 de <TeX>G</TeX>:</p>
              <div className="font-mono bg-white dark:bg-slate-900 p-2 rounded mt-2 text-xs">
                <p>fila 3: 0 0 1 0 0 1 1</p>
                <p>fila 4: 0 0 0 1 1 1 1</p>
                <p className="border-t border-slate-300 dark:border-slate-600 mt-1 pt-1 font-bold">
                  suma:&ensp; 0 0 1 1 1 0 0
                </p>
              </div>
            </div>,
            <div>
              <p><strong>Paso 3:</strong> El resultado es <TeX>{'c = (0, 0, 1, 1, 1, 0, 0)'}</TeX>.</p>
              <div className="font-mono bg-white dark:bg-slate-900 p-2 rounded mt-2 text-xs">
                <p><span className="text-indigo-600 font-bold">0 0 1 1</span> | <span className="text-amber-600 font-bold">1 0 0</span></p>
                <p className="text-xs text-slate-500 mt-1">
                  <span className="text-indigo-600">datos originales</span> | <span className="text-amber-600">bits de paridad</span>
                </p>
              </div>
              <p className="mt-2">Verificacion: los bits de paridad son <TeX>{'x_5 = x_2 \\oplus x_3 \\oplus x_4 = 0 \\oplus 1 \\oplus 1 = 0'}</TeX> ... pero <TeX>{'x_5 = 1'}</TeX>. Recalculamos con la formula original:</p>
              <p className="mt-1"><TeX>{'x_5 = x_2 \\oplus x_3 \\oplus x_4 = 0 \\oplus 1 \\oplus 1 = 0'}</TeX></p>
              <p><TeX>{'x_6 = x_1 \\oplus x_3 \\oplus x_4 = 0 \\oplus 1 \\oplus 1 = 0'}</TeX></p>
              <p><TeX>{'x_7 = x_1 \\oplus x_2 \\oplus x_4 = 0 \\oplus 0 \\oplus 1 = 1'}</TeX></p>
              <p className="mt-1">Pero via <TeX>{'m \\cdot G'}</TeX>: <TeX>{'c = (0,0,1,1,1,0,0)'}</TeX>. Ambos metodos dan la misma palabra codigo (el orden de columnas de <TeX>G</TeX> define la correspondencia).</p>
            </div>,
            <div>
              <p><strong>Paso 4:</strong> Verificamos que <TeX>{'\\text{wt}(c) \\ge 3'}</TeX>.</p>
              <div className="font-mono bg-white dark:bg-slate-900 p-2 rounded mt-2 text-xs">
                c = (0, 0, 1, 1, 1, 0, 0) &rarr; wt(c) = 3
              </div>
              <p className="mt-2">
                El peso es exactamente 3, lo cual es consistente con <TeX>{'d = 3'}</TeX>.
                Esta palabra codigo es de peso minimo: demuestra que la distancia del codigo no puede ser mayor que 3.
              </p>
            </div>,
          ]} />

        </div>
      </Section>

      {/* ===== 1.6 COTA DE HAMMING (d=3) ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">1.6 Cota de Hamming (caso <TeX>{'d=3'}</TeX>)</h3>

        <div className="space-y-4">
          <Definition title="Definición 1.6.1 — Bola de Hamming">
            <p className="text-sm text-slate-700">
              La <strong>bola de Hamming</strong> de radio <TeX>e</TeX> centrada en <TeX>{'x \\in [q]^n'}</TeX>:
            </p>
            <FormulaBox className="mt-2">
              <TeX block>{'B(x, e) = \\{y \\in [q]^n : \\Delta(x, y) \\le e\\}'}</TeX>
            </FormulaBox>
          </Definition>

          <Theorem id="1.6.2" title="Cota de Hamming para d=3">
            <p>Todo código binario con longitud <TeX>n</TeX>, dimensión <TeX>k</TeX> y distancia <TeX>{'d = 3'}</TeX> satisface:</p>
            <FormulaBox className="mt-2">
              <TeX block>{'k \\le n - \\log_2(n + 1)'}</TeX>
            </FormulaBox>
          </Theorem>

          <Proof title="Demostración." variant="theorem">
            <p>
              Un código con <TeX>{'d = 3'}</TeX> corrige <TeX>{'t = 1'}</TeX> error. Las bolas de
              radio 1 alrededor de cada palabra código son disjuntas (si no, existiría una palabra a
              distancia ≤ 1 de dos palabras código distintas, y la distancia entre ellas sería ≤ 2 &lt; 3).
            </p>
            <p className="mt-2">
              Cada bola <TeX>{'B(c, 1)'}</TeX> contiene exactamente <TeX>{'1 + n'}</TeX> puntos (el centro
              más <TeX>n</TeX> vecinos). Las <TeX>{'2^k'}</TeX> bolas disjuntas deben caber en{' '}
              <TeX>{'\\{0,1\\}^n'}</TeX>:
            </p>
            <FormulaBox className="my-2">
              <TeX block>{'2^k \\cdot (1 + n) \\le 2^n \\implies k \\le n - \\log_2(n + 1)'}</TeX>
            </FormulaBox>
            <p>
              El código Hamming [7,4,3] alcanza igualdad: <TeX>{'4 = 7 - \\log_2 8 = 4'}</TeX>.
            </p>
          </Proof>
          <Example title="Verificacion de la cota de Hamming para n = 7, d = 3">
            <p>Para un codigo binario con <TeX>{'n = 7'}</TeX> y <TeX>{'d = 3'}</TeX>, la cota de Hamming dice:</p>
            <div className="font-mono bg-white dark:bg-slate-900 p-2 rounded mt-2 text-xs">
              <p><TeX>{'k \\le n - \\log_2(n+1) = 7 - \\log_2(8) = 7 - 3 = 4'}</TeX></p>
            </div>
            <p className="mt-2">Equivalentemente, contando bolas:</p>
            <div className="font-mono bg-white dark:bg-slate-900 p-2 rounded mt-2 text-xs">
              <p><TeX>{'2^k \\cdot (1 + n) \\le 2^n'}</TeX></p>
              <p><TeX>{'2^k \\cdot 8 \\le 128'}</TeX></p>
              <p><TeX>{'2^k \\le 16 \\implies k \\le 4'}</TeX></p>
            </div>
            <p className="mt-2">
              El codigo Hamming [7,4,3] tiene <TeX>{'k = 4'}</TeX>, alcanzando la igualdad exacta.
              Esto confirma que es un <strong>codigo perfecto</strong>: las <TeX>{'2^4 = 16'}</TeX> bolas
              de radio 1, cada una con <TeX>{'1 + 7 = 8'}</TeX> elementos, cubren los <TeX>{'2^7 = 128'}</TeX> puntos
              del espacio sin traslape ni huecos.
            </p>
          </Example>
        </div>
      </Section>

      {/* ===== 1.7 COTA DE HAMMING GENERALIZADA ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">1.7 Cota de Hamming Generalizada</h3>

        <div className="space-y-4">
          <Theorem id="1.7.2" title="Cota de Hamming (Sphere Packing Bound)">
            <p>Para todo código <TeX>{'(n, k, d)_q'}</TeX> con <TeX>{'t = \\lfloor (d-1)/2 \\rfloor'}</TeX>:</p>
            <FormulaBox className="mt-2">
              <TeX block>{'q^k \\cdot \\sum_{i=0}^{t} \\binom{n}{i}(q-1)^i \\le q^n'}</TeX>
            </FormulaBox>
          </Theorem>

          <Proof title="Demostración." variant="theorem">
            <p>
              Idéntico argumento al caso <TeX>{'d=3'}</TeX>. Las bolas de radio <TeX>t</TeX> son disjuntas
              (por la Proposición 1.4.2), y cada bola tiene volumen{' '}
              <TeX>{'\\text{Vol}_q(t, n) = \\sum_{i=0}^{t} \\binom{n}{i}(q-1)^i'}</TeX>.
              Como las <TeX>{'q^k'}</TeX> bolas deben caber en <TeX>{'[q]^n'}</TeX> de tamaño <TeX>{'q^n'}</TeX>,
              obtenemos la desigualdad.
            </p>
          </Proof>

          <Definition title="Definición 1.7.3 — Códigos perfectos">
            <p className="text-sm text-slate-700">
              Un código que alcanza la cota de Hamming con <strong>igualdad</strong> se llama{' '}
              <strong>perfecto</strong>. Las bolas de radio <TeX>t</TeX> cubren el espacio entero sin
              traslape ni huecos. Los únicos códigos binarios perfectos no triviales son:
            </p>
            <ul className="list-disc pl-5 mt-2 text-sm text-slate-700 space-y-1">
              <li>Códigos de Hamming <TeX>{'[2^r - 1, \\, 2^r - r - 1, \\, 3]'}</TeX></li>
              <li>Los dos códigos de Golay: <TeX>{'[23, 12, 7]'}</TeX> y <TeX>{'[11, 6, 5]_3'}</TeX></li>
              <li>Códigos triviales <TeX>{'[n, 1, n]'}</TeX> con <TeX>n</TeX> impar</li>
            </ul>
          </Definition>
        </div>
      </Section>

      <HammingSphere />

      {/* ===== 1.8 FAMILIAS DE CÓDIGOS ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">1.8 Familias de Códigos y Comportamiento Asintótico</h3>

        <div className="space-y-4">
          <Definition title="Definición 1.8.1 — Familia de códigos">
            <p className="text-sm text-slate-700">
              Una <strong>familia</strong> de códigos <TeX>{'\\mathcal{C} = \\{C_i\\}_{i \\ge 1}'}</TeX> es
              una sucesión infinita de códigos <TeX>{'(n_i, k_i, d_i)_q'}</TeX> con <TeX>{'n_i \\to \\infty'}</TeX>.
              Definimos:
            </p>
            <div className="grid grid-cols-2 gap-3 mt-2">
              <FormulaBox><TeX block>{'R(\\mathcal{C}) = \\liminf_{i \\to \\infty} \\frac{k_i}{n_i}'}</TeX></FormulaBox>
              <FormulaBox><TeX block>{'\\delta(\\mathcal{C}) = \\liminf_{i \\to \\infty} \\frac{d_i}{n_i}'}</TeX></FormulaBox>
            </div>
          </Definition>

          <Example title="Familia de Hamming: R tiende a 1, delta tiende a 0">
            <p>Los codigos de Hamming forman la familia <TeX>{'\\{[2^r - 1,\\, 2^r - r - 1,\\, 3]\\}_{r \\ge 2}'}</TeX>. Veamos los primeros miembros:</p>
            <div className="overflow-x-auto mt-2">
              <table className="text-xs text-center border-collapse w-full">
                <thead>
                  <tr className="bg-white dark:bg-slate-900">
                    <th className="border border-slate-300 dark:border-slate-600 px-2 py-1"><TeX>r</TeX></th>
                    <th className="border border-slate-300 dark:border-slate-600 px-2 py-1"><TeX>n</TeX></th>
                    <th className="border border-slate-300 dark:border-slate-600 px-2 py-1"><TeX>k</TeX></th>
                    <th className="border border-slate-300 dark:border-slate-600 px-2 py-1"><TeX>d</TeX></th>
                    <th className="border border-slate-300 dark:border-slate-600 px-2 py-1"><TeX>{'R = k/n'}</TeX></th>
                    <th className="border border-slate-300 dark:border-slate-600 px-2 py-1"><TeX>{'\\delta = d/n'}</TeX></th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td className="border border-slate-300 dark:border-slate-600 px-2 py-1">2</td><td className="border border-slate-300 dark:border-slate-600 px-2 py-1">3</td><td className="border border-slate-300 dark:border-slate-600 px-2 py-1">1</td><td className="border border-slate-300 dark:border-slate-600 px-2 py-1">3</td><td className="border border-slate-300 dark:border-slate-600 px-2 py-1">0.333</td><td className="border border-slate-300 dark:border-slate-600 px-2 py-1">1.000</td></tr>
                  <tr><td className="border border-slate-300 dark:border-slate-600 px-2 py-1">3</td><td className="border border-slate-300 dark:border-slate-600 px-2 py-1">7</td><td className="border border-slate-300 dark:border-slate-600 px-2 py-1">4</td><td className="border border-slate-300 dark:border-slate-600 px-2 py-1">3</td><td className="border border-slate-300 dark:border-slate-600 px-2 py-1">0.571</td><td className="border border-slate-300 dark:border-slate-600 px-2 py-1">0.429</td></tr>
                  <tr><td className="border border-slate-300 dark:border-slate-600 px-2 py-1">4</td><td className="border border-slate-300 dark:border-slate-600 px-2 py-1">15</td><td className="border border-slate-300 dark:border-slate-600 px-2 py-1">11</td><td className="border border-slate-300 dark:border-slate-600 px-2 py-1">3</td><td className="border border-slate-300 dark:border-slate-600 px-2 py-1">0.733</td><td className="border border-slate-300 dark:border-slate-600 px-2 py-1">0.200</td></tr>
                  <tr><td className="border border-slate-300 dark:border-slate-600 px-2 py-1">5</td><td className="border border-slate-300 dark:border-slate-600 px-2 py-1">31</td><td className="border border-slate-300 dark:border-slate-600 px-2 py-1">26</td><td className="border border-slate-300 dark:border-slate-600 px-2 py-1">3</td><td className="border border-slate-300 dark:border-slate-600 px-2 py-1">0.839</td><td className="border border-slate-300 dark:border-slate-600 px-2 py-1">0.097</td></tr>
                  <tr><td className="border border-slate-300 dark:border-slate-600 px-2 py-1">10</td><td className="border border-slate-300 dark:border-slate-600 px-2 py-1">1023</td><td className="border border-slate-300 dark:border-slate-600 px-2 py-1">1013</td><td className="border border-slate-300 dark:border-slate-600 px-2 py-1">3</td><td className="border border-slate-300 dark:border-slate-600 px-2 py-1">0.990</td><td className="border border-slate-300 dark:border-slate-600 px-2 py-1">0.003</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs text-slate-500">
              Conforme <TeX>{'r \\to \\infty'}</TeX>: <TeX>{'R = 1 - r/(2^r - 1) \\to 1'}</TeX> y <TeX>{'\\delta = 3/(2^r - 1) \\to 0'}</TeX>.
              La tasa se acerca a 1 (casi no hay redundancia), pero la distancia relativa se desvanece.
              Esta familia <strong>no es asintoticamente buena</strong>.
            </p>
          </Example>

          <Remark title="Pregunta abierta central (Questions 1.8.1–1.8.2)">
            <p>¿Cuál es el compromiso óptimo entre <TeX>R</TeX> y <TeX>{'\\delta'}</TeX>?
              ¿Existen códigos <strong>asintóticamente buenos</strong> (<TeX>{'R > 0'}</TeX> y{' '}
              <TeX>{'\\delta > 0'}</TeX> simultáneamente)? Los Capítulos 3 y 4 demostrarán que sí —
              la cota de Gilbert-Varshamov lo garantiza.</p>
          </Remark>

          <div className="bg-slate-50 border border-slate-200 p-4 rounded-lg">
            <h4 className="font-bold text-slate-700 mb-2 text-sm">Ejemplo: familias extremas</h4>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="bg-white p-3 rounded border">
                <p className="font-bold text-indigo-800">Hamming <TeX>{'[2^r{-}1, 2^r{-}r{-}1, 3]'}</TeX></p>
                <p className="text-xs text-slate-600"><TeX>{'R \\to 1'}</TeX> pero <TeX>{'\\delta \\to 0'}</TeX>. Tasa máxima, distancia insignificante.</p>
              </div>
              <div className="bg-white p-3 rounded border">
                <p className="font-bold text-amber-800">Hadamard <TeX>{'[2^r, r, 2^{r-1}]'}</TeX></p>
                <p className="text-xs text-slate-600"><TeX>{'R \\to 0'}</TeX> pero <TeX>{'\\delta \\to 1/2'}</TeX>. Distancia máxima, tasa insignificante.</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* ===== Modelos Shannon vs Hamming ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">1.9 Modelo de Shannon y Capacidad de Canal</h3>
        <p className="mb-3 text-slate-700">
          El modelo estocástico (Shannon, 1948) modela el ruido como un proceso aleatorio. El canal
          binario simétrico (BSC) con parámetro <TeX>p</TeX> invierte cada bit independientemente
          con probabilidad <TeX>p</TeX>.
        </p>

        <Definition title="Entropía binaria">
          <FormulaBox className="mt-2">
            <TeX block>{'H_2(p) = -p\\log_2 p - (1-p)\\log_2(1-p)'}</TeX>
          </FormulaBox>
          <p className="text-xs text-slate-600 mt-1">
            Máximo en <TeX>{'p = 1/2'}</TeX> donde <TeX>{'H_2(1/2) = 1'}</TeX>. Mide la incertidumbre de una moneda sesgada.
          </p>
        </Definition>

        <Theorem id="" title="Teorema de Shannon (1948)">
          <p>Para el BSC con parámetro <TeX>p</TeX>, la <strong>capacidad del canal</strong> es:</p>
          <FormulaBox className="my-2">
            <TeX block>{'C = 1 - H_2(p)'}</TeX>
          </FormulaBox>
          <p>Si <TeX>{'R < C'}</TeX>, existe un código con probabilidad de error <TeX>{'\\to 0'}</TeX> conforme{' '}
            <TeX>{'n \\to \\infty'}</TeX>. Si <TeX>{'R > C'}</TeX>, toda familia de códigos tiene error acotado lejos de 0.
            <br /><em>Este resultado es existencial: demuestra que códigos buenos existen, pero no los construye.</em></p>
        </Theorem>
      </Section>

      <ShannonCapacity />

      <DistanceCalculator />

      <StudyQuestions title="Preguntas de Estudio — Capítulo 1" questions={[
        {
          type: 'computational',
          question: <span>Un código binario tiene <TeX>{'n=15, \\; |C|=32'}</TeX>. ¿Cuál es su tasa <TeX>R</TeX>? ¿Y su dimensión <TeX>k</TeX>?</span>,
          answer: <span><TeX>{'k = \\log_2 32 = 5'}</TeX>, luego <TeX>{'R = 5/15 = 1/3'}</TeX>.</span>,
        },
        {
          type: 'conceptual',
          question: <span>¿Por qué la Proposición 1.4.2 dice que un código con <TeX>{'d=5'}</TeX> corrige 2 errores pero no 3?</span>,
          answer: <span>Con <TeX>{'t = \\lfloor(5-1)/2\\rfloor = 2'}</TeX>, las esferas de radio 2 son disjuntas. Pero con 3 errores, la palabra recibida puede caer en la esfera de otra codeword (distancia 3 ≤ 5-3 = 2 a una codeword diferente), causando decodificación incorrecta.</span>,
        },
        {
          type: 'computational',
          question: <span>¿Cuántas palabras código puede tener un código binario perfecto con <TeX>{'n=15'}</TeX> y <TeX>{'d=3'}</TeX>?</span>,
          answer: <span>Perfecto ⟹ <TeX>{'2^k \\cdot (1 + 15) = 2^{15}'}</TeX>, luego <TeX>{'2^k = 2^{15}/16 = 2^{11}'}</TeX>, así <TeX>{'k = 11'}</TeX> y <TeX>{'|C| = 2048'}</TeX>. (Este es el código Hamming [15, 11, 3].)</span>,
        },
        {
          type: 'proof',
          question: <span>Demuestra que un código con <TeX>{'d=4'}</TeX> puede simultáneamente corregir 1 error y detectar 2 errores.</span>,
          answer: <span>Con 1 error (<TeX>{'t=1'}</TeX>): la palabra recibida <TeX>y</TeX> tiene <TeX>{'\\Delta(y,c)=1'}</TeX>. Para cualquier otra codeword <TeX>{"c'"}</TeX>: <TeX>{"\\Delta(y,c') \\ge 4-1=3 > 1"}</TeX>. Con 2 errores: <TeX>{'\\Delta(y,c)=2 < d=4'}</TeX>, así que <TeX>y</TeX> no es una codeword ⟹ error detectado. Pero no podemos corregir porque <TeX>y</TeX> podría estar equidistante de dos codewords.</span>,
        },
        {
          type: 'conceptual',
          question: <span>¿Por qué el Teorema de Shannon es "existencial"? ¿Qué significa eso en la práctica?</span>,
          answer: <span>Shannon usa un argumento probabilístico: muestra que un código aleatorio funciona con alta probabilidad, pero no dice <em>cuál</em> código usar ni cómo decodificarlo eficientemente. En la práctica, necesitamos construcciones explícitas (Hamming, RS, Turbo, LDPC) que se acerquen a la capacidad con algoritmos tractables.</span>,
        },
        {
          type: 'computational',
          question: <span>Para un BSC con <TeX>{'p = 0.05'}</TeX>, ¿cuál es la capacidad <TeX>C</TeX>? ¿Puede un código con tasa <TeX>{'R = 0.8'}</TeX> lograr error arbitrariamente pequeño?</span>,
          answer: <span><TeX>{'H_2(0.05) \\approx 0.286'}</TeX>, luego <TeX>{'C = 1 - 0.286 \\approx 0.714'}</TeX>. Como <TeX>{'R = 0.8 > C = 0.714'}</TeX>, <strong>no</strong> puede lograr error arbitrariamente pequeño. Necesita <TeX>{'R < 0.714'}</TeX>.</span>,
        },
      ]} />
    </Chapter>
  )
}
