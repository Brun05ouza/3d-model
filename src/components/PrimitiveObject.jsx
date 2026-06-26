export default function PrimitiveObject({ object }) {
  const { type, color = '#888888' } = object

  if (type === 'sphere') {
    return (
      <mesh castShadow receiveShadow>
        <sphereGeometry args={[object.radius ?? 0.25, 16, 16]} />
        <meshStandardMaterial color={color} roughness={0.7} />
      </mesh>
    )
  }

  if (type === 'cylinder') {
    return (
      <mesh castShadow receiveShadow>
        <cylinderGeometry
          args={[object.radius ?? 0.2, object.radius ?? 0.2, object.height ?? 0.6, 16]}
        />
        <meshStandardMaterial color={color} roughness={0.7} />
      </mesh>
    )
  }

  const size = object.size ?? [0.5, 0.5, 0.5]
  return (
    <mesh castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.7} />
    </mesh>
  )
}
