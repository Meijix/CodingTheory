import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'

const Ch1Introduction = lazy(() => import('./content/Ch1Introduction'))
const Ch2LinearCodes = lazy(() => import('./content/Ch2LinearCodes'))
const Ch3Bounds = lazy(() => import('./content/Ch3Bounds'))
const Ch4AlgebraicCodes = lazy(() => import('./content/Ch4AlgebraicCodes'))
const AppendixA_Distances = lazy(() => import('./content/AppendixA_Distances'))
const AppendixB_Fundamentals = lazy(() => import('./content/AppendixB_Fundamentals'))
const AppendixC_Hadamard = lazy(() => import('./content/AppendixC_Hadamard'))
const AppendixD_Decoding = lazy(() => import('./content/AppendixD_Decoding'))
const AppendixE_RA = lazy(() => import('./content/AppendixE_RA'))
const AppendixF_Complexity = lazy(() => import('./content/AppendixF_Complexity'))

const chapters = [
  { path: 'introduccion', label: 'Cap. 1: Introducción y Modelos', component: Ch1Introduction },
  { path: 'lineales', label: 'Cap. 2: Códigos Lineales', component: Ch2LinearCodes },
  { path: 'limites', label: 'Cap. 3: Límites de Códigos', component: Ch3Bounds },
  { path: 'algebraicos', label: 'Cap. 4: Códigos Algebraicos', component: Ch4AlgebraicCodes },
  { path: 'distancias', label: 'Apéndice A: Distancias Básicas', component: AppendixA_Distances },
  { path: 'fundamentos', label: 'Apéndice B: Fundamentos', component: AppendixB_Fundamentals },
  { path: 'hadamard', label: 'Apéndice C: Hadamard', component: AppendixC_Hadamard },
  { path: 'decodificacion', label: 'Apéndice D: Decodificación Local', component: AppendixD_Decoding },
  { path: 'repeat-accumulate', label: 'Apéndice E: Repeat-Accumulate', component: AppendixE_RA },
  { path: 'complejidad', label: 'Apéndice F: Complejidad', component: AppendixF_Complexity },
]

function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-700" />
    </div>
  )
}

export default function App() {
  return (
    <Layout chapters={chapters}>
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route path="/" element={<Navigate to="/introduccion" replace />} />
          {chapters.map((ch) => (
            <Route key={ch.path} path={`/${ch.path}`} element={<ch.component />} />
          ))}
        </Routes>
      </Suspense>
    </Layout>
  )
}
