import { useRef, useEffect, useState } from 'react'
import katex from 'katex'

export default function TeX({ children, block = false }) {
  const ref = useRef(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    if (ref.current) {
      try {
        katex.render(children, ref.current, {
          displayMode: block,
          throwOnError: true,
        })
        setError(false)
      } catch (e) {
        console.error('KaTeX error:', e)
        setError(true)
        if (ref.current) {
          ref.current.textContent = children
        }
      }
    }
  }, [children, block])

  if (error) {
    return (
      <code className="text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 px-1 rounded text-xs" title="Error renderizando LaTeX">
        {children}
      </code>
    )
  }

  return <span ref={ref} />
}
