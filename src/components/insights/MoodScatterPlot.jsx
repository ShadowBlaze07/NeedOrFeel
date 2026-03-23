import React, { useMemo, useState } from 'react'

const CATEGORY_COLORS = {
  food:            '#ef9f27',
  clothing:        '#d4537e',
  tech:            '#378add',
  entertainment:   '#7f77dd',
  'personal care': '#1d9e75',
  other:           '#888780',
}

const PAD = { top: 20, right: 20, bottom: 40, left: 40 }
const W = 320, H = 240
const INNER_W = W - PAD.left - PAD.right
const INNER_H = H - PAD.top  - PAD.bottom

function xPos(mood)   { return PAD.left + ((mood - 1) / 4) * INNER_W }
function yPos(regret) { return PAD.top  + ((5 - regret) / 4) * INNER_H }

export function MoodScatterPlot({ purchases }) {
  const [tooltip, setTooltip] = useState(null)

  const rated = useMemo(
    () => purchases.filter(p => p.regretScore !== null && p.mood !== null),
    [purchases]
  )

  if (rated.length < 3) {
    return (
      <div style={{
        background: 'var(--color-surface-2)',
        borderRadius: 'var(--radius-md)',
        padding: '20px',
        textAlign: 'center',
        color: 'var(--color-text-muted)',
        fontSize: 13,
      }}>
        Rate at least 3 purchases to see the mood vs regret chart.
      </div>
    )
  }

  return (
    <div style={{ position: 'relative' }}>
      <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ overflow: 'visible' }}>
        {/* Grid lines */}
        {[1,2,3,4,5].map(v => (
          <line key={v}
            x1={PAD.left} y1={yPos(v)}
            x2={W - PAD.right} y2={yPos(v)}
            stroke="var(--color-border)" strokeWidth={0.5}
          />
        ))}
        {[1,2,3,4,5].map(v => (
          <line key={v}
            x1={xPos(v)} y1={PAD.top}
            x2={xPos(v)} y2={H - PAD.bottom}
            stroke="var(--color-border)" strokeWidth={0.5}
          />
        ))}

        {/* Axis labels */}
        {[1,2,3,4,5].map(v => (
          <text key={v} x={xPos(v)} y={H - 10}
            textAnchor="middle" fontSize={10} fill="var(--color-text-muted)">
            {v}
          </text>
        ))}
        {[1,2,3,4,5].map(v => (
          <text key={v} x={12} y={yPos(v) + 4}
            textAnchor="middle" fontSize={10} fill="var(--color-text-muted)">
            {v}
          </text>
        ))}

        {/* Axis titles */}
        <text x={W / 2} y={H} textAnchor="middle" fontSize={11} fill="var(--color-text-secondary)">
          Mood when logged →
        </text>
        <text
          x={6} y={PAD.top + INNER_H / 2}
          textAnchor="middle" fontSize={11} fill="var(--color-text-secondary)"
          transform={`rotate(-90, 6, ${PAD.top + INNER_H / 2})`}
        >
          Regret →
        </text>

        {/* Data points */}
        {rated.map(p => (
          <circle
            key={p.id}
            cx={xPos(p.mood)}
            cy={yPos(p.regretScore)}
            r={5}
            fill={CATEGORY_COLORS[p.category] || '#888780'}
            fillOpacity={0.75}
            stroke="var(--color-surface)"
            strokeWidth={1}
            style={{ cursor: 'pointer' }}
            onMouseEnter={() => setTooltip(p)}
            onMouseLeave={() => setTooltip(null)}
          />
        ))}
      </svg>

      {/* Tooltip */}
      {tooltip && (
        <div style={{
          position: 'absolute', top: 0, right: 0,
          background: 'var(--color-surface)',
          border: '0.5px solid var(--color-border-strong)',
          borderRadius: 'var(--radius-sm)',
          padding: '8px 12px',
          fontSize: 12,
          pointerEvents: 'none',
          maxWidth: 160,
        }}>
          <div style={{ fontWeight: 500, marginBottom: 2 }}>{tooltip.name}</div>
          <div style={{ color: 'var(--color-text-secondary)' }}>Mood: {tooltip.mood} · Regret: {tooltip.regretScore}</div>
        </div>
      )}

      {/* Category legend */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 12px', marginTop: 8 }}>
        {Object.entries(CATEGORY_COLORS).map(([cat, col]) => (
          <div key={cat} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: col }} />
            <span style={{ fontSize: 11, color: 'var(--color-text-muted)', textTransform: 'capitalize' }}>{cat}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
