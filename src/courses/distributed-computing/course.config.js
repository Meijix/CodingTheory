import {
  BookOpen, GitBranch, Hexagon, Shuffle,
  Layers, Shield, RotateCcw, Workflow,
  Globe, Link2, Binary, Cpu,
  Grid3X3, CircleDot, Boxes, Camera,
} from 'lucide-react'

const course = {
  id: 'distributed-computing',
  title: 'Cómputo Distribuido',
  subtitle: 'TOPOLOGÍA COMBINATORIA',
  slug: 'dc',
  indexPage: () => import('./content/IndexPage'),
  color: 'emerald',

  chapters: [
    // Parte I — Fundamentos
    { path: 'introduccion', tag: 'Capítulo 01', label: 'Introducción', icon: BookOpen, component: () => import('./content/Ch01Introduction'), quiz: 'quiz-01', keywords: 'concurrencia procesos fallas timing comunicación muddy children coordinated attack tarea task protocolo' },
    { path: 'dos-procesos', tag: 'Capítulo 02', label: 'Sistemas de Dos Procesos', icon: GitBranch, component: () => import('./content/Ch02TwoProcess'), quiz: 'quiz-02', keywords: 'grafo cromático consenso approximate agreement message passing read-write protocol graph carrier map' },
    { path: 'topologia', tag: 'Capítulo 03', label: 'Topología Combinatoria', icon: Hexagon, component: () => import('./content/Ch03Topology'), quiz: 'quiz-03', keywords: 'simplicial complex simplex face vertex carrier map chromatic subdivision star link join connectivity' },

    // Parte II — Tareas Sin Color
    { path: 'wait-free', tag: 'Capítulo 04', label: 'Computación Wait-Free Sin Color', icon: Shuffle, component: () => import('./content/Ch04WaitFree'), quiz: 'quiz-04', keywords: 'wait-free colorless task immediate snapshot protocol complex subdivision' },
    { path: 'modelos', tag: 'Capítulo 05', label: 'Solubilidad en Distintos Modelos', icon: Layers, component: () => import('./content/Ch05Models'), quiz: 'quiz-05', keywords: 't-resiliente síncrono asíncrono crash failure set agreement k-set consensus' },
    { path: 'bizantino', tag: 'Capítulo 06', label: 'Resiliencia Bizantina', icon: Shield, component: () => import('./content/Ch06Byzantine'), quiz: 'quiz-06', keywords: 'bizantino byzantine fault arbitrary failure generals agreement' },
    { path: 'simulaciones', tag: 'Capítulo 07', label: 'Simulaciones y Reducciones', icon: RotateCcw, component: () => import('./content/Ch07Simulations'), quiz: 'quiz-07', keywords: 'BG simulation reduction equivalence model shared memory message passing' },

    // Parte III — Tareas Generales
    { path: 'read-write', tag: 'Capítulo 08', label: 'Protocolos Read-Write', icon: Workflow, component: () => import('./content/Ch08ReadWrite'), quiz: 'quiz-08', keywords: 'colored task chromatic complex read-write protocol general task' },
    { path: 'manifold', tag: 'Capítulo 09', label: 'Protocolos sobre Variedades', icon: Globe, component: () => import('./content/Ch09Manifold'), quiz: 'quiz-09', keywords: 'manifold Sperner lemma subdivision orientation separation' },
    { path: 'conectividad', tag: 'Capítulo 10', label: 'Conectividad', icon: Link2, component: () => import('./content/Ch10Connectivity'), quiz: 'quiz-10', keywords: 'connectivity holes homology homotopy consensus impossibility' },
    { path: 'computabilidad', tag: 'Capítulo 11', label: 'Computabilidad Wait-Free General', icon: Binary, component: () => import('./content/Ch11Computability'), quiz: 'quiz-11', keywords: 'asynchronous computability theorem ACT Herlihy Shavit general task solvability' },

    // Parte IV — Temas Avanzados
    { path: 'renaming', tag: 'Capítulo 12', label: 'Renaming', icon: Cpu, component: () => import('./content/Ch12Renaming'), quiz: 'quiz-12', keywords: 'renaming oriented manifold index lemma lower bound' },
    { path: 'solubilidad-modelos', tag: 'Capítulo 13', label: 'Solubilidad en Modelos Generales', icon: Grid3X3, component: () => import('./content/Ch13Solvability'), quiz: 'quiz-13', keywords: 'shellability model comparison task solvability classification' },
    { path: 'reducciones-color', tag: 'Capítulo 14', label: 'Reducciones para Tareas con Color', icon: CircleDot, component: () => import('./content/Ch14ColoredReductions'), quiz: 'quiz-14', keywords: 'colored task simulation reduction shared memory equivalence' },
    { path: 'loop-agreement', tag: 'Capítulo 15', label: 'Loop Agreement', icon: Boxes, component: () => import('./content/Ch15LoopAgreement'), quiz: 'quiz-15', keywords: 'loop agreement word problem fundamental group finitely presented' },
    { path: 'subdivisions', tag: 'Capítulo 16', label: 'Subdivisiones de Snapshot', icon: Camera, component: () => import('./content/Ch16Subdivisions'), quiz: 'quiz-16', keywords: 'immediate snapshot subdivision Schlegel diagram topological properties' },

    // Tareas
    { path: 'tarea1', tag: 'Tarea 1', label: 'Grafos, Protocolos y Conocimiento', icon: BookOpen, component: () => import('./content/Tarea1'), keywords: 'grafo entrada intensidad amor flores acuerdo aproximado cumpleaños Carla conocimiento común eliminación' },
    { path: 'tarea2', tag: 'Tarea 2', label: 'Consenso, Ataque Coordinado y k-Acuerdo', icon: BookOpen, component: () => import('./content/Tarea2'), keywords: 'consenso omisión dominio fuerte ataque coordinado probabilista k-acuerdo aproximado carta robada Poe' },
  ],

  modules: [
    { tag: 'Parte I — Fundamentos', color: 'indigo', chapterPaths: ['introduccion', 'dos-procesos', 'topologia'] },
    { tag: 'Parte II — Tareas Sin Color', color: 'emerald', chapterPaths: ['wait-free', 'modelos', 'bizantino', 'simulaciones'] },
    { tag: 'Parte III — Tareas Generales', color: 'amber', chapterPaths: ['read-write', 'manifold', 'conectividad', 'computabilidad'] },
    { tag: 'Parte IV — Temas Avanzados', color: 'rose', chapterPaths: ['renaming', 'solubilidad-modelos', 'reducciones-color', 'loop-agreement', 'subdivisions'] },
    { tag: 'Tareas', color: 'slate', chapterPaths: ['tarea1', 'tarea2'] },
  ],
}

export default course
