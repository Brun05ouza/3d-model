import { useGLTF } from '@react-three/drei'
import { MODEL_PATHS, MODEL_TARGETS } from '../models'
import { usePreparedModel } from '../utils/modelUtils'

export default function Rack() {
  const { scene } = useGLTF(MODEL_PATHS.tvStand)
  const model = usePreparedModel(scene, MODEL_TARGETS.tvStand)

  return <primitive object={model} />
}
