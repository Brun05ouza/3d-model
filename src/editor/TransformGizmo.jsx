import { useEffect, useRef } from 'react'
import { TransformControls } from '@react-three/drei'
import { useThree } from '@react-three/fiber'
import { useSceneEditor } from './SceneEditorContext'

export default function TransformGizmo({ orbitRef }) {
  const transformRef = useRef()
  const { editorMode, selectedId, transformMode, updateObject, objectRefs } = useSceneEditor()
  const objectRef = selectedId ? objectRefs.current.get(selectedId) : null
  const { invalidate } = useThree()

  useEffect(() => {
    const controls = transformRef.current
    const orbit = orbitRef.current
    if (!controls || !orbit) return

    const onDragging = (event) => {
      orbit.enabled = !event.value
    }

    controls.addEventListener('dragging-changed', onDragging)
    return () => controls.removeEventListener('dragging-changed', onDragging)
  }, [orbitRef, selectedId])

  const syncTransform = () => {
    const ref = objectRefs.current.get(selectedId)
    const obj = ref?.current
    if (!obj || !selectedId) return

    updateObject(selectedId, {
      position: [obj.position.x, obj.position.y, obj.position.z],
      rotation: [obj.rotation.x, obj.rotation.y, obj.rotation.z],
      scale: [obj.scale.x, obj.scale.y, obj.scale.z],
    })
    invalidate()
  }

  if (!editorMode || !selectedId || !objectRef?.current) return null

  return (
    <TransformControls
      ref={transformRef}
      object={objectRef.current}
      mode={transformMode}
      size={0.7}
      onObjectChange={() => invalidate()}
      onMouseUp={syncTransform}
    />
  )
}
