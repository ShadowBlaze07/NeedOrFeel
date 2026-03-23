import React from 'react'
import { formatRupees } from '../../utils/dateHelpers.js'

export function StepWarning({ itemName, amount, patternMatch, onDecision, onBack }) {
  return (
    <div>
      <h2 style={{ fontSize: 20, fontWeight: 500, marginBottom: 6 }}>
        Before you decide
      </h2>
      <p style={{ fontSize: 14, color: 'var(--color-text-secondary)', marginBottom: 24 }}>
        Here's what your own history says about purchases like this.
      </p>

      {/* Item summary */}
      <div style={{
        background: 'var(--color-surface-2)',
        borderRadius: 'var(--radius-md)',
        padding: '12px 16px',
        marginBottom: 16,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        <span style={{ fontSize: 15, fontWeight: 500 }}>{itemName}</span>
        <span style={{ fontSize: 15, fontWeight: 500, color: 'var(--color-text-secondary)' }}>
          {formatRupees(amount)}
        </span>
      </div>

      {/* Pattern warning — the wow moment */}
      {patternMatch.matched ? (
        <div style={{
          background: 'var(--color-danger-bg)',
          border: `0.5px solid var(--color-danger)`,
          borderRadius: 'var(--radius-md)',
          padding: '16px',
          marginBottom: 24,
        }}>
          <div style={{
            fontSize: 11,
            fontWeight: 500,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            color: 'var(--color-danger-text)',
            marginBottom: 8,
          }}>
            Pattern detected
          </div>
          <div style={{
            fontSize: 28,
            fontWeight: 500,
            color: 'var(--color-danger)',
            marginBottom: 6,
          }}>
            {patternMatch.regretRate}% regret rate
          </div>
          <div style={{ fontSize: 14, color: 'var(--color-danger-text)', lineHeight: 1.5 }}>
            {patternMatch.message}
          </div>
          {patternMatch.matchedPatterns.length > 1 && (
            <div style={{
              display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10,
            }}>
              {patternMatch.matchedPatterns.map(p => (
                <span key={p} style={{
                  fontSize: 11, padding: '2px 8px',
                  borderRadius: 99,
                  background: 'rgba(226,75,74,0.12)',
                  color: 'var(--color-danger-text)',
                }}>
                  {p.replace(/([A-Z])/g, ' $1').toLowerCase()}
                </span>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div style={{
          background: 'var(--color-success-bg)',
          border: `0.5px solid var(--color-success)`,
          borderRadius: 'var(--radius-md)',
          padding: '16px',
          marginBottom: 24,
        }}>
          <div style={{ fontSize: 14, color: 'var(--color-success-text)', lineHeight: 1.5 }}>
            {patternMatch.regretRate === 0 && !patternMatch.matched
              ? 'No strong regret patterns detected for this purchase type. You don\'t have enough history yet — keep logging!'
              : 'No worrying patterns found for this type of purchase. Looks okay based on your history.'}
          </div>
        </div>
      )}

      {/* Decision buttons */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button
          onClick={() => onDecision('bought')}
          style={{
            padding: '13px',
            borderRadius: 'var(--radius-md)',
            fontSize: 14,
            fontWeight: 500,
            background: 'var(--color-text-primary)',
            color: '#fff',
            border: 'none',
          }}
        >
          I'm buying it anyway
        </button>
        <button
          onClick={() => onDecision('skipped')}
          style={{
            padding: '13px',
            borderRadius: 'var(--radius-md)',
            fontSize: 14,
            fontWeight: 500,
            background: 'var(--color-success-bg)',
            color: 'var(--color-success-text)',
            border: `0.5px solid var(--color-success)`,
          }}
        >
          I'm skipping it — good call
        </button>
        <button
          onClick={() => onDecision('pending')}
          style={{
            padding: '13px',
            borderRadius: 'var(--radius-md)',
            fontSize: 14,
            color: 'var(--color-text-secondary)',
            border: '0.5px solid var(--color-border-strong)',
            background: 'transparent',
          }}
        >
          Still deciding...
        </button>
      </div>

      <button
        onClick={onBack}
        style={{
          marginTop: 16, width: '100%', padding: '10px',
          fontSize: 13, color: 'var(--color-text-muted)',
          background: 'transparent', border: 'none',
        }}
      >
        ← Back
      </button>
    </div>
  )
}
