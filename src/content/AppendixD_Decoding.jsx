import Chapter from '../components/Chapter'
import Section from '../components/Section'
import FormulaBox from '../components/FormulaBox'
import TeX from '../components/TeX'
import LocalDecoder from '../simulators/LocalDecoder'

export default function AppendixD_Decoding() {
  return (
    <Chapter title={<>Apéndice D: Decodificación Local <TeX>{'O(1)'}</TeX></>}>
      <Section>
        <p className="mb-4 text-slate-700">
          Recupera bit <TeX>{'x_i'}</TeX> con 2 lecturas tolerando ruido <TeX>{'\\delta'}</TeX>.
        </p>
        <FormulaBox className="mb-6">
          <TeX block>
            {'\\langle x, r \\rangle \\oplus \\langle x, r + e_i \\rangle = \\langle x, e_i \\rangle = x_i'}
          </TeX>
        </FormulaBox>

        <LocalDecoder />
      </Section>
    </Chapter>
  )
}
