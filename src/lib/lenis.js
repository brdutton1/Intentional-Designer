import Lenis from '@studio-freight/lenis'

/*
 * Global Lenis instance.
 *
 * Created once at module load and exported so any component that
 * needs to programmatically scroll (e.g. ScrollToTop on route change,
 * or the closing-statement anchor on the Inner Circle page) can use
 * the same instance.
 *
 * Kept calm (1.1s duration, easeOutExpo-ish) so scroll-triggered
 * Framer Motion reveals still fire quickly and don't feel drifty.
 */
export const lenis = new Lenis({
  duration: 1.1,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  smoothTouch: false,
})

function raf(time) {
  lenis.raf(time)
  requestAnimationFrame(raf)
}

requestAnimationFrame(raf)
