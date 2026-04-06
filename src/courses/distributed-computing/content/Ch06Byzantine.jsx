import ByzantineGenerals from '@/courses/distributed-computing/simulators/ByzantineGenerals'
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

export default function Ch06Byzantine() {
  return (
    <Chapter title="Capitulo 6: Resiliencia Bizantina">

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">6.1 Fallas Bizantinas</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          En los modelos de crash, un proceso fallido simplemente se detiene. Las <strong>fallas
          bizantinas</strong> representan el peor escenario posible: un proceso puede comportarse
          de manera completamente arbitraria, incluyendo enviar mensajes contradictorios a
          distintos procesos. Este modelo captura situaciones donde los procesos pueden estar
          comprometidos por un atacante o sufrir errores de software arbitrarios.
        </p>

        <Definition title="Definicion 6.1.1 — Falla bizantina">
          <p className="text-sm text-slate-700">
            Un proceso con <strong>falla bizantina</strong> puede exhibir cualquier comportamiento,
            incluyendo:
          </p>
          <ul className="list-disc pl-5 text-sm text-slate-700 mt-1 space-y-1">
            <li>Enviar mensajes diferentes a distintos procesos en la misma ronda.</li>
            <li>Enviar mensajes con contenido arbitrario (mentir sobre su estado).</li>
            <li>Cooperar con otros procesos bizantinos para confundir a los correctos.</li>
            <li>Permanecer en silencio (subsume la falla de crash).</li>
          </ul>
          <p className="text-sm text-slate-700 mt-2">
            Denotamos por <TeX>f</TeX> el numero maximo de procesos bizantinos. Los procesos
            restantes (<TeX>{'n - f'}</TeX>) son <strong>correctos</strong>: siguen el protocolo fielmente.
          </p>
        </Definition>

        <Remark title="Por que estudiar fallas bizantinas">
          <p>El modelo bizantino fue introducido por Lamport, Shostak y Pease (1982) en el
            celebre problema de los <em>Generales Bizantinos</em>. Es fundamental para
            blockchains, sistemas de vuelo, y cualquier aplicacion donde la corrupcion de un
            componente no debe comprometer el sistema completo.</p>
        </Remark>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">6.2 Acuerdo Bizantino</h3>

        <Definition title="Definicion 6.2.1 — Acuerdo bizantino (Byzantine Agreement)">
          <p className="text-sm text-slate-700">
            Cada uno de los <TeX>n</TeX> procesos tiene un valor de entrada <TeX>{'v_i \\in \\{0, 1\\}'}</TeX>.
            Un protocolo resuelve <strong>acuerdo bizantino</strong> tolerando <TeX>f</TeX> fallas
            si satisface:
          </p>
          <ul className="list-disc pl-5 text-sm text-slate-700 mt-1 space-y-1">
            <li><strong>Terminacion:</strong> Todo proceso correcto eventualmente decide.</li>
            <li><strong>Acuerdo:</strong> Todos los procesos correctos deciden el mismo valor.</li>
            <li><strong>Validez:</strong> Si todos los procesos correctos comienzan con el mismo
              valor <TeX>v</TeX>, entonces el valor de decision debe ser <TeX>v</TeX>.</li>
          </ul>
        </Definition>

        <Remark title="Diferencia con consenso por crash">
          <p>En el modelo de crash, la validez dice que la decision es algun valor de entrada.
            En el modelo bizantino, debemos ser mas cuidadosos: la validez se refiere solo a
            procesos <strong>correctos</strong>, ya que los bizantinos pueden proponer cualquier
            valor. La condicion de validez asegura que los bizantinos no pueden forzar un
            valor que ningun proceso correcto propuso.</p>
        </Remark>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">6.3 La Cota Fundamental: n mayor o igual a 3f+1</h3>

        <Theorem id="6.3.1" title="Cota inferior para acuerdo bizantino">
          <p>
            El acuerdo bizantino requiere <TeX>{'n \\ge 3f + 1'}</TeX> procesos para
            tolerar <TeX>f</TeX> fallas bizantinas. Equivalentemente, no existe protocolo de
            acuerdo bizantino cuando <TeX>{'n \\le 3f'}</TeX>.
          </p>
          <FormulaBox className="mt-2">
            <TeX block>{'\\text{Acuerdo bizantino resoluble} \\implies n \\ge 3f + 1'}</TeX>
          </FormulaBox>
        </Theorem>

        <Proof title="Demostracion via el argumento del hexagono (caso f = 1, n = 3)." variant="theorem">
          <p>
            Demostramos que tres procesos no pueden resolver acuerdo bizantino con un proceso
            bizantino. Sean <TeX>{'P_0, P_1, P_2'}</TeX> los procesos. Consideremos tres escenarios:
          </p>
          <p className="mt-2">
            <strong>Escenario A:</strong> <TeX>{'P_0'}</TeX> tiene entrada 0, <TeX>{'P_1'}</TeX> tiene
            entrada 0, y <TeX>{'P_2'}</TeX> es bizantino. El bizantino <TeX>{'P_2'}</TeX> se
            comporta como si tuviera entrada 1. Por validez, <TeX>{'P_0'}</TeX> y <TeX>{'P_1'}</TeX>{' '}
            deben decidir 0.
          </p>
          <p className="mt-2">
            <strong>Escenario B:</strong> <TeX>{'P_1'}</TeX> tiene entrada 1, <TeX>{'P_2'}</TeX> tiene
            entrada 1, y <TeX>{'P_0'}</TeX> es bizantino. El bizantino <TeX>{'P_0'}</TeX> se
            comporta como si tuviera entrada 0. Por validez, <TeX>{'P_1'}</TeX> y <TeX>{'P_2'}</TeX>{' '}
            deben decidir 1.
          </p>
          <p className="mt-2">
            <strong>Escenario C:</strong> <TeX>{'P_0'}</TeX> tiene entrada 0, <TeX>{'P_2'}</TeX> tiene
            entrada 1, y <TeX>{'P_1'}</TeX> es bizantino. Pero <TeX>{'P_0'}</TeX> no puede distinguir
            el Escenario C del Escenario A (en ambos, <TeX>{'P_0'}</TeX> tiene entrada 0 y recibe
            los mismos mensajes). Asi que <TeX>{'P_0'}</TeX> decide 0. Simetricamente, <TeX>{'P_2'}</TeX>{' '}
            no puede distinguir el Escenario C del Escenario B, asi que decide 1.
            Pero en el Escenario C, <TeX>{'P_0'}</TeX> y <TeX>{'P_2'}</TeX> son ambos correctos y
            deciden valores distintos. <strong>Contradiccion</strong> con la condicion de acuerdo.
          </p>
        </Proof>

        <Remark title="Generalizacion a f fallas">
          <p>El argumento se extiende a <TeX>{'n \\le 3f'}</TeX> particionando los procesos en
            tres grupos de tamano aproximado <TeX>{'n/3'}</TeX>. Cada grupo puede ser simulado
            por los bizantinos, creando la misma contradiccion de indistinguibilidad. La intuicion
            geometrica: necesitamos tres copias del grupo bizantino para construir el
            argumento de triangulacion.</p>
        </Remark>

        <Example title="El argumento del hexagono visualizado" steps={[
          <div key="s1">
            <p><strong>Configuracion:</strong> 3 procesos <TeX>{'P_0, P_1, P_2'}</TeX> dispuestos
              en un triangulo. Cada uno tiene entrada 0 o 1.</p>
          </div>,
          <div key="s2">
            <p><strong>Los seis vertices del hexagono:</strong> Recorremos el hexagono alternando
              las vistas de los procesos. Dos vertices adyacentes son indistinguibles para algun
              proceso (aquel cuya vista no cambia entre ellos).</p>
            <p className="mt-1 text-sm">
              El hexagono tiene la forma: <TeX>{'(0,0,0^*) \\to (0,0^*,1) \\to (0^*,0,1) \\to (1,0^*,1) \\to (1,0,1^*) \\to (0,0,0^*)'}</TeX>{' '}
              donde <TeX>{'*'}</TeX> indica el proceso bizantino.
            </p>
          </div>,
          <div key="s3">
            <p><strong>Contradiccion:</strong> Al recorrer el hexagono, la validez fuerza decision 0
              en un extremo y decision 1 en el otro. Pero cada par adyacente es indistinguible para
              algun proceso correcto, asi que la decision no puede cambiar. Por transitividad,
              la decision debe ser la misma en todo el hexagono, lo cual es imposible.</p>
          </div>,
        ]} />
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">6.4 Complejos Simpliciales en el Modelo Bizantino</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          El modelo bizantino genera complejos de protocolo con propiedades topologicas diferentes
          a los del modelo de crash. La diferencia fundamental radica en que los procesos correctos
          no pueden confiar en la informacion recibida de otros procesos.
        </p>

        <Definition title="Definicion 6.4.1 — Complejo de protocolo bizantino">
          <p className="text-sm text-slate-700">
            En el modelo bizantino con <TeX>n</TeX> procesos y <TeX>f</TeX> fallas, el
            complejo de protocolo <TeX>{'\\mathcal{P}_{byz}'}</TeX> tiene como vertices las
            vistas locales de los procesos <strong>correctos</strong>. Un simplejo consiste en
            un conjunto de vistas que pueden coexistir en alguna ejecucion legal del protocolo.
            Los procesos bizantinos no contribuyen vertices al complejo.
          </p>
        </Definition>

        <Remark title="Diferencia topologica con el modelo de crash">
          <p>En el modelo de crash, el complejo de protocolo es una subdivision del complejo de
            entrada (preserva la estructura). En el modelo bizantino, el complejo puede ser mas
            grande y complejo: los procesos bizantinos pueden crear vistas para los procesos
            correctos que no corresponden a ninguna ejecucion sin fallas. Esto cambia
            fundamentalmente la topologia del complejo resultante.</p>
        </Remark>

        <Theorem id="6.4.2" title="Dimension del complejo bizantino">
          <p>
            En un sistema con <TeX>n</TeX> procesos y hasta <TeX>f</TeX> fallas bizantinas,
            el complejo de protocolo tiene dimension a lo mas <TeX>{'n - f - 1'}</TeX>.
            Cada simplejo maximal contiene exactamente las vistas de los <TeX>{'n - f'}</TeX>{' '}
            procesos correctos.
          </p>
        </Theorem>
      </Section>

      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">6.5 El Protocolo EIG</h3>
        <p className="mb-3 text-slate-700 dark:text-slate-300">
          El protocolo <strong>EIG</strong> (Exponential Information Gathering) es un algoritmo
          clasico que resuelve acuerdo bizantino cuando <TeX>{'n \\ge 3f + 1'}</TeX>, demostrando
          que la cota del Teorema 6.3.1 es ajustada.
        </p>

        <Definition title="Definicion 6.5.1 — Arbol EIG">
          <p className="text-sm text-slate-700">
            El <strong>arbol EIG</strong> es un arbol con raiz de profundidad <TeX>{'f + 1'}</TeX>.
            Cada nodo a profundidad <TeX>k</TeX> esta etiquetado con una secuencia
            de <TeX>k</TeX> identificadores de procesos distintos. El nodo etiquetado con la
            secuencia <TeX>{'(i_1, i_2, \\ldots, i_k)'}</TeX> almacena el valor que el proceso
            actual cree que <TeX>{'i_k'}</TeX> reporto como valor de <TeX>{'i_{k-1}'}</TeX>{' '}
            reportando el valor de ... reportando el valor de <TeX>{'i_1'}</TeX>.
          </p>
        </Definition>

        <Algorithm id="6.5.2" title="Protocolo EIG para Acuerdo Bizantino">
          <p className="mb-2 text-yellow-300">{'// Requisito: n >= 3f + 1'}</p>
          <p className="mb-2 text-yellow-300">{'// Ejecuta f + 1 rondas de intercambio'}</p>
          <p className="mb-1"><span className="text-sky-400">Fase 1: Recopilacion de Informacion</span></p>
          <p className="pl-4 mb-1">Ronda 1: cada proceso envia su valor de entrada a todos</p>
          <p className="pl-4 mb-1">Ronda r {'(2 <= r <= f+1)'}:</p>
          <p className="pl-8 mb-1">cada proceso envia todo lo aprendido en ronda r-1</p>
          <p className="pl-8 mb-3">a todos los demas procesos</p>
          <p className="mb-1"><span className="text-sky-400">Fase 2: Resolucion (bottom-up en el arbol)</span></p>
          <p className="pl-4 mb-1">Para cada hoja del arbol EIG:</p>
          <p className="pl-8 mb-1">valor = el valor almacenado en esa hoja</p>
          <p className="pl-4 mb-1">Para cada nodo interno v (de abajo hacia arriba):</p>
          <p className="pl-8 mb-1">valor(v) = <span className="text-emerald-400">mayoria</span>(valores de los hijos de v)</p>
          <p className="pl-4 mb-1"><span className="text-pink-400">decidir</span> valor(raiz)</p>
        </Algorithm>

        <Theorem id="6.5.3" title="Correctitud del protocolo EIG">
          <p>
            El protocolo EIG resuelve acuerdo bizantino en <TeX>{'f + 1'}</TeX> rondas
            siempre que <TeX>{'n \\ge 3f + 1'}</TeX>.
          </p>
        </Theorem>

        <Proof title="Idea de la demostracion." variant="theorem">
          <p>
            La clave es que despues de <TeX>{'f + 1'}</TeX> rondas, en toda rama del arbol EIG
            de longitud <TeX>{'f + 1'}</TeX>, al menos un nodo corresponde a un proceso correcto
            (por el principio del palomar, ya que solo hay <TeX>f</TeX> bizantinos). Los valores
            reportados por los procesos correctos son consistentes. En la fase de resolucion, la
            funcion de mayoria "limpia" la influencia de los bizantinos: como <TeX>{'n \\ge 3f + 1'}</TeX>,
            los procesos correctos son mayoria estricta (<TeX>{'n - f \\ge 2f + 1 > n/2'}</TeX>),
            y sus valores dominan en cada votacion.
          </p>
        </Proof>

        <Remark title="Complejidad exponencial">
          <p>El tamano del arbol EIG es <TeX>{'O(n^{f+1})'}</TeX>, de ahi el nombre
            "Exponential Information Gathering". Esto es necesario: se ha demostrado que
            cualquier protocolo determinista para acuerdo bizantino requiere al menos{' '}
            <TeX>{'f + 1'}</TeX> rondas, y la cantidad de informacion intercambiada crece
            exponencialmente con <TeX>f</TeX>.</p>
        </Remark>
      </Section>

      <StudyQuestions title="Preguntas de Estudio — Capitulo 6" questions={[
        {
          type: 'conceptual',
          question: <span>Por que las fallas bizantinas son estrictamente mas dificiles de tolerar que las fallas de crash?</span>,
          answer: <span>En una falla de crash, el proceso simplemente se detiene; los demas solo pierden informacion de ese proceso. En una falla bizantina, el proceso puede enviar informacion falsa activamente, confundiendo a los procesos correctos. Ademas, un proceso bizantino puede enviar mensajes diferentes a distintos procesos, rompiendo la simetria de la informacion. Esto se refleja en las cotas: crash requiere <TeX>{'n \\ge 2f + 1'}</TeX> para consenso sincrono, mientras que bizantino requiere <TeX>{'n \\ge 3f + 1'}</TeX>.</span>,
        },
        {
          type: 'proof',
          question: <span>Explica el argumento del hexagono para demostrar que 3 procesos no pueden resolver acuerdo bizantino con 1 bizantino.</span>,
          answer: <span>Construimos tres escenarios. En A: <TeX>{'P_0, P_1'}</TeX> tienen entrada 0, <TeX>{'P_2'}</TeX> es bizantino (simula tener 1); por validez deciden 0. En B: <TeX>{'P_1, P_2'}</TeX> tienen entrada 1, <TeX>{'P_0'}</TeX> es bizantino (simula tener 0); por validez deciden 1. En C: <TeX>{'P_0'}</TeX> tiene 0, <TeX>{'P_2'}</TeX> tiene 1, <TeX>{'P_1'}</TeX> es bizantino. <TeX>{'P_0'}</TeX> no distingue C de A (mismos mensajes recibidos), asi que decide 0. <TeX>{'P_2'}</TeX> no distingue C de B, asi que decide 1. Pero ambos son correctos y decidieron diferente: contradiccion con acuerdo.</span>,
        },
        {
          type: 'conceptual',
          question: <span>Cual es la intuicion detras de que el protocolo EIG necesite exactamente <TeX>{'f + 1'}</TeX> rondas?</span>,
          answer: <span>En <TeX>{'f + 1'}</TeX> rondas, toda cadena de retransmision de longitud <TeX>{'f + 1'}</TeX> contiene al menos un proceso correcto (solo hay <TeX>f</TeX> bizantinos). Esto garantiza que en cada rama del arbol EIG hay un "testigo honesto" cuyo reporte es fidedigno. Con menos rondas, existirian cadenas donde todos los intermediarios son bizantinos, y la informacion original podria estar completamente corrompida sin posibilidad de verificacion.</span>,
        },
      ]} />
    </Chapter>
  )
}
