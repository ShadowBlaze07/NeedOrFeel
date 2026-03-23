import React, { useState, useMemo } from 'react'
import { usePurchases } from '../../context/PurchaseContext.jsx'
import { CategoryBadge, CATEGORIES } from '../shared/CategoryBadge.jsx'
import { formatRupees, timeAgo } from '../../utils/dateHelpers.js'

const REGRET_LABELS = ['', 'No regret', 'Slight', 'Some', 'Big regret', 'Total regret']

export function PurchaseHistory() {
  const { purchases, deletePurchase } = usePurchases()
  const [filterCat, setFilterCat] = useState('all')
  const [filterDecision, setFilterDecision] = useState('all')

  const filtered = useMemo(() => {
    return purchases.filter(p => {
      if (filterCat !== 'all' && p.category !== filterCat) return false
      if (filterDecision !== 'all' && p.decision !== filterDecision) return false
      return true
    })
  }, [purchases, filterCat, filterDecision])

  const totalAmount = filtered.reduce((s, p) => s + (p.decision === 'bought' ? p.amount : 0), 0)

  return (
    <div style={{ padding: '40px 40px 80px', maxWidth: 860 }}>
      <h1 style={{ fontSize: 22, fontWeight: 500, marginBottom: 4 }}>History</h1>
      <p style={{ fontSize: 14, color: 'var(--color-text-secondary)', marginBottom: 20 }}>
        Every purchase you've logged.
      </p>

      {/* Filters */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
        <select
          value={filterCat}
          onChange={e => setFilterCat(e.target.value)}
          style={selectStyle}
        >
          <option value="all">All categories</option>
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>

        <select
          value={filterDecision}
          onChange={e => setFilterDecision(e.target.value)}
          style={selectStyle}
        >
          <option value="all">All decisions</option>
          <option value="bought">Bought</option>
          <option value="skipped">Skipped</option>
          <option value="pending">Pending</option>
        </select>
      </div>

      {/* Summary row */}
      <div style={{
        fontSize: 13,
        color: 'var(--color-text-muted)',
        marginBottom: 16,
      }}>
        {filtered.length} purchase{filtered.length !== 1 ? 's' : ''} ·{' '}
        {formatRupees(totalAmount)} spent
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <div style={{
          textAlign: 'center', padding: '40px 20px',
          color: 'var(--color-text-muted)', fontSize: 14,
        }}>
          No purchases match this filter.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {filtered.map(p => (
            <div key={p.id} className="card" style={{ padding: '12px 14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 5 }}>{p.name}</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
                    <CategoryBadge category={p.category} />
                    <DecisionBadge decision={p.decision} />
                    {p.regretScore !== null && (
                      <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>
                        Regret: {REGRET_LABELS[p.regretScore]}
                      </span>
                    )}
                    <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>
                      {timeAgo(p.createdAt)}
                    </span>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
                  <span style={{ fontSize: 14, fontWeight: 500 }}>
                    {p.decision === 'skipped' ? (
                      <span style={{ color: 'var(--color-text-muted)', textDecoration: 'line-through' }}>
                        {formatRupees(p.amount)}
                      </span>
                    ) : formatRupees(p.amount)}
                  </span>
                  <button
                    onClick={() => deletePurchase(p.id)}
                    style={{ fontSize: 16, color: 'var(--color-text-muted)', padding: '0 2px' }}
                    title="Delete"
                  >
                    ×
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function DecisionBadge({ decision }) {
  const styles = {
    bought:  { bg: 'var(--color-info-bg)',    color: 'var(--color-info-text)',    label: 'Bought' },
    skipped: { bg: 'var(--color-success-bg)', color: 'var(--color-success-text)', label: 'Skipped' },
    pending: { bg: 'var(--color-warning-bg)', color: 'var(--color-warning-text)', label: 'Pending' },
  }
  const s = styles[decision] || styles.pending
  return (
    <span style={{
      fontSize: 11, padding: '2px 8px', borderRadius: 99,
      background: s.bg, color: s.color, fontWeight: 500,
    }}>
      {s.label}
    </span>
  )
}

const selectStyle = {
  padding: '7px 12px',
  borderRadius: 'var(--radius-md)',
  border: '0.5px solid var(--color-border-strong)',
  background: 'var(--color-surface)',
  color: 'var(--color-text-primary)',
  fontSize: 13,
}
