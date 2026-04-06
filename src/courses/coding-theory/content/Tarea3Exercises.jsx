import { useState } from 'react'
import Chapter from '@/platform/components/Chapter'
import Section from '@/platform/components/Section'
import Definition from '@/platform/components/Definition'
import Proof from '@/platform/components/Proof'
import TeX from '@/platform/components/TeX'
import FormulaBox from '@/platform/components/FormulaBox'
import Quiz from '@/platform/components/Quiz'
import TriangleInequalitySim from '@/courses/coding-theory/simulators/TriangleInequalitySim'
import PuncturingExtensionSim from '@/courses/coding-theory/simulators/PuncturingExtensionSim'
import F3CodeBuilder from '@/courses/coding-theory/simulators/F3CodeBuilder'
import ParityCheckCalculator from '@/courses/coding-theory/simulators/ParityCheckCalculator'
import GriesmerBoundSim from '@/courses/coding-theory/simulators/GriesmerBoundSim'
import {
  quizTarea3_ej1, quizTarea3_ej2, quizTarea3_ej3,
  quizTarea3_ej4, quizTarea3_ej5,
} from '@/courses/coding-theory/lib/quizData'

/* ── Inline expandable Q&A ── */
function QA({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="my-3 p-3 rounded-lg border border-indigo-200 dark:border-indigo-800 bg-indigo-50/50 dark:bg-indigo-900/10">
      <button onClick={() => setOpen(!open)} className="w-full text-left flex items-start gap-2 text-sm font-semibold text-indigo-800 dark:text-indigo-300">
        <span className="shrink-0 mt-0.5">{open ? '▾' : '▸'}</span>
        <span>{q}</span>
      </button>
      {open && <p className="mt-2 ml-5 text-sm text-slate-700 dark:text-slate-300">{a}</p>}
    </div>
  )
}

function Analogy({ children }) {
  return (
    <div className="my-3 p-3 rounded-lg border-l-4 border-amber-400 bg-amber-50/50 dark:bg-amber-900/10 text-sm text-slate-700 dark:text-slate-300">
      <span className="font-bold text-amber-700 dark:text-amber-400 mr-1">Analogía:</span>
      {children}
    </div>
  )
}

function Example({ title, children }) {
  return (
    <div className="my-3 p-4 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
      <h5 className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">{title}</h5>
      <div className="text-sm text-slate-600 dark:text-slate-400">{children}</div>
    </div>
  )
}

