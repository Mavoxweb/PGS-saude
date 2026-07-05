import { useEffect, useRef } from 'react'
import { useInView } from 'framer-motion'

/**
 * Returns a ref and a boolean indicating if element is in view.
 * Triggers once when element enters viewport.
 */
export function useScrollReveal(options = {}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px 0px', ...options })
  return { ref, isInView }
}
