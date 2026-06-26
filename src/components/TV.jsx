import { useEffect, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { COLORS } from '../constants/colors'
import { TV_ON_COMODA } from '../constants/room'

const VIDEO_SRC = '/videos/tv-video.mp4'

function createVideoElement() {
  const video = document.createElement('video')
  video.src = VIDEO_SRC
  video.crossOrigin = 'anonymous'
  video.loop = true
  video.muted = true
  video.playsInline = true
  video.autoplay = true
  return video
}

export default function TV() {
  const { screenWidth, screenHeight } = TV_ON_COMODA
  const framePadding = 0.06

  const video = useMemo(() => createVideoElement(), [])

  const videoTexture = useMemo(() => {
    const texture = new THREE.VideoTexture(video)
    texture.colorSpace = THREE.SRGBColorSpace
    texture.minFilter = THREE.LinearFilter
    texture.magFilter = THREE.LinearFilter
    return texture
  }, [video])

  useEffect(() => {
    const playPromise = video.play()
    if (playPromise !== undefined) {
      playPromise.catch(() => {})
    }

    return () => {
      video.pause()
      video.src = ''
      videoTexture.dispose()
    }
  }, [video, videoTexture])

  useFrame(() => {
    if (video.readyState >= video.HAVE_CURRENT_DATA) {
      videoTexture.needsUpdate = true
    }
  })

  return (
    <group>
      <mesh castShadow>
        <boxGeometry
          args={[
            screenWidth + framePadding * 2,
            screenHeight + framePadding * 2,
            0.05,
          ]}
        />
        <meshStandardMaterial color={COLORS.tvFrame} roughness={0.4} metalness={0.3} />
      </mesh>

      <mesh position={[0, 0, 0.028]}>
        <planeGeometry args={[screenWidth, screenHeight]} />
        <meshBasicMaterial map={videoTexture} toneMapped={false} />
      </mesh>
    </group>
  )
}
