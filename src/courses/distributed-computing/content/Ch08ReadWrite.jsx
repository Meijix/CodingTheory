import { useState } from 'react'
import Chapter from '@/platform/components/Chapter'
import Section from '@/platform/components/Section'
import Definition from '@/platform/components/Definition'
import Theorem from '@/platform/components/Theorem'
import Proof from '@/platform/components/Proof'
import Remark from '@/platform/components/Remark'
import Example from '@/platform/components/Example'
import Algorithm from '@/platform/components/Algorithm'
import FormulaBox from '@/platform/components/FormulaBox'
import TeX from '@/platform/components/TeX'
import StudyQuestions from '@/platform/components/StudyQuestions'

function ChromaticComplexSim() {
  const [subdivided, setSubdivided] = useState(false)

  const processColors = {
    0: { fill: '#e11d48', light: '#ffe4e6', name: 'P0' },
    1: { fill: '#2563eb', light: '#dbeafe', name: 'P1' },
    2: { fill: '#16a34a', light: '#dcfce7', name: 'P2' },
  }

  // Original triangle vertices
  const origVerts = [
    { id: 'v0', pid: 0, x: 200, y: 40 },
    { id: 'v1', pid: 1, x: 60, y: 300 },
    { id: 'v2', pid: 2, x: 340, y: 300 },
  ]

  // Subdivided chromatic complex: 6 small triangles inside
  // Center point and edge midpoints with process colors based on views
  const cx = 200, cy = 213

  // Vertices of the subdivided complex:
  // Original corners keep their color
  // Edge midpoints: the process that "went second" (sees both) has the other's color...
  // Actually in chromatic subdivision, each vertex is (process_id, view)
  // For a triangle with P0, P1, P2:
  // After one round of immediate snapshot, we get vertices for each process seeing various subsets
  // Simplified: we show the 6 inner triangles
  const subVerts = [
    // Original corners (process sees only itself - went first, alone)
    { id: 's0', pid: 0, x: 200, y: 40, label: 'P0:{0}' },
    { id: 's1', pid: 1, x: 60, y: 300, label: 'P1:{1}' },
    { id: 's2', pid: 2, x: 340, y: 300, label: 'P2:{2}' },
    // Edge midpoints: process that sees itself and one other (2 processes concurrent, before 3rd)
    { id: 's01', pid: 0, x: 130, y: 170, label: 'P0:{0,1}' },
    { id: 's10', pid: 1, x: 130, y: 170 - 30, label: 'P1:{0,1}' },
    { id: 's02', pid: 0, x: 270, y: 170, label: 'P0:{0,2}' },
    { id: 's20', pid: 2, x: 270, y: 170 - 30, label: 'P2:{0,2}' },
    { id: 's12', pid: 1, x: 150, y: 300, label: 'P1:{1,2}' },
    { id: 's21', pid: 2, x: 250, y: 300, label: 'P2:{1,2}' },
    // Center: each process sees all three
    { id: 'c0', pid: 0, x: 200, y: 200, label: 'P0:{0,1,2}' },
    { id: 'c1', pid: 1, x: 175, y: 240, label: 'P1:{0,1,2}' },
    { id: 'c2', pid: 2, x: 225, y: 240, label: 'P2:{0,1,2}' },
  ]

  // Triangles (faces) of the subdivision
  const subTriangles = [
    ['s0', 's10', 's01'],
    ['s0', 's20', 's02'],
    ['s01', 's10', 'c0'],
    ['s10', 'c0', 'c1'],
    ['s02', 's20', 'c0'],
    ['s20', 'c0', 'c2'],
    ['s1', 's01', 's12'],
    ['s01', 's12', 'c1'],
    ['s01', 'c1', 'c0'],
    ['s2', 's02', 's21'],
    ['s02', 's21', 'c2'],
    ['s02', 'c2', 'c0'],
    ['s12', 's21', 'c1'],
    ['s21', 'c1', 'c2'],
  ]

  function getVert(id) {
    return subVerts.find(v => v.id === id)
  }

  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-4 my-6">
      <h4 className="font-bold text-indigo-700 dark:text-indigo-400 mb-3 text-sm">
        Simulador Interactivo: Complejo Cromatico y su Subdivision
      </h4>

      <div className="flex items-center gap-3 mb-4">
        <button
          onClick={() => setSubdivided(!subdivided)}
          className={`px-4 py-2 rounded font-medium text-sm transition ${
            subdivided
              ? 'bg-indigo-600 text-white hover:bg-indigo-700'
              : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-600'
          }`}
        >
          {subdivided ? 'Mostrando: Ch(I) - Subdivision' : 'Mostrando: I - Complejo original'}
        </button>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          Haz clic para alternar entre el complejo original y su subdivision cromatica
        </span>
      </div>

      <div className="flex justify-center mb-4">
        <svg viewBox="0 0 400 360" className="w-full max-w-md" style={{ height: '320px' }}>
          {!subdivided ? (
            <>
              {/* Original triangle face */}
              <polygon
                points={origVerts.map(v => `${v.x},${v.y}`).join(' ')}
                fill="currentColor"
                className="text-slate-100 dark:text-slate-700"
                stroke="currentColor"
                strokeWidth="2"
              />
              <polygon
                points={origVerts.map(v => `${v.x},${v.y}`).join(' ')}
                fill="none"
                stroke="currentColor"
                className="text-slate-400 dark:text-slate-500"
                strokeWidth="2"
              />
              {/* Vertices */}
              {origVerts.map(v => (
                <g key={v.id}>
                  <circle cx={v.x} cy={v.y} r="14" fill={processColors[v.pid].fill} stroke="white" strokeWidth="2" />
                  <text x={v.x} y={v.y + 4} textAnchor="middle" fill="white" fontSize="11" fontWeight="bold">
                    {processColors[v.pid].name}
                  </text>
                </g>
              ))}
              <text x="200" y="195" textAnchor="middle" fill="currentColor" className="text-slate-500 dark:text-slate-400" fontSize="14" fontWeight="bold">
                Simplejo de entrada
              </text>
              <text x="200" y="215" textAnchor="middle" fill="currentColor" className="text-slate-400 dark:text-slate-500" fontSize="11">
                (3 procesos, 1 triangulo)
              </text>
            </>
          ) : (
            <>
              {/* Subdivision triangles - fill */}
              {subTriangles.map((tri, i) => {
                const [a, b, c] = tri.map(getVert)
                if (!a || !b || !c) return null
                return (
                  <polygon
                    key={i}
                    points={`${a.x},${a.y} ${b.x},${b.y} ${c.x},${c.y}`}
                    fill="currentColor"
                    className={i % 2 === 0 ? 'text-slate-50 dark:text-slate-750' : 'text-slate-100 dark:text-slate-700'}
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                )
              })}
              {/* Subdivision edges */}
              {subTriangles.map((tri, i) => {
                const [a, b, c] = tri.map(getVert)
                if (!a || !b || !c) return null
                return (
                  <g key={`e${i}`}>
                    <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="currentColor" className="text-slate-300 dark:text-slate-600" strokeWidth="1" />
                    <line x1={b.x} y1={b.y} x2={c.x} y2={c.y} stroke="currentColor" className="text-slate-300 dark:text-slate-600" strokeWidth="1" />
                    <line x1={c.x} y1={c.y} x2={a.x} y2={a.y} stroke="currentColor" className="text-slate-300 dark:text-slate-600" strokeWidth="1" />
                  </g>
                )
              })}
              {/* Outer triangle */}
              <polygon
                points={origVerts.map(v => `${v.x},${v.y}`).join(' ')}
                fill="none"
                stroke="currentColor"
                className="text-slate-400 dark:text-slate-500"
                strokeWidth="2"
              />
              {/* Vertices */}
              {subVerts.map(v => (
                <g key={v.id}>
                  <circle cx={v.x} cy={v.y} r="8" fill={processColors[v.pid].fill} stroke="white" strokeWidth="1.5" />
                  <text x={v.x} y={v.y + 3} textAnchor="middle" fill="white" fontSize="7" fontWeight="bold">
                    {v.pid}
                  </text>
                </g>
              ))}
            </>
          )}
        </svg>
      </div>

      <div className="flex justify-center gap-4 mb-3">
        {[0, 1, 2].map(pid => (
          <div key={pid} className="flex items-center gap-1.5 text-xs">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: processColors[pid].fill }} />
            <span className="text-slate-700 dark:text-slate-300 font-medium">{processColors[pid].name}</span>
          </div>
        ))}
      </div>

      <div className={`p-3 rounded text-sm ${
        subdivided
          ? 'bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 text-indigo-800 dark:text-indigo-300'
          : 'bg-slate-50 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
      }`}>
        {subdivided ? (
          <>
            <strong>Subdivision cromatica Ch(I):</strong> Cada vertice representa la vista
            (proceso, conjunto de procesos vistos) en una ejecucion de immediate snapshot.
            Los vertices del mismo color pertenecen al mismo proceso. Los 12 vertices
            generan los simplejos internos del complejo de protocolo despues de 1 ronda.
            Notar que el complejo sigue siendo conexo, lo que preserva las propiedades topologicas del original.
          </>
        ) : (
          <>
            <strong>Complejo de entrada I:</strong> Un triangulo (2-simplejo) con 3 vertices coloreados,
            uno por cada proceso. Este es el complejo simplicial cromatico mas simple para 3 procesos
            con una sola configuracion de entrada. Haz clic en el boton para ver como se transforma
            despues de 1 ronda de protocolo read-write.
          </>
        )}
      </div>
    </div>
  )
}

