import Chapter from '../components/Chapter'
import Section from '../components/Section'
import Proof from '../components/Proof'
import TeX from '../components/TeX'
import ReedSolomonEval from '../simulators/ReedSolomonEval'

export default function Ch4AlgebraicCodes() {
  return (
    <Chapter title="Capítulo 4: Códigos Algebraicos (MDS)">
      <Section>
        <p className="mb-4 text-slate-700">
          Los códigos de <strong>Reed-Solomon (RS)</strong> explotan la rigidez geométrica de los
          polinomios sobre <TeX>{'\\mathbb{F}_q'}</TeX>.
        </p>

        <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 shadow-sm mb-6">
          <h3 className="font-bold text-slate-800 mb-2">Evaluación Polinomial</h3>
          <p className="text-sm text-slate-700 mb-2">
            Un mensaje de <TeX>k</TeX> símbolos se cifra como un polinomio <TeX>{'P(x)'}</TeX> de
            grado menor a <TeX>k</TeX>:
          </p>
          <div className="bg-white p-2 border rounded text-center mb-2">
            <TeX block>{'P(x) = m_0 + m_1 x + m_2 x^2 + \\dots + m_{k-1} x^{k-1}'}</TeX>
          </div>
          <p className="text-sm text-slate-700">
            La palabra código se genera evaluando <TeX>{'P(x)'}</TeX> en <TeX>n</TeX> puntos
            públicos distintos:{' '}
            <TeX>{'C = (P(\\alpha_1), \\dots, P(\\alpha_n))'}</TeX>.
          </p>
        </div>

        <ReedSolomonEval />

        <div className="mt-8">
          <Proof title="Teorema: Reed-Solomon es Óptimo (MDS)" variant="theorem">
            <div className="bg-white p-3 rounded border border-emerald-100 my-2 shadow-inner -mt-2 not-italic">
              <p className="text-sm font-bold text-emerald-800 mb-1">Lema Fundamental del Álgebra:</p>
              <p className="text-sm text-slate-700 font-serif italic">
                Un polinomio no nulo <TeX>{'P(x) \\in \\mathbb{F}_q[x]'}</TeX> de grado supremo{' '}
                <TeX>{'k-1'}</TeX> puede poseer como máximo <TeX>{'k-1'}</TeX> raíces analíticas en
                el campo.
              </p>
            </div>
            <li>
              Sean <TeX>{'m_1, m_2'}</TeX> dos mensajes disjuntos, con polinomios{' '}
              <TeX>{'P_1(x), P_2(x)'}</TeX> de grado <TeX>{'< k'}</TeX>.
            </li>
            <li>
              El polinomio diferencial <TeX>{'Q(x) = P_1(x) - P_2(x)'}</TeX> es no nulo.
            </li>
            <li>
              El grado de <TeX>{'Q(x)'}</TeX> está acotado por <TeX>{'k-1'}</TeX>.
            </li>
            <li>
              Por el lema, <TeX>{'Q(x)'}</TeX> agota su cupo de raíces en máximo <TeX>{'k-1'}</TeX>{' '}
              nodos evaluados.
            </li>
            <li>
              Es decir, <TeX>{'P_1'}</TeX> y <TeX>{'P_2'}</TeX> pueden coincidir en a lo sumo{' '}
              <TeX>{'k-1'}</TeX> posiciones.
            </li>
            <li>
              Por ende, deben diferir en al menos <TeX>{'n - (k - 1)'}</TeX> posiciones.{' '}
              <TeX>{'d \\ge n - k + 1'}</TeX>.
            </li>
          </Proof>
        </div>
      </Section>
    </Chapter>
  )
}
