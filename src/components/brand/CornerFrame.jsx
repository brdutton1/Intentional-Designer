import { motion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

/*
 * Architectural corner bracket frame.
 *
 * Renders four L-shaped rose-gold line segments at the corners of a
 * positioned container, evoking blueprint annotation marks. Each
 * bracket animates in with a subtle fade + scale.
 *
 * Props:
 *   size      - length of each bracket arm in px (default 60)
 *   thickness - line width in px (default 1)
 *   color     - CSS color string (default rgba rose-gold at 40%)
 *   className - additional classes on the outer wrapper
 *   inset     - px offset from the content edge (default 0)
 *   animate   - whether to animate in (default true)
 *   delay     - animation delay in seconds (default 0.8)
 *   children  - content inside the frame
 */
export default function CornerFrame({
  size = 60,
  thickness = 1,
  color = 'rgba(196, 149, 106, 0.4)',
  className = '',
  inset = 0,
  animate = true,
  delay = 0.8,
  children,
}) {
  const bracketStyle = {
    position: 'absolute',
    width: `${size}px`,
    height: `${size}px`,
    pointerEvents: 'none',
  }

  const borderWidth = `${thickness}px`

  const brackets = [
    // Top-left
    {
      style: {
        ...bracketStyle,
        top: inset,
        left: inset,
        borderTop: `${borderWidth} solid ${color}`,
        borderLeft: `${borderWidth} solid ${color}`,
      },
    },
    // Top-right
    {
      style: {
        ...bracketStyle,
        top: inset,
        right: inset,
        borderTop: `${borderWidth} solid ${color}`,
        borderRight: `${borderWidth} solid ${color}`,
      },
    },
    // Bottom-left
    {
      style: {
        ...bracketStyle,
        bottom: inset,
        left: inset,
        borderBottom: `${borderWidth} solid ${color}`,
        borderLeft: `${borderWidth} solid ${color}`,
      },
    },
    // Bottom-right
    {
      style: {
        ...bracketStyle,
        bottom: inset,
        right: inset,
        borderBottom: `${borderWidth} solid ${color}`,
        borderRight: `${borderWidth} solid ${color}`,
      },
    },
  ]

  const Wrapper = animate ? motion.div : 'div'
  const wrapperProps = animate
    ? {
        initial: { opacity: 0, scale: 0.96 },
        animate: { opacity: 1, scale: 1 },
        transition: { duration: 0.6, delay, ease },
      }
    : {}

  return (
    <Wrapper className={`relative ${className}`} {...wrapperProps}>
      {brackets.map((bracket, i) => (
        <div key={i} aria-hidden="true" style={bracket.style} />
      ))}
      {children}
    </Wrapper>
  )
}
