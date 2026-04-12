import { useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion'

const springConfig = { mass: 0.6, damping: 14 }

const lines = [
  { text: 'Design with purpose.', startFrame: 0 },
  { text: 'Lead with clarity.', startFrame: 20 },
  { text: 'Build what matters.', startFrame: 40 },
]

export default function HeroSequence() {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()

  const subheadOpacity = interpolate(frame, [70, 90], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        height: '100%',
        padding: '0 40px',
        backgroundColor: 'transparent',
      }}
    >
      <div style={{ textAlign: 'center' }}>
        {lines.map((line) => {
          const progress = spring({
            frame: frame - line.startFrame,
            fps,
            config: springConfig,
          })
          const translateY = interpolate(progress, [0, 1], [24, 0])

          return (
            <div
              key={line.text}
              style={{
                fontFamily: '"Cormorant Garamond", Georgia, serif',
                fontWeight: 300,
                fontSize: 72,
                color: '#F5F0E8',
                lineHeight: 1.05,
                letterSpacing: '-0.02em',
                opacity: progress,
                transform: `translateY(${translateY}px)`,
              }}
            >
              {line.text}
            </div>
          )
        })}
      </div>

      <div
        style={{
          fontFamily: "'Jost', system-ui, sans-serif",
          fontWeight: 300,
          fontSize: 18,
          color: '#6B6560',
          lineHeight: 1.7,
          textAlign: 'center',
          maxWidth: 680,
          marginTop: 40,
          opacity: subheadOpacity,
        }}
      >
        You did not become a designer to spend your days managing chaos.
        The Intentional Designer is the thread back to why you started
        and the system that keeps you there.
      </div>
    </div>
  )
}
