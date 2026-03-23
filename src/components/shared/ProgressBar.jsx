import React from 'react'

export function ProgressBar({ step, total }) {
  return (
    <div style={{ display: 'flex', gap: 6, marginBottom: '20px' }}>
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          style={{
            flex: 1,
            height: 5,
            borderRadius: 99,
            background: i <= step
              ? 'var(--color-brand)'
              : 'var(--color-border-strong)',
            transition: 'background 0.3s ease, transform 0.3s ease',
            transform: i === step ? 'scaleY(1.4)' : 'scaleY(1)',
            boxShadow: i <= step ? '0 2px 6px rgba(255,107,43,0.3)' : 'none',
          }}
        />
      ))}
    </div>
  )
}
