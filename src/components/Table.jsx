import { COLORS } from '../constants/colors'

function Leg({ position }) {
  return (
    <mesh position={position} castShadow>
      <cylinderGeometry args={[0.04, 0.04, 0.42, 8]} />
      <meshStandardMaterial color={COLORS.tableLeg} roughness={0.7} />
    </mesh>
  )
}

export default function Table() {
  return (
    <group>
      <mesh position={[0, 0.42, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.4, 0.06, 0.8]} />
        <meshStandardMaterial color={COLORS.tableTop} roughness={0.55} metalness={0.05} />
      </mesh>

      <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.2, 0.04, 0.6]} />
        <meshStandardMaterial color={COLORS.tableLeg} roughness={0.65} />
      </mesh>

      <Leg position={[-0.55, 0.21, -0.28]} />
      <Leg position={[0.55, 0.21, -0.28]} />
      <Leg position={[-0.55, 0.21, 0.28]} />
      <Leg position={[0.55, 0.21, 0.28]} />
    </group>
  )
}
