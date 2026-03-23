import React from 'react'
import { usePurchases } from '../../context/PurchaseContext.jsx'
import { useRegretStats } from '../../hooks/useRegretStats.js'
import { StatCard } from '../shared/StatCard.jsx'
import { PatternAlert } from './PatternAlert.jsx'
import { RegretHeatmap } from './RegretHeatmap.jsx'
import { MoodScatterPlot } from './MoodScatterPlot.jsx'
import { formatRupees } from '../../utils/dateHelpers.js'

export function InsightsDashboard() {
  const { purchases } = usePurchases()
  const stats = useRegretStats(purchases)

  return (
    <div style={{ padding: '40px 40px 80px', maxWidth: 860 }}>
      <h1 style={{ fontSize: 22, fontWeight: 500, marginBottom: 4 }}>Your insights</h1>
      <p style={{ fontSize: 14, color: 'var(--color-text-secondary)', marginBottom: 24 }}>
        Patterns from your purchase history.
      </p>

      {/* Stat cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
        gap: 10,
        marginBottom: 28,
      }}>
        <StatCard
          label="Overall regret rate"
          value={stats.overallRate !== null ? `${stats.overallRate}%` : '—'}
          sub={`${stats.totalRated} rated purchases`}
          accent={stats.overallRate > 60 ? 'danger' : stats.overallRate > 30 ? 'warning' : 'success'}
        />
        <StatCard
          label="Regretted spend"
          value={formatRupees(stats.totalRegrettedSpend)}
          sub="total in regretted buys"
        />
        <StatCard
          label="Saved by skipping"
          value={formatRupees(stats.savedBySkipping)}
          sub="amount not spent"
          accent="success"
        />
        <StatCard
          label="Total logged"
          value={stats.totalLogged}
          sub="purchases tracked"
        />
      </div>

      {/* Pattern alerts */}
      <section style={{ marginBottom: 28 }}>
        <h2 style={sectionTitle}>Your patterns</h2>
        <PatternAlert
          worstCategory={stats.worstCategory}
          worstHour={stats.worstHour}
        />
      </section>

      {/* Heatmap */}
      <section style={{ marginBottom: 28 }}>
        <h2 style={sectionTitle}>Regret by day & hour</h2>
        <p style={{ fontSize: 13, color: 'var(--color-text-muted)', marginBottom: 12 }}>
          Red cells = high regret rate. Green = low. Hover a cell for detail.
        </p>
        <div className="card" style={{ overflowX: 'auto' }}>
          <RegretHeatmap purchases={purchases} />
        </div>
      </section>

      {/* Scatter plot */}
      <section style={{ marginBottom: 28 }}>
        <h2 style={sectionTitle}>Mood vs regret</h2>
        <p style={{ fontSize: 13, color: 'var(--color-text-muted)', marginBottom: 12 }}>
          Each dot is a rated purchase. See if low mood predicts regret for you.
        </p>
        <div className="card">
          <MoodScatterPlot purchases={purchases} />
        </div>
      </section>
    </div>
  )
}

const sectionTitle = {
  fontSize: 15,
  fontWeight: 500,
  marginBottom: 12,
  color: 'var(--color-text-primary)',
}
