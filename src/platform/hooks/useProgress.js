import { useEffect, useCallback } from 'react'
import { useLocation } from 'react-router-dom'
import useLocalStorage from '@/platform/hooks/useLocalStorage'

/**
 * Tracks which pages have been visited and which quizzes completed.
 */
export default function useProgress(chapters) {
  const [visited, setVisited] = useLocalStorage('progress-visited', {})
  const [quizScores, setQuizScores] = useLocalStorage('progress-quizzes', {})
  const location = useLocation()

  // Extract the last path segment to match chapter paths
  const currentSegment = location.pathname.split('/').filter(Boolean).pop() || ''

  // Mark current page as visited
  useEffect(() => {
    if (currentSegment && chapters.some((ch) => ch.path === currentSegment)) {
      setVisited((prev) => ({ ...prev, [currentSegment]: true }))
    }
  }, [currentSegment, chapters, setVisited])

  // Scan localStorage for completed quizzes
  useEffect(() => {
    const scores = {}
    chapters.forEach((ch) => {
      if (!ch.quiz) return
      const key = `quiz-${ch.quiz}-revealed`
      try {
        const revealed = JSON.parse(localStorage.getItem(key))
        if (revealed) {
          const answersKey = `quiz-${ch.quiz}-answers`
          const answers = JSON.parse(localStorage.getItem(answersKey)) || {}
          scores[ch.quiz] = Object.keys(answers).length > 0
        }
      } catch { /* ignore */ }
    })
    setQuizScores(scores)
  }, [currentSegment, chapters, setQuizScores])

  const visitedCount = chapters.filter((ch) => visited[ch.path]).length
  const quizCount = chapters.filter((ch) => ch.quiz && quizScores[ch.quiz]).length
  const total = chapters.length * 2
  const completed = visitedCount + quizCount
  const totalProgress = total > 0 ? Math.round((completed / total) * 100) : 0

  const chapterProgress = useCallback((ch) => {
    const v = visited[ch.path] ? 1 : 0
    const q = ch.quiz && quizScores[ch.quiz] ? 1 : 0
    return { visited: !!visited[ch.path], quizDone: !!(ch.quiz && quizScores[ch.quiz]), score: v + q, total: 2 }
  }, [visited, quizScores])

  return { visited, quizScores, totalProgress, visitedCount, quizCount, chapterProgress }
}
