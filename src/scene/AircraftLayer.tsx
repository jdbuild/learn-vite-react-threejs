import { useMemo, useCallback } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useFlightStore } from '../store/useFlightStore'
import { latLonAltToVec3 } from '../utils/geo'
import { lerpVector3 } from '../utils/interpolate'

const MAX_AIRCRAFT = 15_000
const REFRESH_INTERVAL = 12_000

const COLOR_FLIGHT   = new THREE.Color(0x00d4ff)
const COLOR_GROUND   = new THREE.Color(0xaaaacc)
const COLOR_SELECTED = new THREE.Color(0xff7700)
const COLOR_HOVERED  = new THREE.Color(0xffee00)

export function AircraftLayer() {
  // Build geometry imperatively — avoids all R3F JSX-child attachment issues
  const positions = useMemo(() => new Float32Array(MAX_AIRCRAFT * 3), [])
  const colors    = useMemo(() => new Float32Array(MAX_AIRCRAFT * 3), [])

  const { geometry, posAttr, colAttr } = useMemo(() => {
    const geo     = new THREE.BufferGeometry()
    const posAttr = new THREE.BufferAttribute(positions, 3)
    const colAttr = new THREE.BufferAttribute(colors, 3)
    posAttr.setUsage(THREE.DynamicDrawUsage)
    colAttr.setUsage(THREE.DynamicDrawUsage)
    geo.setAttribute('position', posAttr)
    geo.setAttribute('color', colAttr)
    geo.setDrawRange(0, 0)
    return { geometry: geo, posAttr, colAttr }
  }, [positions, colors])

  const prevVec   = useMemo(() => new THREE.Vector3(), [])
  const currVec   = useMemo(() => new THREE.Vector3(), [])
  const interpVec = useMemo(() => new THREE.Vector3(), [])

  useFrame(() => {
    const { aircraftList, selectedIcao, hoveredIcao, stats } =
      useFlightStore.getState()

    const count = Math.min(aircraftList.length, MAX_AIRCRAFT)
    const t = Math.min(1, (Date.now() - stats.lastUpdate) / REFRESH_INTERVAL)

    for (let i = 0; i < count; i++) {
      const ac = aircraftList[i]

      prevVec.copy(latLonAltToVec3(ac.prevLat, ac.prevLon, ac.prevAltMeters))
      currVec.copy(latLonAltToVec3(ac.lat, ac.lon, ac.altMeters))
      lerpVector3(prevVec, currVec, t, interpVec)

      positions[i * 3]     = interpVec.x
      positions[i * 3 + 1] = interpVec.y
      positions[i * 3 + 2] = interpVec.z

      let col: THREE.Color
      if      (ac.icao24 === selectedIcao) col = COLOR_SELECTED
      else if (ac.icao24 === hoveredIcao)  col = COLOR_HOVERED
      else if (ac.onGround)                col = COLOR_GROUND
      else                                 col = COLOR_FLIGHT

      colors[i * 3]     = col.r
      colors[i * 3 + 1] = col.g
      colors[i * 3 + 2] = col.b
    }

    geometry.setDrawRange(0, count)
    posAttr.needsUpdate = true
    colAttr.needsUpdate = true
  })

  const handleClick = useCallback(
    (e: { index?: number; stopPropagation: () => void }) => {
      e.stopPropagation()
      if (e.index == null) return
      const { aircraftList, setSelected } = useFlightStore.getState()
      const ac = aircraftList[e.index]
      if (ac) setSelected(ac.icao24)
    },
    []
  )

  const handlePointerOver = useCallback(
    (e: { index?: number; stopPropagation: () => void }) => {
      e.stopPropagation()
      if (e.index == null) return
      const { aircraftList, setHovered } = useFlightStore.getState()
      const ac = aircraftList[e.index]
      if (ac) setHovered(ac.icao24)
      document.body.style.cursor = 'pointer'
    },
    []
  )

  const handlePointerOut = useCallback(() => {
    useFlightStore.getState().setHovered(null)
    document.body.style.cursor = 'auto'
  }, [])

  return (
    <points
      geometry={geometry}
      frustumCulled={false}
      renderOrder={10}
      onClick={handleClick}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      <pointsMaterial
        vertexColors
        size={4}
        sizeAttenuation={false}
        toneMapped={false}
        depthTest={false}
        depthWrite={false}
      />
    </points>
  )
}
