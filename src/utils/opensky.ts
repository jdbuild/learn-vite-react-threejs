import type { AircraftState, OpenSkyResponse } from '../types/opensky'

export function parseOpenSkyResponse(data: OpenSkyResponse): AircraftState[] {
  if (!data.states) return []

  const result: AircraftState[] = []

  for (const s of data.states) {
    const lon = s[5]
    const lat = s[6]

    // Skip entries with no position data
    if (lon === null || lat === null) continue

    result.push({
      icao24: s[0],
      callsign: (s[1] ?? '').trim() || s[0],
      country: s[2],
      lon,
      lat,
      altMeters: s[7] ?? 0,
      onGround: s[8],
      velocityMs: s[9] ?? 0,
      trackDeg: s[10] ?? 0,
      verticalRate: s[11] ?? 0,
    })
  }

  return result
}
