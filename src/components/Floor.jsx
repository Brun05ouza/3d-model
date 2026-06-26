import { COLORS } from '../constants/colors'

export default function Floor({ object }) {
  const width = object.width ?? 6
  const depth = object.depth ?? 5
  const color = object.color ?? COLORS.floor

  return (
    <mesh receiveShadow>
      <planeGeometry args={[width, depth]} />
      <meshStandardMaterial color={color} roughness={0.85} metalness={0.05} />
    </mesh>
  )
}
