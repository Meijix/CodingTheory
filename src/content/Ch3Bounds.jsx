import Chapter from '../components/Chapter'
import Section from '../components/Section'
import TeX from '../components/TeX'
import SingletonBound from '../simulators/SingletonBound'

export default function Ch3Bounds() {
  return (
    <Chapter title="Capítulo 3: Límites de Códigos (Bounds)">
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="border border-indigo-200 p-5 rounded-lg bg-indigo-50 shadow-sm">
            <h4 className="font-bold text-indigo-900 flex items-center mb-2">Cota de Singleton</h4>
            <div className="bg-white border py-2 rounded text-center shadow-inner">
              <TeX block>{'k \\le n - d + 1'}</TeX>
            </div>
          </div>
          <div className="border border-emerald-200 p-5 rounded-lg bg-emerald-50 shadow-sm">
            <h4 className="font-bold text-emerald-900 flex items-center mb-2">
              Cota de Gilbert-Varshamov
            </h4>
            <div className="bg-white border py-2 rounded text-center shadow-inner">
              <TeX block>{'\\sum_{i=0}^{d-2} \\binom{n-1}{i} (q-1)^i < q^{n-k}'}</TeX>
            </div>
          </div>
        </div>

        <SingletonBound />
      </Section>
    </Chapter>
  )
}
