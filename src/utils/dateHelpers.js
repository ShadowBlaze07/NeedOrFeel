/**
 * Returns the hour bucket (0–23) of an ISO date string.
 */
export function getHour(isoString) {
  return new Date(isoString).getHours()
}

/**
 * Returns the day-of-week index (0 = Sunday, 6 = Saturday).
 */
export function getDayOfWeek(isoString) {
  return new Date(isoString).getDay()
}

export const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

/**
 * Returns how many days have passed since an ISO date string.
 */
export function daysSince(isoString) {
  const ms = Date.now() - new Date(isoString).getTime()
  return Math.floor(ms / (1000 * 60 * 60 * 24))
}

/**
 * Returns true if a purchase is eligible for a 7-day follow-up rating.
 */
export function isFollowUpDue(purchase) {
  return (
    purchase.decision === 'bought' &&
    purchase.regretScore === null &&
    daysSince(purchase.createdAt) >= 7
  )
}

/**
 * Formats a number as Indian Rupees: ₹1,200
 */
export function formatRupees(amount) {
  return '₹' + Math.round(amount).toLocaleString('en-IN')
}

/**
 * Returns a short relative time label like "2 days ago" or "just now".
 */
export function timeAgo(isoString) {
  const days = daysSince(isoString)
  if (days === 0) return 'today'
  if (days === 1) return 'yesterday'
  if (days < 7) return `${days} days ago`
  if (days < 30) return `${Math.floor(days / 7)}w ago`
  return `${Math.floor(days / 30)}mo ago`
}
