import { useLoader } from '@react-three/fiber'
import { TextureLoader } from 'three'

export function Earth() {
  const daymap = useLoader(TextureLoader, '/textures/earth_daymap.jpg')

  return (
    <mesh rotation={[0, Math.PI, 0]}>
      <sphereGeometry args={[1, 64, 64]} />
      <meshStandardMaterial
        map={daymap}
        roughness={0.65}
        metalness={0.0}
      />
    </mesh>
  )
}
