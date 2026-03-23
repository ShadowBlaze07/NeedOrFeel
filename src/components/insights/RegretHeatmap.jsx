import React, { useMemo } from 'react'
import { getDayOfWeek, getHour, DAY_NAMES } from '../../utils/dateHelpers.js'

const HOUR_LABELS = ['12a','','','3a','','','6a','','','9a','','','12p','','','3p','','','6p','','','9p','','']

export function RegretHeatmap({ purchases }) {
  // Build a 7x24 grid: grid[day][hour] = { total, regretted }
  const grid = useMemo(() => {
    const g = Array.from({ length: 7 }, () =>
      Array.from({ length: 24 }, () => ({ total: 0, regretted: 0 }))
    )
    purchases
      .filter(p => p.regretScore !== null)
      .forEach(p => {
        const d = getDayOfWeek(p.createdAt)
        const h = getHour(p.createdAt)
        g[d][h].total++
        if (p.regretScore >= 4) g[d][h].regretted++
      })
    return g
  }, [purchases])

  function cellColor(cell) {
    if (cell.total === 0) return 'var(--color-surface-2)'
    const rate = cell.regretted / cell.total
    if (rate >= 0.75) return '#e24b4a'
    if (rate >= 0.5)  return '#ef9f27'
    if (rate >= 0.25) return '#97c459'
    return '#1d9e75'
  }

  const rated = purchases.filter(p => p.regretScore !== null)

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
        Rate at least 3 purchases to see your heatmap.
      </div>
    )
  }

  return (
    <div style={{ overflowX: 'auto' }}>
      {/* Hour axis */}
      <div style={{ display: 'flex', marginLeft: 32, marginBottom: 4 }}>
        {HOUR_LABELS.map((l, i) => (
          <div key={i} style={{
            width: 14, fontSize: 9,
            color: 'var(--color-text-muted)',
            textAlign: 'center', flexShrink: 0,
          }}>
            {l}
          </div>
        ))}
      </div>

      {/* Grid rows */}
      {grid.map((row, d) => (
        <div key={d} style={{ display: 'flex', alignItems: 'center', marginBottom: 3 }}>
          <div style={{ width: 28, fontSize: 11, color: 'var(--color-text-muted)', flexShrink: 0 }}>
            {DAY_NAMES[d]}
          </div>
          {row.map((cell, h) => (
            <div
              key={h}
              title={cell.total > 0 ? `${DAY_NAMES[d]} ${h}:00 — ${cell.regretted}/${cell.total} regretted` : ''}
              style={{
                width: 12, height: 12,
                borderRadius: 2,
                background: cellColor(cell),
                flexShrink: 0,
                margin: '0 1px',
                opacity: cell.total === 0 ? 0.4 : 1,
                cursor: cell.total > 0 ? 'default' : 'default',
              }}
            />
          ))}
        </div>
      ))}

      {/* Legend */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 12, marginLeft: 32 }}>
        <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>Low regret</span>
        {['#1d9e75','#97c459','#ef9f27','#e24b4a'].map(c => (
          <div key={c} style={{ width: 12, height: 12, borderRadius: 2, background: c }} />
        ))}
        <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>High regret</span>
      </div>
    </div>
  )
}
