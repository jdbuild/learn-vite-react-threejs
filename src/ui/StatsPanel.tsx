import { useState, useEffect } from 'react'
import { useFlightStore } from '../store/useFlightStore'

export function StatsPanel() {
  const stats = useFlightStore((s) => s.stats)
  const [countdown, setCountdown] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((stats.nextUpdate - Date.now()) / 1000))
      setCountdown(remaining)
    }, 250)
    return () => clearInterval(id)
  }, [stats.nextUpdate])

  const hasData = stats.total > 0

  return (
    <div style={panelStyle}>
      <div style={titleStyle}>Live Flight Scanner</div>
      {hasData ? (
        <div style={statsGrid}>
          <StatItem label="Aircraft" value={stats.total.toLocaleString()} />
          <StatItem label="In Flight" value={stats.inFlight.toLocaleString()} />
          <StatItem label="Countries" value={stats.countries.toString()} />
          <StatItem
            label="Next Update"
            value={`${countdown}s`}
            dim={countdown > 3}
          />
        </div>
      ) : (
        <div style={loadingTextStyle}>Connecting to OpenSky...</div>
      )}
      <div style={sourceStyle}>
        Data: OpenSky Network
      </div>
      <a
        href="https://github.com/jdbuild/learn-vite-react-threejs"
        target="_blank"
        rel="noreferrer"
        style={githubLinkStyle}
        aria-label="Open GitHub repository"
      >
        <svg style={githubIconStyle} aria-hidden="true">
          <use href="/icons.svg#github-icon" />
        </svg>
        <span>GitHub</span>
      </a>
    </div>
  )
}

function StatItem({
  label,
  value,
  dim,
}: {
  label: string
  value: string
  dim?: boolean
}) {
  return (
    <div style={statItemStyle}>
      <span style={{ ...valueStyle, opacity: dim ? 0.5 : 1 }}>{value}</span>
      <span style={labelStyle}>{label}</span>
    </div>
  )
}

const panelStyle: React.CSSProperties = {
  position: 'fixed',
  top: 20,
  left: 20,
  background: 'rgba(8, 14, 28, 0.75)',
  backdropFilter: 'blur(12px)',
  WebkitBackdropFilter: 'blur(12px)',
  border: '1px solid rgba(0, 212, 255, 0.2)',
  borderRadius: 12,
  padding: '14px 18px',
  color: '#e0f4ff',
  fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
  minWidth: 200,
  userSelect: 'none',
  zIndex: 100,
}

const titleStyle: React.CSSProperties = {
  fontSize: 14,
  fontWeight: 600,
  letterSpacing: '0.08em',
  color: '#00d4ff',
  marginBottom: 10,
  textTransform: 'uppercase',
}

const statsGrid: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '8px 16px',
}

const statItemStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
}

const valueStyle: React.CSSProperties = {
  fontSize: 18,
  fontWeight: 700,
  color: '#ffffff',
  lineHeight: 1.2,
}

const labelStyle: React.CSSProperties = {
  fontSize: 10,
  color: '#6ba3c0',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
}

const loadingTextStyle: React.CSSProperties = {
  fontSize: 12,
  color: '#6ba3c0',
  fontStyle: 'italic',
  marginBottom: 6,
}

const sourceStyle: React.CSSProperties = {
  fontSize: 9,
  color: '#3a5a70',
  marginTop: 10,
  textTransform: 'uppercase',
  letterSpacing: '0.06em',
}

const githubLinkStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 6,
  marginTop: 8,
  color: '#6ba3c0',
  fontSize: 11,
  textDecoration: 'none',
}

const githubIconStyle: React.CSSProperties = {
  width: 14,
  height: 14,
  display: 'block',
}
