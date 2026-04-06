import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'

const LandingPage = lazy(() => import('./landing/LandingPage'))
const CodingTheoryCourse = lazy(() => import('./courses/coding-theory/CourseApp'))
const DistributedComputingCourse = lazy(() => import('./courses/distributed-computing/CourseApp'))

function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center h-screen bg-slate-50 dark:bg-slate-900">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-700" />
    </div>
  )
}

export default function App() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/ct/*" element={<CodingTheoryCourse />} />
        <Route path="/dc/*" element={<DistributedComputingCourse />} />
      </Routes>
    </Suspense>
  )
}
