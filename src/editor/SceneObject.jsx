import { useEffect, useRef } from 'react'
import { BoxHelper } from 'three'
import { useSceneEditor } from './SceneEditorContext'
import ObjectRenderer from './ObjectRenderer'

export default function SceneObject({ object }) {
  const groupRef = useRef()
  const helperRef = useRef()
  const { editorMode, selectedId, selectObject, registerObjectRef, unregisterObjectRef } =
    useSceneEditor()

  const isSelected = selectedId === object.id

  useEffect(() => {
    registerObjectRef(object.id, groupRef)
    return () => unregisterObjectRef(object.id)
  }, [object.id, registerObjectRef, unregisterObjectRef])

  useEffect(() => {
    const group = groupRef.current
    if (!group) return
    group.position.set(...object.position)
    group.rotation.set(...object.rotation)
    group.scale.set(...object.scale)
    group.visible = object.visible !== false
  }, [object.position, object.rotation, object.scale, object.visible])

  useEffect(() => {
    const group = groupRef.current
    if (!group) return

    if (isSelected && editorMode) {
      if (!helperRef.current) {
        helperRef.current = new BoxHelper(group, '#ffb870')
        group.parent?.add(helperRef.current)
      }
      helperRef.current.update()
    } else if (helperRef.current) {
      helperRef.current.parent?.remove(helperRef.current)
      helperRef.current.dispose()
      helperRef.current = null
    }

    return () => {
      if (helperRef.current) {
        helperRef.current.parent?.remove(helperRef.current)
        helperRef.current.dispose()
        helperRef.current = null
      }
    }
  }, [isSelected, editorMode, object.position, object.rotation, object.scale])

  if (object.visible === false) {
    return (
      <group ref={groupRef}>
        <ObjectRenderer object={object} />
      </group>
    )
  }

  return (
    <group
      ref={groupRef}
      onClick={(event) => {
        if (!editorMode) return
        event.stopPropagation()
        selectObject(object.id)
      }}
    >
      <ObjectRenderer object={object} />
    </group>
  )
}
