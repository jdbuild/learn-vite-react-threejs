import * as THREE from 'three'

// Earth radius = 1.0 scene unit
// ALT_SCALE = 5 (exaggerated for visibility)
// KM_PER_UNIT = 6371 (Earth's radius in km)
const R = 1.0
const ALT_SCALE = 5
const KM_PER_UNIT = 6371
const AIRBORNE_BASE_OFFSET = 0.05
const GROUND_BASE_OFFSET = 0.018

/**
 * Convert geographic coordinates to a Three.js Vector3 on the globe surface.
 * The sphere uses SphereGeometry default UV orientation (lon 0 → +X axis),
 * and we rotate the mesh by Math.PI around Y to align with NASA Blue Marble textures.
 */
export function latLonAltToVec3(
  lat: number,
  lon: number,
  altMeters: number
): THREE.Vector3 {
  const visualAltitude =
    (Math.max(0, altMeters) / 1000 / KM_PER_UNIT) * ALT_SCALE
  const baseOffset = altMeters > 0 ? AIRBORNE_BASE_OFFSET : GROUND_BASE_OFFSET
  const r = R + baseOffset + visualAltitude
  const phi = (90 - lat) * (Math.PI / 180)   // polar angle from +Y
  const theta = (lon + 180) * (Math.PI / 180) // azimuthal angle

  return new THREE.Vector3(
    r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta)
  )
}

/**
 * Compute a quaternion that orients an object at (lat, lon) to point
 * along the given heading (degrees clockwise from north).
 */
export function headingToQuaternion(
  lat: number,
  lon: number,
  headingDeg: number
): THREE.Quaternion {
  const pos = latLonAltToVec3(lat, lon, 0)
  const up = pos.clone().normalize()

  // North direction projected onto the tangent plane at this point
  const north = new THREE.Vector3(0, 1, 0)
  const right = new THREE.Vector3().crossVectors(up, north).normalize()
  const northTangent = new THREE.Vector3().crossVectors(right, up).normalize()

  // Rotate north by heading angle around 'up'
  const headingRad = (headingDeg * Math.PI) / 180
  const forward = new THREE.Vector3()
    .addScaledVector(northTangent, Math.cos(headingRad))
    .addScaledVector(right, Math.sin(headingRad))
    .normalize()

  const matrix = new THREE.Matrix4().makeBasis(right, up, forward.negate())
  return new THREE.Quaternion().setFromRotationMatrix(matrix)
}
