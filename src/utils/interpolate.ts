import * as THREE from 'three'

export function lerpVector3(
  a: THREE.Vector3,
  b: THREE.Vector3,
  t: number,
  out: THREE.Vector3
): THREE.Vector3 {
  const tc = Math.min(1, Math.max(0, t))
  return out.set(
    a.x + (b.x - a.x) * tc,
    a.y + (b.y - a.y) * tc,
    a.z + (b.z - a.z) * tc
  )
}

export function slerpQuaternion(
  a: THREE.Quaternion,
  b: THREE.Quaternion,
  t: number,
  out: THREE.Quaternion
): THREE.Quaternion {
  const tc = Math.min(1, Math.max(0, t))
  return out.slerpQuaternions(a, b, tc)
}
