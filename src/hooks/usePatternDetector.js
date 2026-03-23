import { useMemo } from 'react'
import { detectPatterns } from '../utils/patternRules.js'
import { getHour } from '../utils/dateHelpers.js'

/**
 * Runs pattern detection against historical purchases given the
 * current in-progress form data.
 *
 * @param {Array}  purchases     - full purchase history
 * @param {Object} formData      - current wizard form answers
 */
export function usePatternDetector(purchases, formData) {
  return useMemo(() => {
    if (!purchases || purchases.length < 3) {
      return { matched: false, regretRate: 0, message: '', matchedPatterns: [] }
    }

    return detectPatterns(purchases, {
      hour: getHour(new Date().toISOString()),
      category: formData.category,
      mood: formData.mood,
      isPlanned: formData.isPlanned,
      urgency: formData.urgency,
    })
  }, [purchases, formData.category, formData.mood, formData.isPlanned, formData.urgency])
}
