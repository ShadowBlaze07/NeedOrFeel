import React from 'react'
import { formatRupees } from '../../utils/dateHelpers.js'

const MESSAGES = {
  bought: {
    title: 'Logged!',
    body: "We'll check back in 7 days to see if you regret it. That data helps future-you make better calls.",
    color: 'var(--color-info)',
    bg: 'var(--color-info-bg)',
  },
  skipped: {
    title: 'Nice — skipped!',
    body: "That's a win. The amount you didn't spend gets tracked in your savings.",
    color: 'var(--color-success)',
    bg: 'var(--color-success-bg)',
  },
  pending: {
    title: 'Logged as undecided',
    body: "It's saved. You can come back and update the outcome from your history.",
    color: 'var(--color-warning)',
    bg: 'var(--color-warning-bg)',
  },
}

export function StepConfirm({ itemName, amount, decision, onClose }) {
  const msg = MESSAGES[decision] || MESSAGES.pending

  return (
    <div style={{ textAlign: 'center', padding: '1rem 0' }}>
      <div style={{
        width: 64, height: 64, borderRadius: '50%',
        background: msg.bg,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        margin: '0 auto 20px',
        fontSize: 28,
      }}>
        {decision === 'bought' ? '📝' : decision === 'skipped' ? '✅' : '🤔'}
      </div>

      <h2 style={{ fontSize: 22, fontWeight: 500, marginBottom: 8 }}>{msg.title}</h2>
      <p style={{ fontSize: 14, color: 'var(--color-text-secondary)', marginBottom: 20, lineHeight: 1.6 }}>
        {msg.body}
      </p>

      <div style={{
        background: 'var(--color-surface-2)',
        borderRadius: 'var(--radius-md)',
        padding: '12px 16px',
        marginBottom: 28,
        display: 'flex',
        justifyContent: 'space-between',
      }}>
        <span style={{ fontSize: 14, color: 'var(--color-text-secondary)' }}>{itemName}</span>
        <span style={{ fontSize: 14, fontWeight: 500 }}>{formatRupees(amount)}</span>
      </div>

      <button className="btn-primary" onClick={onClose} style={{ width: '100%' }}>
        Done
      </button>
    </div>
  )
}
