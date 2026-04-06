import { lazy, Suspense, useRef, useMemo } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Layout from './Layout'
import SearchDialog from './SearchDialog'

const QuizPage = lazy(() => import('./QuizPage'))

function Spinner() {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-700" />
    </div>
  )
}

function CourseIndex() {
  return (
    <div className="text-center py-16 text-slate-500 dark:text-slate-400">
      <p className="text-lg">Selecciona un capítulo del menú lateral para comenzar.</p>
    </div>
  )
}

export default function CourseShell({ config }) {
  const { title, subtitle, color, chapters } = config

  // Stable lazy map — created once via ref
  const lazyRef = useRef(null)
  if (!lazyRef.current) {
    const m = {}
    for (const ch of chapters) {
      m[ch.path] = lazy(ch.component)
    }
    lazyRef.current = m
  }

  const searchIndex = useMemo(() =>
    chapters.map((ch) => ({
      path: ch.path,
      title: `${ch.tag}: ${ch.label}`,
      keywords: ch.keywords || '',
    })),
    [chapters]
  )

  // Build route elements array outside JSX for clarity
  const chapterRoutes = chapters.map((ch) => {
    const Comp = lazyRef.current[ch.path]
    return <Route key={ch.path} path={ch.path} element={<Suspense fallback={<Spinner />}><Comp /></Suspense>} />
  })

  const quizRoutes = chapters.filter((ch) => ch.quiz).map((ch) => (
    <Route key={ch.quiz} path={ch.quiz} element={<Suspense fallback={<Spinner />}><QuizPage quizId={ch.quiz} courseId={config.id} /></Suspense>} />
  ))

  return (
    <>
      <Layout title={title} subtitle={subtitle} color={color} chapters={chapters}>
        <Routes>
          <Route index element={<CourseIndex />} />
          {chapterRoutes}
          {quizRoutes}
        </Routes>
      </Layout>
      <SearchDialog index={searchIndex} />
    </>
  )
}
