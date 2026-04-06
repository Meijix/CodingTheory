import { useEffect, useCallback, useMemo } from 'react'
import { useLocation } from 'react-router-dom'
import useLocalStorage from '@/platform/hooks/useLocalStorage'

/**
 * Comprehensive progress tracking for a course.
 * Tracks: visited pages, time spent, scroll depth, quiz scores.
 */
export default function useProgress(chapters) {
  const [visited, setVisited] = useLocalStorage('progress-visited', {})
  const [quizScores, setQuizScores] = useLocalStorage('progress-quizzes', {})
  const [readProgress, setReadProgress] = useLocalStorage('progress-read', {})
  const location = useLocation()

  const currentSegment = location.pathname.split('/').filter(Boolean).pop() || ''

  // Mark current page as visited with timestamp
  useEffect(() => {
    if (currentSegment && chapters.some((ch) => ch.path === currentSegment)) {
      setVisited((prev) => {
        if (prev[currentSegment]) return prev
        return { ...prev, [currentSegment]: Date.now() }
      })
    }
  }, [currentSegment, chapters, setVisited])

  // Track scroll depth for current chapter
  useEffect(() => {
    if (!currentSegment || !chapters.some((ch) => ch.path === currentSegment)) return

    let maxScroll = readProgress[currentSegment] || 0
    const handler = () => {
      const el = document.getElementById('main-content')
      if (!el) return
      const pct = Math.round((el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100) || 0
      if (pct > maxScroll) {
        maxScroll = pct
        setReadProgress((prev) => ({ ...prev, [currentSegment]: maxScroll }))
      }
    }
    const el = document.getElementById('main-content')
    if (el) el.addEventListener('scroll', handler, { passive: true })
    return () => { if (el) el.removeEventListener('scroll', handler) }
  }, [currentSegment, chapters, readProgress, setReadProgress])

  // Scan localStorage for completed quizzes with scores
  useEffect(() => {
    const scores = {}
    chapters.forEach((ch) => {
      if (!ch.quiz) return
      try {
        const revealed = JSON.parse(localStorage.getItem(`quiz-${ch.quiz}-revealed`))
        if (!revealed) return
        const answers = JSON.parse(localStorage.getItem(`quiz-${ch.quiz}-answers`)) || {}
        const answerCount = Object.keys(answers).length
        if (answerCount === 0) return

        // Try to compute actual score from quiz data
        const quizMod = localStorage.getItem(`quiz-${ch.quiz}-score`)
        if (quizMod) {
          const { correct, total } = JSON.parse(quizMod)
          scores[ch.quiz] = { done: true, correct, total, pct: Math.round((correct / total) * 100) }
        } else {
          scores[ch.quiz] = { done: true, correct: null, total: null, pct: null }
        }
      } catch { /* ignore */ }
    })
    setQuizScores(scores)
  }, [currentSegment, chapters, setQuizScores])

  // Computed stats
  const stats = useMemo(() => {
    const chaptersWithQuiz = chapters.filter((ch) => ch.quiz)
    const visitedCount = chapters.filter((ch) => visited[ch.path]).length
    const quizDoneCount = chaptersWithQuiz.filter((ch) => quizScores[ch.quiz]?.done).length
    const quizTotal = chaptersWithQuiz.length

    // Weighted progress: visiting = 40%, reading to bottom = 30%, quiz = 30%
    let totalWeight = 0
    let earnedWeight = 0
    chapters.forEach((ch) => {
      // Visit: 40 points
      totalWeight += 40
      if (visited[ch.path]) earnedWeight += 40

      // Read depth: 30 points (proportional to scroll %)
      totalWeight += 30
      const depth = readProgress[ch.path] || 0
      earnedWeight += Math.round((depth / 100) * 30)

      // Quiz: 30 points
      if (ch.quiz) {
        totalWeight += 30
        if (quizScores[ch.quiz]?.done) {
          const pct = quizScores[ch.quiz]?.pct
          earnedWeight += pct != null ? Math.round((pct / 100) * 30) : 30
        }
      }
    })

    const totalProgress = totalWeight > 0 ? Math.round((earnedWeight / totalWeight) * 100) : 0

    return { visitedCount, quizDoneCount, quizTotal, totalProgress, totalChapters: chapters.length }
  }, [chapters, visited, quizScores, readProgress])

  const chapterProgress = useCallback((ch) => {
    const isVisited = !!visited[ch.path]
    const visitDate = visited[ch.path] || null
    const scrollDepth = readProgress[ch.path] || 0
    const quiz = ch.quiz ? quizScores[ch.quiz] : null
    const quizDone = !!quiz?.done
    const quizPct = quiz?.pct

    // Chapter completion: visited + scrolled >80% + quiz passed >60%
    const isComplete = isVisited && scrollDepth >= 80 && (!ch.quiz || (quizDone && (quizPct == null || quizPct >= 60)))

    return { visited: isVisited, visitDate, scrollDepth, quizDone, quizPct, isComplete }
  }, [visited, readProgress, quizScores])

  const resetProgress = useCallback(() => {
    setVisited({})
    setQuizScores({})
    setReadProgress({})
  }, [setVisited, setQuizScores, setReadProgress])

  return {
    ...stats,
    chapterProgress,
    resetProgress,
    readProgress,
  }
}
