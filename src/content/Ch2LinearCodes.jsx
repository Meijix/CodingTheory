import Chapter from '../components/Chapter'
import Section from '../components/Section'
import Definition from '../components/Definition'
import Proof from '../components/Proof'
import TeX from '../components/TeX'
import HammingEncoder from '../simulators/HammingEncoder'

export default function Ch2LinearCodes() {
  return (
    <Chapter title="Capítulo 2: Códigos Lineales y Matrices">
      <Section>
        <p className="mb-4 text-slate-700">
          Un código <TeX>C</TeX> se denomina <strong>lineal</strong> si forma un subespacio vectorial
          de dimensión <TeX>k</TeX> sobre el campo <TeX>{'\\mathbb{F}_q^n'}</TeX>.
        </p>

        <div className="space-y-4 mt-4 mb-6">
          <Definition title={<>Matriz Generatriz <TeX>G</TeX></>}>
            <div className="mb-2 text-indigo-800 text-center bg-white p-2 border rounded">
              <TeX block>{'c = m \\cdot G'}</TeX>
            </div>
            <p className="text-xs text-indigo-700">
              Las filas de <TeX>{'G_{k \\times n}'}</TeX> son una base del subespacio. Sirve para
              codificar.
            </p>
          </Definition>
        </div>

        <HammingEncoder />

        <div className="mt-8">
          <Proof title="Lema: Equivalencia de Distancia y Peso" variant="lemma">
            <p className="text-sm text-slate-700 mb-4 font-medium -mt-2 not-italic">
              Para un código lineal <TeX>C</TeX>, la distancia mínima <TeX>d</TeX> es igual al peso
              mínimo <TeX>{'w_{min}'}</TeX> de cualquier palabra no nula.
            </p>
            <li>
              Sean <TeX>{'x, y \\in C'}</TeX> con <TeX>{'x \\neq y'}</TeX> el par de palabras que
              alcanzan la distancia mínima: <TeX>{'d(x,y) = d'}</TeX>.
            </li>
            <li>
              Debido a que <TeX>C</TeX> es lineal, la diferencia <TeX>{'x - y \\in C'}</TeX>.
              Claramente, <TeX>{'x - y \\neq 0'}</TeX>.
            </li>
            <li>
              Por definición del espacio, <TeX>{'d(x,y) = w(x - y)'}</TeX>.
            </li>
            <li>
              Como <TeX>{'x-y'}</TeX> es válida y no nula, <TeX>{'w(x-y) \\ge w_{min}'}</TeX>.
              Concluimos que <TeX>{'d \\ge w_{min}'}</TeX>.
            </li>
            <li>
              Por otro lado, sea <TeX>{'c \\in C \\setminus \\{0\\}'}</TeX> la palabra que alcanza{' '}
              <TeX>{'w(c) = w_{min}'}</TeX>.
            </li>
            <li>
              Como <TeX>C</TeX> es lineal, contiene al vector nulo <TeX>0</TeX>. Evaluamos:{' '}
              <TeX>{'d(c, 0) = w(c - 0) = w(c) = w_{min}'}</TeX>.
            </li>
            <li>
              Dado que la distancia <TeX>d</TeX> no puede ser mayor que un par específico,{' '}
              <TeX>{'d \\le d(c,0) = w_{min}'}</TeX>.
            </li>
            <li>
              Por tanto, <TeX>{'d = w_{min}'}</TeX>.
            </li>
          </Proof>
        </div>
      </Section>
    </Chapter>
  )
}
