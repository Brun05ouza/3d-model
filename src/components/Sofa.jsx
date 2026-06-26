import { useGLTF } from '@react-three/drei'
import { MODEL_PATHS, MODEL_TARGETS } from '../models'
import { usePreparedModel } from '../utils/modelUtils'

export default function Sofa() {
  const { scene } = useGLTF(MODEL_PATHS.sofa)
  const model = usePreparedModel(scene, MODEL_TARGETS.sofa)

  return <primitive object={model} />
}
