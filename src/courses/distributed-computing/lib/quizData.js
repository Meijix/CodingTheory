const quizCh01 = [
  {
    question: '¿Qué es un protocolo wait-free?',
    options: [
      'Un protocolo que no usa espera activa (busy waiting)',
      'Un protocolo que funciona correctamente aunque fallen todos los procesos excepto uno',
      'Un protocolo donde ningún proceso espera por otro',
      'Un protocolo sin bloqueo (lock-free)',
    ],
    answer: 1,
    explanation: 'Wait-free significa que cada proceso termina en un número finito de pasos propios, sin importar cuántos otros procesos fallen. Tolera hasta $n-1$ fallas.',
  },
  {
    question: '¿Por qué el problema del ataque coordinado es imposible?',
    options: [
      'Porque los generales no confían entre sí',
      'Porque la comunicación no confiable impide confirmar el último mensaje',
      'Porque se necesitan más de 2 generales',
      'Porque es un problema NP-completo',
    ],
    answer: 1,
    explanation: 'La imposibilidad se demuestra por inducción: quien envía el último mensaje no puede saber si fue recibido, así que su decisión no depende de ese mensaje, reduciendo el número de rondas necesarias hasta 0.',
  },
  {
    question: 'En el enfoque topológico, ¿qué representa un complejo simplicial?',
    options: [
      'El código fuente del protocolo',
      'La red de comunicación entre procesos',
      'El conjunto de todas las vistas locales posibles de los procesos',
      'El grafo de dependencias entre tareas',
    ],
    answer: 2,
    explanation: 'Un complejo simplicial "congela" todas las posibles combinaciones de vistas locales de los procesos en un punto del tiempo, formando un objeto geométrico estático que captura la incertidumbre del sistema.',
  },
]

export const quizRegistry = {
  'quiz-01': { title: 'Quiz — Cap. 1: Introducción', questions: quizCh01 },
}
