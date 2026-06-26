import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import LivingRoomScene from './scene/LivingRoomScene'
import { SceneEditorProvider, useSceneEditor } from './editor/SceneEditorContext'
import EditorPanel from './editor/EditorPanel'

function SceneCanvas() {
  const { editorMode, selectObject } = useSceneEditor()

  return (
    <Canvas
      shadows
      camera={{ position: [3.2, 2.2, 3.8], fov: 50, near: 0.1, far: 30 }}
      gl={{ antialias: true }}
      onPointerMissed={() => {
        if (editorMode) selectObject(null)
      }}
    >
      <Suspense fallback={null}>
        <LivingRoomScene />
      </Suspense>
    </Canvas>
  )
}

export default function App() {
  return (
    <SceneEditorProvider>
      <SceneCanvas />
      <EditorPanel />
    </SceneEditorProvider>
  )
}
