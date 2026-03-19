import { useOpenSky } from './hooks/useOpenSky'
import { SceneRoot } from './scene/SceneRoot'
import { StatsPanel } from './ui/StatsPanel'
import { FlightDetailPanel } from './ui/FlightDetailPanel'
import { LoadingOverlay } from './ui/LoadingOverlay'
import { useFlightStore } from './store/useFlightStore'

function AppInner() {
  useOpenSky()
  const setSelected = useFlightStore((s) => s.setSelected)

  return (
    <div style={{ width: '100vw', height: '100vh', overflow: 'hidden', background: '#000005' }}>
      <div
        style={{ width: '100%', height: '100%' }}
        onClick={(e) => {
          if ((e.target as HTMLElement).tagName === 'CANVAS') {
            setSelected(null)
          }
        }}
      >
        <SceneRoot />
      </div>
      <StatsPanel />
      <FlightDetailPanel />
      <LoadingOverlay />
    </div>
  )
}

export default function App() {
  return <AppInner />
}
