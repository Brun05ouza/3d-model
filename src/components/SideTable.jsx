import { COLORS } from '../constants/colors'

export default function SideTable() {
  return (
    <group>
      <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.22, 0.24, 0.56, 8]} />
        <meshStandardMaterial color={COLORS.tableLeg} roughness={0.65} />
      </mesh>
      <mesh position={[0, 0.58, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.28, 0.28, 0.04, 12]} />
        <meshStandardMaterial color={COLORS.tableTop} roughness={0.5} />
      </mesh>

      <mesh position={[0, 0.72, 0]} castShadow>
        <cylinderGeometry args={[0.04, 0.05, 0.12, 8]} />
        <meshStandardMaterial color="#d4c4a8" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.95, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.22, 0.22, 12, 1, true]} />
        <meshStandardMaterial
          color="#f5ead6"
          roughness={0.85}
          side={2}
          emissive="#ffdcb4"
          emissiveIntensity={0.15}
        />
      </mesh>

      <pointLight position={[0, 0.9, 0]} intensity={4} color="#ffdcb4" distance={2.5} />
    </group>
  )
}