export default function Tarea3Exercises() {
  return (
    <Chapter title="Tarea 3: Ejercicios a Profundidad">
      <p className="text-slate-600 dark:text-slate-400">
        Análisis exhaustivo de los cinco ejercicios de la Tarea 3 de Teoría de Códigos (UNAM, Computación Distribuida 2026-II).
        Cada ejercicio incluye la demostración completa, analogías, ejemplos concretos, preguntas de reflexión y simuladores interactivos.
      </p>

      {/* ╔══════════════════════════════════════════════════════╗ */}
      {/* ║  EJERCICIO 1: DESIGUALDAD TRIANGULAR                ║ */}
      {/* ╚══════════════════════════════════════════════════════╝ */}
      <Section>
        <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-1">
          Ejercicio 1: Desigualdad Triangular para la Distancia de Hamming
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 italic">
          Demostrar que <TeX>{'\\Delta(x,y) \\leq \\Delta(x,z) + \\Delta(z,y)'}</TeX> para todo <TeX>{'x, y, z \\in \\Sigma^n'}</TeX>.
        </p>

        <Definition title="Recordatorio: Distancia de Hamming">
          <p className="text-sm">
            <TeX>{'\\Delta(x,y) = |\\{i \\in \\{1,\\ldots,n\\} : x_i \\neq y_i\\}|'}</TeX>. Cuenta el número de posiciones donde dos vectores difieren.
          </p>
        </Definition>

        <Analogy>
          Imagina que comparas dos palabras letra por letra (como en el juego Wordle).
          La distancia de Hamming es cuántas letras están en posición incorrecta.
          La desigualdad triangular dice: si vas de la palabra A a la C pasando por B,
          el número de cambios directos de A→C no puede ser mayor que los cambios A→B más B→C.
          Es como decir que un atajo nunca es más largo que dar la vuelta.
        </Analogy>

        <h4 className="font-bold text-slate-700 dark:text-slate-300 mt-4 mb-2">1.1 Función indicadora coordenada a coordenada</h4>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
          Definimos la función <strong>indicadora de diferencia</strong> para una sola coordenada:
        </p>
        <FormulaBox>
          <TeX block>{'\\delta(a, b) = \\begin{cases} 0 & \\text{si } a = b \\\\ 1 & \\text{si } a \\neq b \\end{cases}'}</TeX>
        </FormulaBox>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
          Con esta definición, la distancia de Hamming es simplemente: <TeX>{'\\Delta(x,y) = \\sum_{i=1}^{n} \\delta(x_i, y_i)'}</TeX>.
          Si probamos la desigualdad para <strong>cada coordenada</strong>, la suma hereda la propiedad.
        </p>

        <h4 className="font-bold text-slate-700 dark:text-slate-300 mt-4 mb-2">1.2 Demostración por casos</h4>
        <Proof title="Demostración de la desigualdad triangular" variant="theorem">
          <p>Para cada coordenada <TeX>{'i'}</TeX>, queremos probar:</p>
          <FormulaBox><TeX block>{'\\delta(x_i, y_i) \\leq \\delta(x_i, z_i) + \\delta(z_i, y_i)'}</TeX></FormulaBox>

          <p className="mt-2"><strong>Caso 1:</strong> <TeX>{'x_i = y_i'}</TeX>.</p>
          <p>Entonces <TeX>{'\\delta(x_i, y_i) = 0'}</TeX>. Como <TeX>{'\\delta'}</TeX> nunca es negativa, <TeX>{'0 \\leq \\delta(x_i,z_i) + \\delta(z_i,y_i)'}</TeX> se cumple trivialmente.</p>

          <p className="mt-2"><strong>Caso 2:</strong> <TeX>{'x_i \\neq y_i'}</TeX>.</p>
          <p>Entonces <TeX>{'\\delta(x_i, y_i) = 1'}</TeX>. El símbolo intermedio <TeX>{'z_i'}</TeX> no puede ser igual a ambos simultáneamente (pues <TeX>{'x_i \\neq y_i'}</TeX>). Por tanto:</p>
          <ul className="ml-4 mt-1">
            <li>Si <TeX>{'z_i \\neq x_i'}</TeX>, entonces <TeX>{'\\delta(x_i, z_i) = 1'}</TeX>.</li>
            <li>Si <TeX>{'z_i \\neq y_i'}</TeX>, entonces <TeX>{'\\delta(z_i, y_i) = 1'}</TeX>.</li>
          </ul>
          <p className="mt-1">Al menos uno de los dos vale 1, así que su suma es ≥ 1. Concluimos <TeX>{'1 \\leq \\delta(x_i,z_i) + \\delta(z_i,y_i)'}</TeX>.</p>

          <p className="mt-2">Sumando sobre las <TeX>{'n'}</TeX> coordenadas:</p>
          <FormulaBox><TeX block>{'\\Delta(x,y) = \\sum_i \\delta(x_i,y_i) \\leq \\sum_i (\\delta(x_i,z_i) + \\delta(z_i,y_i)) = \\Delta(x,z) + \\Delta(z,y)'}</TeX></FormulaBox>
        </Proof>

        <Example title="Ejemplo numérico">
          <p>Sean <TeX>{'x = 10110'}</TeX>, <TeX>{'y = 01100'}</TeX>, <TeX>{'z = 11100'}</TeX>.</p>
          <ul className="mt-1 space-y-1">
            <li><TeX>{'\\Delta(x,y) = 3'}</TeX> (difieren en posiciones 1, 2, 5)</li>
            <li><TeX>{'\\Delta(x,z) = 1'}</TeX> (difieren en posición 2)</li>
            <li><TeX>{'\\Delta(z,y) = 2'}</TeX> (difieren en posiciones 1, 5)</li>
            <li>Verificación: <TeX>{'3 \\leq 1 + 2 = 3'}</TeX>. ¡Igualdad! (z está "en el camino")</li>
          </ul>
        </Example>

        <QA
          q="¿Puede ocurrir igualdad estricta Δ(x,y) = Δ(x,z) + Δ(z,y)? ¿Cuándo?"
          a="Sí. Ocurre cuando z está 'entre' x e y, es decir, para cada coordenada donde x y y difieren, z coincide con uno de los dos. Es análogo a que un punto esté exactamente en el segmento entre otros dos en geometría euclidiana."
        />
        <QA
          q="¿La distancia de Hamming es una métrica? ¿Qué otras propiedades necesita?"
          a="Sí, es una métrica completa. Además de la desigualdad triangular necesita: (1) Δ(x,y) ≥ 0 (no negatividad), (2) Δ(x,y) = 0 ⟺ x = y (identidad de indiscernibles), y (3) Δ(x,y) = Δ(y,x) (simetría). Todas se cumplen directamente de la definición."
        />
        <QA
          q="¿Funciona esta prueba para alfabetos no binarios (q > 2)?"
          a="¡Sí! La demostración nunca usa que el alfabeto sea binario. El argumento del Caso 2 solo usa que z_i no puede ser igual a x_i y y_i a la vez cuando son distintos. Esto vale para cualquier alfabeto Σ."
        />

        <div className="mt-4">
          <TriangleInequalitySim />
        </div>
      </Section>

      {/* ╔══════════════════════════════════════════════════════╗ */}
      {/* ║  EJERCICIO 2: PERFORACIÓN Y EXTENSIÓN               ║ */}
      {/* ╚══════════════════════════════════════════════════════╝ */}
      <Section>
        <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-1">
          Ejercicio 2: Existencia de Códigos
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 italic">
          Operaciones fundamentales sobre códigos: perforación y extensión.
        </p>

        {/* 2a: Puncturing */}
        <h4 className="text-lg font-bold text-slate-800 dark:text-slate-200 mt-2 mb-2">2a) Perforación de un código (Puncturing)</h4>
        <Definition title="Problema" variant="emerald">
          <p className="text-sm">
            Probar que si existe un <TeX>{'(n, k, d)_q'}</TeX> código, entonces existe un <TeX>{'(n-1, k, d-1)_q'}</TeX> código.
          </p>
        </Definition>

        <Analogy>
          Imagina un número de serie de 7 dígitos donde cualquier par de números válidos difiere en al menos 3 dígitos.
          Si tapas (eliminas) uno de los dígitos estratégicamente, los números resultantes de 6 dígitos seguirán difiriendo en al menos 2 dígitos.
          Perforar es como tapar una columna de una tabla.
        </Analogy>

        <Proof title="Demostración" variant="lemma">
          <p>Sea <TeX>{'C'}</TeX> un código sobre alfabeto de tamaño <TeX>{'q'}</TeX>, longitud <TeX>{'n'}</TeX>, <TeX>{'q^k'}</TeX> palabras y distancia mínima <TeX>{'d \\geq 1'}</TeX>.</p>
          <p className="mt-2">Por definición de distancia mínima, existen <TeX>{'c_1, c_2 \\in C'}</TeX> con <TeX>{'\\Delta(c_1, c_2) = d'}</TeX>. Sea <TeX>{'j'}</TeX> una coordenada donde difieren: <TeX>{'c_{1,j} \\neq c_{2,j}'}</TeX>.</p>
          <p className="mt-2">Construimos <TeX>{'C\''}</TeX> eliminando la coordenada <TeX>{'j'}</TeX> de todas las palabras.</p>
          <p className="mt-2"><strong>1. Longitud:</strong> <TeX>{'n - 1'}</TeX> (trivial).</p>
          <p className="mt-2"><strong>2. Dimensión:</strong> Para que dos palabras distintas de <TeX>{'C'}</TeX> colapsen en <TeX>{'C\''}</TeX>, tendrían que diferir <em>únicamente</em> en la coordenada <TeX>{'j'}</TeX> (distancia 1). Como <TeX>{'d \\geq 2'}</TeX>, esto no ocurre. Así <TeX>{"|C'| = |C| = q^k"}</TeX>.</p>
          <p className="mt-2"><strong>3. Distancia mínima:</strong> Para cualquier par <TeX>{'x, y \\in C'}</TeX>:</p>
          <ul className="ml-4">
            <li><TeX>{"\\Delta'(x', y') = \\Delta(x,y) - 1"}</TeX> si diferían en <TeX>{'j'}</TeX></li>
            <li><TeX>{"\\Delta'(x', y') = \\Delta(x,y)"}</TeX> si eran iguales en <TeX>{'j'}</TeX></li>
          </ul>
          <p className="mt-1">La distancia mínima original era <TeX>{'d'}</TeX>, y para <TeX>{'c_1, c_2'}</TeX> (que difieren en <TeX>{'j'}</TeX>) la nueva distancia es exactamente <TeX>{'d - 1'}</TeX>.</p>
        </Proof>

        <Example title="Ejemplo: Perforar Hamming [7,4,3]">
          <p>El código de Hamming [7,4,3] tiene palabras de 7 bits con distancia mínima 3. Si perforamos la posición 5 (donde algún par a distancia 3 difiere), obtenemos un código [6,4,2]. Este código detecta 1 error pero ya no corrige ninguno.</p>
        </Example>

        <QA
          q="¿Por qué elegimos específicamente una posición donde c₁ y c₂ difieren?"
          a="Porque necesitamos garantizar que la distancia mínima baje exactamente a d−1 (no más). Si eligiéramos una posición donde c₁ y c₂ coinciden, su distancia no cambiaría, pero algún otro par podría bajar a d−1 de todas formas. La elección estratégica nos da un testigo concreto de que d−1 se alcanza."
        />

        {/* 2b: Extension */}
        <h4 className="text-lg font-bold text-slate-800 dark:text-slate-200 mt-6 mb-2">2b) Extensión de un código binario</h4>
        <Definition title="Problema" variant="amber">
          <p className="text-sm">
            Suponga que <TeX>{'d'}</TeX> es par. Probar que existe un <TeX>{'(n, k, d)'}</TeX> código binario si y solo si existe un <TeX>{'(n-1, k, d-1)'}</TeX> código binario.
          </p>
        </Definition>

        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
          La dirección <TeX>{'(\\Rightarrow)'}</TeX> es exactamente la perforación del inciso anterior.
          La dirección interesante es <TeX>{'(\\Leftarrow)'}</TeX>: construir el código grande a partir del pequeño.
        </p>

        <h5 className="font-bold text-slate-700 dark:text-slate-300 mt-3 mb-1">Construcción: agregar bit de paridad</h5>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
          Dado <TeX>{"C'"}</TeX> con parámetros <TeX>{'(n-1, k, d-1)'}</TeX> (donde <TeX>{'d-1'}</TeX> es impar),
          para cada palabra <TeX>{"x' = (x_1, \\ldots, x_{n-1}) \\in C'"}</TeX> agregamos:
        </p>
        <FormulaBox>
          <TeX block>{'x_n = \\left(\\sum_{i=1}^{n-1} x_i\\right) \\bmod 2'}</TeX>
        </FormulaBox>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
          Esto fuerza que <strong>todas las palabras en <TeX>{'C'}</TeX> tengan peso par</strong> (número par de 1s).
        </p>

        <Analogy>
          Es como agregar un dígito verificador a una tarjeta de crédito (algoritmo de Luhn).
          El dígito extra no agrega información nueva, pero garantiza una propiedad estructural
          que permite detectar ciertos tipos de errores.
        </Analogy>

        <Proof title="¿Por qué la distancia sube de d−1 a d?" variant="theorem">
          <p>En códigos binarios lineales, <TeX>{'\\Delta(x,y) = \\text{wt}(x \\oplus y)'}</TeX>.</p>
          <p className="mt-1">Como tanto <TeX>{'x'}</TeX> como <TeX>{'y'}</TeX> tienen peso par (por el bit de paridad), su XOR <TeX>{'x \\oplus y'}</TeX> también tiene peso par. Es decir, <strong>la distancia entre cualquier par es par</strong>.</p>
          <p className="mt-1">La distancia original era al menos <TeX>{'d - 1'}</TeX> (impar). Al ser ahora par, debe ser al menos <TeX>{'d - 1 + 1 = d'}</TeX>.</p>
          <p className="mt-1">Además, para las palabras <TeX>{'c_1, c_2'}</TeX> cuya distancia original era exactamente <TeX>{'d-1'}</TeX> (impar), sus bits de paridad son distintos (<TeX>{'\\delta = 1'}</TeX>), así que la nueva distancia es <TeX>{'(d-1) + 1 = d'}</TeX> exactamente.</p>
        </Proof>

        <Example title="Ejemplo concreto: (5,k,3) → (6,k,4)">
          <div className="font-mono text-xs space-y-1">
            <p>Código original (5 bits, d=3 impar):</p>
            <p>  00000 → wt=0</p>
            <p>  11001 → wt=3</p>
            <p>  01101 → wt=3</p>
            <p className="mt-1">Código extendido (6 bits, d=4 par):</p>
            <p>  00000<strong className="text-amber-600">0</strong> → wt=0</p>
            <p>  11001<strong className="text-amber-600">1</strong> → wt=4 (paridad: 1+1+0+0+1=3 impar → agregar 1)</p>
            <p>  01101<strong className="text-amber-600">1</strong> → wt=4</p>
            <p className="mt-1 text-slate-500">Todos los pesos son pares. La distancia mínima subió de 3 a 4.</p>
          </div>
        </Example>

        <QA
          q="¿Por qué se necesita que d sea par para que la equivalencia funcione?"
          a="Porque la extensión solo puede subir la distancia de impar a par (sumando 1). Si d fuera impar, el código pequeño tendría d−1 par, y agregar paridad no aumentaría la distancia (ya es par). La técnica específicamente explota el salto impar→par."
        />
        <QA
          q="¿Qué pasa si aplicamos perforación y luego extensión? ¿Recuperamos el código original?"
          a="No necesariamente el mismo código, pero sí uno con los mismos parámetros. Perforar da (n−1,k,d−1), y si d es par, extender regresa a (n,k,d). Pero las palabras código podrían ser diferentes del original."
        />

        <div className="mt-4">
          <PuncturingExtensionSim />
        </div>
      </Section>

      {/* ╔══════════════════════════════════════════════════════╗ */}
      {/* ║  EJERCICIO 3: CONSTRUCCIÓN SOBRE F₃                 ║ */}
      {/* ╚══════════════════════════════════════════════════════╝ */}
      <Section>
        <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-1">
          Ejercicio 3: Construcción sobre <TeX>{'\\mathbb{F}_3'}</TeX>
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 italic">
          Construir un código lineal <TeX>{'(n=4, k=2, d=3)'}</TeX> sobre <TeX>{'\\mathbb{F}_3 = \\{0, 1, 2\\}'}</TeX>.
        </p>

        <Definition title="¿Por qué este código es especial?">
          <p className="text-sm">
            Alcanza la cota de Singleton: <TeX>{'d = n - k + 1 = 4 - 2 + 1 = 3'}</TeX>. Es un código <strong>MDS</strong>
            (Maximum Distance Separable). En solo 4 símbolos ternarios, codifica 2 símbolos de información con la máxima protección posible.
          </p>
        </Definition>

        <Analogy>
          Es como diseñar un código PIN de 4 dígitos ternarios (0, 1, 2) donde puedes codificar
          9 mensajes distintos (<TeX>{'3^2 = 9'}</TeX>) y cualquier par de PINs válidos difiere en al
          menos 3 de las 4 posiciones. Si alguien comete 1 error al ingresarlo, puedes corregirlo.
        </Analogy>

        <h4 className="font-bold text-slate-700 dark:text-slate-300 mt-4 mb-2">3.1 Forma estándar</h4>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
          Buscamos <TeX>{'G = [I_2 \\mid P]'}</TeX> donde <TeX>{'P \\in \\mathbb{F}_3^{2 \\times 2}'}</TeX>:
        </p>
        <FormulaBox>
          <TeX block>{'G = \\begin{pmatrix} 1 & 0 & a & b \\\\ 0 & 1 & c & d \\end{pmatrix}'}</TeX>
        </FormulaBox>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
          Un mensaje <TeX>{'v = (v_1, v_2) \\in \\mathbb{F}_3^2'}</TeX> se codifica como:
        </p>
        <FormulaBox>
          <TeX block>{'v \\cdot G = (v_1,\\; v_2,\\; v_1 a + v_2 c,\\; v_1 b + v_2 d)'}</TeX>
        </FormulaBox>

        <h4 className="font-bold text-slate-700 dark:text-slate-300 mt-4 mb-2">3.2 Restricciones sobre P</h4>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
          Por el <strong>Teorema 1</strong> (distancia = peso mínimo), necesitamos que toda palabra no nula tenga peso ≥ 3.
        </p>

        <div className="ml-4 text-sm text-slate-600 dark:text-slate-400 space-y-2">
          <p><strong>Paso 1:</strong> Para <TeX>{'v = (1, 0)'}</TeX>: <TeX>{'c_1 = (1, 0, a, b)'}</TeX>. Ya tiene un 1 y un 0. Para wt ≥ 3 necesitamos <TeX>{'a \\neq 0'}</TeX> <em>y</em> <TeX>{'b \\neq 0'}</TeX>. Elegimos <TeX>{'a = 1, b = 1'}</TeX>.</p>
          <p><strong>Paso 2:</strong> Para <TeX>{'v = (0, 1)'}</TeX>: <TeX>{'c_2 = (0, 1, c, d)'}</TeX>. Igual, <TeX>{'c \\neq 0'}</TeX> y <TeX>{'d \\neq 0'}</TeX>.</p>
          <p><strong>Paso 3:</strong> ¡Cuidado! Si <TeX>{'(c,d) = (1,1) = (a,b)'}</TeX>, entonces para <TeX>{'v = (1, 2)'}</TeX>:</p>
          <FormulaBox>
            <TeX block>{'1 \\cdot (1,0,1,1) + 2 \\cdot (0,1,1,1) = (1, 2, 1+2, 1+2) \\equiv (1, 2, 0, 0) \\pmod{3}'}</TeX>
          </FormulaBox>
          <p>¡Peso 2! Esto viola <TeX>{'d = 3'}</TeX>. El problema: <TeX>{'(a,b)'}</TeX> y <TeX>{'(c,d)'}</TeX> son linealmente dependientes.</p>
          <p><strong>Solución:</strong> Elegir <TeX>{'(c,d) = (1,2)'}</TeX> que es independiente de <TeX>{'(1,1)'}</TeX>.</p>
        </div>

        <h4 className="font-bold text-slate-700 dark:text-slate-300 mt-4 mb-2">3.3 Verificación exhaustiva</h4>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
          Con <TeX>{'G = \\begin{pmatrix} 1 & 0 & 1 & 1 \\\\ 0 & 1 & 1 & 2 \\end{pmatrix}'}</TeX>, las <TeX>{'3^2 - 1 = 8'}</TeX> palabras no nulas son:
        </p>

        <div className="grid grid-cols-2 gap-2 text-xs font-mono mb-3">
          {[
            ['(1,0)', '(1,0,1,1)', 3], ['(2,0)', '(2,0,2,2)', 3],
            ['(0,1)', '(0,1,1,2)', 3], ['(0,2)', '(0,2,2,1)', 3],
            ['(1,1)', '(1,1,2,0)', 3], ['(2,2)', '(2,2,1,0)', 3],
            ['(1,2)', '(1,2,0,2)', 3], ['(2,1)', '(2,1,0,1)', 3],
          ].map(([m, c, w]) => (
            <div key={m} className="flex items-center gap-2 p-1.5 rounded bg-slate-50 dark:bg-slate-700/50">
              <span className="text-slate-400">{m} →</span>
              <span className="text-indigo-700 dark:text-indigo-300">{c}</span>
              <span className="ml-auto text-emerald-600 dark:text-emerald-400">wt={w}</span>
            </div>
          ))}
        </div>
        <p className="text-sm text-emerald-700 dark:text-emerald-400 font-bold">
          Todas tienen peso exactamente 3. El código es MDS: <TeX>{'\\Delta(C) = 3'}</TeX>.
        </p>

        <QA
          q="¿Por qué todas las palabras tienen peso exactamente 3 y no solo ≥ 3?"
          a="Porque con n=4 y d=3, el peso máximo posible es 4. Pero un análisis muestra que para este código particular, ninguna combinación lineal produce peso 4. Esto no es obligatorio para un código MDS; lo que importa es que el mínimo sea 3."
        />
        <QA
          q="¿Cuántas matrices G válidas (que den d=3) existen sobre F₃?"
          a="Las columnas de P deben ser linealmente independientes y no nulas. Hay 8 vectores no nulos en F₃², y debemos elegir pares independientes. De 8×8=64 pares, restamos los 8×2=16 pares dependientes (λ·v). Hay 48 matrices P válidas, aunque muchas dan códigos equivalentes por permutación."
        />

        <div className="mt-4">
          <F3CodeBuilder />
        </div>
      </Section>

      {/* ╔══════════════════════════════════════════════════════╗ */}
      {/* ║  EJERCICIO 4: MATRICES DE COMPROBACIÓN              ║ */}
      {/* ╚══════════════════════════════════════════════════════╝ */}
      <Section>
        <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-1">
          Ejercicio 4: Matrices de Comprobación de Paridad
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 italic">
          Exhibición de G y H, caracterización de un código desde H, y deducción teórica de la fórmula H = [−P^T | I].
        </p>

        {/* 4a */}
        <h4 className="text-lg font-bold text-slate-800 dark:text-slate-200 mt-2 mb-2">4a) Exhibición de G y H</h4>

        <h5 className="font-bold text-slate-700 dark:text-slate-300 mt-3 mb-1">i. Código de paridad par <TeX>{'C_\\oplus'}</TeX> con k = 2</h5>
        <div className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
          <p>Mensajes de 2 bits. La palabra codificada es <TeX>{'(v_1, v_2, v_1 \\oplus v_2)'}</TeX>: se agrega la suma XOR como bit de paridad.</p>
          <FormulaBox><TeX block>{'G = \\begin{pmatrix} 1 & 0 & 1 \\\\ 0 & 1 & 1 \\end{pmatrix}, \\qquad H = \\begin{pmatrix} 1 & 1 & 1 \\end{pmatrix}'}</TeX></FormulaBox>
          <p>La ecuación de paridad es <TeX>{'y_1 + y_2 + y_3 = 0 \\pmod{2}'}</TeX>: la suma de todos los bits debe ser par.</p>
        </div>

        <h5 className="font-bold text-slate-700 dark:text-slate-300 mt-4 mb-1">ii. Código de repetición <TeX>{'C_{2,rep}'}</TeX> con k = 2</h5>
        <div className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
          <p>Cada bloque de 2 bits se repite una vez: <TeX>{'(v_1, v_2) \\to (v_1, v_2, v_1, v_2)'}</TeX>.</p>
          <FormulaBox><TeX block>{'G = \\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\end{pmatrix} = [I_2 \\mid I_2], \\qquad H = \\begin{pmatrix} 1 & 0 & 1 & 0 \\\\ 0 & 1 & 0 & 1 \\end{pmatrix}'}</TeX></FormulaBox>
          <p>Las ecuaciones son <TeX>{'y_1 = y_3'}</TeX> y <TeX>{'y_2 = y_4'}</TeX>: verificar que la copia es correcta.</p>
        </div>

        <Analogy>
          G es la "receta para cocinar" (cómo construir una palabra válida a partir del mensaje).
          H es el "inspector de calidad" (cómo verificar si una palabra recibida es válida).
          Si la inspección falla (Hc^T ≠ 0), sabemos que hubo un error.
        </Analogy>

        <h5 className="font-bold text-slate-700 dark:text-slate-300 mt-4 mb-1">iii. Código sobre <TeX>{'\\mathbb{F}_3'}</TeX> del Ejercicio 3</h5>
        <div className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
          <p>Con <TeX>{'P = \\begin{pmatrix} 1 & 1 \\\\ 1 & 2 \\end{pmatrix}'}</TeX>, calculamos <TeX>{'H = [-P^T \\mid I_2] \\bmod 3'}</TeX>:</p>
          <p><strong>1.</strong> <TeX>{'P^T = P'}</TeX> (es simétrica en este caso).</p>
          <p><strong>2.</strong> <TeX>{'-P^T \\bmod 3'}</TeX>: negar cada entrada y reducir mod 3.</p>
          <div className="ml-4">
            <p><TeX>{'-1 \\equiv 2 \\pmod{3}'}</TeX>, <TeX>{'-2 \\equiv 1 \\pmod{3}'}</TeX></p>
          </div>
          <FormulaBox><TeX block>{'H = \\begin{pmatrix} 2 & 2 & 1 & 0 \\\\ 2 & 1 & 0 & 1 \\end{pmatrix}'}</TeX></FormulaBox>
        </div>

        <QA
          q="¿Por qué H es de tamaño (n−k) × n y no k × n como G?"
          a="G genera el subespacio (dimensión k), H define las restricciones (n−k ecuaciones independientes). Es como un sistema de ecuaciones: si tienes k variables libres y n variables totales, necesitas n−k ecuaciones para fijar el subespacio. Juntas, G y H describen el mismo código desde perspectivas complementarias."
        />

        {/* 4b */}
        <h4 className="text-lg font-bold text-slate-800 dark:text-slate-200 mt-6 mb-2">4b) Caracterización del código desde H</h4>
        <Definition title="Problema">
          <p className="text-sm">
            Dada <TeX>{'H = \\begin{pmatrix} 0&0&0&1&1&1&1 \\\\ 0&1&1&0&0&1&1 \\\\ 1&0&1&0&1&0&1 \\end{pmatrix}'}</TeX>, determinar los parámetros <TeX>{'(n, k, d)'}</TeX>.
          </p>
        </Definition>

        <div className="text-sm text-slate-600 dark:text-slate-400 space-y-2 mt-3">
          <p><strong>Alfabeto (q):</strong> Solo hay 0s y 1s → <TeX>{'q = 2'}</TeX> (binario).</p>
          <p><strong>Longitud (n):</strong> H tiene 7 columnas → <TeX>{'n = 7'}</TeX>.</p>
          <p><strong>Dimensión (k):</strong> H tiene 3 filas → <TeX>{'n - k = 3'}</TeX> → <TeX>{'k = 4'}</TeX>.</p>
          <p><strong>Distancia (d):</strong> Buscamos el mínimo número de columnas linealmente dependientes:</p>
          <ul className="ml-4 space-y-1">
            <li><TeX>{'d = 1'}</TeX>? No hay columna cero → descartado.</li>
            <li><TeX>{'d = 2'}</TeX>? No hay columnas repetidas (son 001, 010, 011, 100, 101, 110, 111 — ¡todos los binarios del 1 al 7!) → descartado.</li>
            <li><TeX>{'d = 3'}</TeX>? Buscamos 3 columnas cuya suma mod 2 sea 0. Las columnas 2, 4 y 6 (010, 100, 110): <TeX>{'010 + 100 + 110 = 000'}</TeX>. ¡Sí!</li>
          </ul>
          <p className="font-bold text-emerald-700 dark:text-emerald-400">Conclusión: código binario (7, 4, 3)₂ — ¡es el código de Hamming!</p>
          <p>Puede detectar 2 errores o corregir <TeX>{'t = \\lfloor(3-1)/2\\rfloor = 1'}</TeX> error.</p>
        </div>

        <QA
          q="¿Notaste que las columnas de H son exactamente los números 1 a 7 en binario?"
          a="¡Sí! Esta es la construcción clásica del código de Hamming. Las columnas de H son todos los vectores binarios no nulos de longitud 3. Esto da un código perfecto: las esferas de radio 1 cubren exactamente todo F₂⁷."
        />

        {/* 4c */}
        <h4 className="text-lg font-bold text-slate-800 dark:text-slate-200 mt-6 mb-2">4c) Deducción teórica: H = [−P^T | I]</h4>
        <Proof title="Fundamento teórico" variant="proposition">
          <p><strong>1. Condición de ortogonalidad:</strong> <TeX>{'G \\cdot H^T = \\mathbf{0}_{k \\times (n-k)}'}</TeX>.</p>
          <p className="mt-1"><strong>2.</strong> Con <TeX>{'G = [I_k \\mid P]'}</TeX> y <TeX>{'H = [A \\mid B]'}</TeX>:</p>
          <FormulaBox><TeX block>{'[I_k \\mid P] \\cdot \\begin{bmatrix} A^T \\\\ B^T \\end{bmatrix} = A^T + P \\cdot B^T = \\mathbf{0}'}</TeX></FormulaBox>
          <p className="mt-1"><strong>3.</strong> Eligiendo <TeX>{'B = I_{n-k}'}</TeX> (para que H tenga filas independientes):</p>
          <FormulaBox><TeX block>{'A^T = -P \\cdot I_{n-k}^T = -P \\quad \\Rightarrow \\quad A = -P^T'}</TeX></FormulaBox>
          <p className="mt-1"><strong>4. Resultado:</strong></p>
          <FormulaBox><TeX block>{'H = [-P^T \\mid I_{n-k}]'}</TeX></FormulaBox>
          <p className="mt-1">La identidad <TeX>{'I_{n-k}'}</TeX> garantiza rango completo <TeX>{'n-k'}</TeX>, y el espacio nulo de <TeX>{'H'}</TeX> tiene dimensión <TeX>{'n - (n-k) = k'}</TeX>, aceptando exactamente las palabras de <TeX>{'C'}</TeX>.</p>
        </Proof>

        <h5 className="font-bold text-slate-700 dark:text-slate-300 mt-4 mb-1">Procedimiento general (con cualquier G)</h5>
        <ol className="text-sm text-slate-600 dark:text-slate-400 space-y-1 ml-4 list-decimal">
          <li>Llevar <TeX>{'G'}</TeX> a forma escalonada <TeX>{"G' = [I_k \\mid P]"}</TeX> por Gauss-Jordan (y permutaciones de columnas si es necesario).</li>
          <li>Aplicar la fórmula: <TeX>{"H' = [-P^T \\mid I_{n-k}]"}</TeX>.</li>
          <li>Si se permutaron columnas en el paso 1, aplicar la permutación inversa a las columnas de <TeX>{"H'"}</TeX>.</li>
        </ol>

        <QA
          q="¿Por qué elegimos B = I y no otra matriz?"
          a="Cualquier B invertible funciona (H = [-B·P^T | B]), pero B = I es la elección más simple que garantiza que H tenga filas linealmente independientes. Elegir otro B daría una H equivalente (mismo espacio nulo) pero con filas diferentes."
        />

        <div className="mt-4">
          <ParityCheckCalculator />
        </div>
      </Section>

      {/* ╔══════════════════════════════════════════════════════╗ */}
      {/* ║  EJERCICIO 5: COTA DE GRIESMER                      ║ */}
      {/* ╚══════════════════════════════════════════════════════╝ */}
      <Section>
        <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-1">
          Ejercicio 5: Cota de Griesmer para Códigos Binarios
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4 italic">
          Probar que <TeX>{'n \\geq \\sum_{i=0}^{k-1} \\lceil d/2^i \\rceil'}</TeX> para un código binario <TeX>{'(n, k, d)'}</TeX>.
        </p>

        <Definition title="Cota de Griesmer" variant="rose">
          <p className="text-sm">
            Es una cota inferior sobre la longitud <TeX>{'n'}</TeX>. Es más fuerte que la cota de Singleton
            (<TeX>{'n \\geq k + d - 1'}</TeX>) para códigos binarios con <TeX>{'d'}</TeX> grande.
          </p>
        </Definition>

        <Analogy>
          Imagina que empaquetas cajas en un camión. Cada "nivel" de la inducción es como un estante.
          El primer estante necesita exactamente <TeX>{'d'}</TeX> espacios (los 1s del primer renglón).
          Cada estante siguiente necesita al menos la mitad (redondeando hacia arriba) del anterior.
          La cota de Griesmer dice cuánto espacio total necesitas mínimo para <TeX>{'k'}</TeX> estantes.
        </Analogy>

        {/* 5a */}
        <h4 className="text-lg font-bold text-slate-800 dark:text-slate-200 mt-4 mb-2">5a) Existencia de un primer renglón de peso d</h4>
        <div className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
          <p>Por el <strong>Teorema distancia-peso</strong> en códigos lineales: <TeX>{'d(C) = \\min_{c \\neq 0} \\text{wt}(c)'}</TeX>.</p>
          <p>Existe al menos una palabra <TeX>{'c \\in C'}</TeX> con <TeX>{'\\text{wt}(c) = d'}</TeX>. Como <TeX>{'c \\neq 0'}</TeX>, es linealmente independiente por sí mismo.</p>
          <p>Por el Teorema de Extensión de la Base, podemos completar <TeX>{'\\{c\\}'}</TeX> a una base de <TeX>{'C'}</TeX> con <TeX>{'k - 1'}</TeX> vectores adicionales.</p>
          <p className="font-bold">Construimos G con <TeX>{'c'}</TeX> como primera fila. Así, el primer renglón tiene peso exactamente <TeX>{'d'}</TeX>.</p>
        </div>

        <QA
          q="¿Por qué no podemos simplemente usar Singleton (n ≥ k + d − 1) y listo?"
          a="Singleton es válida pero débil para códigos binarios. Por ejemplo, para (n,4,5)₂, Singleton dice n ≥ 8, pero Griesmer dice n ≥ 11. La diferencia es que Griesmer explota la estructura binaria (divisiones por 2), mientras Singleton funciona para cualquier q."
        />

        {/* 5b */}
        <h4 className="text-lg font-bold text-slate-800 dark:text-slate-200 mt-4 mb-2">5b) Prueba sobre el código residual C'</h4>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
          Reordenamos las columnas de G para que los <TeX>{'d'}</TeX> unos de <TeX>{'c'}</TeX> (primera fila) queden a la izquierda:
        </p>
        <FormulaBox>
          <TeX block>{'G = \\begin{pmatrix} 1 \\cdots 1 & 0 \\cdots 0 \\\\ \\hline Y & X\' \\end{pmatrix} \\quad \\leftarrow \\text{donde la primera fila tiene } d \\text{ unos y } n-d \\text{ ceros}'}</TeX>
        </FormulaBox>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 mb-2">
          El bloque <TeX>{"X'"}</TeX> (dimensión <TeX>{'(k-1) \\times (n-d)'}</TeX>) genera el <strong>código residual</strong> <TeX>{"C'"}</TeX> con parámetros <TeX>{'(n-d, k-1, d\')'}</TeX>.
        </p>

        <h5 className="font-bold text-slate-700 dark:text-slate-300 mt-3 mb-1">Demostración de que <TeX>{"d' \\geq \\lceil d/2 \\rceil"}</TeX></h5>
        <div className="text-sm text-slate-600 dark:text-slate-400 space-y-2">
          <p>Para cualquier palabra <TeX>{'x = (y, x\') \\in C'}</TeX> (donde <TeX>{'y'}</TeX> son los primeros <TeX>{'d'}</TeX> bits):</p>
          <p><strong>Desigualdad 1:</strong> Como <TeX>{'x \\in C'}</TeX>: <TeX>{"\\text{wt}(x) = \\text{wt}(y) + \\text{wt}(x') \\geq d"}</TeX></p>
          <p><strong>Desigualdad 2:</strong> <TeX>{'x + c \\in C'}</TeX> (cerrado por suma). El XOR con <TeX>{'c = (1\\ldots1, 0\\ldots0)'}</TeX> invierte los primeros <TeX>{'d'}</TeX> bits:</p>
          <FormulaBox><TeX block>{"\\text{wt}(x + c) = (d - \\text{wt}(y)) + \\text{wt}(x') \\geq d"}</TeX></FormulaBox>
          <p><strong>Sumando</strong> ambas desigualdades:</p>
          <FormulaBox><TeX block>{"\\text{wt}(y) + \\text{wt}(x') + (d - \\text{wt}(y)) + \\text{wt}(x') \\geq 2d"}</TeX></FormulaBox>
          <FormulaBox><TeX block>{"2\\,\\text{wt}(x') \\geq d \\quad \\Rightarrow \\quad \\text{wt}(x') \\geq \\lceil d/2 \\rceil"}</TeX></FormulaBox>
        </div>

        <Example title="Ejemplo: Código (7,4,3)">
          <p>Primera fila: c = (1,1,1,0,0,0,0) con wt = 3 = d.</p>
          <p>Código residual: (7−3, 4−1, d') = (4, 3, d') con d' ≥ ⌈3/2⌉ = 2.</p>
          <p>Y para C': (4, 3, 2) necesita n' ≥ ⌈2/1⌉ + ⌈2/2⌉ + ⌈2/4⌉ = 2 + 1 + 1 = 4. ¡Ajusta perfecto!</p>
        </Example>

        <QA
          q="¿Por qué la suma x + c invierte exactamente los primeros d bits?"
          a="Porque c = (1...1, 0...0) con d unos y n−d ceros. Sumar en F₂ es XOR: 1⊕1=0, 0⊕1=1 (invierte los primeros d), y 0⊕0=0, 1⊕0=1 (deja iguales los últimos n−d). Así wt(y⊕1...1) = d − wt(y)."
        />

        {/* 5c */}
        <h4 className="text-lg font-bold text-slate-800 dark:text-slate-200 mt-4 mb-2">5c) Demostración por inducción sobre k</h4>
        <Proof title="Inducción" variant="theorem">
          <p><strong>Base (k = 1):</strong> Un código de dimensión 1 es generado por un solo vector de peso <TeX>{'d'}</TeX>. Su longitud es <TeX>{'n \\geq d = \\lceil d/2^0 \\rceil = \\sum_{i=0}^{0} \\lceil d/2^i \\rceil'}</TeX>.</p>

          <p className="mt-2"><strong>Hipótesis inductiva:</strong> Todo código binario de dimensión <TeX>{'k-1'}</TeX> cumple la cota.</p>

          <p className="mt-2"><strong>Paso inductivo:</strong> Sea <TeX>{'C'}</TeX> un código <TeX>{'(n, k, d)'}</TeX>. Por 5a y 5b, su código residual <TeX>{"C'"}</TeX> tiene parámetros <TeX>{"(n-d,\\; k-1,\\; d' \\geq \\lceil d/2 \\rceil)"}</TeX>. Aplicando la H.I.:</p>
          <FormulaBox><TeX block>{"n - d \\geq \\sum_{i=0}^{k-2} \\left\\lceil \\frac{d'}{2^i} \\right\\rceil \\geq \\sum_{i=0}^{k-2} \\left\\lceil \\frac{\\lceil d/2 \\rceil}{2^i} \\right\\rceil"}</TeX></FormulaBox>
          <p className="mt-1">Usando la propiedad <TeX>{'\\lceil\\lceil x/m \\rceil / n\\rceil = \\lceil x/(mn) \\rceil'}</TeX>:</p>
          <FormulaBox><TeX block>{"\\left\\lceil \\frac{\\lceil d/2 \\rceil}{2^i} \\right\\rceil \\geq \\left\\lceil \\frac{d}{2^{i+1}} \\right\\rceil"}</TeX></FormulaBox>
          <p className="mt-1">Reindexando con <TeX>{'j = i + 1'}</TeX>:</p>
          <FormulaBox><TeX block>{'n - d \\geq \\sum_{j=1}^{k-1} \\left\\lceil \\frac{d}{2^j} \\right\\rceil'}</TeX></FormulaBox>
          <p className="mt-1">Pasando <TeX>{'d = \\lceil d/2^0 \\rceil'}</TeX> al otro lado:</p>
          <FormulaBox><TeX block>{'n \\geq \\sum_{j=0}^{k-1} \\left\\lceil \\frac{d}{2^j} \\right\\rceil'}</TeX></FormulaBox>
        </Proof>

        <Example title="Ejemplo: ¿Puede existir un código binario (10, 4, 5)?">
          <p>Griesmer: n ≥ ⌈5/1⌉ + ⌈5/2⌉ + ⌈5/4⌉ + ⌈5/8⌉ = 5 + 3 + 2 + 1 = <strong>11</strong>.</p>
          <p>Como 10 {'<'} 11, <strong>no puede existir</strong> un código binario (10, 4, 5). Necesitas al menos 11 bits.</p>
          <p className="mt-1">Comparación: Singleton diría n ≥ 4 + 5 − 1 = 8, lo cual no detecta la imposibilidad. ¡Griesmer es más fuerte!</p>
        </Example>

        <QA
          q="¿Por qué Griesmer solo funciona para códigos binarios y no para q > 2?"
          a="Porque la prueba usa que x + c invierte bits (propiedad exclusiva de F₂ donde −1 = 1). Para q > 2 existe una generalización que divide por q en lugar de 2, pero la forma clásica presentada aquí es específica para q = 2."
        />
        <QA
          q="¿Cuándo Griesmer y Singleton coinciden?"
          a="Cuando d es una potencia de 2 o cuando k es pequeño. Por ejemplo, para k=1 ambas dan n ≥ d. Para k=2 ambas dan n ≥ d + ⌈d/2⌉. Conforme k crece, Griesmer se vuelve estrictamente más fuerte porque los términos ⌈d/2ⁱ⌉ se acumulan."
        />

        <div className="mt-4">
          <GriesmerBoundSim />
        </div>
      </Section>

      {/* ╔══════════════════════════════════════════════════════╗ */}
      {/* ║  QUIZZES POR EJERCICIO                              ║ */}
      {/* ╚══════════════════════════════════════════════════════╝ */}
      <Section>
        <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">
          Evaluación: Quiz por Ejercicio
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
          Responde cada sección para verificar tu comprensión. Cada pregunta incluye retroalimentación detallada al verificar.
        </p>

        <div className="space-y-8">
          <div>
            <h4 className="text-lg font-bold text-indigo-700 dark:text-indigo-400 mb-3">Ejercicio 1 — Desigualdad Triangular</h4>
            <Quiz id="tarea3-ej1" title="Distancia de Hamming como métrica" questions={quizTarea3_ej1} />
          </div>

          <hr className="border-slate-200 dark:border-slate-700" />

          <div>
            <h4 className="text-lg font-bold text-indigo-700 dark:text-indigo-400 mb-3">Ejercicio 2 — Perforación y Extensión</h4>
            <Quiz id="tarea3-ej2" title="Operaciones sobre parámetros de códigos" questions={quizTarea3_ej2} />
          </div>

          <hr className="border-slate-200 dark:border-slate-700" />

          <div>
            <h4 className="text-lg font-bold text-indigo-700 dark:text-indigo-400 mb-3">Ejercicio 3 — Construcción sobre <TeX>{'\\mathbb{F}_3'}</TeX></h4>
            <Quiz id="tarea3-ej3" title="Diseño de códigos MDS" questions={quizTarea3_ej3} />
          </div>

          <hr className="border-slate-200 dark:border-slate-700" />

          <div>
            <h4 className="text-lg font-bold text-indigo-700 dark:text-indigo-400 mb-3">Ejercicio 4 — Matrices de Comprobación</h4>
            <Quiz id="tarea3-ej4" title="Relación G-H y caracterización desde H" questions={quizTarea3_ej4} />
          </div>

          <hr className="border-slate-200 dark:border-slate-700" />

          <div>
            <h4 className="text-lg font-bold text-indigo-700 dark:text-indigo-400 mb-3">Ejercicio 5 — Cota de Griesmer</h4>
            <Quiz id="tarea3-ej5" title="Cotas inferiores por inducción" questions={quizTarea3_ej5} />
          </div>
        </div>
      </Section>

      {/* ╔══════════════════════════════════════════════════════╗ */}
      {/* ║  IDEAS CLAVE POR EJERCICIO                          ║ */}
      {/* ╚══════════════════════════════════════════════════════╝ */}
      <Section>
        <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-4">
          Ideas Clave por Ejercicio
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
          Resumen de los conceptos fundamentales que aborda cada problema y por qué son importantes en teoría de códigos.
        </p>

        {/* Ej 1 */}
        <div className="mb-6 p-4 rounded-xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/50 dark:bg-indigo-900/10">
          <h4 className="font-bold text-indigo-800 dark:text-indigo-300 mb-2">Ejercicio 1 — Desigualdad Triangular</h4>
          <ul className="text-sm text-slate-700 dark:text-slate-300 space-y-1.5 ml-4 list-disc">
            <li><strong>La distancia de Hamming es una métrica.</strong> Esto justifica usar herramientas geométricas (esferas, radios, empaquetamiento) sobre espacios discretos.</li>
            <li><strong>Descomposición coordenada a coordenada.</strong> Muchas demostraciones en teoría de códigos se reducen a argumentos por posición individual y luego se suman. Esta técnica reaparece en cotas de distancia, decodificación por síndrome y análisis de peso.</li>
            <li><strong>Generalidad del alfabeto.</strong> La prueba no usa aritmética binaria, solo la noción de igualdad. Esto muestra que los resultados métricos de Hamming aplican a códigos sobre cualquier <TeX>{'\\mathbb{F}_q'}</TeX>.</li>
          </ul>
        </div>

        {/* Ej 2 */}
        <div className="mb-6 p-4 rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-900/10">
          <h4 className="font-bold text-emerald-800 dark:text-emerald-300 mb-2">Ejercicio 2 — Perforación y Extensión</h4>
          <ul className="text-sm text-slate-700 dark:text-slate-300 space-y-1.5 ml-4 list-disc">
            <li><strong>Trade-off longitud vs. distancia.</strong> Perforar reduce <TeX>{'n'}</TeX> y <TeX>{'d'}</TeX> en 1; extender los aumenta en 1 (bajo ciertas condiciones). Son operaciones inversas que permiten navegar el espacio de parámetros.</li>
            <li><strong>La paridad como herramienta estructural.</strong> Agregar un bit de paridad fuerza peso par en todas las palabras, lo que sube distancias impares al siguiente par. Es una de las técnicas constructivas más elementales en codificación.</li>
            <li><strong>Demostraciones de existencia por construcción.</strong> En lugar de probar existencia de forma abstracta, se construye explícitamente un código con los parámetros deseados a partir de uno conocido.</li>
          </ul>
        </div>

        {/* Ej 3 */}
        <div className="mb-6 p-4 rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-900/10">
          <h4 className="font-bold text-amber-800 dark:text-amber-300 mb-2">Ejercicio 3 — Construcción sobre <TeX>{'\\mathbb{F}_3'}</TeX></h4>
          <ul className="text-sm text-slate-700 dark:text-slate-300 space-y-1.5 ml-4 list-disc">
            <li><strong>Códigos MDS y optimalidad.</strong> Un código <TeX>{'(4,2,3)_3'}</TeX> alcanza la cota de Singleton con igualdad. Entender cuándo y por qué se alcanza la igualdad es central para la teoría.</li>
            <li><strong>Independencia lineal como condición de diseño.</strong> La elección de las columnas de <TeX>{'P'}</TeX> no es arbitraria: la dependencia lineal crea palabras de peso bajo. Este principio generaliza a Reed-Solomon y otros códigos algebraicos.</li>
            <li><strong>Verificación exhaustiva.</strong> Con <TeX>{'q^k = 9'}</TeX> palabras, se puede comprobar a mano que todas cumplen el peso mínimo. Este enfoque "de fuerza bruta" es valioso para códigos pequeños y construye intuición.</li>
          </ul>
        </div>

        {/* Ej 4 */}
        <div className="mb-6 p-4 rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50/50 dark:bg-rose-900/10">
          <h4 className="font-bold text-rose-800 dark:text-rose-300 mb-2">Ejercicio 4 — Matrices de Comprobación de Paridad</h4>
          <ul className="text-sm text-slate-700 dark:text-slate-300 space-y-1.5 ml-4 list-disc">
            <li><strong>Dualidad G-H.</strong> <TeX>{'G'}</TeX> y <TeX>{'H'}</TeX> son dos caras de la misma moneda: una genera y la otra verifica. La fórmula <TeX>{'H = [-P^T \\mid I_{n-k}]'}</TeX> conecta ambas de forma directa.</li>
            <li><strong>Lectura de parámetros desde H.</strong> La distancia mínima se lee como el mínimo número de columnas linealmente dependientes de <TeX>{'H'}</TeX>. Esto es crucial para analizar códigos sin enumerar todas las palabras.</li>
            <li><strong>Reconocimiento de códigos clásicos.</strong> Identificar que las columnas de <TeX>{'H'}</TeX> son todos los binarios no nulos revela el código de Hamming, conectando la representación matricial con la construcción clásica y la perfección del código.</li>
          </ul>
        </div>

        {/* Ej 5 */}
        <div className="p-4 rounded-xl border border-sky-200 dark:border-sky-800 bg-sky-50/50 dark:bg-sky-900/10">
          <h4 className="font-bold text-sky-800 dark:text-sky-300 mb-2">Ejercicio 5 — Cota de Griesmer</h4>
          <ul className="text-sm text-slate-700 dark:text-slate-300 space-y-1.5 ml-4 list-disc">
            <li><strong>Inducción sobre la dimensión.</strong> La prueba construye un código residual de dimensión <TeX>{'k-1'}</TeX> y aplica la hipótesis inductiva. Esta estrategia de "pelar una dimensión" es un patrón recurrente en álgebra lineal y combinatoria.</li>
            <li><strong>El truco de sumar complementos.</strong> Sumar <TeX>{'x'}</TeX> y <TeX>{'x + c'}</TeX> para cancelar las coordenadas de soporte es una técnica elegante que explota la estructura de <TeX>{'\\mathbb{F}_2'}</TeX>. Reaparece en análisis de Fourier sobre grupos booleanos.</li>
            <li><strong>Cotas más fuertes para campos pequeños.</strong> Griesmer es estrictamente más fuerte que Singleton para códigos binarios con distancia grande, demostrando que la estructura del campo base importa. Esto motiva por qué Reed-Solomon (sobre campos grandes) puede alcanzar Singleton pero los códigos binarios no.</li>
          </ul>
        </div>
      </Section>
    </Chapter>
  )
}
