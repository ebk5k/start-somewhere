import { useEffect, useRef, useState } from 'react'

/**
 * Seamless dual-video crossfade player.
 * Avoids the hard cut that plain <video loop> produces.
 */
export default function DualVideo({ src, poster, className = '', style = {} }) {
  const videoA = useRef(null)
  const videoB = useRef(null)
  const [frontIsA, setFrontIsA] = useState(true)
  const swapping = useRef(false)

  useEffect(() => {
    const a = videoA.current
    const b = videoB.current
    if (!a || !b) return

    // Start the first player
    a.play().catch(() => {})

    const onTimeUpdate = (e) => {
      const video = e.target
      if (swapping.current) return
      if (!video.duration || isNaN(video.duration)) return

      // Trigger crossfade 1 second before the end
      if (video.currentTime >= video.duration - 1.0) {
        swapping.current = true
        const next = video === a ? b : a
        const isNextA = next === a

        next.currentTime = 0
        next.play().catch(() => {})

        // After 900ms dissolve finishes, swap roles and pause the old one
        setTimeout(() => {
          setFrontIsA(isNextA)
          video.pause()
          swapping.current = false
        }, 900)
      }
    }

    a.addEventListener('timeupdate', onTimeUpdate)
    b.addEventListener('timeupdate', onTimeUpdate)

    return () => {
      a.removeEventListener('timeupdate', onTimeUpdate)
      b.removeEventListener('timeupdate', onTimeUpdate)
    }
  }, [src])

  return (
    <div className={`video-crossfade ${className}`} style={style}>
      <video
        ref={videoA}
        src={src}
        poster={poster}
        muted
        playsInline
        preload="auto"
        style={{ opacity: frontIsA ? 1 : 0 }}
      />
      <video
        ref={videoB}
        src={src}
        poster={poster}
        muted
        playsInline
        preload="auto"
        style={{ opacity: frontIsA ? 0 : 1 }}
      />
    </div>
  )
}
