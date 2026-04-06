import { lazy, Suspense, useRef, useMemo } from 'react'
import { Routes, Route } from 'react-router-dom'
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

export default function CourseShell({ config }) {
  const { title, subtitle, color, chapters } = config

  const lazyRef = useRef(null)
  if (!lazyRef.current) {
    const m = {}
    for (const ch of chapters) {
      m[ch.path] = lazy(ch.component)
    }
    if (config.indexPage) {
      m.__index__ = lazy(config.indexPage)
    }
    lazyRef.current = m
  }

  const IndexComp = lazyRef.current.__index__

  const searchIndex = useMemo(() =>
    chapters.map((ch) => ({
      path: ch.path,
      title: `${ch.tag}: ${ch.label}`,
      keywords: ch.keywords || '',
    })),
    [chapters]
  )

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
          <Route index element={
            IndexComp
              ? <Suspense fallback={<Spinner />}><IndexComp /></Suspense>
              : <div className="text-center py-16 text-slate-500"><p>Selecciona un capítulo del menú lateral.</p></div>
          } />
          {chapterRoutes}
          {quizRoutes}
        </Routes>
      </Layout>
      <SearchDialog index={searchIndex} />
    </>
  )
}
