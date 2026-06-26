import { useRef } from 'react'
import { ContactShadows, OrbitControls } from '@react-three/drei'
import Room from '../components/Room'
import SceneObject from '../editor/SceneObject'
import TransformGizmo from '../editor/TransformGizmo'
import { useSceneEditor } from '../editor/SceneEditorContext'

export default function LivingRoomScene() {
  const orbitRef = useRef()
  const { objects, editorMode } = useSceneEditor()

  return (
    <>
      <color attach="background" args={['#2a2520']} />
      <fog attach="fog" args={['#2a2520', 5, 14]} />

      <ambientLight intensity={0.4} color="#fff5eb" />

      <pointLight
        position={[1.5, 2.8, 1.2]}
        intensity={14}
        color="#ffb870"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />

      <spotLight
        position={[-1.5, 3.2, 0.5]}
        angle={0.5}
        penumbra={0.7}
        intensity={28}
        color="#ffe8cc"
        castShadow
      >
        <object3D attach="target" position={[0, 0.5, -0.5]} />
      </spotLight>

      <Room />

      {objects.map((object) => (
        <SceneObject key={object.id} object={object} />
      ))}

      <ContactShadows
        position={[0, 0.01, 0]}
        opacity={0.5}
        scale={7}
        blur={2}
        far={4}
      />

      <OrbitControls
        ref={orbitRef}
        makeDefault
        target={[0, 0.75, 0]}
        minDistance={2.8}
        maxDistance={9}
        maxPolarAngle={Math.PI / 2.05}
        enablePan={!editorMode}
      />

      <TransformGizmo orbitRef={orbitRef} />
    </>
  )
}
