import { useEffect, useState } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

/** True when the user has asked their system for less motion. */
export const usePrefersReducedMotion = () => {
  const query = typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(QUERY) : null
  const [reduced, setReduced] = useState(!!query?.matches)
  useEffect(() => {
    if (!query) return
    const update = () => setReduced(query.matches)
    query.addEventListener?.('change', update)
    return () => query.removeEventListener?.('change', update)
  }, [query])
  return reduced
}
