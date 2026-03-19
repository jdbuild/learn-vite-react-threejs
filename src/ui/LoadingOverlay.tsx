import { useFlightStore } from '../store/useFlightStore'

export function LoadingOverlay() {
  const total = useFlightStore((s) => s.stats.total)
  const fetchError = useFlightStore((s) => s.fetchError)

  if (fetchError) {
    return (
      <div style={{ ...overlayStyle, borderColor: 'rgba(255,80,80,0.4)' }}>
        <div style={{ ...spinnerStyle, borderTopColor: '#ff5050', animation: 'none' }}>✕</div>
        <div>
          <div style={{ ...textStyle, color: '#ff9090' }}>OpenSky API error</div>
          <div style={subTextStyle}>{fetchError}</div>
        </div>
      </div>
    )
  }

  if (total > 0) return null

  return (
    <div style={overlayStyle}>
      <div style={spinnerStyle} />
      <div>
        <div style={textStyle}>Loading flight data...</div>
        <div style={subTextStyle}>Connecting to OpenSky Network</div>
      </div>
    </div>
  )
}

const overlayStyle: React.CSSProperties = {
  position: 'fixed',
  bottom: 24,
  left: '50%',
  transform: 'translateX(-50%)',
  background: 'rgba(8, 14, 28, 0.85)',
  backdropFilter: 'blur(12px)',
  WebkitBackdropFilter: 'blur(12px)',
  border: '1px solid rgba(0, 212, 255, 0.2)',
  borderRadius: 10,
  padding: '12px 20px',
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  zIndex: 200,
  fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
  whiteSpace: 'nowrap',
}

const spinnerStyle: React.CSSProperties = {
  width: 18,
  height: 18,
  border: '2px solid rgba(0, 212, 255, 0.2)',
  borderTopColor: '#00d4ff',
  borderRadius: '50%',
  animation: 'spin 1s linear infinite',
  flexShrink: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: 12,
  color: '#ff5050',
}

const textStyle: React.CSSProperties = {
  fontSize: 13,
  color: '#c8e8f8',
  fontWeight: 500,
}

const subTextStyle: React.CSSProperties = {
  fontSize: 10,
  color: '#6a9ab0',
  marginTop: 2,
}
