import { lazy, Suspense, useMemo } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './Layout'
import SearchDialog from './SearchDialog'

const QuizPage = lazy(() => import('./QuizPage'))

function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-700" />
    </div>
  )
}

function LazyChapter({ loader }) {
  const Component = useMemo(() => lazy(loader), [loader])
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Component />
    </Suspense>
  )
}

export default function CourseShell({ config }) {
  const { title, subtitle, color, chapters } = config

  const searchIndex = useMemo(() =>
    chapters.map((ch) => ({
      path: ch.path,
      title: `${ch.tag}: ${ch.label}`,
      keywords: ch.keywords || '',
    })),
    [chapters]
  )

  return (
    <>
      <Layout title={title} subtitle={subtitle} color={color} chapters={chapters}>
        <Suspense fallback={<LoadingSpinner />}>
          <Routes>
            <Route index element={<LazyChapter loader={() => import('./CourseIndex')} />} />
            {chapters.map((ch) => (
              <Route key={ch.path} path={ch.path} element={<LazyChapter loader={ch.component} />} />
            ))}
            {chapters.filter((ch) => ch.quiz).map((ch) => (
              <Route key={ch.quiz} path={ch.quiz} element={
                <Suspense fallback={<LoadingSpinner />}>
                  <QuizPage quizId={ch.quiz} courseId={config.id} />
                </Suspense>
              } />
            ))}
          </Routes>
        </Suspense>
      </Layout>
      <SearchDialog index={searchIndex} />
    </>
  )
}
