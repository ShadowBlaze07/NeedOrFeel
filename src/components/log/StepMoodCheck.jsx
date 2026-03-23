import React from 'react'

const MOODS = [
  { value: 1, label: 'Terrible' },
  { value: 2, label: 'Low' },
  { value: 3, label: 'Okay' },
  { value: 4, label: 'Good' },
  { value: 5, label: 'Great' },
]

const URGENCY = [
  { value: 1, label: 'Can wait weeks' },
  { value: 2, label: 'Want it soon' },
  { value: 3, label: 'Want it NOW' },
]

export function StepMoodCheck({ data, onChange, onNext, onBack }) {
  const valid = data.mood && data.urgency && data.isPlanned !== null && data.usedBefore !== null

  return (
    <div>
      <h2 style={{ fontSize: 20, fontWeight: 500, marginBottom: 6 }}>
        Quick check-in
      </h2>
      <p style={{ fontSize: 14, color: 'var(--color-text-secondary)', marginBottom: 24 }}>
        5 fast taps — no typing required.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>

        {/* Mood */}
        <div>
          <div style={questionStyle}>How are you feeling right now?</div>
          <div style={{ display: 'flex', gap: 8 }}>
            {MOODS.map(m => (
              <button
                key={m.value}
                onClick={() => onChange('mood', m.value)}
                style={chipStyle(data.mood === m.value)}
              >
                <div style={{ fontSize: 13, fontWeight: 500 }}>{m.value}</div>
                <div style={{ fontSize: 10, color: data.mood === m.value ? '#fff' : 'var(--color-text-muted)' }}>{m.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Urgency */}
        <div>
          <div style={questionStyle}>How urgent does this feel?</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {URGENCY.map(u => (
              <button
                key={u.value}
                onClick={() => onChange('urgency', u.value)}
                style={{
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-md)',
                  fontSize: 13,
                  textAlign: 'left',
                  border: `0.5px solid ${data.urgency === u.value ? 'var(--color-text-primary)' : 'var(--color-border-strong)'}`,
                  background: data.urgency === u.value ? 'var(--color-text-primary)' : 'var(--color-surface)',
                  color: data.urgency === u.value ? '#fff' : 'var(--color-text-primary)',
                  transition: 'all 0.15s',
                }}
              >
                {u.label}
              </button>
            ))}
          </div>
        </div>

        {/* Planned */}
        <div>
          <div style={questionStyle}>Was this purchase planned?</div>
          <div style={{ display: 'flex', gap: 8 }}>
            {[{ v: true, l: 'Yes, planned' }, { v: false, l: 'No, impulse' }].map(o => (
              <button
                key={String(o.v)}
                onClick={() => onChange('isPlanned', o.v)}
                style={{
                  flex: 1, padding: '10px', borderRadius: 'var(--radius-md)',
                  fontSize: 13,
                  border: `0.5px solid ${data.isPlanned === o.v ? 'var(--color-text-primary)' : 'var(--color-border-strong)'}`,
                  background: data.isPlanned === o.v ? 'var(--color-text-primary)' : 'var(--color-surface)',
                  color: data.isPlanned === o.v ? '#fff' : 'var(--color-text-primary)',
                  transition: 'all 0.15s',
                }}
              >
                {o.l}
              </button>
            ))}
          </div>
        </div>

        {/* Used before */}
        <div>
          <div style={questionStyle}>Have you bought something like this before?</div>
          <div style={{ display: 'flex', gap: 8 }}>
            {[{ v: true, l: 'Yes' }, { v: false, l: 'No' }].map(o => (
              <button
                key={String(o.v)}
                onClick={() => onChange('usedBefore', o.v)}
                style={{
                  flex: 1, padding: '10px', borderRadius: 'var(--radius-md)',
                  fontSize: 13,
                  border: `0.5px solid ${data.usedBefore === o.v ? 'var(--color-text-primary)' : 'var(--color-border-strong)'}`,
                  background: data.usedBefore === o.v ? 'var(--color-text-primary)' : 'var(--color-surface)',
                  color: data.usedBefore === o.v ? '#fff' : 'var(--color-text-primary)',
                  transition: 'all 0.15s',
                }}
              >
                {o.l}
              </button>
            ))}
          </div>
        </div>

      </div>

      <div style={{ display: 'flex', gap: 10, marginTop: 32 }}>
        <button className="btn-secondary" onClick={onBack} style={{ flex: 1 }}>← Back</button>
        <button
          className="btn-primary"
          onClick={onNext}
          disabled={!valid}
          style={{ flex: 2, opacity: valid ? 1 : 0.4 }}
        >
          See my pattern →
        </button>
      </div>
    </div>
  )
}

const questionStyle = {
  fontSize: 14,
  fontWeight: 500,
  color: 'var(--color-text-primary)',
  marginBottom: 10,
}

function chipStyle(selected) {
  return {
    flex: 1,
    padding: '8px 4px',
    borderRadius: 'var(--radius-md)',
    border: `0.5px solid ${selected ? 'var(--color-text-primary)' : 'var(--color-border-strong)'}`,
    background: selected ? 'var(--color-text-primary)' : 'var(--color-surface)',
    color: selected ? '#fff' : 'var(--color-text-primary)',
    transition: 'all 0.15s',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 2,
  }
}
