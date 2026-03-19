// Raw state vector from OpenSky Network API
// Index: [0]=icao24, [1]=callsign, [2]=origin_country, [3]=time_position,
//        [4]=last_contact, [5]=longitude, [6]=latitude, [7]=baro_altitude,
//        [8]=on_ground, [9]=velocity, [10]=true_track, [11]=vertical_rate,
//        [12]=sensors, [13]=geo_altitude, [14]=squawk, [15]=spi, [16]=position_source
export type OpenSkyRawState = [
  string,         // 0: icao24
  string | null,  // 1: callsign
  string,         // 2: origin_country
  number | null,  // 3: time_position
  number,         // 4: last_contact
  number | null,  // 5: longitude
  number | null,  // 6: latitude
  number | null,  // 7: baro_altitude (meters)
  boolean,        // 8: on_ground
  number | null,  // 9: velocity (m/s)
  number | null,  // 10: true_track (degrees, clockwise from north)
  number | null,  // 11: vertical_rate (m/s)
  number[] | null,// 12: sensors
  number | null,  // 13: geo_altitude
  string | null,  // 14: squawk
  boolean,        // 15: spi
  number,         // 16: position_source
]

export interface OpenSkyResponse {
  time: number
  states: OpenSkyRawState[] | null
}

export interface AircraftState {
  icao24: string
  callsign: string
  country: string
  lon: number
  lat: number
  altMeters: number
  onGround: boolean
  velocityMs: number
  trackDeg: number
  verticalRate: number
}

export interface TrackedAircraft extends AircraftState {
  prevLon: number
  prevLat: number
  prevAltMeters: number
  prevTrackDeg: number
  lastUpdated: number
}
