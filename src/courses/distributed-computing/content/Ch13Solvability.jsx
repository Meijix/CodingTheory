import { useState } from 'react'
import Chapter from '@/platform/components/Chapter'
import Section from '@/platform/components/Section'
import Definition from '@/platform/components/Definition'
import Theorem from '@/platform/components/Theorem'
import Proof from '@/platform/components/Proof'
import Remark from '@/platform/components/Remark'
import Example from '@/platform/components/Example'
import FormulaBox from '@/platform/components/FormulaBox'
import TeX from '@/platform/components/TeX'
import StudyQuestions from '@/platform/components/StudyQuestions'

function ModelComparisonSim() {
  const [tValue, setTValue] = useState(1)

  const tasks = [
    { name: 'Consenso (1-SA)', wf: false, tRes: (t) => t < 1, sync: true },
    { name: '2-Set Agreement', wf: false, tRes: (t) => t < 2, sync: true },
    { name: 'Approx. Agreement', wf: true, tRes: () => true, sync: true },
    { name: '(2n+1)-Renaming', wf: true, tRes: () => true, sync: true },
    { name: 'k-Set Agree (k=t+1)', wf: false, tRes: () => true, sync: true },
  ]

  const cell = (ok) => (
    <td className={`border dark:border-slate-600 px-3 py-2 text-center text-sm font-semibold ${ok ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300' : 'bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300'}`}>
      {ok ? 'Soluble' : 'Imposible'}
    </td>
  )

  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-5 my-6">
      <h4 className="font-bold text-emerald-700 dark:text-emerald-300 mb-3 text-base">Simulador: Comparacion de Solubilidad por Modelo</h4>
      <div className="mb-4 flex items-center gap-4">
        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
          Valor de t (fallas toleradas):
        </label>
        <input
          type="range"
          min={0}
          max={5}
          value={tValue}
          onChange={(e) => setTValue(Number(e.target.value))}
          className="w-40"
        />
        <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 px-2 py-1 rounded">
          t = {tValue}
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-slate-100 dark:bg-slate-700">
              <th className="border dark:border-slate-600 px-3 py-2 text-left">Tarea</th>
              <th className="border dark:border-slate-600 px-3 py-2 text-center">Wait-Free (t=n)</th>
              <th className="border dark:border-slate-600 px-3 py-2 text-center">t-Resiliente (t={tValue})</th>
              <th className="border dark:border-slate-600 px-3 py-2 text-center">Sincronico</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task, i) => (
              <tr key={i}>
                <td className="border dark:border-slate-600 px-3 py-2 text-slate-700 dark:text-slate-300 font-medium">{task.name}</td>
                {cell(task.wf)}
                {cell(task.tRes(tValue))}
                {cell(task.sync)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-slate-500 dark:text-slate-400 mt-3">
        Mueve el slider para cambiar t y observar como cambia la solubilidad en el modelo t-resiliente.
        Con t=0 (sin fallas), todas las tareas son resolubles.
      </p>
    </div>
  )
}

