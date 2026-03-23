import { useReducer, useEffect, useRef } from 'react'
import { loadPurchases, savePurchases } from '../utils/storage.js'

function reducer(state, action) {
  switch (action.type) {
    case 'INIT':
      return action.payload
    case 'ADD':
      return [action.payload, ...state]
    case 'RATE_REGRET':
      return state.map(p =>
        p.id === action.payload.id
          ? { ...p, regretScore: action.payload.regretScore }
          : p
      )
    case 'DELETE':
      return state.filter(p => p.id !== action.payload.id)
    default:
      return state
  }
}

export function usePurchaseLog() {
  const [purchases, dispatch] = useReducer(reducer, null)
  const initialized = useRef(false)

  useEffect(() => {
    const stored = loadPurchases()
    dispatch({ type: 'INIT', payload: stored })
    initialized.current = true
  }, [])

  useEffect(() => {
    if (!initialized.current || purchases === null) return
    savePurchases(purchases)
  }, [purchases])

  function addPurchase(data) {
    const purchase = {
      id: crypto.randomUUID(),
      name: data.name,
      amount: Number(data.amount),
      category: data.category,
      createdAt: new Date().toISOString(),
      mood: data.mood,
      urgency: data.urgency,
      isPlanned: data.isPlanned,
      usedBefore: data.usedBefore,
      decision: data.decision,
      regretScore: null,
      patternWarning: data.patternWarning || null,
    }
    dispatch({ type: 'ADD', payload: purchase })
    return purchase
  }

  function rateRegret(id, regretScore) {
    dispatch({ type: 'RATE_REGRET', payload: { id, regretScore } })
  }

  function deletePurchase(id) {
    dispatch({ type: 'DELETE', payload: { id } })
  }

  return {
    purchases: purchases || [],
    addPurchase,
    rateRegret,
    deletePurchase,
  }
}