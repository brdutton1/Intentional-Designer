import { useState } from 'react'
import { Player } from '@remotion/player'
import VideoScene from './VideoScene'

/*
 * Wrapper around Remotion Player running VideoScene.
 *
 * Renders the Player with autoPlay, loop, muted, no controls.
 * If the video file fails to load, falls back silently to nothing
 * (the section keeps its existing CSS background color).
 *
 * All props are forwarded to VideoScene as inputProps.
 */
export default function VideoPlayer({
  src,
  headline,
  subhead,
  label,
  overlayOpacity = 0.65,
  textPosition = 'center',
  className = '',
}) {
  const [hasError, setHasError] = useState(false)

  if (hasError) return null

  return (
    <div
      className={className}
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        zIndex: 0,
      }}
    >
      <Player
        component={VideoScene}
        inputProps={{
          src,
          headline,
          subhead,
          label,
          overlayOpacity,
          textPosition,
        }}
        compositionWidth={1920}
        compositionHeight={1080}
        durationInFrames={300}
        fps={30}
        autoPlay
        loop
        controls={false}
        style={{ width: '100%', height: '100%' }}
        errorFallback={() => {
          setHasError(true)
          return null
        }}
      />
    </div>
  )
}
