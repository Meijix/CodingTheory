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
import HammingEncoder from '@/courses/coding-theory/simulators/HammingEncoder'
import SyndromeDecoder from '@/courses/coding-theory/simulators/SyndromeDecoder'
import WeightEnumerator from '@/courses/coding-theory/simulators/WeightEnumerator'
import StandardArrayView from '@/courses/coding-theory/simulators/StandardArrayView'
import GaloisFieldCalc from '@/courses/coding-theory/simulators/GaloisFieldCalc'
import StudyQuestions from '@/platform/components/StudyQuestions'

export default function Ch2LinearCodes() {
  return (
    <Chapter title="Capítulo 2: Códigos Lineales">

      {/* ===== 2.1 GRUPOS Y CAMPOS FINITOS ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">2.1 Grupos y Campos Finitos</h3>
        <p className="mb-3 text-slate-700">
          Para dotar a los códigos de estructura algebraica, necesitamos que el alfabeto sea un campo finito.
        </p>

        <div className="space-y-4">
          <Definition title="Definición 2.1.1 — Grupo">
            <p className="text-sm text-slate-700">
              Un <strong>grupo</strong> <TeX>{'(S, \\circ)'}</TeX> es un conjunto <TeX>S</TeX> con
              una operación <TeX>{'\\circ'}</TeX> que satisface:
            </p>
            <ol className="list-decimal pl-5 text-sm text-slate-700 mt-1 space-y-1">
              <li><strong>Clausura:</strong> <TeX>{'\\forall a, b \\in S: a \\circ b \\in S'}</TeX></li>
              <li><strong>Asociatividad:</strong> <TeX>{'(a \\circ b) \\circ c = a \\circ (b \\circ c)'}</TeX></li>
              <li><strong>Identidad:</strong> <TeX>{'\\exists e \\in S: a \\circ e = e \\circ a = a'}</TeX></li>
              <li><strong>Inversos:</strong> <TeX>{'\\forall a \\in S, \\exists a^{-1}: a \\circ a^{-1} = e'}</TeX></li>
            </ol>
            <p className="text-xs text-slate-600 mt-1">Si además <TeX>{'a \\circ b = b \\circ a'}</TeX>, el grupo es <strong>conmutativo</strong> (abeliano).</p>
          </Definition>

          <Definition title="Definición 2.1.2 — Campo">
            <p className="text-sm text-slate-700">
              Un <strong>campo</strong> <TeX>{'(S, +, \\cdot)'}</TeX> es un conjunto con dos operaciones donde:
            </p>
            <ol className="list-decimal pl-5 text-sm text-slate-700 mt-1 space-y-1">
              <li><TeX>{'(S, +)'}</TeX> es un grupo conmutativo (identidad aditiva <TeX>0</TeX>)</li>
              <li><TeX>{'(S \\setminus \\{0\\}, \\cdot)'}</TeX> es un grupo conmutativo (identidad multiplicativa <TeX>1</TeX>)</li>
              <li><strong>Distributividad:</strong> <TeX>{'a \\cdot (b + c) = a \\cdot b + a \\cdot c'}</TeX></li>
            </ol>
          </Definition>

          <Example title="Aritmetica en F_5">
            <p>El campo <TeX>{'\\mathbb{F}_5 = \\{0, 1, 2, 3, 4\\}'}</TeX> usa aritmetica modulo 5.</p>
            <div className="font-mono bg-white dark:bg-slate-900 p-2 rounded mt-2 text-xs space-y-1">
              <p><strong>Suma:</strong> <TeX>{'3 + 4 = 7 \\equiv 2 \\pmod{5}'}</TeX></p>
              <p><strong>Producto:</strong> <TeX>{'3 \\times 4 = 12 \\equiv 2 \\pmod{5}'}</TeX></p>
              <p><strong>Inverso aditivo de 3:</strong> <TeX>{'5 - 3 = 2'}</TeX>, pues <TeX>{'3 + 2 = 5 \\equiv 0'}</TeX></p>
              <p><strong>Inverso multiplicativo de 3:</strong> <TeX>{'3^{-1} = 2'}</TeX>, pues <TeX>{'3 \\times 2 = 6 \\equiv 1 \\pmod{5}'}</TeX></p>
            </div>
            <p className="mt-2 text-xs text-slate-500">
              Todo elemento no nulo tiene inverso multiplicativo porque 5 es primo.
              Por ejemplo, los inversos son: <TeX>{'1^{-1}=1,\\; 2^{-1}=3,\\; 3^{-1}=2,\\; 4^{-1}=4'}</TeX>.
            </p>
          </Example>

          <Theorem id="2.1.3" title="Tamaño de campos finitos">
            <p>Todo campo finito tiene tamaño <TeX>{'p^s'}</TeX> para algún primo <TeX>p</TeX> y entero{' '}
              <TeX>{'s \\ge 1'}</TeX>. Recíprocamente, para todo primo <TeX>p</TeX> y <TeX>{'s \\ge 1'}</TeX>,
              existe un campo finito único (salvo isomorfismo) de tamaño <TeX>{'p^s'}</TeX>,
              denotado <TeX>{'\\mathbb{F}_{p^s}'}</TeX> o <TeX>{'GF(p^s)'}</TeX>.</p>
          </Theorem>

          <Theorem id="2.1.4" variant="lemma">
            <p><TeX>{'\\mathbb{F}_p = (\\{0, \\ldots, p-1\\}, +_p, \\cdot_p)'}</TeX> es un campo para todo primo <TeX>p</TeX>.</p>
          </Theorem>

          <Proof title="Demostración." variant="lemma">
            <p>La suma y producto módulo <TeX>p</TeX> heredan clausura y asociatividad de <TeX>{'\\mathbb{Z}'}</TeX>.
              El inverso aditivo de <TeX>a</TeX> es <TeX>{'p - a'}</TeX>. Para el inverso multiplicativo:
              si <TeX>{'a \\neq 0'}</TeX>, como <TeX>p</TeX> es primo, <TeX>{'\\gcd(a, p) = 1'}</TeX>,
              y por Bézout existen <TeX>{'x, y'}</TeX> con <TeX>{'ax + py = 1'}</TeX>, luego{' '}
              <TeX>{'ax \\equiv 1 \\pmod{p}'}</TeX>.</p>
          </Proof>
        </div>
      </Section>

      {/* ===== 2.2 ESPACIOS VECTORIALES ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">2.2 Espacios Vectoriales y Subespacios Lineales</h3>

        <div className="space-y-4">
          <Definition title="Definición 2.2.1 — Espacio vectorial">
            <p className="text-sm text-slate-700">
              <TeX>{'\\mathbb{F}_q^n'}</TeX> es un <strong>espacio vectorial</strong> de dimensión <TeX>n</TeX> sobre{' '}
              <TeX>{'\\mathbb{F}_q'}</TeX>: vectores de <TeX>n</TeX> coordenadas con suma componente a componente
              y producto escalar, ambos módulo <TeX>q</TeX>.
            </p>
          </Definition>

          <Definition title="Definición 2.2.2 — Subespacio lineal">
            <p className="text-sm text-slate-700">
              Un subconjunto no vacío <TeX>{'S \\subseteq \\mathbb{F}_q^n'}</TeX> es un <strong>subespacio lineal</strong> si:
            </p>
            <ol className="list-decimal pl-5 text-sm text-slate-700 mt-1 space-y-1">
              <li><TeX>{'\\forall u, v \\in S: u + v \\in S'}</TeX> (cerrado bajo suma)</li>
              <li><TeX>{'\\forall \\alpha \\in \\mathbb{F}_q, v \\in S: \\alpha v \\in S'}</TeX> (cerrado bajo producto escalar)</li>
            </ol>
          </Definition>

          <Example title="Subespacio de dimension 2 en F_2^4">
            <p>Consideremos los vectores <TeX>{'v_1 = (1,0,1,0)'}</TeX> y <TeX>{'v_2 = (0,1,1,0)'}</TeX> en <TeX>{'\\mathbb{F}_2^4'}</TeX>.</p>
            <p className="mt-2">El subespacio <TeX>{'S = \\text{span}(v_1, v_2)'}</TeX> contiene todas las combinaciones lineales <TeX>{'\\alpha_1 v_1 + \\alpha_2 v_2'}</TeX> con <TeX>{'\\alpha_i \\in \\{0,1\\}'}</TeX>:</p>
            <div className="font-mono bg-white dark:bg-slate-900 p-2 rounded mt-2 text-xs space-y-1">
              <p><TeX>{'0 \\cdot v_1 + 0 \\cdot v_2 = (0,0,0,0)'}</TeX></p>
              <p><TeX>{'1 \\cdot v_1 + 0 \\cdot v_2 = (1,0,1,0)'}</TeX></p>
              <p><TeX>{'0 \\cdot v_1 + 1 \\cdot v_2 = (0,1,1,0)'}</TeX></p>
              <p><TeX>{'1 \\cdot v_1 + 1 \\cdot v_2 = (1,1,0,0)'}</TeX></p>
            </div>
            <p className="mt-2 text-xs text-slate-500">
              <TeX>{'|S| = 2^2 = 4'}</TeX> elementos, como predice el Teorema 2.2.7.
              Observa que <TeX>{'(0,0,0,0) \\in S'}</TeX> siempre, y que la suma de cualesquiera dos elementos de <TeX>S</TeX> permanece en <TeX>S</TeX>.
              Si <TeX>S</TeX> fuera un codigo, seria un codigo <TeX>{'[4, 2]_2'}</TeX> lineal.
            </p>
          </Example>

          <Remark title="Observación 2.2.3">
            <p><TeX>{'\\mathbf{0} \\in S'}</TeX> siempre (pues <TeX>{'0 \\cdot v = \\mathbf{0}'}</TeX>).
              Para <TeX>{'\\mathbb{F}_2'}</TeX>, la condición de producto escalar es redundante (los únicos
              escalares son 0 y 1).</p>
          </Remark>

          <Definition title="Definición 2.2.4 — Generación (Span)">
            <p className="text-sm text-slate-700">
              <TeX>{'\\text{span}(v_1, \\ldots, v_m) = \\{\\sum_{i=1}^m \\alpha_i v_i : \\alpha_i \\in \\mathbb{F}_q\\}'}</TeX>
            </p>
          </Definition>

          <Definition title="Definiciones 2.2.5–2.2.6 — Independencia y Rango">
            <p className="text-sm text-slate-700">
              Vectores <TeX>{'v_1, \\ldots, v_m'}</TeX> son <strong>linealmente independientes</strong> si
              ninguno está en el span de los demás. El <strong>rango</strong> de una matriz es el número
              máximo de filas (o columnas) linealmente independientes.
            </p>
          </Definition>

          <Theorem id="2.2.7" title="Propiedades de subespacios lineales">
            <p>Sea <TeX>{'S \\subseteq \\mathbb{F}_q^n'}</TeX> un subespacio de dimensión <TeX>k</TeX>. Entonces:</p>
            <ol className="list-decimal pl-5 space-y-1 mt-1">
              <li><TeX>{'|S| = q^k'}</TeX></li>
              <li>Existe una <strong>matriz generatriz</strong> <TeX>{'G \\in \\mathbb{F}_q^{k \\times n}'}</TeX> de rango <TeX>k</TeX> tal que{' '}
                <TeX>{'S = \\{xG : x \\in \\mathbb{F}_q^k\\}'}</TeX></li>
              <li>Existe una <strong>matriz de verificación de paridad</strong> <TeX>{'H \\in \\mathbb{F}_q^{(n-k) \\times n}'}</TeX> de rango{' '}
                <TeX>{'n-k'}</TeX> tal que <TeX>{'S = \\{c \\in \\mathbb{F}_q^n : Hc^T = \\mathbf{0}\\}'}</TeX></li>
              <li><TeX>{'G \\cdot H^T = \\mathbf{0}'}</TeX></li>
            </ol>
          </Theorem>

          <Theorem id="2.2.8" variant="lemma">
            <p>Si <TeX>G</TeX> genera <TeX>{'S_1'}</TeX> y <TeX>H</TeX> es la matriz de paridad de <TeX>{'S_2'}</TeX>,
              y <TeX>{'G \\cdot H^T = 0'}</TeX>, entonces <TeX>{'S_1 = S_2'}</TeX>.</p>
          </Theorem>
        </div>
      </Section>

      {/* ===== 2.3 CÓDIGOS LINEALES ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">2.3 Códigos Lineales y Propiedades Básicas</h3>

        <div className="space-y-4">
          <Definition title="Definición 2.3.1 — Código lineal">
            <p className="text-sm text-slate-700">
              Un código <TeX>{'C \\subseteq \\mathbb{F}_q^n'}</TeX> es <strong>lineal</strong> si <TeX>C</TeX> es
              un subespacio lineal de dimensión <TeX>k</TeX>. Se denota <TeX>{'[n, k, d]_q'}</TeX>.
            </p>
          </Definition>

          <Definition title="Definición 2.3.2 — Matrices G y H">
            <p className="text-sm text-slate-700">
              <strong>Matriz generatriz</strong> <TeX>{'G \\in \\mathbb{F}_q^{k \\times n}'}</TeX>: codifica
              vía <TeX>{'c = m \\cdot G'}</TeX>. En <strong>forma sistemática</strong>: <TeX>{'G = [I_k \\mid P]'}</TeX>.
            </p>
            <p className="text-sm text-slate-700 mt-1">
              <strong>Matriz de paridad</strong> <TeX>{'H \\in \\mathbb{F}_q^{(n-k) \\times n}'}</TeX>: verifica
              vía <TeX>{'H \\cdot c^T = \\mathbf{0}'}</TeX>. Si <TeX>{'G = [I_k | P]'}</TeX>,
              entonces <TeX>{'H = [-P^T \\mid I_{n-k}]'}</TeX>.
            </p>
          </Definition>

          <Theorem id="2.3.3" variant="proposition">
            <p>Un código <TeX>{'[n,k]_q'}</TeX> lineal puede representarse con{' '}
              <TeX>{'\\min(nk, \\, n(n{-}k))'}</TeX> símbolos del campo (usando <TeX>G</TeX> o <TeX>H</TeX>,
              la que sea más compacta).</p>
          </Theorem>

          <Theorem id="2.3.4" variant="proposition">
            <p>La codificación <TeX>{'c = m \\cdot G'}</TeX> requiere <TeX>{'O(nk)'}</TeX> operaciones sobre <TeX>{'\\mathbb{F}_q'}</TeX>.</p>
          </Theorem>

          <Theorem id="2.3.5" variant="proposition">
            <p>La verificación de errores (<TeX>{'Hc^T \\stackrel{?}{=} 0'}</TeX>) requiere <TeX>{'O(n(n{-}k))'}</TeX> operaciones.</p>
          </Theorem>

          <h4 className="font-bold text-slate-800 mt-6 mb-2">2.3.1 Distancia de un Código Lineal</h4>

          <Theorem id="2.3.6" title="Distancia = peso mínimo (caso general)" variant="proposition">
            <p>Para todo código lineal <TeX>{'[n,k,d]_q'}</TeX>:</p>
            <FormulaBox className="mt-2">
              <TeX block>{'d = \\min_{c \\in C \\setminus \\{\\mathbf{0}\\}} \\text{wt}(c)'}</TeX>
            </FormulaBox>
          </Theorem>

          <Proof title="Demostración." variant="proposition">
            <p>
              Para <TeX>{'c_1 \\neq c_2 \\in C'}</TeX>: <TeX>{'\\Delta(c_1, c_2) = \\text{wt}(c_1 - c_2)'}</TeX>.
              Por linealidad, <TeX>{'c_1 - c_2 \\in C'}</TeX> y es no nulo. Luego{' '}
              <TeX>{'\\min_{c_1 \\neq c_2} \\Delta(c_1, c_2) \\ge \\min_{c \\neq 0} \\text{wt}(c)'}</TeX>.
              Recíprocamente, si <TeX>{'c^*'}</TeX> alcanza el peso mínimo:{' '}
              <TeX>{'\\Delta(c^*, \\mathbf{0}) = \\text{wt}(c^*) = w_{min}'}</TeX>, y <TeX>{'\\mathbf{0} \\in C'}</TeX>.
              Entonces <TeX>{'d \\le w_{min}'}</TeX>. Combinando: <TeX>{'d = w_{min}'}</TeX>.
            </p>
          </Proof>

          <Theorem id="2.3.7" title="Distancia vía columnas de H" variant="proposition">
            <p>La distancia <TeX>d</TeX> de un código lineal es el tamaño del menor conjunto de columnas
              de <TeX>H</TeX> que son <strong>linealmente dependientes</strong>.</p>
          </Theorem>

          <Proof title="Demostración." variant="proposition">
            <p>
              <TeX>{'c \\in C \\setminus \\{0\\}'}</TeX> con <TeX>{'\\text{wt}(c) = d'}</TeX> tiene exactamente{' '}
              <TeX>d</TeX> coordenadas no nulas, digamos en posiciones <TeX>{'i_1, \\ldots, i_d'}</TeX>.
              La condición <TeX>{'Hc^T = 0'}</TeX> dice que <TeX>{'c_{i_1} H_{i_1} + \\cdots + c_{i_d} H_{i_d} = 0'}</TeX> donde{' '}
              <TeX>{'H_j'}</TeX> es la columna <TeX>j</TeX> de <TeX>H</TeX>. Esto es una combinación lineal
              no trivial de <TeX>d</TeX> columnas que da 0, así que son LD. Y no existen{' '}
              <TeX>{'d-1'}</TeX> columnas LD (pues no hay codeword de peso <TeX>{'d-1'}</TeX>).
            </p>
          </Proof>
        </div>
      </Section>

      <HammingEncoder />

      {/* ===== 2.4 HAMMING GENERAL ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">2.4 Códigos de Hamming (Familia General)</h3>

        <div className="space-y-4">
          <Definition title="Definición 2.4.1 — Código de Hamming binario">
            <p className="text-sm text-slate-700">
              Para <TeX>{'r \\ge 2'}</TeX>, el <strong>código de Hamming</strong> es el código{' '}
              <TeX>{'[2^r - 1, \\, 2^r - r - 1, \\, 3]_2'}</TeX> cuya matriz de verificación{' '}
              <TeX>{'H_r \\in \\mathbb{F}_2^{r \\times (2^r - 1)}'}</TeX> tiene como columna <TeX>i</TeX>-ésima
              la representación binaria de <TeX>i</TeX> (para <TeX>{'i = 1, \\ldots, 2^r - 1'}</TeX>).
            </p>
          </Definition>

          <Theorem id="2.4.2" variant="proposition">
            <p>El código de Hamming <TeX>{'[2^r - 1, 2^r - r - 1]_2'}</TeX> tiene distancia <TeX>{'d = 3'}</TeX>.</p>
          </Theorem>

          <Proof title="Demostración." variant="proposition">
            <p>
              Por la Proposición 2.3.7, <TeX>{'d'}</TeX> es el menor número de columnas LD de <TeX>{'H_r'}</TeX>.
              Ninguna columna es <TeX>{'\\mathbf{0}'}</TeX> (todas representan enteros <TeX>{'\\ge 1'}</TeX>),
              así que <TeX>{'d \\ge 2'}</TeX>. Ningún par de columnas es igual (representan enteros distintos),
              así que <TeX>{'d \\ge 3'}</TeX>. Para <TeX>{'d = 3'}</TeX>, basta exhibir tres columnas LD:{' '}
              las columnas de <TeX>{'1, 2, 3'}</TeX> suman <TeX>{'(001)^T + (010)^T + (011)^T = (000)^T'}</TeX> en <TeX>{'\\mathbb{F}_2'}</TeX>.
            </p>
          </Proof>

          <Remark>
            <p>Los códigos de Hamming son <strong>perfectos</strong>: alcanzan la cota de Hamming con igualdad.
              Verificación: <TeX>{'2^k \\cdot (1 + n) = 2^{2^r - r - 1} \\cdot 2^r = 2^{2^r - 1} = 2^n'}</TeX>.</p>
          </Remark>
        </div>
      </Section>

      {/* ===== 2.5 DECODIFICACIÓN EFICIENTE ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">2.5 Decodificación Eficiente de Hamming</h3>

        <div className="space-y-4">
          <Algorithm id="2.5.2" title="Decodificador para cualquier código lineal">
            <div className="space-y-1">
              <p><span className="text-blue-400">Entrada:</span> <span className="text-green-400">y ∈ 𝔽ₑⁿ</span>, código [n,k,d] con parity check H</p>
              <p><span className="text-blue-400">Salida:</span> <span className="text-green-400">codeword c</span> o "fallo"</p>
              <p className="mt-2">1. Calcular síndrome <span className="text-yellow-300">s = H · yᵀ</span></p>
              <p>2. <span className="text-yellow-300">si</span> s = 0: retornar y (sin error)</p>
              <p>3. <span className="text-yellow-300">para cada</span> patrón de error e con wt(e) ≤ t:</p>
              <p className="pl-6"><span className="text-yellow-300">si</span> H · eᵀ = s: retornar y - e</p>
              <p>4. retornar "fallo" (más de t errores)</p>
              <p className="mt-2 text-slate-400">{'// Tiempo: O(n^{t+2} · qᵗ) — polinomial solo para t fijo'}</p>
            </div>
          </Algorithm>

          <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4">
            <h4 className="font-bold text-indigo-800 mb-2 text-sm">Idea clave para Hamming:</h4>
            <p className="text-sm text-indigo-900">
              En el código de Hamming, el síndrome <TeX>{'s = H_r \\cdot y^T'}</TeX> es directamente la
              representación binaria de la posición del error. Si <TeX>{'s \\neq 0'}</TeX>, la posición
              del error es el entero <TeX>{'j'}</TeX> cuya representación binaria es <TeX>s</TeX>. ¡No
              necesitamos buscar!
            </p>
          </div>

          <Algorithm id="2.5.3" title="Decodificador eficiente para Hamming">
            <div className="space-y-1">
              <p><span className="text-blue-400">Entrada:</span> <span className="text-green-400">y ∈ 𝔽₂ⁿ</span></p>
              <p className="mt-2">1. Calcular <span className="text-yellow-300">s = Hᵣ · yᵀ</span></p>
              <p>2. <span className="text-yellow-300">si</span> s = 0: retornar y</p>
              <p>3. Sea <span className="text-yellow-300">j = entero(s)</span> (interpretar s como número binario)</p>
              <p>4. Invertir bit j: <span className="text-yellow-300">ŷ = y ⊕ eⱼ</span></p>
              <p>5. Retornar ŷ</p>
              <p className="mt-2 text-slate-400">// Tiempo: O(n log n) — ¡lineal!</p>
            </div>
          </Algorithm>

          <Theorem id="2.5.1" title="Decodificación eficiente">
            <p>El código de Hamming <TeX>{'[2^r - 1, 2^r - r - 1, 3]_2'}</TeX> es 1-error-corregible con
              tiempo de decodificación <TeX>{'O(n \\log n)'}</TeX>.</p>
          </Theorem>
        </div>
      </Section>

      <SyndromeDecoder />

      <WeightEnumerator />

      <StandardArrayView />

      <GaloisFieldCalc />

      {/* ===== 2.6 CÓDIGO DUAL ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">2.6 Código Dual, Simplex y Hadamard</h3>

        <div className="space-y-4">
          <Definition title="Definición 2.6.1 — Código dual">
            <p className="text-sm text-slate-700">
              El <strong>dual</strong> de un código <TeX>{'[n, k]_q'}</TeX> con matriz generatriz <TeX>G</TeX> y
              paridad <TeX>H</TeX> es el código <TeX>{'C^\\perp'}</TeX> generado por <TeX>H</TeX>.
              Tiene parámetros <TeX>{'[n, n-k]_q'}</TeX>.
            </p>
            <FormulaBox className="mt-2">
              <TeX block>{'C^\\perp = \\{v \\in \\mathbb{F}_q^n : \\langle v, c \\rangle = 0 \\;\\; \\forall c \\in C\\}'}</TeX>
            </FormulaBox>
          </Definition>

          <Example title="Dual del codigo de Hamming [7,4,3]" steps={[
            <div>
              <p><strong>Paso 1:</strong> Partimos de la matriz generatriz sistematica del Hamming [7,4,3]:</p>
              <div className="font-mono bg-white dark:bg-slate-900 p-2 rounded mt-2 text-xs">
                <TeX block>{'G = [I_4 \\mid P] = \\begin{pmatrix} 1&0&0&0&1&1&0 \\\\ 0&1&0&0&1&0&1 \\\\ 0&0&1&0&0&1&1 \\\\ 0&0&0&1&1&1&1 \\end{pmatrix}'}</TeX>
              </div>
              <p className="mt-2">La submatriz de paridad es:</p>
              <div className="font-mono bg-white dark:bg-slate-900 p-2 rounded mt-2 text-xs">
                <TeX block>{'P = \\begin{pmatrix} 1&1&0 \\\\ 1&0&1 \\\\ 0&1&1 \\\\ 1&1&1 \\end{pmatrix}'}</TeX>
              </div>
            </div>,
            <div>
              <p><strong>Paso 2:</strong> La matriz de paridad del Hamming se construye como <TeX>{'H = [-P^T \\mid I_3]'}</TeX>.</p>
              <p className="mt-2">En <TeX>{'\\mathbb{F}_2'}</TeX>, <TeX>{'-P^T = P^T'}</TeX> (pues <TeX>{'-1 = 1'}</TeX>). Calculamos la transpuesta:</p>
              <div className="font-mono bg-white dark:bg-slate-900 p-2 rounded mt-2 text-xs">
                <TeX block>{'P^T = \\begin{pmatrix} 1&1&0&1 \\\\ 1&0&1&1 \\\\ 0&1&1&1 \\end{pmatrix}'}</TeX>
              </div>
              <p className="mt-2">Asi:</p>
              <div className="font-mono bg-white dark:bg-slate-900 p-2 rounded mt-2 text-xs">
                <TeX block>{'H = \\begin{pmatrix} 1&1&0&1&1&0&0 \\\\ 1&0&1&1&0&1&0 \\\\ 0&1&1&1&0&0&1 \\end{pmatrix}'}</TeX>
              </div>
            </div>,
            <div>
              <p><strong>Paso 3:</strong> El <strong>codigo dual</strong> <TeX>{'C^\\perp'}</TeX> es el codigo generado por <TeX>H</TeX>.</p>
              <p className="mt-2">Como <TeX>H</TeX> tiene 3 filas y 7 columnas, el dual es un codigo <TeX>{'[7, 3]_2'}</TeX>. Este es el <strong>codigo Simplex</strong> <TeX>{'C_{Sim,3}'}</TeX>.</p>
              <p className="mt-2">Las <TeX>{'2^3 = 8'}</TeX> palabras codigo del dual son todas las combinaciones lineales de las filas de <TeX>H</TeX>:</p>
              <div className="font-mono bg-white dark:bg-slate-900 p-2 rounded mt-2 text-xs space-y-0.5">
                <p>(0,0,0,0,0,0,0) &mdash; wt = 0</p>
                <p>(1,1,0,1,1,0,0) &mdash; wt = 4</p>
                <p>(1,0,1,1,0,1,0) &mdash; wt = 4</p>
                <p>(0,1,1,1,0,0,1) &mdash; wt = 4</p>
                <p>(0,1,1,0,1,1,0) &mdash; wt = 4</p>
                <p>(1,0,1,0,1,0,1) &mdash; wt = 4</p>
                <p>(1,1,0,0,0,1,1) &mdash; wt = 4</p>
                <p>(0,0,0,1,1,1,1) &mdash; wt = 4</p>
              </div>
            </div>,
            <div>
              <p><strong>Paso 4:</strong> Observaciones sobre el dual.</p>
              <p className="mt-2">Toda palabra codigo no nula tiene peso exactamente <TeX>{'2^{r-1} = 2^2 = 4'}</TeX>. Por lo tanto:</p>
              <div className="font-mono bg-white dark:bg-slate-900 p-2 rounded mt-2 text-xs">
                <p>Distancia del Simplex [7,3]: <strong>d = 4</strong></p>
              </div>
              <p className="mt-2">Verificacion de ortogonalidad: <TeX>{'G \\cdot H^T = 0'}</TeX>. Por ejemplo, la fila 1 de <TeX>G</TeX> por la fila 1 de <TeX>H</TeX>:</p>
              <div className="font-mono bg-white dark:bg-slate-900 p-2 rounded mt-2 text-xs">
                <p><TeX>{'(1,0,0,0,1,1,0) \\cdot (1,1,0,1,1,0,0) = 1+0+0+0+1+0+0 = 2 \\equiv 0 \\pmod{2}'}</TeX></p>
              </div>
              <p className="mt-1 text-xs text-slate-500">Cada palabra del Hamming es ortogonal a cada palabra del Simplex.</p>
            </div>,
          ]} />

          <Definition title="Definición 2.6.2 — Códigos Simplex y Hadamard">
            <p className="text-sm text-slate-700">
              El <strong>código Simplex</strong> <TeX>{'C_{Sim,r}'}</TeX> es el dual del código de
              Hamming <TeX>{'C_{H,r}'}</TeX>: un código <TeX>{'[2^r - 1, \\, r]_2'}</TeX>.
            </p>
            <p className="text-sm text-slate-700 mt-1">
              El <strong>código Hadamard</strong> <TeX>{'C_{Had,r}'}</TeX> es el código <TeX>{'[2^r, \\, r]_2'}</TeX> obtenido
              al agregar una columna de ceros a la matriz generatriz del Simplex.
            </p>
          </Definition>

          <Theorem id="2.6.3" variant="proposition">
            <p>
              Los códigos Simplex y Hadamard tienen distancia <TeX>{'d = 2^{r-1}'}</TeX>. Toda palabra
              código no nula tiene peso <strong>exactamente</strong> <TeX>{'2^{r-1}'}</TeX>.
            </p>
          </Theorem>

          <Proof title="Demostración." variant="proposition">
            <p>
              Sea <TeX>{'m \\neq 0 \\in \\mathbb{F}_2^r'}</TeX>. La palabra código es{' '}
              <TeX>{'c = m \\cdot H_r'}</TeX>, donde <TeX>{'H_r'}</TeX> tiene como columnas todos los
              vectores no nulos de <TeX>{'\\mathbb{F}_2^r'}</TeX>. La coordenada <TeX>i</TeX> de <TeX>c</TeX> es{' '}
              <TeX>{'\\langle m, h_i \\rangle \\pmod{2}'}</TeX> donde <TeX>{'h_i'}</TeX> es la columna <TeX>i</TeX>.
              Exactamente la mitad de los <TeX>{'2^r - 1'}</TeX> vectores no nulos tienen producto interno 1
              con <TeX>m</TeX> (el hiperplano <TeX>{'\\{x : \\langle m, x \\rangle = 0\\}'}</TeX> tiene{' '}
              <TeX>{'2^{r-1}'}</TeX> elementos, de los cuales uno es <TeX>{'\\mathbf{0}'}</TeX>). Así{' '}
              <TeX>{'\\text{wt}(c) = 2^{r-1}'}</TeX>.
            </p>
          </Proof>

          <div className="bg-slate-50 border border-slate-200 p-4 rounded-lg">
            <h4 className="font-bold text-slate-700 mb-2 text-sm">Dos familias extremas:</h4>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="bg-white p-3 rounded border">
                <p className="font-bold text-indigo-800">Hamming</p>
                <p className="text-xs"><TeX>{'R \\to 1, \\; \\delta \\to 0'}</TeX></p>
                <p className="text-xs text-slate-600">Tasa máxima, no asintóticamente bueno.</p>
              </div>
              <div className="bg-white p-3 rounded border">
                <p className="font-bold text-amber-800">Hadamard</p>
                <p className="text-xs"><TeX>{'R \\to 0, \\; \\delta \\to 1/2'}</TeX></p>
                <p className="text-xs text-slate-600">Distancia máxima, no asintóticamente bueno.</p>
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-2">
              Ninguno es asintóticamente bueno (<TeX>{'R > 0'}</TeX> y <TeX>{'\\delta > 0'}</TeX> simultáneamente).
              Los Capítulos 3 y 4 demostrarán que tales códigos existen.
            </p>
          </div>
        </div>
      </Section>

      <StudyQuestions title="Preguntas de Estudio — Capítulo 2" questions={[
        {
          type: 'computational',
          question: <span>Dada <TeX>{'G = [I_4 \\mid P]'}</TeX> del código Hamming [7,4], calcula <TeX>{'H'}</TeX> explícitamente y verifica que <TeX>{'GH^T = 0'}</TeX>.</span>,
          answer: <span><TeX>{'P = \\begin{pmatrix} 1&1&0 \\\\ 1&0&1 \\\\ 0&1&1 \\\\ 1&1&1 \\end{pmatrix}'}</TeX>, luego <TeX>{'H = [-P^T | I_3] = [P^T | I_3]'}</TeX> en <TeX>{'\\mathbb{F}_2'}</TeX>. La verificación: cada fila de <TeX>G</TeX> por cada columna de <TeX>{'H^T'}</TeX> suma 0 mod 2. Por ejemplo, fila 1 de G = (1,0,0,0,1,1,0), columna 1 de <TeX>{'H^T'}</TeX> = (1,1,0,1,1,0,0): producto = 1+0+0+0+1+0+0 = 2 ≡ 0.</span>,
        },
        {
          type: 'conceptual',
          question: <span>¿Por qué el síndrome <TeX>{'s = Hr^T'}</TeX> no depende de la palabra código transmitida?</span>,
          answer: <span>Porque <TeX>{'r = c + e'}</TeX> y <TeX>{'Hc^T = 0'}</TeX> para toda codeword <TeX>c</TeX>. Así <TeX>{'s = H(c+e)^T = Hc^T + He^T = 0 + He^T = He^T'}</TeX>. El síndrome solo ve el error.</span>,
        },
        {
          type: 'proof',
          question: <span>Demuestra que la distancia de un código lineal <TeX>{'[n,k]'}</TeX> es igual al menor número de columnas de <TeX>H</TeX> que son linealmente dependientes.</span>,
          answer: <span>Si <TeX>{'c \\in C'}</TeX> tiene peso <TeX>w</TeX> con coordenadas no nulas en <TeX>{'\\{i_1,\\ldots,i_w\\}'}</TeX>, entonces <TeX>{'Hc^T = 0'}</TeX> implica <TeX>{'\\sum_j c_{i_j} H_{i_j} = 0'}</TeX> con todos los <TeX>{'c_{i_j} \\neq 0'}</TeX>: esas <TeX>w</TeX> columnas son LD. Recíprocamente, si <TeX>d</TeX> columnas son LD, podemos construir una codeword de peso <TeX>d</TeX>. Como <TeX>{'d = w_{min}'}</TeX>, ambos coinciden.</span>,
        },
        {
          type: 'computational',
          question: <span>¿Cuántos síndromes distintos hay para el código Hamming [7,4]? ¿Y cuántos patrones de error corregibles existen?</span>,
          answer: <span>Síndromes: <TeX>{'2^{n-k} = 2^3 = 8'}</TeX>. Patrones corregibles: 1 (sin error) + 7 (un error en cada posición) = <TeX>{'1 + n = 8'}</TeX>. ¡Coinciden! Esto es precisamente porque Hamming es perfecto.</span>,
        },
        {
          type: 'conceptual',
          question: <span>El código dual del Hamming [7,4,3] es el Simplex [7,3,4]. ¿Por qué el dual tiene dimensión <TeX>{'n-k=3'}</TeX> y no <TeX>4</TeX>?</span>,
          answer: <span>El dual es generado por <TeX>H</TeX> (la matriz de paridad), que tiene <TeX>{'n-k=3'}</TeX> filas. Así su dimensión es 3. En general, <TeX>{'\\dim(C) + \\dim(C^\\perp) = n'}</TeX>.</span>,
        },
      ]} />
    </Chapter>
  )
}
