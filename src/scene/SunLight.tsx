import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const SUN_DISTANCE = 5
const SUN_ORBIT_SPEED = 0.005 // radians per second

export function SunLight() {
  const lightRef = useRef<THREE.DirectionalLight>(null)
  const angleRef = useRef(0)

  useFrame((_, delta) => {
    angleRef.current += SUN_ORBIT_SPEED * delta
    if (lightRef.current) {
      lightRef.current.position.set(
        Math.cos(angleRef.current) * SUN_DISTANCE,
        0.5,
        Math.sin(angleRef.current) * SUN_DISTANCE
      )
    }
  })

  return (
    <>
      <directionalLight
        ref={lightRef}
        intensity={2.5}
        castShadow
        position={[SUN_DISTANCE, 0.5, 0]}
      />
      <ambientLight intensity={0.8} />
    </>
  )
}
