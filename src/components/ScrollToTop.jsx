import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { lenis } from '@/lib/lenis'

/*
 * Resets scroll position to the top on every route change.
 *
 * React Router preserves scroll position between navigations by
 * default, which means clicking a nav link can drop you halfway down
 * a new page. This listens to the pathname and jumps back to 0
 * instantly via the shared Lenis instance (immediate: true skips the
 * smooth-scroll animation so the user doesn't watch the page drift
 * upward after a click).
 */
export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    if (lenis) {
      lenis.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname])

  return null
}
