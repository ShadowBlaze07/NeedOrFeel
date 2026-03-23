import React from 'react'

export function PatternAlert({ worstCategory, worstHour }) {
  const alerts = []

  if (worstCategory && worstCategory.rate >= 60) {
    alerts.push({
      key: 'cat',
      text: `You regret ${worstCategory.rate}% of "${worstCategory.name}" purchases.`,
      tip: `Next time you log a ${worstCategory.name} purchase, pause for 10 minutes first.`,
    })
  }

  if (worstHour && worstHour.rate >= 60) {
    alerts.push({
      key: 'hour',
      text: `${worstHour.rate}% regret rate during ${worstHour.label}.`,
      tip: `Avoid shopping during this window — it's your highest-risk time.`,
    })
  }

  if (alerts.length === 0) {
    return (
      <div style={{
        background: 'var(--color-success-bg)',
        borderRadius: 'var(--radius-md)',
        padding: '14px 16px',
        fontSize: 13,
        color: 'var(--color-success-text)',
      }}>
        No major regret patterns detected yet. Keep logging to build up insight data.
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {alerts.map(a => (
        <div key={a.key} style={{
          background: 'var(--color-danger-bg)',
          border: '0.5px solid var(--color-danger)',
          borderRadius: 'var(--radius-md)',
          padding: '14px 16px',
        }}>
          <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--color-danger-text)', marginBottom: 4 }}>
            {a.text}
          </div>
          <div style={{ fontSize: 13, color: 'var(--color-danger-text)', opacity: 0.8 }}>
            Tip: {a.tip}
          </div>
        </div>
      ))}
    </div>
  )
}
