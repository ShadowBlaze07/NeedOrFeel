import React, { useReducer } from 'react'
import { ProgressBar } from '../shared/ProgressBar.jsx'
import { StepItemDetails } from './StepItemDetails.jsx'
import { StepMoodCheck } from './StepMoodCheck.jsx'
import { StepWarning } from './StepWarning.jsx'
import { StepConfirm } from './StepConfirm.jsx'
import { usePatternDetector } from '../../hooks/usePatternDetector.js'
import { usePurchases } from '../../context/PurchaseContext.jsx'

const INITIAL_FORM = {
  name: '', amount: '', category: '',
  mood: null, urgency: null, isPlanned: null, usedBefore: null,
}

function formReducer(state, action) {
  switch (action.type) {
    case 'SET_FIELD': return { ...state, [action.field]: action.value }
    case 'RESET':     return INITIAL_FORM
    default:          return state
  }
}

export function LogModal({ onClose }) {
  const [step, setStep] = React.useState(0)
  const [form, dispatchForm] = useReducer(formReducer, INITIAL_FORM)
  const [savedDecision, setSavedDecision] = React.useState(null)
  const { purchases, addPurchase } = usePurchases()
  const patternMatch = usePatternDetector(purchases, form)

  function setField(field, value) {
    dispatchForm({ type: 'SET_FIELD', field, value })
  }

  function handleDecision(decision) {
    addPurchase({
      ...form,
      amount: Number(form.amount),
      decision,
      patternWarning: patternMatch.matched ? patternMatch.message : null,
    })
    setSavedDecision(decision)
    setStep(3)
  }

  const STEP_TITLES = ['What are you buying?', 'Quick check-in', 'Before you decide', '']

  return (
    <div
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
      style={{
        position: 'fixed', inset: 0, zIndex: 100,
        background: 'rgba(28,16,8,0.5)',
        backdropFilter: 'blur(4px)',
        display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
        animation: 'fadeIn 0.2s ease',
      }}
    >
      <div style={{
        background: 'var(--color-surface)',
        borderRadius: '28px 28px 0 0',
        padding: '0 0 40px',
        width: '100%',
        maxWidth: 520,
        maxHeight: '94vh',
        overflowY: 'auto',
        animation: 'slideUp 0.3s cubic-bezier(0.34,1.2,0.64,1)',
        boxShadow: '0 -8px 40px rgba(180,80,20,0.15)',
      }}>
        {/* Drag handle */}
        <div style={{
          width: 40, height: 4,
          background: 'var(--color-border-strong)',
          borderRadius: 99,
          margin: '12px auto 0',
        }} />

        {/* Header */}
        {step < 3 && (
          <div style={{ padding: '16px 24px 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <span style={{
                fontSize: 17,
                fontWeight: 800,
                fontFamily: 'var(--font-display)',
                color: 'var(--color-text-primary)',
              }}>
                {STEP_TITLES[step]}
              </span>
              <button
                onClick={onClose}
                style={{
                  width: 32, height: 32,
                  borderRadius: 99,
                  background: 'var(--color-surface-2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 16, color: 'var(--color-text-muted)',
                  fontWeight: 700,
                  transition: 'all 0.15s',
                }}
              >
                ×
              </button>
            </div>
            <ProgressBar step={step} total={3} />
          </div>
        )}

        <div style={{ padding: step < 3 ? '8px 24px 0' : '24px 24px 0' }}>
          {step === 0 && <StepItemDetails data={form} onChange={setField} onNext={() => setStep(1)} />}
          {step === 1 && <StepMoodCheck data={form} onChange={setField} onNext={() => setStep(2)} onBack={() => setStep(0)} />}
          {step === 2 && <StepWarning itemName={form.name} amount={form.amount} patternMatch={patternMatch} onDecision={handleDecision} onBack={() => setStep(1)} />}
          {step === 3 && <StepConfirm itemName={form.name} amount={Number(form.amount)} decision={savedDecision} onClose={onClose} />}
        </div>
      </div>
    </div>
  )
}
