import { useMemo } from 'react'
import { useGLTF } from '@react-three/drei'
import { COLORS } from '../constants/colors'
import { MODEL_PATHS, MODEL_TARGETS } from '../models'
import { usePreparedModel } from '../utils/modelUtils'

function FieldView() {
  const hills = useMemo(
    () => [
      { pos: [-1.2, 0.35, -1.5], scale: [2.2, 0.7, 1.2] },
      { pos: [0.8, 0.2, -2], scale: [1.8, 0.45, 1] },
      { pos: [1.5, 0.12, -1.2], scale: [1.4, 0.28, 0.8] },
      { pos: [-0.5, 0.08, -2.5], scale: [3, 0.2, 1.5] },
    ],
    [],
  )

  const trees = useMemo(
    () => [
      { pos: [-0.8, 0, -1.8] },
      { pos: [1.2, 0, -2.2] },
      { pos: [0.3, 0, -1.4] },
    ],
    [],
  )

  return (
    <group>
      <mesh position={[0, 3, -2]}>
        <planeGeometry args={[8, 4.5]} />
        <meshBasicMaterial color={COLORS.fieldSky} />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.001, -1.5]} receiveShadow>
        <planeGeometry args={[8, 6]} />
        <meshBasicMaterial color={COLORS.fieldGrass} />
      </mesh>

      {hills.map((hill, i) => (
        <mesh key={i} position={hill.pos} scale={hill.scale}>
          <sphereGeometry args={[1, 12, 8]} />
          <meshStandardMaterial color={COLORS.fieldHill} roughness={0.95} flatShading />
        </mesh>
      ))}

      {trees.map((tree, i) => (
        <group key={i} position={tree.pos}>
          <mesh position={[0, 0.25, 0]} castShadow>
            <cylinderGeometry args={[0.06, 0.08, 0.5, 6]} />
            <meshStandardMaterial color="#5c4030" roughness={0.9} />
          </mesh>
          <mesh position={[0, 0.65, 0]} castShadow>
            <coneGeometry args={[0.35, 0.7, 8]} />
            <meshStandardMaterial color="#2d6b2d" roughness={0.85} flatShading />
          </mesh>
        </group>
      ))}

      <mesh position={[1.8, 2.8, -2.5]}>
        <circleGeometry args={[0.25, 16]} />
        <meshBasicMaterial color="#ffe8a0" />
      </mesh>
    </group>
  )
}

export default function Window() {
  const { scene } = useGLTF(MODEL_PATHS.window)
  const model = usePreparedModel(scene, MODEL_TARGETS.window, false)

  return (
    <group>
      <primitive object={model} />

      <group position={[0.62, -1.55, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <FieldView />
      </group>
    </group>
  )
}
