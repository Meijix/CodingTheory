import Chapter from '../components/Chapter'
import Section from '../components/Section'
import FormulaBox from '../components/FormulaBox'
import TeX from '../components/TeX'

export default function AppendixB_Fundamentals() {
  return (
    <Chapter title="Apéndice B: Fundamentos Formales">
      <Section>
        <p className="mb-4">Un código lineal sobre un campo finito se define rigurosamente:</p>
        <FormulaBox>
          <TeX block>{'C : \\{0,1\\}^k \\rightarrow \\{0,1\\}^n'}</TeX>
        </FormulaBox>
        <p className="mt-4">
          Para todo par <TeX>{'x \\neq y'}</TeX>, sus palabras código <TeX>{'C(x)'}</TeX> y{' '}
          <TeX>{'C(y)'}</TeX> difieren en al menos <TeX>{'\\delta n'}</TeX> posiciones.
        </p>
      </Section>
    </Chapter>
  )
}
