import { create } from 'zustand'
import type { AircraftState, TrackedAircraft } from '../types/opensky'

interface FlightStats {
  total: number
  inFlight: number
  countries: number
  lastUpdate: number
  nextUpdate: number
}

interface FlightStore {
  aircraftMap: Map<string, TrackedAircraft>
  aircraftList: TrackedAircraft[]
  selectedIcao: string | null
  hoveredIcao: string | null
  stats: FlightStats
  refreshInterval: number
  fetchError: string | null

  updateFromFetch: (states: AircraftState[], fetchTime: number) => void
  setSelected: (icao: string | null) => void
  setHovered: (icao: string | null) => void
  setFetchError: (msg: string | null) => void
}

const REFRESH_INTERVAL = 12_000 // 12 seconds

export const useFlightStore = create<FlightStore>((set, get) => ({
  aircraftMap: new Map(),
  aircraftList: [],
  selectedIcao: null,
  hoveredIcao: null,
  refreshInterval: REFRESH_INTERVAL,
  fetchError: null,
  stats: {
    total: 0,
    inFlight: 0,
    countries: 0,
    lastUpdate: 0,
    nextUpdate: 0,
  },

  updateFromFetch: (states: AircraftState[], fetchTime: number) => {
    const { aircraftMap } = get()
    const newMap = new Map<string, TrackedAircraft>()

    for (const s of states) {
      const existing = aircraftMap.get(s.icao24)
      const tracked: TrackedAircraft = {
        ...s,
        prevLon: existing?.lon ?? s.lon,
        prevLat: existing?.lat ?? s.lat,
        prevAltMeters: existing?.altMeters ?? s.altMeters,
        prevTrackDeg: existing?.trackDeg ?? s.trackDeg,
        lastUpdated: fetchTime,
      }
      newMap.set(s.icao24, tracked)
    }

    const aircraftList = Array.from(newMap.values())
    const countries = new Set(aircraftList.map((a) => a.country)).size

    set({
      aircraftMap: newMap,
      aircraftList,
      stats: {
        total: aircraftList.length,
        inFlight: aircraftList.filter((a) => !a.onGround).length,
        countries,
        lastUpdate: fetchTime,
        nextUpdate: fetchTime + REFRESH_INTERVAL,
      },
    })
  },

  setSelected: (icao) => set({ selectedIcao: icao }),
  setHovered: (icao) => set({ hoveredIcao: icao }),
  setFetchError: (msg) => set({ fetchError: msg }),
}))
