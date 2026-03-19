import * as THREE from 'three'

export function Atmosphere() {
  return (
    <mesh scale={[1.02, 1.02, 1.02]}>
      <sphereGeometry args={[1, 64, 64]} />
      <meshPhongMaterial
        color={new THREE.Color(0x4488ff)}
        transparent
        opacity={0.06}
        side={THREE.BackSide}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  )
}
