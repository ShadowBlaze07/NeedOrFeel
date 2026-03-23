import { useMemo } from 'react'
import { isFollowUpDue } from '../utils/dateHelpers.js'

/**
 * Returns the list of purchases that are ready for a 7-day regret rating.
 */
export function useFollowUpQueue(purchases) {
  return useMemo(() => {
    const queue = purchases.filter(isFollowUpDue)
    return { queue, queueLength: queue.length }
  }, [purchases])
}
