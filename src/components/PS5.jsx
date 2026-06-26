import { useGLTF } from '@react-three/drei'
import { MODEL_PATHS, MODEL_TARGETS } from '../models'
import { usePreparedModel } from '../utils/modelUtils'

export default function PS5() {
  const { scene } = useGLTF(MODEL_PATHS.ps5)
  const model = usePreparedModel(scene, MODEL_TARGETS.ps5)

  return <primitive object={model} />
}
