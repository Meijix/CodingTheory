import Chapter from '../components/Chapter'
import Section from '../components/Section'
import TeX from '../components/TeX'

export default function AppendixF_Complexity() {
  return (
    <Chapter title="Apéndice F: Frontera de Complejidad">
      <Section>
        <p className="mb-4 text-slate-700">El gran desafío manuscrito en las notas teóricas:</p>
        <div className="bg-slate-800 text-white p-6 rounded-lg text-center shadow-lg font-serif italic text-xl border-l-4 border-indigo-500">
          "Can you get both efficient algorithms in time and space with a code with good distance?"
        </div>
        <p className="mt-4 text-sm text-slate-600">
          Respuesta: Códigos Expansores (Expander Codes) de Sipser y Spielman. Logran codificación
          lineal <TeX>{'O(n)'}</TeX>, decodificación lineal <TeX>{'O(n)'}</TeX> y distancia relativa{' '}
          <TeX>{'\\delta > 0'}</TeX> apoyándose en grafos bipartitos altamente conexos.
        </p>
      </Section>
    </Chapter>
  )
}
