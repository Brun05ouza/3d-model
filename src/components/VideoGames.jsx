import { COLORS } from '../constants/colors'

function Controller({ position, rotation = [0, 0, 0] }) {
  return (
    <group position={position} rotation={rotation}>
      <mesh castShadow>
        <boxGeometry args={[0.14, 0.04, 0.09]} />
        <meshStandardMaterial color={COLORS.controller} roughness={0.5} />
      </mesh>
      <mesh position={[-0.04, 0.025, 0]}>
        <boxGeometry args={[0.04, 0.015, 0.04]} />
        <meshStandardMaterial color="#3a3a3a" roughness={0.4} />
      </mesh>
      <mesh position={[0.04, 0.025, 0]}>
        <sphereGeometry args={[0.018, 8, 8]} />
        <meshStandardMaterial color="#5a2020" roughness={0.5} />
      </mesh>
    </group>
  )
}

function GameCase({ position, color = COLORS.gameCase }) {
  return (
    <mesh position={position} castShadow>
      <boxGeometry args={[0.12, 0.17, 0.015]} />
      <meshStandardMaterial color={color} roughness={0.7} />
    </mesh>
  )
}

export default function VideoGames({ position = [0, 0, 0] }) {
  return (
    <group position={position}>
      {/* Console */}
      <mesh position={[0, 0.06, 0]} castShadow>
        <boxGeometry args={[0.32, 0.06, 0.22]} />
        <meshStandardMaterial color={COLORS.console} roughness={0.35} metalness={0.2} />
      </mesh>
      <mesh position={[0.1, 0.095, 0.06]}>
        <boxGeometry args={[0.04, 0.01, 0.01]} />
        <meshStandardMaterial
          color="#00cc66"
          emissive="#00cc66"
          emissiveIntensity={0.6}
        />
      </mesh>

      {/* Controles */}
      <Controller position={[-0.55, 0.04, 0.05]} rotation={[0, 0.3, 0]} />
      <Controller position={[-0.55, 0.04, -0.12]} rotation={[0, -0.2, 0]} />

      {/* Jogos empilhados */}
      <GameCase position={[0.55, 0.1, -0.05]} />
      <GameCase position={[0.55, 0.28, -0.05]} color="#6b4a3a" />
      <GameCase position={[0.55, 0.46, -0.05]} color="#3a4a6b" />
    </group>
  )
}
