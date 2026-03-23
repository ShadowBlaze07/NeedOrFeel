import React from 'react'

const ACCENT_STYLES = {
  danger:  { bg: 'linear-gradient(135deg, #fff0f1, #ffd6d8)', border: 'rgba(255,71,87,0.2)',  text: '#c0001a' },
  success: { bg: 'linear-gradient(135deg, #e6faf2, #ccf5e4)', border: 'rgba(34,181,115,0.2)', text: '#0d7a4e' },
  warning: { bg: 'linear-gradient(135deg, #fff8e6, #ffeec0)', border: 'rgba(245,166,35,0.2)', text: '#a06800' },
  info:    { bg: 'linear-gradient(135deg, #eff6ff, #dbeafe)', border: 'rgba(59,130,246,0.2)',  text: '#1d4ed8' },
}

export function StatCard({ label, value, sub, accent }) {
  const accentStyle = accent ? ACCENT_STYLES[accent] : null

  return (
    <div
      className="anim-fadeup"
      style={{
        background: accentStyle ? accentStyle.bg : 'var(--color-surface)',
        borderRadius: 'var(--radius-lg)',
        padding: '14px 16px',
        border: `1.5px solid ${accentStyle ? accentStyle.border : 'var(--color-border)'}`,
        boxShadow: 'var(--shadow-sm)',
        transition: 'transform 0.18s ease, box-shadow 0.18s ease',
      }}
    >
      <div style={{
        fontSize: 11, fontWeight: 800,
        fontFamily: 'var(--font-display)',
        color: accentStyle ? accentStyle.text : 'var(--color-text-muted)',
        textTransform: 'uppercase',
        letterSpacing: '0.06em',
        marginBottom: 6,
      }}>
        {label}
      </div>
      <div style={{
        fontSize: 24,
        fontWeight: 900,
        fontFamily: 'var(--font-display)',
        color: accentStyle ? accentStyle.text : 'var(--color-text-primary)',
        lineHeight: 1.1,
        letterSpacing: '-0.02em',
      }}>
        {value ?? '—'}
      </div>
      {sub && (
        <div style={{
          fontSize: 12,
          color: accentStyle ? accentStyle.text : 'var(--color-text-muted)',
          marginTop: 4,
          opacity: 0.8,
        }}>
          {sub}
        </div>
      )}
    </div>
  )
}
