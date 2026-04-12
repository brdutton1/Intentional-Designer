import { useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion'

export default function PillarReveal({
  number,
  name,
  tension,
  teaching,
  keyPrinciple,
}) {
  const frame = useCurrentFrame()
  const { fps } = useVideoConfig()

  // Frame 0-20: watermark number fades in to 0.15 opacity
  const watermarkOpacity = interpolate(frame, [0, 20], [0, 0.15], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  // Frame 20-50: pillar name slides up 16px with spring
  const nameProgress = spring({
    frame: frame - 20,
    fps,
    config: { mass: 0.6, damping: 14 },
  })
  const nameTranslateY = interpolate(nameProgress, [0, 1], [16, 0])

  // Frame 50-70: tension line fades in
  const tensionOpacity = interpolate(frame, [50, 70], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  // Frame 70-100: teaching body fades in
  const teachingOpacity = interpolate(frame, [70, 100], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  // Frame 100-130: key principle + border drawing in
  const principleOpacity = interpolate(frame, [100, 130], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })
  const borderHeight = interpolate(frame, [100, 130], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  })

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        padding: '48px 40px',
        backgroundColor: 'transparent',
      }}
    >
      {/* Watermark number */}
      <div
        style={{
          position: 'absolute',
          top: 20,
          left: 0,
          fontFamily: '"Cormorant Garamond", Georgia, serif',
          fontWeight: 300,
          fontSize: 120,
          lineHeight: 1,
          color: '#6B6560',
          opacity: watermarkOpacity,
          pointerEvents: 'none',
          userSelect: 'none',
        }}
      >
        {number}
      </div>

      {/* Content */}
      <div style={{ position: 'relative', maxWidth: 640, paddingTop: 40 }}>
        {/* Pillar name */}
        <div
          style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontWeight: 500,
            fontSize: 42,
            color: '#F5F0E8',
            lineHeight: 1.1,
            marginBottom: 24,
            opacity: nameProgress,
            transform: `translateY(${nameTranslateY}px)`,
          }}
        >
          {name}
        </div>

        {/* Tension line */}
        <div
          style={{
            fontFamily: "'Jost', system-ui, sans-serif",
            fontWeight: 300,
            fontStyle: 'italic',
            fontSize: 18,
            color: '#6B6560',
            lineHeight: 1.55,
            marginBottom: 32,
            opacity: tensionOpacity,
          }}
        >
          {tension}
        </div>

        {/* Teaching body */}
        <div
          style={{
            fontFamily: "'Jost', system-ui, sans-serif",
            fontWeight: 300,
            fontSize: 16,
            color: '#6B6560',
            lineHeight: 1.8,
            marginBottom: 40,
            opacity: teachingOpacity,
          }}
        >
          {teaching}
        </div>

        {/* Key principle with border drawing in */}
        <div
          style={{
            position: 'relative',
            paddingLeft: 32,
            opacity: principleOpacity,
          }}
        >
          {/* Animated left border */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: 2,
              height: `${borderHeight}%`,
              backgroundColor: '#C4956A',
            }}
          />
          <div
            style={{
              fontFamily: '"Cormorant Garamond", Georgia, serif',
              fontWeight: 300,
              fontStyle: 'italic',
              fontSize: 22,
              color: '#F5F0E8',
              lineHeight: 1.5,
            }}
          >
            {keyPrinciple}
          </div>
        </div>
      </div>
    </div>
  )
}
