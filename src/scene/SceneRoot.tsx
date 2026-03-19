import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette, SMAA } from '@react-three/postprocessing'
import { Earth } from './Earth'
import { Atmosphere } from './Atmosphere'
import { AircraftLayer } from './AircraftLayer'
import { SunLight } from './SunLight'

export function SceneRoot() {
  return (
    <Canvas
      gl={{
        antialias: false,
        powerPreference: 'high-performance',
        stencil: false,
      }}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 3], fov: 45 }}
      style={{ background: '#000005' }}
    >
      <SunLight />

      {/* Earth suspends until texture loads; AircraftLayer renders independently */}
      <Suspense fallback={null}>
        <Earth />
        <Atmosphere />
      </Suspense>

      <AircraftLayer />


      <OrbitControls
        enablePan={false}
        minDistance={1.3}
        maxDistance={8}
        rotateSpeed={0.4}
        zoomSpeed={0.6}
        enableDamping
        dampingFactor={0.07}
      />

      <EffectComposer multisampling={0}>
        <Bloom intensity={0.5} luminanceThreshold={0.6} mipmapBlur />
        <Vignette offset={0.15} darkness={0.6} />
        <SMAA />
      </EffectComposer>
    </Canvas>
  )
}
