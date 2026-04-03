import Chapter from '../components/Chapter'
import Section from '../components/Section'
import TeX from '../components/TeX'

export default function Ch1Introduction() {
  return (
    <Chapter title="Capítulo 1: Introducción y Modelos de Error">
      <Section>
        <h3 className="text-xl font-bold text-indigo-700 mb-3">El Problema de la Comunicación</h3>
        <p className="mb-4 text-slate-700">
          La teoría de códigos busca garantizar la transmisión confiable de información sobre canales
          ruidosos. Los parámetros fundamentales que rigen un código <TeX>{'(n, k, d)'}</TeX> son:
        </p>
        <ul className="list-disc pl-6 space-y-2 text-slate-700 mb-6 bg-slate-50 p-4 rounded border border-slate-100">
          <li><strong>Mensaje <TeX>k</TeX>:</strong> Cantidad de símbolos de información original.</li>
          <li><strong>Palabra código <TeX>n</TeX>:</strong> Longitud total transmitida por el canal.</li>
          <li><strong>Tasa <TeX>R</TeX>:</strong> Eficiencia del código, definida como <TeX>{'R = k/n'}</TeX>.</li>
          <li><strong>Distancia Mínima <TeX>d</TeX>:</strong> Métrica fundamental de tolerancia a ruido.</li>
        </ul>

        <h3 className="text-lg font-bold text-slate-800 mt-6 mb-3 border-t pt-4">
          Dos Paradigmas Fundamentales
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-indigo-50 border border-indigo-200 p-4 rounded-lg">
            <h4 className="font-bold text-indigo-900 mb-2">Modelo Estocástico (Shannon)</h4>
            <p className="text-sm text-indigo-800">
              Asume que el ruido ocurre probabilísticamente. El objetivo es maximizar la tasa{' '}
              <TeX>R</TeX> acercándose a la <strong>Capacidad del Canal</strong> <TeX>C</TeX>{' '}
              limitando los errores en probabilidad.
            </p>
          </div>
          <div className="bg-rose-50 border border-rose-200 p-4 rounded-lg">
            <h4 className="font-bold text-rose-900 mb-2">Modelo Adversarial (Hamming)</h4>
            <p className="text-sm text-rose-800">
              Asume el "peor caso" posible. El ruido es inyectado por un adversario. Garantiza
              corrección determinista.
            </p>
          </div>
        </div>

        <div className="border-t border-slate-200 pt-6 mt-6">
          <h3 className="text-xl font-bold text-slate-800 mb-4">
            Detección vs. Corrección de Errores
          </h3>
          <p className="mb-4 text-slate-700">
            Geométricamente, modelamos los mensajes rodeados de esferas de Hamming en el espacio
            métrico <TeX>{'\\{0,1\\}^n'}</TeX>.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-sky-50 border border-sky-200 p-5 rounded-xl shadow-sm">
              <h4 className="font-bold text-sky-900 mb-2">Detección</h4>
              <p className="text-sm text-sky-800 mb-3">
                Asegura que ninguna palabra distorsionada por <TeX>s</TeX> errores confunda al
                receptor.
              </p>
              <div className="bg-white border py-2 rounded text-center shadow-inner">
                <TeX block>{'d \\ge s + 1'}</TeX>
              </div>
            </div>
            <div className="bg-emerald-50 border border-emerald-200 p-5 rounded-xl shadow-sm">
              <h4 className="font-bold text-emerald-900 mb-2">Corrección</h4>
              <p className="text-sm text-emerald-800 mb-3">
                Corrige determinísticamente <TeX>t</TeX> errores si las esferas de radio{' '}
                <TeX>t</TeX> son disjuntas.
              </p>
              <div className="bg-white border py-2 rounded text-center shadow-inner">
                <TeX block>{'d \\ge 2t + 1'}</TeX>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </Chapter>
  )
}
