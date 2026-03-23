const KEY = 'needorfeel_purchases'

export function loadPurchases() {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function savePurchases(purchases) {
  try {
    localStorage.setItem(KEY, JSON.stringify(purchases))
  } catch (e) {
    console.error('Failed to save purchases:', e)
  }
}

export function clearPurchases() {
  localStorage.removeItem(KEY)
}
