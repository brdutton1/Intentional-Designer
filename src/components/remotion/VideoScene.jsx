import { useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion'

/*
 * Reusable Remotion composition: full-frame video with dark overlay
 * and optional animated text. 30fps, 300 frames (10s), designed to loop.
 *
 * Uses a native <video> tag (not Remotion's <Video>) so that:
 *   - Missing files fail silently (no crash)
 *   - Video loops natively without Remotion frame sync
 *   - Autoplay + muted works in all browsers
 *
 * Props:
 *   src            - video URL path (e.g. "/video/hero.mp4")
 *   headline       - display text (optional)
 *   subhead        - body text (optional)
 *   label          - eyebrow text (optional)
 *   overlayOpacity - 0 to 0.85 (default 0.65)
 *   textPosition   - "center" | "bottom-left" | "bottom-right"
 */
export default function VideoScene({
  src,
  headline,
  subhead,
  label,
  overlayOpacity = 0.65,
  textPosition = 'center',
}) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()

  // Label: fade in frames 0-20
  const labelOpacity = label
    ? interpolate(frame, [0, 20], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0

  // Headline: spring from frame 15
  const headlineProgress = headline
    ? spring({ frame: frame - 15, fps, config: { mass: 0.6, damping: 14 } })
    : 0
  const headlineTranslateY = interpolate(headlineProgress, [0, 1], [20, 0])

  // Subhead: fade in frames 45-70
  const subheadOpacity = subhead
    ? interpolate(frame, [45, 70], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0

  const positionStyles = {
    center: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
    },
    'bottom-left': {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-start',
      justifyContent: 'flex-end',
      textAlign: 'left',
      paddingBottom: 60,
      paddingLeft: 60,
    },
    'bottom-right': {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end',
      justifyContent: 'flex-end',
      textAlign: 'right',
      paddingBottom: 60,
      paddingRight: 60,
    },
  }

  const hasText = label || headline || subhead

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
      {/* Native video element for reliability and graceful failure */}
      <video
        src={src}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />

      {/* Dark overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: '#0A0A0A',
          opacity: overlayOpacity,
        }}
      />

      {/* Text layer */}
      {hasText && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            padding: '40px',
            ...positionStyles[textPosition],
          }}
        >
          {label && (
            <div
              style={{
                fontFamily: "'Jost', system-ui, sans-serif",
                fontWeight: 400,
                fontSize: 11,
                color: '#C4956A',
                textTransform: 'uppercase',
                letterSpacing: '0.25em',
                opacity: labelOpacity,
                marginBottom: 20,
              }}
            >
              {label}
            </div>
          )}

          {headline && (
            <div
              style={{
                fontFamily: '"Cormorant Garamond", Georgia, serif',
                fontWeight: 300,
                fontSize: 64,
                color: '#F5F0E8',
                lineHeight: 1.08,
                opacity: headlineProgress,
                transform: `translateY(${headlineTranslateY}px)`,
                maxWidth: 800,
              }}
            >
              {headline}
            </div>
          )}

          {subhead && (
            <div
              style={{
                fontFamily: "'Jost', system-ui, sans-serif",
                fontWeight: 300,
                fontSize: 18,
                color: '#6B6560',
                lineHeight: 1.7,
                opacity: subheadOpacity,
                marginTop: 24,
                maxWidth: 680,
              }}
            >
              {subhead}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