export default function Ch08ReadWrite() {
  return (
    <Chapter title="Capitulo 8: Protocolos Read-Write para Tareas Generales">

      {/* ===== 8.1 TAREAS GENERALES VS COLORLESS ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">8.1 Tareas Generales vs. Tareas sin Color</h3>
        <p className="mb-3 text-slate-700">
          Hasta ahora hemos estudiado <em>tareas sin color</em> (colorless tasks), donde la especificacion
          no depende de la identidad de los procesos. En una tarea sin color, cualquier proceso puede
          adoptar cualquier valor de salida valido. Sin embargo, muchas tareas distribuidas fundamentales
          requieren que la salida dependa de <strong>que proceso</strong> la produce.
        </p>

        <Definition title="Definicion 8.1.1 --- Tarea sin color (colorless task)">
          <p className="text-sm text-slate-700">
            Una tarea <TeX>{'(\\mathcal{I}, \\mathcal{O}, \\Delta)'}</TeX> es <strong>sin color</strong> si
            para todo simplejo de entrada <TeX>{'\\sigma \\in \\mathcal{I}'}</TeX> y todo simplejo de
            salida <TeX>{'\\tau \\in \\Delta(\\sigma)'}</TeX>, cualquier subconjunto de vertices
            de <TeX>{'\\tau'}</TeX> tambien es una salida valida. Es decir, la especificacion no distingue
            que proceso produce que valor.
          </p>
        </Definition>

        <Definition title="Definicion 8.1.2 --- Tarea general (colored task)">
          <p className="text-sm text-slate-700">
            Una <strong>tarea general</strong> o <strong>coloreada</strong> es una
            terna <TeX>{'(\\mathcal{I}, \\mathcal{O}, \\Delta)'}</TeX> donde cada vertice del complejo
            de entrada y del complejo de salida tiene un <em>color</em> (identidad del proceso), y la
            relacion de especificacion <TeX>{'\\Delta'}</TeX> respeta estas identidades: la salida del
            proceso <TeX>{'p_i'}</TeX> depende de que proceso es <TeX>{'p_i'}</TeX>.
          </p>
        </Definition>

        <Remark title="Observacion 8.1.3">
          <p>El consenso es una tarea sin color: cualquier proceso puede decidir cualquier valor de entrada.
            En cambio, el <em>renaming</em> es una tarea coloreada: cada proceso debe obtener un nombre
            unico, y la validez depende de que nombres reciben que procesos.</p>
        </Remark>
      </Section>

      {/* ===== 8.2 COMPLEJOS CROMATICOS ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">8.2 Complejos Cromaticos y Tareas Coloreadas</h3>

        <div className="space-y-4">
          <Definition title="Definicion 8.2.1 --- Complejo cromatico">
            <p className="text-sm text-slate-700">
              Un <strong>complejo simplicial cromatico</strong> sobre <TeX>n+1</TeX> procesos es un
              complejo simplicial <TeX>{'\\mathcal{K}'}</TeX> junto con una funcion de
              coloracion <TeX>{'\\chi: V(\\mathcal{K}) \\to \\{0, 1, \\ldots, n\\}'}</TeX> tal que
              para todo simplejo <TeX>{'\\sigma \\in \\mathcal{K}'}</TeX>, los vertices
              de <TeX>{'\\sigma'}</TeX> tienen colores distintos:
            </p>
            <FormulaBox className="mt-2">
              <TeX block>{'v, w \\in \\sigma,\\; v \\neq w \\implies \\chi(v) \\neq \\chi(w)'}</TeX>
            </FormulaBox>
          </Definition>

          <p className="text-slate-700">
            El color de un vertice representa la identidad del proceso. Un simplejo
            de dimension <TeX>k</TeX> en un complejo cromatico representa una ejecucion en la
            que <TeX>{'k+1'}</TeX> procesos participan, cada uno con una identidad distinta.
          </p>

          <Definition title="Definicion 8.2.2 --- Tarea coloreada formal">
            <p className="text-sm text-slate-700">
              Una <strong>tarea coloreada</strong> para <TeX>{'n+1'}</TeX> procesos es una
              terna <TeX>{'(\\mathcal{I}, \\mathcal{O}, \\Delta)'}</TeX> donde:
            </p>
            <ul className="list-disc list-inside text-sm text-slate-700 mt-2 space-y-1">
              <li><TeX>{'\\mathcal{I}'}</TeX> es un complejo cromatico de entrada</li>
              <li><TeX>{'\\mathcal{O}'}</TeX> es un complejo cromatico de salida</li>
              <li><TeX>{'\\Delta: \\mathcal{I} \\to 2^{\\mathcal{O}}'}</TeX> es un carrier map que preserva colores: si el proceso <TeX>{'p_i'}</TeX> tiene entrada <TeX>{'x_i'}</TeX>, su salida debe tener color <TeX>i</TeX></li>
            </ul>
          </Definition>

          <Theorem id="8.2.3" title="Preservacion de colores" variant="proposition">
            <p>
              Todo mapa simplicial <TeX>{'\\delta: \\mathcal{K} \\to \\mathcal{O}'}</TeX> que resuelve una tarea
              coloreada debe ser <strong>cromatico</strong>: preserva la coloracion, es
              decir, <TeX>{'\\chi(\\delta(v)) = \\chi(v)'}</TeX> para todo vertice <TeX>v</TeX>.
            </p>
          </Theorem>

          <Proof title="Demostracion." variant="proposition">
            <p>
              Cada vertice <TeX>v</TeX> en el complejo del protocolo representa la vista local del
              proceso <TeX>{'p_{\\chi(v)}'}</TeX>. La decision de ese proceso debe aparecer con
              color <TeX>{'\\chi(v)'}</TeX> en <TeX>{'\\mathcal{O}'}</TeX>, pues la especificacion exige que
              la salida de <TeX>{'p_i'}</TeX> tenga color <TeX>i</TeX>.
            </p>
          </Proof>
        </div>
      </Section>

      {/* ===== 8.3 SUBDIVISON CROMATICA ESTANDAR ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">8.3 La Subdivision Cromatica Estandar</h3>

        <div className="space-y-4">
          <p className="text-slate-700">
            En el modelo read-write de memoria compartida, una ronda de comunicacion consiste en que cada
            proceso escribe su valor en un registro y luego lee todos los registros. El resultado de una
            ronda es la <strong>subdivision cromatica estandar</strong> del complejo de entrada.
          </p>

          <Definition title="Definicion 8.3.1 --- Subdivision cromatica estandar">
            <p className="text-sm text-slate-700">
              Dado un complejo cromatico <TeX>{'\\mathcal{K}'}</TeX>, su <strong>subdivision cromatica
              estandar</strong> <TeX>{'\\text{Ch}(\\mathcal{K})'}</TeX> (de <em>chromatic</em>) se
              obtiene subdividiendo cada simplejo <TeX>{'\\sigma'}</TeX> de dimension <TeX>n</TeX> en
              todos los posibles ordenes de ejecucion de los <TeX>{'n+1'}</TeX> procesos en <TeX>{'\\sigma'}</TeX>.
            </p>
          </Definition>

          <Example title="Subdivision cromatica de una arista">
            <p>
              Consideremos una arista <TeX>{'\\{p_0, p_1\\}'}</TeX> (2 procesos). Las posibles ejecuciones son:
            </p>
            <ul className="list-disc list-inside text-sm mt-2 space-y-1">
              <li><TeX>{'p_0'}</TeX> escribe primero: <TeX>{'p_0'}</TeX> solo se ve a si mismo, <TeX>{'p_1'}</TeX> ve a ambos</li>
              <li><TeX>{'p_1'}</TeX> escribe primero: <TeX>{'p_1'}</TeX> solo se ve a si mismo, <TeX>{'p_0'}</TeX> ve a ambos</li>
              <li>Escritura simultanea: ambos se ven mutuamente</li>
            </ul>
            <p className="mt-2">
              Esto produce 3 aristas que subdividen la arista original, con 4 vertices (2 originales mas 2 nuevos).
            </p>
          </Example>

          <Theorem id="8.3.2" title="Complejo del protocolo para read-write">
            <p>
              Despues de <TeX>r</TeX> rondas del protocolo read-write con <TeX>{'n+1'}</TeX> procesos, el
              complejo del protocolo es la <TeX>r</TeX>-esima subdivision cromatica iterada:
            </p>
            <FormulaBox className="mt-2">
              <TeX block>{'\\text{Ch}^r(\\mathcal{I}) = \\underbrace{\\text{Ch}(\\text{Ch}(\\cdots \\text{Ch}(\\mathcal{I})\\cdots))}_{r \\text{ veces}}'}</TeX>
            </FormulaBox>
          </Theorem>
        </div>
      </Section>

      {/* ===== 8.4 CARRIER MAPS COLOREADOS ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">8.4 Carrier Maps para Tareas Coloreadas</h3>

        <div className="space-y-4">
          <Definition title="Definicion 8.4.1 --- Carrier map cromatico">
            <p className="text-sm text-slate-700">
              Un <strong>carrier map cromatico</strong> <TeX>{'\\Phi: \\mathcal{K} \\to 2^{\\mathcal{L}}'}</TeX> entre
              complejos cromaticos es un carrier map que preserva colores: para todo
              vertice <TeX>v</TeX>, todos los vertices en <TeX>{'\\Phi(v)'}</TeX> tienen el mismo color
              que <TeX>v</TeX>.
            </p>
          </Definition>

          <Theorem id="8.4.2" title="Condicion necesaria para solubilidad (version coloreada)">
            <p>
              Una tarea coloreada <TeX>{'(\\mathcal{I}, \\mathcal{O}, \\Delta)'}</TeX> es resoluble por un
              protocolo read-write de <TeX>r</TeX> rondas solo si existe un mapa simplicial cromatico:
            </p>
            <FormulaBox className="mt-2">
              <TeX block>{'\\delta: \\text{Ch}^r(\\mathcal{I}) \\to \\mathcal{O}'}</TeX>
            </FormulaBox>
            <p className="mt-2">
              que sea <strong>llevado</strong> (carried) por <TeX>{'\\Delta'}</TeX>: para todo simplejo <TeX>{'\\sigma \\in \\mathcal{I}'}</TeX> y todo
              simplejo <TeX>{'\\tau'}</TeX> de <TeX>{'\\text{Ch}^r(\\sigma)'}</TeX>, se
              cumple <TeX>{'\\delta(\\tau) \\in \\Delta(\\sigma)'}</TeX>.
            </p>
          </Theorem>
        </div>
      </Section>

      {/* ===== 8.5 EJEMPLOS: RENAMING Y SYMMETRY BREAKING ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">8.5 Ejemplos de Tareas Coloreadas</h3>

        <div className="space-y-4">
          <Definition title="Definicion 8.5.1 --- Renaming">
            <p className="text-sm text-slate-700">
              En el problema de <strong>renaming</strong> con <TeX>{'n+1'}</TeX> procesos y espacio de
              nombres <TeX>{'\\{1, \\ldots, M\\}'}</TeX>, cada proceso <TeX>{'p_i'}</TeX> comienza con un
              identificador unico y debe decidir un nuevo nombre de tal forma que todos los nombres
              decididos sean distintos.
            </p>
            <FormulaBox className="mt-2">
              <TeX block>{'\\Delta(\\sigma) = \\{\\tau \\in \\mathcal{O} : \\text{los valores en } \\tau \\text{ son distintos y } |\\tau| = |\\sigma|\\}'}</TeX>
            </FormulaBox>
          </Definition>

          <Example title="Renaming con 2 procesos">
            <p>
              Con <TeX>{'n+1 = 2'}</TeX> procesos y espacio <TeX>{'\\{1, 2, 3\\}'}</TeX> (renaming
              en <TeX>{'2n+1 = 3'}</TeX> nombres), la tarea siempre es resoluble. En una ronda, cada proceso
              puede observar si es el primero o segundo en escribir, y elegir su nombre de acuerdo a esto.
            </p>
          </Example>

          <Definition title="Definicion 8.5.2 --- Symmetry breaking">
            <p className="text-sm text-slate-700">
              La tarea de <strong>rompimiento de simetria</strong> (symmetry breaking) requiere que
              los <TeX>{'n+1'}</TeX> procesos, partiendo todos del mismo valor de entrada, produzcan
              al menos dos valores de salida distintos. Es decir, no todos pueden decidir lo mismo.
            </p>
          </Definition>

          <Remark title="Observacion 8.5.3">
            <p>El symmetry breaking es una tarea inherentemente coloreada: la especificacion exige que
              al menos un proceso se distinga de los demas, lo cual requiere explotar las identidades.
              Es imposible resolverlo en sistemas anonimos (sin identificadores de proceso).</p>
          </Remark>

          <Theorem id="8.5.4" title="Renaming wait-free" variant="proposition">
            <p>
              El renaming en <TeX>{'2n+1'}</TeX> nombres es siempre resoluble wait-free
              por <TeX>{'n+1'}</TeX> procesos usando registros read-write. Ademas, <TeX>{'2n+1'}</TeX> es
              el menor espacio de nombres para el cual esto es posible.
            </p>
          </Theorem>

          <Proof title="Idea de la demostracion." variant="proposition">
            <p>
              La suficiencia se demuestra exhibiendo un algoritmo. La necesidad se obtiene via
              argumentos topologicos: el complejo de salida del renaming
              en <TeX>{'2n'}</TeX> nombres no admite un mapa simplicial cromatico desde ninguna
              subdivision cromatica del simplejo de entrada, pues la orientacion inducida no puede
              ser consistente.
            </p>
          </Proof>
        </div>
      </Section>

      {/* ===== PREGUNTAS DE ESTUDIO ===== */}
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">Simulador: Complejo Cromatico</h3>
        <ChromaticComplexSim />
      </Section>

      <StudyQuestions title="Preguntas de Estudio --- Capitulo 8" questions={[
        {
          type: 'conceptual',
          question: <span>Explica la diferencia entre una tarea sin color y una tarea coloreada. Da un ejemplo de cada una.</span>,
          answer: <span>En una tarea sin color, la especificacion no depende de la identidad del proceso: cualquier proceso puede producir cualquier valor valido (ejemplo: consenso). En una tarea coloreada, la salida valida depende de que proceso la produce (ejemplo: renaming, donde cada proceso debe obtener un nombre unico).</span>,
        },
        {
          type: 'conceptual',
          question: <span>¿Por que el mapa simplicial que resuelve una tarea coloreada debe preservar colores?</span>,
          answer: <span>Porque cada vertice del complejo del protocolo pertenece a un proceso especifico (tiene un color), y la decision de ese proceso debe aparecer con el mismo color en el complejo de salida. La especificacion exige que la salida de <TeX>{'p_i'}</TeX> sea un valor marcado con la identidad <TeX>i</TeX>.</span>,
        },
        {
          type: 'proof',
          question: <span>Demuestra que la subdivision cromatica de un simplejo de dimension 1 (una arista con 2 procesos) produce exactamente 3 aristas.</span>,
          answer: <span>Los posibles ordenes de escritura son: (1) <TeX>{'p_0'}</TeX> primero, (2) <TeX>{'p_1'}</TeX> primero, (3) simultaneo. En (1), <TeX>{'p_0'}</TeX> ve solo a si mismo y <TeX>{'p_1'}</TeX> ve a ambos. En (2), simetricamente. En (3), ambos ven a ambos. Cada caso genera una arista (un par de vistas compatibles), dando 3 aristas totales.</span>,
        },
        {
          type: 'computational',
          question: <span>¿Cuantos vertices tiene <TeX>{'\\text{Ch}(\\sigma)'}</TeX> cuando <TeX>{'\\sigma'}</TeX> es un triangulo (3 procesos)?</span>,
          answer: <span>Cada vertice es una vista (proceso, conjunto de procesos vistos). Hay 3 procesos, y cada uno puede ver un subconjunto no vacio que lo contiene. El total de vertices es <TeX>{'3 \\cdot 2^2 = 12'}</TeX>... pero en realidad, las vistas deben ser consistentes con algun orden de ejecucion. El conteo correcto produce 13 vertices (se puede verificar enumerando todas las ejecuciones posibles con los 6 ordenes totales mas ordenes parciales).</span>,
        },
        {
          type: 'conceptual',
          question: <span>¿Por que el renaming en <TeX>{'2n'}</TeX> nombres es imposible wait-free pero en <TeX>{'2n+1'}</TeX> nombres si es posible?</span>,
          answer: <span>Con <TeX>{'2n+1'}</TeX> nombres hay suficiente espacio para que la subdivision cromatica del simplejo de entrada admita un mapa cromatico al complejo de salida. Con <TeX>{'2n'}</TeX> nombres, un argumento topologico basado en orientacion muestra que ningun mapa cromatico puede existir desde ninguna subdivision cromatica iterada del simplejo de entrada.</span>,
        },
      ]} />
    </Chapter>
  )
}
