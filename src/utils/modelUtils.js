import { useMemo } from 'react'
import { Box3, Vector3 } from 'three'

export function prepareModel(scene) {
  const clone = scene.clone(true)

  clone.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true
      child.receiveShadow = true
    }
  })

  return clone
}

function getBounds(object) {
  const box = new Box3().setFromObject(object)
  const size = box.getSize(new Vector3())
  const center = box.getCenter(new Vector3())
  return { box, size, center }
}

function scaleToFit(size, targetSize) {
  const [targetW, targetH, targetD] = targetSize
  const scale = Math.min(targetW / size.x, targetH / size.y, targetD / size.z)
  return Number.isFinite(scale) && scale > 0 ? scale : 1
}

/**
 * @param {boolean} alignToFloor — true: base no chão; false: centraliza no pivô
 */
export function usePreparedModel(scene, targetSize, alignToFloor = true) {
  const targetKey = targetSize.join(',')

  return useMemo(() => {
    const clone = prepareModel(scene)
    const { size } = getBounds(clone)
    const scale = scaleToFit(size, targetSize)

    clone.scale.setScalar(scale)
    clone.updateMatrixWorld(true)

    const { box, center } = getBounds(clone)

    if (alignToFloor) {
      clone.position.set(-center.x, -box.min.y, -center.z)
    } else {
      clone.position.set(-center.x, -center.y, -center.z)
    }

    return clone
  }, [scene, targetKey, alignToFloor])
}
