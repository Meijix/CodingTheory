import { useRef, useEffect } from 'react'
import katex from 'katex'

export default function TeX({ children, block = false }) {
  const ref = useRef(null)

  useEffect(() => {
    if (ref.current) {
      try {
        katex.render(children, ref.current, {
          displayMode: block,
          throwOnError: false,
        })
      } catch (e) {
        console.error('KaTeX error:', e)
      }
    }
  }, [children, block])

  return <span ref={ref} />
}
