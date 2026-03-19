import { useFlightStore } from '../store/useFlightStore'

function formatAlt(meters: number): string {
  const ft = Math.round(meters * 3.28084)
  return `${ft.toLocaleString()} ft (${Math.round(meters).toLocaleString()} m)`
}

function formatSpeed(ms: number): string {
  const kts = Math.round(ms * 1.944)
  const kmh = Math.round(ms * 3.6)
  return `${kts} kts (${kmh} km/h)`
}

function formatVertical(ms: number): string {
  if (Math.abs(ms) < 0.5) return '—'
  const fpm = Math.round(ms * 196.85)
  return `${ms > 0 ? '▲' : '▼'} ${Math.abs(fpm).toLocaleString()} fpm`
}

export function FlightDetailPanel() {
  const selectedIcao = useFlightStore((s) => s.selectedIcao)
  const aircraftMap = useFlightStore((s) => s.aircraftMap)
  const setSelected = useFlightStore((s) => s.setSelected)

  if (!selectedIcao) return null
  const ac = aircraftMap.get(selectedIcao)
  if (!ac) return null

  return (
    <div style={panelStyle}>
      <div style={headerRow}>
        <div>
          <div style={callsignStyle}>{ac.callsign}</div>
          <div style={icaoStyle}>{ac.icao24.toUpperCase()}</div>
        </div>
        <button style={closeBtn} onClick={() => setSelected(null)}>✕</button>
      </div>

      <div style={divider} />

      <div style={badge(ac.onGround)}>
        {ac.onGround ? '● On Ground' : '▲ In Flight'}
      </div>

      <div style={fieldGrid}>
        <Field label="Country" value={ac.country} />
        <Field label="Altitude" value={formatAlt(ac.altMeters)} />
        <Field label="Speed" value={formatSpeed(ac.velocityMs)} />
        <Field label="Vertical Rate" value={formatVertical(ac.verticalRate)} />
        <Field label="Heading" value={`${Math.round(ac.trackDeg)}°`} />
        <Field label="Position" value={`${ac.lat.toFixed(2)}°, ${ac.lon.toFixed(2)}°`} />
      </div>
    </div>
  )
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div style={fieldStyle}>
      <div style={fieldLabel}>{label}</div>
      <div style={fieldValue}>{value}</div>
    </div>
  )
}

const panelStyle: React.CSSProperties = {
  position: 'fixed',
  bottom: 24,
  right: 20,
  background: 'rgba(8, 14, 28, 0.85)',
  backdropFilter: 'blur(16px)',
  WebkitBackdropFilter: 'blur(16px)',
  border: '1px solid rgba(0, 212, 255, 0.25)',
  borderRadius: 14,
  padding: '16px 20px',
  color: '#e0f4ff',
  fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
  minWidth: 260,
  maxWidth: 320,
  userSelect: 'none',
  zIndex: 100,
  animation: 'slideIn 0.2s ease-out',
}

const headerRow: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'flex-start',
}

const callsignStyle: React.CSSProperties = {
  fontSize: 22,
  fontWeight: 700,
  color: '#ffffff',
  letterSpacing: '0.05em',
}

const icaoStyle: React.CSSProperties = {
  fontSize: 11,
  color: '#6ba3c0',
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  marginTop: 2,
}

const closeBtn: React.CSSProperties = {
  background: 'none',
  border: 'none',
  color: '#6ba3c0',
  fontSize: 16,
  cursor: 'pointer',
  padding: '0 4px',
  lineHeight: 1,
}

const divider: React.CSSProperties = {
  height: 1,
  background: 'rgba(0, 212, 255, 0.12)',
  margin: '12px 0',
}

const badge = (onGround: boolean): React.CSSProperties => ({
  display: 'inline-block',
  fontSize: 10,
  fontWeight: 600,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
  color: onGround ? '#888899' : '#00d4ff',
  background: onGround ? 'rgba(136,136,153,0.1)' : 'rgba(0,212,255,0.1)',
  border: `1px solid ${onGround ? 'rgba(136,136,153,0.3)' : 'rgba(0,212,255,0.3)'}`,
  borderRadius: 4,
  padding: '2px 8px',
  marginBottom: 12,
})

const fieldGrid: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '10px 12px',
}

const fieldStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: 2,
}

const fieldLabel: React.CSSProperties = {
  fontSize: 9,
  color: '#3a6a85',
  textTransform: 'uppercase',
  letterSpacing: '0.08em',
}

const fieldValue: React.CSSProperties = {
  fontSize: 12,
  color: '#c8e8f8',
  fontWeight: 500,
}
