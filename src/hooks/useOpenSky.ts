import { useEffect, useRef } from 'react'
import { useFlightStore } from '../store/useFlightStore'
import { parseOpenSkyResponse } from '../utils/opensky'
import type { OpenSkyResponse } from '../types/opensky'

const REFRESH_INTERVAL = 12_000

// If credentials are set in .env.local, use authenticated endpoint (10x higher quota)
// Otherwise use the Vite dev proxy (anonymous)
const username = import.meta.env.VITE_OPENSKY_USERNAME as string | undefined
const password = import.meta.env.VITE_OPENSKY_PASSWORD as string | undefined
const hasCredentials = username && password

const OPENSKY_URL = hasCredentials
  ? 'https://opensky-network.org/api/states/all'
  : import.meta.env.DEV
    ? '/api/opensky/states/all'
    : 'https://opensky-network.org/api/states/all'

export function useOpenSky() {
  const updateFromFetch = useFlightStore((s) => s.updateFromFetch)
  const setFetchError = useFlightStore((s) => s.setFetchError)
  const abortRef = useRef<AbortController | null>(null)
  const retryDelayRef = useRef(REFRESH_INTERVAL)

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>

    async function fetchFlights() {
      abortRef.current?.abort()
      const controller = new AbortController()
      abortRef.current = controller

      try {
        const headers: Record<string, string> = { Accept: 'application/json' }

        // Basic auth via header (more reliable than URL embedding in some browsers)
        if (hasCredentials) {
          headers['Authorization'] =
            'Basic ' + btoa(`${username}:${password}`)
        }

        const res = await fetch(OPENSKY_URL, { signal: controller.signal, headers })

        if (res.status === 429) {
          const retryAfter = res.headers.get('x-rate-limit-retry-after-seconds')
          const waitSec = retryAfter
            ? Math.min(Number(retryAfter), 3600)
            : Math.min(retryDelayRef.current * 2, 60_000) / 1000
          retryDelayRef.current = Math.min(retryDelayRef.current * 2, 60_000)
          const hrs = Math.floor(Number(waitSec) / 3600)
          const mins = Math.floor((Number(waitSec) % 3600) / 60)
          const label = hrs > 0 ? `~${hrs}h ${mins}m` : `${Math.ceil(Number(waitSec))}s`
          setFetchError(`Rate limited — quota resets in ${label}. Add credentials in .env.local`)
          scheduleNext()
          return
        }

        if (!res.ok) throw new Error(`HTTP ${res.status}`)

        const data: OpenSkyResponse = await res.json()
        const states = parseOpenSkyResponse(data)
        console.log(`[OpenSky] fetched ${states.length} aircraft`)
        updateFromFetch(states, Date.now())
        setFetchError(null)
        retryDelayRef.current = REFRESH_INTERVAL
      } catch (err) {
        if ((err as Error).name === 'AbortError') return
        const msg = (err as Error).message
        console.error('[OpenSky] fetch error:', err)
        setFetchError(msg)
      }

      scheduleNext()
    }

    function scheduleNext() {
      timeoutId = setTimeout(fetchFlights, retryDelayRef.current)
    }

    fetchFlights()

    return () => {
      clearTimeout(timeoutId)
      abortRef.current?.abort()
    }
  }, [updateFromFetch, setFetchError])
}