export default function Ch13Solvability() {
  return (
    <Chapter title="Capítulo 13: Solubilidad en Modelos Generales">

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">13.1 Más Allá del Modelo Wait-Free</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          Hasta ahora hemos estudiado la computabilidad principalmente en el modelo wait-free, donde cualquier
          número de procesos puede fallar. Sin embargo, existen muchos otros modelos de falla: <TeX>t</TeX>-resilientes,
          con fallas bizantinas, con detectores de fallas, etc. Este capítulo desarrolla herramientas para
          clasificar la solubilidad de tareas de manera uniforme a través de estos modelos.
        </p>

        <Remark title="El paisaje de la computabilidad distribuida">
          <p>La pregunta central cambia de "¿es esta tarea resoluble?" a "¿en qué modelos es resoluble,
            y qué estructura unifica las respuestas?" La shellability proporciona una herramienta
            combinatoria poderosa para responder estas preguntas.</p>
        </Remark>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">13.2 Shellability</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          La <strong>shellability</strong> es una propiedad combinatoria de complejos simpliciales que permite
          analizarlos inductivamente, "pegando" simplices maximales uno a la vez de forma ordenada. Su
          relevancia para el cómputo distribuido es que los complejos de protocolo de muchos modelos son
          shellable, lo que facilita el análisis de su topología.
        </p>

        <Definition title="Definición 13.2.1 — Complejo shellable">
          <p className="text-sm text-slate-700">
            Un complejo simplicial puro <TeX>K</TeX> de dimensión <TeX>d</TeX> es <strong>shellable</strong>{' '}
            si sus facetas (simplices maximales) pueden ordenarse <TeX>{'F_1, F_2, \\ldots, F_s'}</TeX>{' '}
            de manera que para cada <TeX>{'j > 1'}</TeX>, la intersección{' '}
            <TeX>{'F_j \\cap (F_1 \\cup \\cdots \\cup F_{j-1})'}</TeX> es un complejo puro de
            dimensión <TeX>{'d - 1'}</TeX>. Es decir, cada nueva faceta se "pega" al complejo previo
            a lo largo de una unión de caras de codimensión uno.
          </p>
        </Definition>

        <Example title="Shellability del borde de un simplex">
          <p>El borde del tetraedro (4 triángulos) es shellable: podemos ordenar los triángulos{' '}
            <TeX>{'F_1, F_2, F_3, F_4'}</TeX> de modo que cada nuevo triángulo se pega al complejo anterior
            a lo largo de una o dos aristas. Esto da una esfera <TeX>{'S^2'}</TeX>. En general, el borde
            de cualquier simplex es shellable.</p>
        </Example>

        <Theorem id="13.2.1" title="Shellability y tipo homotópico">
          <p>Si <TeX>K</TeX> es un complejo shellable puro de dimensión <TeX>d</TeX>, entonces <TeX>K</TeX>{' '}
            tiene el tipo homotópico de un bouquet de esferas <TeX>{'S^d'}</TeX>. En particular, su
            homología se concentra en dimensiones <TeX>0</TeX> y <TeX>d</TeX>.</p>
        </Theorem>

        <Proof title="Idea de la demostración." variant="lemma">
          <p>Por inducción en el número de facetas. Al pegar <TeX>{'F_j'}</TeX> al complejo previo{' '}
            <TeX>{'K_{j-1} = F_1 \\cup \\cdots \\cup F_{j-1}'}</TeX>, la intersección es de
            dimensión <TeX>{'d-1'}</TeX>. Si esta intersección es contractible, <TeX>{'F_j'}</TeX> no añade
            homología nueva. Si es homotópicamente una esfera <TeX>{'S^{d-1}'}</TeX>, se crea una nueva
            esfera <TeX>{'S^d'}</TeX> en el bouquet. No se puede crear homología en dimensiones intermedias.</p>
        </Proof>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">13.3 Clasificación de Tareas por Modelo</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          Diferentes modelos de computación producen complejos de protocolo con propiedades topológicas
          distintas. La solubilidad de una tarea depende de si el complejo de protocolo puede ser mapeado
          al complejo de salida de manera compatible con la especificación.
        </p>

        <Definition title="Definición 13.3.1 — Estructura adversarial">
          <p className="text-sm text-slate-700">
            Un <strong>modelo adversarial</strong> se especifica por una colección <TeX>{'\\mathcal{A}'}</TeX>{' '}
            de conjuntos de procesos que pueden sobrevivir (los <em>cores</em>). Para cada subconjunto
            participante <TeX>{'\\sigma \\in \\mathcal{I}'}</TeX>, el adversario puede forzar que solo
            sobreviva un subconjunto <TeX>{'\\tau \\subseteq \\sigma'}</TeX> con{' '}
            <TeX>{'\\tau \\in \\mathcal{A}'}</TeX>. El modelo wait-free tiene{' '}
            <TeX>{'\\mathcal{A} = \\{\\text{todos los singletons}\\}'}</TeX>; el modelo <TeX>t</TeX>-resiliente
            tiene <TeX>{'\\mathcal{A} = \\{S : |S| \\geq n+1-t\\}'}</TeX>.
          </p>
        </Definition>

        <div className="bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 p-4 rounded-lg mt-4">
          <h4 className="font-bold text-emerald-800 dark:text-emerald-300 mb-2 text-sm">Jerarquía de solubilidad:</h4>
          <div className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
            <p><strong>Sin fallas</strong> (<TeX>{'t=0'}</TeX>): Toda tarea es resoluble. El complejo de protocolo
              es un simplex (contractible).</p>
            <p><strong><TeX>t</TeX>-resiliente</strong> (<TeX>{'0 < t < n'}</TeX>): Clase intermedia.
              Consenso es imposible para <TeX>{'t \\geq 1'}</TeX>, pero <TeX>{'k'}</TeX>-set agreement
              es resoluble para <TeX>{'k \\geq t+1'}</TeX>.</p>
            <p><strong>Wait-free</strong> (<TeX>{'t = n'}</TeX>): La clase más restrictiva. Solo tareas con
              "suficiente conectividad" en <TeX>{'\\Delta'}</TeX> son resolubles.</p>
          </div>
        </div>

        <Theorem id="13.3.1" title="Condición topológica general de solubilidad">
          <p>Una tarea <TeX>{'(\\mathcal{I}, \\mathcal{O}, \\Delta)'}</TeX> es resoluble en un modelo
            adversarial <TeX>{'\\mathcal{A}'}</TeX> si y solo si existe una subdivisión cromática{' '}
            <TeX>{'\\text{Sub}(\\mathcal{I})'}</TeX> (consistente con <TeX>{'\\mathcal{A}'}</TeX>) y un
            mapa simplicial cromático <TeX>{'\\delta: \\text{Sub}(\\mathcal{I}) \\to \\mathcal{O}'}</TeX>{' '}
            llevado por <TeX>{'\\Delta'}</TeX>.</p>
        </Theorem>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">13.4 El Paisaje de la Computabilidad</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          Podemos visualizar el universo de tareas distribuidas como un "paisaje" organizado por niveles
          de dificultad. Cada modelo de falla define un corte horizontal: las tareas debajo del corte
          son resolubles, las de arriba no.
        </p>

        <div className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 rounded-lg">
          <h4 className="font-bold text-slate-700 dark:text-slate-200 mb-2 text-sm">Espectro de tareas (de fácil a difícil):</h4>
          <ul className="list-disc pl-5 text-sm text-slate-700 dark:text-slate-300 space-y-1">
            <li><strong>Triviales:</strong> Tareas resolubles sin comunicación (cada proceso decide basándose solo en su entrada).</li>
            <li><strong>Colorless resolubles:</strong> Tareas como <TeX>k</TeX>-set agreement para <TeX>{'k \\geq 2'}</TeX>, resolubles wait-free.</li>
            <li><strong>Cromáticas resolubles:</strong> Tareas como <TeX>{'(2n+1)'}</TeX>-renaming, que requieren distinguir procesos por color.</li>
            <li><strong>Solo <TeX>t</TeX>-resilientes:</strong> Tareas como <TeX>{'(t+1)'}</TeX>-set agreement, irresolubles wait-free pero resolubles con cota de fallas.</li>
            <li><strong>Imposibles:</strong> Consenso (1-set agreement) es imposible para <TeX>{'t \\geq 1'}</TeX>.</li>
          </ul>
        </div>

        <Remark title="Shellability como herramienta unificadora">
          <p>La shellability del complejo de protocolo en distintos modelos permite calcular su homología
            de forma uniforme. Dos modelos cuyo complejo de protocolo tenga la misma homología resuelven
            exactamente las mismas tareas colorless. Esto da una clasificación algebraica: el modelo se
            resume en los grupos de homología de su complejo.</p>
        </Remark>

        <FormulaBox>
          <TeX displayMode>{'\\text{Tarea } T \\text{ resoluble en } \\mathcal{A} \\iff \\exists\\, \\delta: \\text{Sub}_{\\mathcal{A}}(\\mathcal{I}) \\xrightarrow{\\text{cromático}} \\mathcal{O} \\text{ llevado por } \\Delta'}</TeX>
        </FormulaBox>
      </Section>

      <Section>
        <ModelComparisonSim />
      </Section>

      <StudyQuestions title="Preguntas de Estudio — Capítulo 13" questions={[
        {
          type: 'conceptual',
          question: <span>¿Qué significa que un complejo simplicial sea shellable y por qué es útil para cómputo distribuido?</span>,
          answer: <span>Shellable significa que las facetas se pueden ordenar para pegarse inductivamente de forma "limpia" (cada nueva faceta se une al complejo previo a lo largo de caras de codimensión 1). Esto implica que la homología se concentra en las dimensiones extremas. Para cómputo distribuido, la shellability del complejo de protocolo permite calcular rápidamente su topología y determinar qué tareas son resolubles.</span>,
        },
        {
          type: 'proof',
          question: <span>¿Por qué el modelo sin fallas (<TeX>{'t=0'}</TeX>) permite resolver cualquier tarea?</span>,
          answer: <span>Si ningún proceso falla, todos ejecutan el protocolo completo y cada uno ve a todos los demás. El complejo de protocolo es un simplex (contractible), que puede mapearse a cualquier complejo de salida. Topológicamente, un espacio contractible admite un mapa continuo a cualquier espacio, así que la condición de solubilidad siempre se satisface.</span>,
        },
        {
          type: 'conceptual',
          question: <span>¿Cómo cambia la solubilidad de <TeX>k</TeX>-set agreement al variar <TeX>t</TeX>?</span>,
          answer: <span>En el modelo <TeX>t</TeX>-resiliente, <TeX>k</TeX>-set agreement es resoluble si y solo si <TeX>{'k \\geq t + 1'}</TeX>. Esto se demuestra topológicamente: el complejo de protocolo <TeX>t</TeX>-resiliente es <TeX>{'(n-t-1)'}</TeX>-conexo, lo que permite mapear a complejos de salida de <TeX>k</TeX>-set agreement cuando <TeX>{'k > t'}</TeX> pero no cuando <TeX>{'k \\leq t'}</TeX>.</span>,
        },
      ]} />
    </Chapter>
  )
}
