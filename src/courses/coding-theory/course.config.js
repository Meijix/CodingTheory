import {
  BookOpen, Grid3X3, TrendingUp, Gem,
  Ruler, BookText, Binary, Search, Repeat, Cpu, FlaskConical,
} from 'lucide-react'

const course = {
  id: 'coding-theory',
  title: 'Teoría de Códigos',
  subtitle: 'NIVEL MAESTRÍA',
  slug: 'ct',
  color: 'indigo',
  indexPage: () => import('./content/IndexPage'),

  chapters: [
    { path: 'introduccion', tag: 'Capítulo 01', label: 'Introducción y Modelos de Error', icon: BookOpen, component: () => import('./content/Ch1Introduction'), quiz: 'quiz-introduccion', keywords: 'código distancia Hamming tasa rate Shannon BSC canal ruidoso paridad repetición detección corrección borrados erasure MLD peso weight bola esfera perfecto familia asintótico entropía capacidad' },
    { path: 'lineales', tag: 'Capítulo 02', label: 'Códigos Lineales y Matrices', icon: Grid3X3, component: () => import('./content/Ch2LinearCodes'), quiz: 'quiz-lineales', keywords: 'grupo campo field vector subespacio generatriz parity check paridad lineal GF Galois matriz encoding decoding síndrome syndrome Hamming dual Simplex Hadamard standard array coset weight enumerator' },
    { path: 'limites', tag: 'Capítulo 03', label: 'Límites de Códigos', icon: TrendingUp, component: () => import('./content/Ch3Bounds'), quiz: 'quiz-limites', keywords: 'probabilidad esperanza Markov Chebyshev Chernoff union bound varianza independencia entropía entropy q-aria volumen bola volume método probabilístico' },
    { path: 'algebraicos', tag: 'Capítulo 04', label: 'Códigos Algebraicos (MDS)', icon: Gem, component: () => import('./content/Ch4AlgebraicCodes'), quiz: 'quiz-algebraicos', keywords: 'Singleton Plotkin Hamming Gilbert Varshamov GV Elias Bassalygo MDS Reed Solomon RS polinomio evaluación algebraico greedy Berlekamp Welch decodificación cota bound asintótico' },
    { path: 'distancias', tag: 'Apéndice A', label: 'Distancias y Códigos Básicos', icon: Ruler, component: () => import('./content/AppendixA_Distances'), quiz: 'quiz-distancias', keywords: 'métrica distancia Hamming peso paridad repetición esfera empaquetamiento volumen' },
    { path: 'fundamentos', tag: 'Apéndice B', label: 'Fundamentos Formales', icon: BookText, component: () => import('./content/AppendixB_Fundamentals'), quiz: 'quiz-fundamentos', keywords: 'campo finito extensión característica subespacio rank-nullity dual auto-dual MacWilliams equivalencia' },
    { path: 'hadamard', tag: 'Apéndice C', label: 'Análisis de Hadamard', icon: Binary, component: () => import('./content/AppendixC_Hadamard'), quiz: 'quiz-hadamard', keywords: 'Hadamard Walsh Fourier producto interno equidistante Parseval hiperplano' },
    { path: 'decodificacion', tag: 'Apéndice D', label: 'Decodificación Local', icon: Search, component: () => import('./content/AppendixD_Decoding'), quiz: 'quiz-decodificacion', keywords: 'LDC local decoder list decoding Johnson radius LTC BLR linearity test' },
    { path: 'repeat-accumulate', tag: 'Apéndice E', label: 'Repeat-Accumulate', icon: Repeat, component: () => import('./content/AppendixE_RA'), quiz: 'quiz-repeat-accumulate', keywords: 'RA LDPC turbo Tanner graph belief propagation sparse concatenación Zyablov capacity' },
    { path: 'complejidad', tag: 'Apéndice F', label: 'Frontera de Complejidad', icon: Cpu, component: () => import('./content/AppendixF_Complexity'), quiz: 'quiz-complejidad', keywords: 'expansor expander Sipser Spielman bit-flipping linear time Ramanujan polar codes' },
    { path: 'tarea3', tag: 'Ejercicios', label: 'Tarea 3: Ejercicios a Profundidad', icon: FlaskConical, component: () => import('./content/Tarea3Exercises'), quiz: 'quiz-tarea3', keywords: 'tarea ejercicios práctica problemas' },
  ],

  modules: [
    {
      tag: 'Módulo I — Fundamentos',
      color: 'indigo',
      chapterPaths: ['introduccion', 'lineales'],
    },
    {
      tag: 'Módulo II — Límites y Optimalidad',
      color: 'emerald',
      chapterPaths: ['limites', 'algebraicos'],
    },
    {
      tag: 'Módulo III — Técnicas Avanzadas',
      color: 'amber',
      chapterPaths: ['distancias', 'fundamentos', 'hadamard', 'decodificacion'],
    },
    {
      tag: 'Módulo IV — Frontera Computacional',
      color: 'rose',
      chapterPaths: ['repeat-accumulate', 'complejidad'],
    },
    {
      tag: 'Evaluaciones',
      color: 'slate',
      chapterPaths: ['tarea3'],
    },
  ],
}

export default course
