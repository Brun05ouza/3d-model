import { COLORS } from '../constants/colors'
import { ROOM, WALL } from '../constants/room'

function Baseboard({ position, size }) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={COLORS.wallAccent} roughness={0.8} />
    </mesh>
  )
}

/** Paredes e rodapés — chão e tapete ficam no editor de cena */
export default function Room() {
  const { width, depth, height } = ROOM
  const { backZ, leftX, rightX } = WALL

  return (
    <group>
      <mesh position={[0, height / 2, backZ]} receiveShadow>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial color={COLORS.wall} roughness={0.9} />
      </mesh>

      <mesh position={[leftX, height / 2, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[depth, height]} />
        <meshStandardMaterial color={COLORS.wallAccent} roughness={0.9} />
      </mesh>

      <mesh position={[rightX, height / 2, 0]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[depth, height]} />
        <meshStandardMaterial color={COLORS.wall} roughness={0.9} />
      </mesh>

      <Baseboard position={[0, 0.08, backZ + 0.02]} size={[width, 0.16, 0.04]} />
      <Baseboard position={[leftX + 0.02, 0.08, 0]} size={[0.04, 0.16, depth]} />
      <Baseboard position={[rightX - 0.02, 0.08, 0]} size={[0.04, 0.16, depth]} />
    </group>
  )
}
