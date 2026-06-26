import { COLORS } from '../constants/colors'

function Handle({ position }) {
  return (
    <mesh position={position}>
      <boxGeometry args={[0.02, 0.08, 0.03]} />
      <meshStandardMaterial color={COLORS.cabinetHandle} roughness={0.4} metalness={0.6} />
    </mesh>
  )
}

function CabinetDoor({ position }) {
  return (
    <group position={position}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.52, 1.85, 0.04]} />
        <meshStandardMaterial color={COLORS.cabinetDoor} roughness={0.75} />
      </mesh>
      <Handle position={[0.2, 0, 0.03]} />
    </group>
  )
}

export function Wardrobe() {
  return (
    <group>
      <mesh position={[0, 1.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.55, 2.1, 0.52]} />
        <meshStandardMaterial color={COLORS.cabinet} roughness={0.7} />
      </mesh>
      <CabinetDoor position={[-0.13, 1.05, 0.26]} />
      <CabinetDoor position={[0.13, 1.05, 0.26]} />
      <mesh position={[0, 1.5, 0.2]}>
        <boxGeometry args={[0.48, 0.03, 0.4]} />
        <meshStandardMaterial color={COLORS.rackShelf} roughness={0.8} />
      </mesh>
    </group>
  )
}

export function Bookshelf() {
  const shelfY = [0.35, 0.75, 1.15, 1.55]

  return (
    <group>
      <mesh position={[-0.22, 0.9, 0]} castShadow>
        <boxGeometry args={[0.04, 1.8, 0.32]} />
        <meshStandardMaterial color={COLORS.rack} roughness={0.7} />
      </mesh>
      <mesh position={[0.22, 0.9, 0]} castShadow>
        <boxGeometry args={[0.04, 1.8, 0.32]} />
        <meshStandardMaterial color={COLORS.rack} roughness={0.7} />
      </mesh>

      {shelfY.map((y) => (
        <mesh key={y} position={[0, y, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.48, 0.03, 0.3]} />
          <meshStandardMaterial color={COLORS.rackShelf} roughness={0.65} />
        </mesh>
      ))}

      <mesh position={[-0.1, 0.5, 0]} castShadow>
        <boxGeometry args={[0.1, 0.22, 0.22]} />
        <meshStandardMaterial color="#8b4040" roughness={0.8} />
      </mesh>
      <mesh position={[0.05, 0.48, 0.02]} castShadow>
        <boxGeometry args={[0.08, 0.18, 0.2]} />
        <meshStandardMaterial color="#4a6741" roughness={0.8} />
      </mesh>
      <mesh position={[0.12, 0.95, 0]} castShadow>
        <boxGeometry args={[0.14, 0.14, 0.14]} />
        <meshStandardMaterial color="#c9a87c" roughness={0.6} />
      </mesh>
      <mesh position={[-0.08, 1.35, 0]} castShadow>
        <boxGeometry args={[0.18, 0.12, 0.12]} />
        <meshStandardMaterial color="#2a2a2a" roughness={0.5} />
      </mesh>
    </group>
  )
}

export default function Cabinet() {
  return (
    <>
      <Wardrobe />
      <Bookshelf />
    </>
  )
}
