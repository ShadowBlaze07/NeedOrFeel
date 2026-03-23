import React, { createContext, useContext } from 'react'
import { usePurchaseLog } from '../hooks/usePurchaseLog.js'

const PurchaseContext = createContext(null)

export function PurchaseProvider({ children }) {
  const log = usePurchaseLog()
  return (
    <PurchaseContext.Provider value={log}>
      {children}
    </PurchaseContext.Provider>
  )
}

export function usePurchases() {
  const ctx = useContext(PurchaseContext)
  if (!ctx) throw new Error('usePurchases must be used inside <PurchaseProvider>')
  return ctx
}
