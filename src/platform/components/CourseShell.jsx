import { lazy, Suspense, useRef, useMemo } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Layout from './Layout'
import SearchDialog from './SearchDialog'
import { CourseProvider } from '@/platform/hooks/CourseContext'
import useProgress from '@/platform/hooks/useProgress'

const QuizPage = lazy(() => import('./QuizPage'))

function Spinner() {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-700" />
    </div>
  )
}

/**
 * Derive the course base path from the current URL and the chapter paths.
 * E.g. if location is /CodingTheory/ct/introduccion and "introduccion" is a chapter,
 * basePath = /CodingTheory/ct
 */
function useBasePath(chapters) {
  const { pathname } = useLocation()
  return useMemo(() => {
    const segments = pathname.split('/').filter(Boolean)
    // Check if last segment matches a chapter or quiz path
    const last = segments[segments.length - 1]
    const isChapterOrQuiz = chapters.some((ch) => ch.path === last || ch.quiz === last)
    if (isChapterOrQuiz) {
      // Remove the last segment to get the base
      return '/' + segments.slice(0, -1).join('/')
    }
    // We're at the course index already
    return '/' + segments.join('/')
  }, [pathname, chapters])
}

export default function CourseShell({ config }) {
  const { title, subtitle, color, chapters } = config
  const basePath = useBasePath(chapters)
  const progress = useProgress(chapters)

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

  const courseCtx = useMemo(() => ({
    config, chapters, basePath, ...progress,
  }), [config, chapters, basePath, progress])

  return (
    <CourseProvider value={courseCtx}>
      <Layout title={title} subtitle={subtitle} color={color} chapters={chapters} basePath={basePath}>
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
      <SearchDialog index={searchIndex} basePath={basePath} />
    </CourseProvider>
  )
}
