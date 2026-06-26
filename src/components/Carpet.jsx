import { COLORS } from '../constants/colors'

export default function Carpet({ object }) {
  const width = object.width ?? 2.6
  const depth = object.depth ?? 1.9
  const color = object.color ?? COLORS.carpet

  return (
    <mesh receiveShadow>
      <planeGeometry args={[width, depth]} />
      <meshStandardMaterial color={color} roughness={0.95} />
    </mesh>
  )
}
