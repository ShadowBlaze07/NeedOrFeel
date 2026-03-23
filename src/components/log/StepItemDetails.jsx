import React from 'react'
import { CATEGORIES } from '../shared/CategoryBadge.jsx'

export function StepItemDetails({ data, onChange, onNext }) {
  const valid = data.name.trim() && data.amount && data.category

  return (
    <div>
      <h2 style={{ fontSize: 20, fontWeight: 500, marginBottom: 6 }}>
        What are you thinking of buying?
      </h2>
      <p style={{ fontSize: 14, color: 'var(--color-text-secondary)', marginBottom: 24 }}>
        Log it before you buy — that's the whole idea.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
          <label style={labelStyle}>Item name</label>
          <input
            style={inputStyle}
            placeholder="e.g. Nike shoes, Zomato order..."
            value={data.name}
            onChange={e => onChange('name', e.target.value)}
            autoFocus
          />
        </div>

        <div>
          <label style={labelStyle}>Amount (₹)</label>
          <input
            style={inputStyle}
            type="number"
            placeholder="0"
            value={data.amount}
            onChange={e => onChange('amount', e.target.value)}
            min="0"
          />
        </div>

        <div>
          <label style={labelStyle}>Category</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => onChange('category', cat)}
                style={{
                  padding: '7px 14px',
                  borderRadius: 99,
                  fontSize: 13,
                  border: `0.5px solid ${data.category === cat ? 'var(--color-text-primary)' : 'var(--color-border-strong)'}`,
                  background: data.category === cat ? 'var(--color-text-primary)' : 'transparent',
                  color: data.category === cat ? '#fff' : 'var(--color-text-secondary)',
                  transition: 'all 0.15s',
                  textTransform: 'capitalize',
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        className="btn-primary"
        onClick={onNext}
        disabled={!valid}
        style={{ width: '100%', marginTop: 32, opacity: valid ? 1 : 0.4 }}
      >
        Continue →
      </button>
    </div>
  )
}

const labelStyle = {
  display: 'block',
  fontSize: 13,
  fontWeight: 500,
  color: 'var(--color-text-secondary)',
  marginBottom: 6,
}

const inputStyle = {
  width: '100%',
  padding: '10px 12px',
  border: '0.5px solid var(--color-border-strong)',
  borderRadius: 'var(--radius-md)',
  fontSize: 15,
  background: 'var(--color-surface)',
  color: 'var(--color-text-primary)',
  outline: 'none',
}
