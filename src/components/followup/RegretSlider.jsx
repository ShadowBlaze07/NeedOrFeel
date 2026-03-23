import React, { useState } from 'react'

const LABELS = ['', 'No regret', 'Slight regret', 'Some regret', 'Big regret', 'Total regret']
const COLORS  = ['', 'var(--color-success)', '#7cb87c', 'var(--color-warning)', '#d47a2a', 'var(--color-danger)']

export function RegretSlider({ value, onChange }) {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 8 }}>
        <span style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>How much do you regret it?</span>
        {value && (
          <span style={{ fontSize: 13, fontWeight: 500, color: COLORS[value] }}>
            {LABELS[value]}
          </span>
        )}
      </div>
      <input
        type="range"
        min={1}
        max={5}
        step={1}
        value={value || 3}
        onChange={e => onChange(Number(e.target.value))}
        style={{ width: '100%', accentColor: value ? COLORS[value] : 'var(--color-text-primary)' }}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
        <span style={{ fontSize: 10, color: 'var(--color-text-muted)' }}>None</span>
        <span style={{ fontSize: 10, color: 'var(--color-text-muted)' }}>Total</span>
      </div>
    </div>
  )
}
