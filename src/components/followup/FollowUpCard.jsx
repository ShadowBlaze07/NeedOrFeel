import React, { useState } from 'react'
import { RegretSlider } from './RegretSlider.jsx'
import { CategoryBadge } from '../shared/CategoryBadge.jsx'
import { formatRupees, timeAgo } from '../../utils/dateHelpers.js'

export function FollowUpCard({ purchase, onRate }) {
  const [score, setScore] = useState(3)
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit() {
    onRate(purchase.id, score)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div style={{
        background: 'var(--color-success-bg)',
        borderRadius: 'var(--radius-md)',
        padding: '14px 16px',
        border: '0.5px solid var(--color-success)',
      }}>
        <span style={{ fontSize: 13, color: 'var(--color-success-text)' }}>
          Rating saved for <strong>{purchase.name}</strong>.
        </span>
      </div>
    )
  }

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
        <div>
          <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 4 }}>{purchase.name}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <CategoryBadge category={purchase.category} />
            <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
              {timeAgo(purchase.createdAt)}
            </span>
          </div>
        </div>
        <span style={{ fontSize: 15, fontWeight: 500 }}>
          {formatRupees(purchase.amount)}
        </span>
      </div>

      <RegretSlider value={score} onChange={setScore} />

      <button
        className="btn-primary"
        onClick={handleSubmit}
        style={{ width: '100%', marginTop: 14 }}
      >
        Save rating
      </button>
    </div>
  )
}
