import Chapter from '../components/Chapter'
import Section from '../components/Section'
import FormulaBox from '../components/FormulaBox'
import TeX from '../components/TeX'
import HadamardVisualizer from '../simulators/HadamardVisualizer'

export default function AppendixC_Hadamard() {
  return (
    <Chapter title="Apéndice C: Análisis de Hadamard">
      <Section>
        <p className="text-slate-700 mb-4">
          Mapea vector <TeX>{'x \\in \\mathbb{F}_2^k'}</TeX> evaluando productos internos con todos
          los <TeX>r</TeX>:
        </p>
        <FormulaBox className="mb-6">
          <TeX block>{'C(x)_r = \\langle x, r \\rangle = \\sum_{i=1}^k x_i r_i \\pmod 2'}</TeX>
        </FormulaBox>

        <HadamardVisualizer />

        <div className="bg-amber-50 border border-amber-200 p-6 rounded-lg shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-amber-500" />
          <h4 className="font-bold text-amber-900 mb-2 text-lg">
            Lema Probabilístico: Distancia <TeX>{'n/2'}</TeX>
          </h4>
          <p className="text-sm text-slate-800 font-medium my-3 bg-white p-3 border rounded shadow-inner">
            Si elegimos <TeX>r</TeX> uniformemente al azar,{' '}
            <TeX>{'\\Pr[\\langle x, r \\rangle = 0] = \\frac{1}{2}'}</TeX>.
          </p>
        </div>
      </Section>
    </Chapter>
  )
}
