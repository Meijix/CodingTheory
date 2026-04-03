import Chapter from '../components/Chapter'
import Section from '../components/Section'
import RepeatAccumulate from '../simulators/RepeatAccumulate'

export default function AppendixE_RA() {
  return (
    <Chapter title="Apéndice E: Repeat-Accumulate">
      <Section>
        <p className="mb-4 text-slate-700">
          Enfoque pragmático lineal para esquivar la ineficiencia exponencial temporal de Hadamard.
        </p>

        <RepeatAccumulate />
      </Section>
    </Chapter>
  )
}
