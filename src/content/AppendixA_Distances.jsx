import Chapter from '../components/Chapter'
import Section from '../components/Section'
import TeX from '../components/TeX'
import ParityCode from '../simulators/ParityCode'
import RepetitionCode from '../simulators/RepetitionCode'
import HammingSphere from '../simulators/HammingSphere'

export default function AppendixA_Distances() {
  return (
    <Chapter title="Apéndice A: Distancias y Códigos Básicos">
      <Section>
        <h3 className="text-xl font-bold text-emerald-700 mb-3">Códigos Clásicos (Interactivos)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <ParityCode />
          <RepetitionCode />
        </div>
      </Section>

      <HammingSphere />
    </Chapter>
  )
}
